import { useAuth } from "@/_core/hooks/useAuth";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Activity, AlertCircle, Building2, FileText, Target, Users } from "lucide-react";
import { Link } from "wouter";

export default function Dashboard() {
  const { user, loading } = useAuth();
  const { data: leads } = trpc.leads.list.useQuery({ limit: 5 });
  const { data: alerts } = trpc.alerts.list.useQuery({ unreadOnly: true });
  const { data: competitors } = trpc.competitors.list.useQuery();

  if (loading) {
    return <DashboardLayout>Loading...</DashboardLayout>;
  }

  if (!user) {
    return <DashboardLayout>Please log in to access the dashboard.</DashboardLayout>;
  }

  const stats = [
    {
      title: "Active Leads",
      value: leads?.length || 0,
      icon: Target,
      href: "/leads",
      description: "Qualified prospects",
    },
    {
      title: "Competitors",
      value: competitors?.length || 0,
      icon: Building2,
      href: "/competitors",
      description: "Being monitored",
    },
    {
      title: "Unread Alerts",
      value: alerts?.length || 0,
      icon: AlertCircle,
      href: "/monitoring",
      description: "Requiring attention",
    },
    {
      title: "Intelligence Reports",
      value: 0,
      icon: FileText,
      href: "/documents",
      description: "Generated this week",
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Intelligence Dashboard</h1>
          <p className="text-muted-foreground mt-2">
            Welcome to Hellcat Intelligence Platform. Monitor leads, competitors, and market intelligence in real-time.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Link key={stat.title} href={stat.href}>
              <Card className="hover:bg-accent/50 transition-colors cursor-pointer">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                  <stat.icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground">{stat.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Recent Leads</CardTitle>
              <CardDescription>Latest prospects added to the system</CardDescription>
            </CardHeader>
            <CardContent>
              {leads && leads.length > 0 ? (
                <div className="space-y-4">
                  {leads.map((lead) => (
                    <div key={lead.id} className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{lead.source}</p>
                        <p className="text-sm text-muted-foreground">
                          Score: {lead.aiScore || "Not analyzed"}
                        </p>
                      </div>
                      <div className="text-sm text-muted-foreground">{lead.status}</div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No leads yet. Start mining!</p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Alerts</CardTitle>
              <CardDescription>Latest intelligence updates</CardDescription>
            </CardHeader>
            <CardContent>
              {alerts && alerts.length > 0 ? (
                <div className="space-y-4">
                  {alerts.slice(0, 5).map((alert) => (
                    <div key={alert.id} className="flex items-start gap-3">
                      <AlertCircle className="h-5 w-5 text-primary mt-0.5" />
                      <div className="flex-1">
                        <p className="font-medium text-sm">{alert.title}</p>
                        <p className="text-xs text-muted-foreground">{alert.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No new alerts</p>
              )}
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common intelligence operations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 md:grid-cols-3">
              <Link href="/leads">
                <div className="flex items-center gap-3 p-3 rounded-lg border hover:bg-accent transition-colors cursor-pointer">
                  <Target className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium text-sm">Mine Leads</p>
                    <p className="text-xs text-muted-foreground">Start lead discovery</p>
                  </div>
                </div>
              </Link>
              <Link href="/people">
                <div className="flex items-center gap-3 p-3 rounded-lg border hover:bg-accent transition-colors cursor-pointer">
                  <Users className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium text-sm">People Intel</p>
                    <p className="text-xs text-muted-foreground">Research contacts</p>
                  </div>
                </div>
              </Link>
              <Link href="/competitors">
                <div className="flex items-center gap-3 p-3 rounded-lg border hover:bg-accent transition-colors cursor-pointer">
                  <Activity className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium text-sm">Monitor Competitors</p>
                    <p className="text-xs text-muted-foreground">Track changes</p>
                  </div>
                </div>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
