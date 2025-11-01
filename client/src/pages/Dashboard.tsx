import { useAuth } from "@/_core/hooks/useAuth";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Activity, AlertCircle, AlertTriangle, Badge, Building2, FileText, Globe, Package, Shield, Target, TrendingUp, Users } from "lucide-react";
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
      href: "/customer",
      description: "Qualified prospects",
    },
    {
      title: "Competitors",
      value: competitors?.length || 0,
      icon: Building2,
      href: "/competitor",
      description: "Being monitored",
    },
    {
      title: "Unread Alerts",
      value: alerts?.length || 0,
      icon: AlertCircle,
      href: "/threat",
      description: "Requiring attention",
    },
    {
      title: "Intelligence Reports",
      value: 0,
      icon: FileText,
      href: "/market",
      description: "Generated this week",
    },
  ];

  const intelligenceModules = [
    {
      title: "Brand Intelligence",
      description: "Monitor brand reputation and sentiment",
      icon: Badge,
      href: "/brand",
      color: "text-blue-500",
    },
    {
      title: "Competitor Intelligence",
      description: "Track competitor activities and changes",
      icon: Activity,
      href: "/competitor",
      color: "text-purple-500",
    },
    {
      title: "Product Intelligence",
      description: "Analyze competitor products and features",
      icon: Package,
      href: "/product",
      color: "text-green-500",
    },
    {
      title: "Market Intelligence",
      description: "Industry trends and opportunities",
      icon: Globe,
      href: "/market",
      color: "text-cyan-500",
    },
    {
      title: "Customer Intelligence",
      description: "Lead mining and prospect analysis",
      icon: Users,
      href: "/customer",
      color: "text-orange-500",
    },
    {
      title: "Threat Intelligence",
      description: "Risk monitoring and early warnings",
      icon: Shield,
      href: "/threat",
      color: "text-red-500",
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Intelligence Dashboard</h1>
          <p className="text-muted-foreground mt-2">
            Welcome to Hellcat Intelligence Platform. Comprehensive 360° intelligence across all categories.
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

        <Card>
          <CardHeader>
            <CardTitle>Intelligence Categories</CardTitle>
            <CardDescription>Access all intelligence modules</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {intelligenceModules.map((module) => (
                <Link key={module.title} href={module.href}>
                  <div className="flex items-start gap-4 p-4 rounded-lg border hover:bg-accent/50 transition-colors cursor-pointer">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <module.icon className={`h-6 w-6 ${module.color}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{module.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{module.description}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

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
                      <AlertTriangle className="h-5 w-5 text-primary mt-0.5" />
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
      </div>
    </DashboardLayout>
  );
}
