import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { FileText, Loader2, Download, Send, Edit, Eye } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Streamdown } from "streamdown";

interface DisputeLetterSectionProps {
  caseId: number;
}

export default function DisputeLetterSection({ caseId }: DisputeLetterSectionProps) {
  const [selectedLetterId, setSelectedLetterId] = useState<number | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedContent, setEditedContent] = useState("");

  const utils = trpc.useUtils();

  // Fetch letters for this case
  const { data: letters, isLoading } = trpc.cases.getLetters.useQuery({ caseId });

  // Generate new letter mutation
  const generateMutation = trpc.cases.generateLetter.useMutation({
    onSuccess: () => {
      toast.success("Dispute letter generated successfully!");
      utils.cases.getLetters.invalidate({ caseId });
    },
    onError: (error) => {
      toast.error(`Failed to generate letter: ${error.message}`);
    },
  });

  // Update letter mutation
  const updateMutation = trpc.cases.updateLetter.useMutation({
    onSuccess: () => {
      toast.success("Letter updated successfully!");
      utils.cases.getLetters.invalidate({ caseId });
      setIsEditing(false);
    },
    onError: (error) => {
      toast.error(`Failed to update letter: ${error.message}`);
    },
  });

  // Mark letter as sent mutation
  const markSentMutation = trpc.cases.markLetterSent.useMutation({
    onSuccess: () => {
      toast.success("Letter marked as sent!");
      utils.cases.getLetters.invalidate({ caseId });
    },
    onError: (error) => {
      toast.error(`Failed to mark letter as sent: ${error.message}`);
    },
  });

  const handleGenerate = () => {
    generateMutation.mutate({ caseId });
  };

  const handleViewLetter = (letterId: number) => {
    setSelectedLetterId(letterId);
    setIsEditing(false);
  };

  const handleEditLetter = (letter: any) => {
    setSelectedLetterId(letter.id);
    setEditedContent(letter.content);
    setIsEditing(true);
  };

  const handleSaveLetter = () => {
    if (selectedLetterId) {
      updateMutation.mutate({
        letterId: selectedLetterId,
        content: editedContent,
      });
    }
  };

  const handleDownloadLetter = (letter: any) => {
    const blob = new Blob([letter.content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `dispute-letter-${letter.id}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("Letter downloaded!");
  };

  const handleMarkSent = (letterId: number) => {
    markSentMutation.mutate({ letterId });
  };

  const selectedLetter = letters?.find(l => l.id === selectedLetterId);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "draft": return "text-yellow-500";
      case "review": return "text-blue-500";
      case "sent": return "text-green-500";
      case "archived": return "text-gray-500";
      default: return "text-gray-500";
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Dispute Letters
          </CardTitle>
          <Button
            onClick={handleGenerate}
            disabled={generateMutation.isPending}
            size="sm"
          >
            {generateMutation.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <FileText className="mr-2 h-4 w-4" />
                Generate Letter
              </>
            )}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          </div>
        ) : letters && letters.length > 0 ? (
          <div className="space-y-3">
            {letters.map((letter) => (
              <div
                key={letter.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium">
                        Version {letter.version}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Created {new Date(letter.createdAt).toLocaleDateString()}
                        {" • "}
                        <span className={getStatusColor(letter.status)}>
                          {letter.status.toUpperCase()}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleViewLetter(letter.id)}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                  {letter.status === "draft" && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEditLetter(letter)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDownloadLetter(letter)}
                  >
                    <Download className="h-4 w-4" />
                  </Button>
                  {letter.status === "draft" && (
                    <Button
                      variant="default"
                      size="sm"
                      onClick={() => handleMarkSent(letter.id)}
                    >
                      <Send className="h-4 w-4 mr-1" />
                      Mark Sent
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            <FileText className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p>No dispute letters yet.</p>
            <p className="text-sm">Click "Generate Letter" to create one.</p>
          </div>
        )}

        {/* Letter Preview/Edit Dialog */}
        <Dialog open={selectedLetterId !== null} onOpenChange={() => setSelectedLetterId(null)}>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {isEditing ? "Edit" : "View"} Dispute Letter - Version {selectedLetter?.version}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              {isEditing ? (
                <>
                  <Textarea
                    value={editedContent}
                    onChange={(e) => setEditedContent(e.target.value)}
                    className="min-h-[500px] font-mono text-sm"
                  />
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="outline"
                      onClick={() => setIsEditing(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={handleSaveLetter}
                      disabled={updateMutation.isPending}
                    >
                      {updateMutation.isPending ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Saving...
                        </>
                      ) : (
                        "Save Changes"
                      )}
                    </Button>
                  </div>
                </>
              ) : (
                <div className="prose prose-sm max-w-none dark:prose-invert">
                  <Streamdown>{selectedLetter?.content || ""}</Streamdown>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}
