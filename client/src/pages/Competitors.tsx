import { useAuth } from "@/_core/hooks/useAuth";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Activity, Loader2 } from "lucide-react";

export default function Competitors() {
  const { user, loading: authLoading } = useAuth();
  const { data: competitors, isLoading } = trpc.competitors.list.useQuery();

  if (authLoading) return <DashboardLayout>Loading...</DashboardLayout>;
  if (!user) return <DashboardLayout>Please log in.</DashboardLayout>;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Competitor Monitoring</h1>
          <p className="text-muted-foreground mt-2">Track competitor activities and changes in real-time.</p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Active Competitors</CardTitle>
            <CardDescription>Companies being monitored</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            ) : competitors && competitors.length > 0 ? (
              <div className="space-y-4">
                {competitors.map((comp) => (
                  <div key={comp.id} className="flex items-start gap-4 p-4 rounded-lg border">
                    <Activity className="h-5 w-5 text-primary mt-1" />
                    <div className="flex-1">
                      <h3 className="font-semibold">{comp.name}</h3>
                      {comp.website && <p className="text-sm text-muted-foreground">{comp.website}</p>}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center py-8 text-muted-foreground">No competitors being monitored yet.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
