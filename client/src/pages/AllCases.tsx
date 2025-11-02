
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { trpc } from "@/lib/trpc";
import { FileText, Loader2, Plus, Search, Flag } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

export default function AllCases() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [caseTypeFilter, setCaseTypeFilter] = useState<string>("all");
  const [carrierFilter, setCarrierFilter] = useState<string>("all");
  const [showFlaggedOnly, setShowFlaggedOnly] = useState(false);

  const { data: allCases, isLoading } = trpc.cases.list.useQuery({
    searchTerm: searchTerm || undefined,
    status: statusFilter !== "all" ? statusFilter : undefined,
    caseType: caseTypeFilter !== "all" ? caseTypeFilter : undefined,
    carrier: carrierFilter !== "all" ? carrierFilter : undefined,
  });

  // Filter flagged cases if toggle is on
  const cases = showFlaggedOnly 
    ? allCases?.filter(c => c.isFlagged === 1) 
    : allCases;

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
      closed: "bg-gray-500/20 text-gray-400",
    };
    return colors[status] || "bg-gray-500/20 text-gray-300";
  };

  const getPriorityColor = (priority: string) => {
    const colors: Record<string, string> = {
      low: "bg-blue-500/20 text-blue-300",
      medium: "bg-yellow-500/20 text-yellow-300",
      high: "bg-orange-500/20 text-orange-300",
      urgent: "bg-red-500/20 text-red-300",
    };
    return colors[priority] || "bg-gray-500/20 text-gray-300";
  };

  return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">All Cases</h1>
            <p className="text-muted-foreground mt-2">
              Manage and track all carrier dispute cases
            </p>
          </div>
          <Link href="/cases/new">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Case
            </Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Filter Cases</CardTitle>
            <CardDescription>Search and filter your cases</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search cases..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
              
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All Statuses" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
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

              <Select value={caseTypeFilter} onValueChange={setCaseTypeFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All Case Types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Case Types</SelectItem>
                  <SelectItem value="adjustments">Adjustments Claims</SelectItem>
                  <SelectItem value="damages">Shipping Damages</SelectItem>
                  <SelectItem value="sla">Shipping SLA Claims</SelectItem>
                </SelectContent>
              </Select>

              <Select value={carrierFilter} onValueChange={setCarrierFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All Carriers" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Carriers</SelectItem>
                  <SelectItem value="fedex">FedEx</SelectItem>
                  <SelectItem value="ups">UPS</SelectItem>
                  <SelectItem value="usps">USPS</SelectItem>
                  <SelectItem value="dhl">DHL</SelectItem>
                </SelectContent>
              </Select>

              <Button
                variant={showFlaggedOnly ? "default" : "outline"}
                onClick={() => setShowFlaggedOnly(!showFlaggedOnly)}
                className="gap-2"
              >
                <Flag className="h-4 w-4" />
                {showFlaggedOnly ? "Showing Flagged" : "Show Flagged Only"}
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Cases ({cases?.length || 0})</CardTitle>
            <CardDescription>All your carrier dispute cases</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            ) : cases && cases.length > 0 ? (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Case #</TableHead>
                      <TableHead>Title</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Carrier</TableHead>
                      <TableHead>Tracking</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Claim Amount</TableHead>
                      <TableHead>AI Success</TableHead>
                      <TableHead>Created</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {cases.map((caseItem) => (
                      <TableRow key={caseItem.id} className="cursor-pointer hover:bg-muted/50">
                        <TableCell>
                          <Link href={`/cases/${caseItem.id}`}>
                            <span className="font-mono text-sm text-primary hover:underline">
                              {caseItem.caseNumber}
                            </span>
                          </Link>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2 max-w-xs">
                            {caseItem.isFlagged === 1 && (
                              <span title={caseItem.flagReason || "Flagged for review"}>
                                <Flag className="h-4 w-4 text-red-500 flex-shrink-0" />
                              </span>
                            )}
                            <div className="truncate">{caseItem.title}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{caseItem.caseType}</Badge>
                        </TableCell>
                        <TableCell>
                          {caseItem.carrier ? (
                            <span className="uppercase text-sm">{caseItem.carrier}</span>
                          ) : (
                            <span className="text-muted-foreground">—</span>
                          )}
                        </TableCell>
                        <TableCell>
                          {caseItem.trackingNumber ? (
                            <span className="font-mono text-xs">{caseItem.trackingNumber}</span>
                          ) : (
                            <span className="text-muted-foreground">—</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(caseItem.status)}>
                            {caseItem.status.replace(/_/g, " ")}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={getPriorityColor(caseItem.priority)}>
                            {caseItem.priority}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {caseItem.claimAmount ? (
                            <span className="font-mono">${caseItem.claimAmount}</span>
                          ) : (
                            <span className="text-muted-foreground">—</span>
                          )}
                        </TableCell>
                        <TableCell>
                          {caseItem.aiSuccessProbability !== null ? (
                            <span className="font-medium">{caseItem.aiSuccessProbability}%</span>
                          ) : (
                            <span className="text-muted-foreground">—</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <span className="text-sm text-muted-foreground">
                            {new Date(caseItem.createdAt).toLocaleDateString()}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div className="text-center py-12">
                <FileText className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No cases found</h3>
                <p className="text-muted-foreground mb-4">
                  {searchTerm || statusFilter || caseTypeFilter || carrierFilter
                    ? "Try adjusting your filters"
                    : "Get started by creating your first case"}
                </p>
                <Link href="/cases/new">
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Create Case
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
  );
}
