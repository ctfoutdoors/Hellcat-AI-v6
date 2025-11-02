import { useState } from "react";
import { useParams, Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  ArrowLeft, 
  Calendar, 
  DollarSign, 
  Package, 
  TrendingUp,
  MessageSquare,
  Clock,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { EditableField } from "@/components/EditableField";
import { toast } from "sonner";

export default function CaseDetail() {
  const { id } = useParams();
  const [newNote, setNewNote] = useState("");
  const [newStatus, setNewStatus] = useState("");

  // Validate and parse ID
  const caseId = id ? parseInt(id, 10) : NaN;
  const isValidId = !isNaN(caseId) && caseId > 0;

  const { data: caseData, isLoading } = trpc.cases.get.useQuery(
    { id: caseId },
    { enabled: isValidId }
  );

  const { data: notes = [] } = trpc.cases.getNotes.useQuery(
    { caseId: caseId },
    { enabled: isValidId }
  );

  const { data: activities = [] } = trpc.cases.getActivities.useQuery(
    { caseId: caseId },
    { enabled: isValidId }
  );

  const utils = trpc.useUtils();
  
  const addNoteMutation = trpc.cases.addNote.useMutation({
    onSuccess: () => {
      if (isValidId) {
        utils.cases.getNotes.invalidate({ caseId });
        utils.cases.getActivities.invalidate({ caseId });
      }
    }
  });
  
  const updateStatusMutation = trpc.cases.updateStatus.useMutation({
    onSuccess: () => {
      if (isValidId) {
        utils.cases.get.invalidate({ id: caseId });
        utils.cases.getActivities.invalidate({ caseId });
      }
    }
  });
  
  const updateCaseMutation = trpc.cases.update.useMutation({
    onSuccess: () => {
      if (isValidId) {
        utils.cases.get.invalidate({ id: caseId });
        utils.cases.getActivities.invalidate({ caseId });
      }
    }
  });

  const handleAddNote = async () => {
    if (!newNote.trim() || !isValidId) return;
    
    await addNoteMutation.mutateAsync({
      caseId,
      content: newNote
    });
    
    setNewNote("");
  };

  const handleStatusChange = async (status: string) => {
    if (!isValidId) return;
    
    await updateStatusMutation.mutateAsync({
      id: caseId,
      status: status as any
    });
    
    setNewStatus("");
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      draft: "bg-gray-500/20 text-gray-300",
      open: "bg-blue-500/20 text-blue-300",
      investigating: "bg-yellow-500/20 text-yellow-300",
      evidence_gathering: "bg-orange-500/20 text-orange-300",
      dispute_filed: "bg-purple-500/20 text-purple-300",
      awaiting_response: "bg-cyan-500/20 text-cyan-300",
      under_review: "bg-indigo-500/20 text-indigo-300",
      escalated: "bg-red-500/20 text-red-300",
      resolved_won: "bg-green-500/20 text-green-300",
      resolved_lost: "bg-red-500/20 text-red-300",
      closed: "bg-gray-500/20 text-gray-300"
    };
    return colors[status] || "bg-gray-500/20 text-gray-300";
  };

  const getPriorityColor = (priority: string) => {
    const colors: Record<string, string> = {
      low: "bg-gray-500/20 text-gray-300",
      medium: "bg-blue-500/20 text-blue-300",
      high: "bg-orange-500/20 text-orange-300",
      urgent: "bg-red-500/20 text-red-300"
    };
    return colors[priority] || "bg-gray-500/20 text-gray-300";
  };

  // Guard against invalid ID
  if (!isValidId) {
    return (
      <div className="flex flex-col items-center justify-center h-96 space-y-4">
        <AlertCircle className="h-12 w-12 text-muted-foreground" />
        <div className="text-xl font-semibold">Invalid Case ID</div>
        <Link href="/cases">
          <Button variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Cases
          </Button>
        </Link>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-muted-foreground">Loading case details...</div>
      </div>
    );
  }

  if (!caseData) {
    return (
      <div className="flex flex-col items-center justify-center h-96 space-y-4">
        <AlertCircle className="h-12 w-12 text-muted-foreground" />
        <div className="text-xl font-semibold">Case Not Found</div>
        <Link href="/cases">
          <Button variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Cases
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link href="/cases">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{caseData.caseNumber}</h1>
            <p className="text-muted-foreground mt-1">{caseData.title}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Badge className={getPriorityColor(caseData.priority)}>
            {caseData.priority.toUpperCase()}
          </Badge>
          <Badge className={getStatusColor(caseData.status)}>
            {caseData.status.replace(/_/g, ' ').toUpperCase()}
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Case Details */}
          <Card>
            <CardHeader>
              <CardTitle>Case Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <EditableField
                label="Title"
                value={caseData.title}
                onSave={async (value) => {
                  await updateCaseMutation.mutateAsync({ id: caseData.id, title: value });
                  toast.success("Title updated");
                }}
              />
              
              <EditableField
                label="Description"
                value={caseData.description || ""}
                type="textarea"
                onSave={async (value) => {
                  await updateCaseMutation.mutateAsync({ id: caseData.id, description: value });
                  toast.success("Description updated");
                }}
              />

              <div className="grid grid-cols-2 gap-4">
                <EditableField
                  label="Carrier"
                  value={caseData.carrier?.toUpperCase() || "N/A"}
                  type="select"
                  options={[
                    { value: "ups", label: "UPS" },
                    { value: "fedex", label: "FedEx" },
                    { value: "usps", label: "USPS" },
                    { value: "dhl", label: "DHL" },
                  ]}
                  onSave={async (value) => {
                    await updateCaseMutation.mutateAsync({ id: caseData.id, carrier: value });
                    toast.success("Carrier updated");
                  }}
                />
                <EditableField
                  label="Case Type"
                  value={caseData.caseType.replace(/_/g, ' ').toUpperCase()}
                  type="select"
                  options={[
                    { value: "sla_violations", label: "SLA Violations" },
                    { value: "damage_claims", label: "Damage Claims" },
                    { value: "lost_packages", label: "Lost Packages" },
                    { value: "billing_disputes", label: "Billing Disputes" },
                  ]}
                  onSave={async (value) => {
                    await updateCaseMutation.mutateAsync({ id: caseData.id, caseType: value });
                    toast.success("Case type updated");
                  }}
                />
                <EditableField
                  label="Tracking Number"
                  value={caseData.trackingNumber || ""}
                  onSave={async (value) => {
                    await updateCaseMutation.mutateAsync({ id: caseData.id, trackingNumber: value });
                    toast.success("Tracking number updated");
                  }}
                />
                <EditableField
                  label="Claim Amount"
                  value={`$${parseFloat(caseData.claimAmount as any).toFixed(2)}`}
                  onSave={async (value) => {
                    const amount = parseFloat(value.replace('$', ''));
                    await updateCaseMutation.mutateAsync({ id: caseData.id, claimAmount: amount });
                    toast.success("Claim amount updated");
                  }}
                />
              </div>

              {(caseData.recoveredAmount && parseFloat(caseData.recoveredAmount as any) > 0) && (
                <div className="p-3 bg-green-500/10 border border-green-500/20 rounded">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-medium text-green-300">Recovered Amount</div>
                    <div className="text-lg font-bold text-green-300">${parseFloat(caseData.recoveredAmount as any).toFixed(2)}</div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* AI Recommendation */}
          {caseData.aiRecommendation && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="mr-2 h-5 w-5 text-primary" />
                  AI Analysis
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="text-sm font-medium text-muted-foreground mb-2">Success Probability</div>
                  <div className="flex items-center space-x-3">
                    <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary transition-all"
                        style={{ width: `${caseData.aiSuccessProbability}%` }}
                      />
                    </div>
                    <div className="text-lg font-bold">{caseData.aiSuccessProbability}%</div>
                  </div>
                </div>
                <div>
                  <div className="text-sm font-medium text-muted-foreground mb-1">Recommendation</div>
                  <p className="text-sm">{caseData.aiRecommendation}</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Notes & Comments */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MessageSquare className="mr-2 h-5 w-5" />
                Notes & Comments
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Add Note */}
              <div className="space-y-2">
                <Textarea
                  placeholder="Add a note or comment..."
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  rows={3}
                />
                <Button 
                  onClick={handleAddNote}
                  disabled={!newNote.trim() || addNoteMutation.isPending}
                  size="sm"
                >
                  Add Note
                </Button>
              </div>

              {/* Notes List */}
              <div className="space-y-3">
                {notes.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground text-sm">
                    No notes yet. Add the first note above.
                  </div>
                ) : (
                  notes.map((note: any) => (
                    <div key={note.id} className="p-3 bg-muted/30 rounded border border-border">
                      <div className="text-sm">{note.content}</div>
                      <div className="text-xs text-muted-foreground mt-2">
                        {new Date(note.createdAt).toLocaleString()}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Calendar className="mr-2 h-4 w-4" />
                  Created
                </div>
                <div className="text-sm font-medium">
                  {new Date(caseData.createdAt).toLocaleDateString()}
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Clock className="mr-2 h-4 w-4" />
                  Updated
                </div>
                <div className="text-sm font-medium">
                  {new Date(caseData.updatedAt).toLocaleDateString()}
                </div>
              </div>
              {caseData.resolvedAt && (
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <CheckCircle2 className="mr-2 h-4 w-4" />
                    Resolved
                  </div>
                  <div className="text-sm font-medium">
                    {new Date(caseData.resolvedAt).toLocaleDateString()}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Status Update */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Update Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Select value={newStatus} onValueChange={setNewStatus}>
                <SelectTrigger>
                  <SelectValue placeholder="Select new status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="open">Open</SelectItem>
                  <SelectItem value="investigating">Investigating</SelectItem>
                  <SelectItem value="evidence_gathering">Evidence Gathering</SelectItem>
                  <SelectItem value="dispute_filed">Dispute Filed</SelectItem>
                  <SelectItem value="awaiting_response">Awaiting Response</SelectItem>
                  <SelectItem value="under_review">Under Review</SelectItem>
                  <SelectItem value="escalated">Escalated</SelectItem>
                  <SelectItem value="resolved_won">Resolved (Won)</SelectItem>
                  <SelectItem value="resolved_lost">Resolved (Lost)</SelectItem>
                  <SelectItem value="closed">Closed</SelectItem>
                </SelectContent>
              </Select>
              <Button 
                onClick={() => handleStatusChange(newStatus)}
                disabled={!newStatus || updateStatusMutation.isPending}
                className="w-full"
                size="sm"
              >
                Update Status
              </Button>
            </CardContent>
          </Card>

          {/* Activity Timeline */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Activity Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {activities.length === 0 ? (
                  <div className="text-center py-4 text-muted-foreground text-sm">
                    No activity yet
                  </div>
                ) : (
                  activities.map((activity: any) => (
                    <div key={activity.id} className="flex items-start space-x-2">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                      <div className="flex-1">
                        <div className="text-sm">{activity.description}</div>
                        <div className="text-xs text-muted-foreground mt-1">
                          {new Date(activity.createdAt).toLocaleString()}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
