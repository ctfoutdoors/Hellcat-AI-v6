import { useAuth } from "@/_core/hooks/useAuth";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Clock, Loader2 } from "lucide-react";

export default function Monitoring() {
  const { user, loading: authLoading } = useAuth();
  const { data: jobs, isLoading } = trpc.monitoring.listJobs.useQuery();
  const { data: alerts } = trpc.alerts.list.useQuery();

  if (authLoading) return <DashboardLayout>Loading...</DashboardLayout>;
  if (!user) return <DashboardLayout>Please log in.</DashboardLayout>;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Monitoring & Alerts</h1>
          <p className="text-muted-foreground mt-2">Automated monitoring jobs and intelligence alerts.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Monitoring Jobs</CardTitle>
              <CardDescription>Scheduled intelligence gathering tasks</CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : jobs && jobs.length > 0 ? (
                <div className="space-y-3">
                  {jobs.map((job) => (
                    <div key={job.id} className="flex items-start gap-3 p-3 rounded-lg border">
                      <Clock className="h-4 w-4 text-primary mt-1" />
                      <div className="flex-1">
                        <p className="font-medium text-sm">{job.name}</p>
                        <p className="text-xs text-muted-foreground">{job.type}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center py-8 text-muted-foreground">No monitoring jobs configured.</p>
              )}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Recent Alerts</CardTitle>
              <CardDescription>Intelligence notifications</CardDescription>
            </CardHeader>
            <CardContent>
              {alerts && alerts.length > 0 ? (
                <div className="space-y-3">
                  {alerts.slice(0, 10).map((alert) => (
                    <div key={alert.id} className="p-3 rounded-lg border">
                      <p className="font-medium text-sm">{alert.title}</p>
                      <p className="text-xs text-muted-foreground mt-1">{alert.message}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center py-8 text-muted-foreground">No alerts yet.</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
