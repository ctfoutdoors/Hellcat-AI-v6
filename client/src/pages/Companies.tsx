import { useAuth } from "@/_core/hooks/useAuth";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import { Building2, Loader2, Search } from "lucide-react";
import { useState } from "react";

export default function Companies() {
  const { user, loading: authLoading } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  const { data: companies, isLoading } = trpc.companies.search.useQuery(
    { query: debouncedQuery || "a", limit: 50 },
    { enabled: debouncedQuery.length > 0 }
  );

  const handleSearch = () => {
    setDebouncedQuery(searchQuery);
  };

  if (authLoading) {
    return <DashboardLayout>Loading...</DashboardLayout>;
  }

  if (!user) {
    return <DashboardLayout>Please log in to access companies.</DashboardLayout>;
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Company Intelligence</h1>
          <p className="text-muted-foreground mt-2">
            Search and analyze company information with AI-powered insights.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Search Companies</CardTitle>
            <CardDescription>Find companies by name or domain</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by company name or domain..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  className="pl-9"
                />
              </div>
              <Button onClick={handleSearch}>Search</Button>
            </div>

            <div className="mt-6">
              {isLoading ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : companies && companies.length > 0 ? (
                <div className="space-y-4">
                  {companies.map((company) => (
                    <div
                      key={company.id}
                      className="flex items-start gap-4 p-4 rounded-lg border hover:bg-accent/50 transition-colors"
                    >
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Building2 className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold">{company.name}</h3>
                        {company.domain && (
                          <p className="text-sm text-muted-foreground">{company.domain}</p>
                        )}
                        {company.industry && (
                          <p className="text-sm text-muted-foreground mt-1">
                            Industry: {company.industry}
                          </p>
                        )}
                        {company.description && (
                          <p className="text-sm mt-2">{company.description}</p>
                        )}
                        {company.aiSummary && (
                          <div className="mt-2 p-3 rounded-lg bg-muted/50">
                            <p className="text-sm font-medium mb-1">AI Summary:</p>
                            <p className="text-sm text-muted-foreground">{company.aiSummary}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : debouncedQuery ? (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">No companies found matching your search.</p>
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">Enter a search query to find companies.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
