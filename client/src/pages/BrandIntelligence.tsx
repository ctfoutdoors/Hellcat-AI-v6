import { useAuth } from "@/_core/hooks/useAuth";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge, TrendingUp, AlertTriangle, Heart } from "lucide-react";

export default function BrandIntelligence() {
  const { user, loading } = useAuth();

  if (loading) return <DashboardLayout>Loading...</DashboardLayout>;
  if (!user) return <DashboardLayout>Please log in.</DashboardLayout>;

  const metrics = [
    { label: "Brand Mentions", value: "1,247", change: "+12%", icon: Badge, trend: "up" },
    { label: "Sentiment Score", value: "8.4/10", change: "+0.3", icon: Heart, trend: "up" },
    { label: "Share of Voice", value: "34%", change: "-2%", icon: TrendingUp, trend: "down" },
    { label: "Risk Alerts", value: "3", change: "New", icon: AlertTriangle, trend: "neutral" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Brand Intelligence</h1>
          <p className="text-muted-foreground mt-2">
            Monitor brand reputation, sentiment, mentions, and health metrics across all channels.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => (
            <Card key={metric.label}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{metric.label}</CardTitle>
                <metric.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{metric.value}</div>
                <p className={`text-xs ${metric.trend === 'up' ? 'text-green-500' : metric.trend === 'down' ? 'text-red-500' : 'text-muted-foreground'}`}>
                  {metric.change} from last period
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Recent Brand Mentions</CardTitle>
              <CardDescription>Latest mentions across web, social, and news</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                Brand monitoring coming soon. Configure sources to start tracking.
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Sentiment Analysis</CardTitle>
              <CardDescription>AI-powered sentiment breakdown</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                Sentiment tracking will appear here once monitoring is active.
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
