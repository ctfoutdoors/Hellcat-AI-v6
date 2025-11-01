import { useAuth } from "@/_core/hooks/useAuth";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Activity, Loader2, Plus, TrendingUp } from "lucide-react";

export default function CompetitorIntelligence() {
  const { user, loading: authLoading } = useAuth();
  const { data: competitors, isLoading } = trpc.competitors.list.useQuery();

  if (authLoading) return <DashboardLayout>Loading...</DashboardLayout>;
  if (!user) return <DashboardLayout>Please log in.</DashboardLayout>;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Competitor Intelligence</h1>
            <p className="text-muted-foreground mt-2">
              Track competitor activities, product changes, pricing moves, and strategic initiatives.
            </p>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Competitor
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Monitoring</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{competitors?.length || 0}</div>
              <p className="text-xs text-muted-foreground">Competitors tracked</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Products Tracked</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <p className="text-xs text-muted-foreground">Competitor products</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Changes Detected</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <p className="text-xs text-muted-foreground">This week</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Monitored Competitors</CardTitle>
            <CardDescription>Companies being actively tracked</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            ) : competitors && competitors.length > 0 ? (
              <div className="space-y-4">
                {competitors.map((comp) => (
                  <div key={comp.id} className="flex items-start gap-4 p-4 rounded-lg border hover:bg-accent/50 transition-colors">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Activity className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold">{comp.name}</h3>
                          {comp.website && (
                            <a href={comp.website} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline">
                              {comp.website}
                            </a>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                            comp.priority === 'critical' ? 'bg-red-500/10 text-red-500' :
                            comp.priority === 'high' ? 'bg-orange-500/10 text-orange-500' :
                            comp.priority === 'medium' ? 'bg-yellow-500/10 text-yellow-500' :
                            'bg-blue-500/10 text-blue-500'
                          }`}>
                            {comp.priority || 'medium'}
                          </span>
                          {comp.monitoringEnabled && (
                            <span className="inline-flex items-center rounded-full px-2 py-1 text-xs font-medium bg-green-500/10 text-green-500">
                              Active
                            </span>
                          )}
                        </div>
                      </div>
                      {comp.monitoringFrequency && (
                        <p className="text-xs text-muted-foreground mt-1">
                          Monitoring: {comp.monitoringFrequency}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No competitors being monitored yet. Add your first competitor to start tracking.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
