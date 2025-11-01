import { useAuth } from "@/_core/hooks/useAuth";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import { Building2, Loader2, Search, Target, Users } from "lucide-react";
import { useState } from "react";

export default function CustomerIntelligence() {
  const { user, loading: authLoading } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  
  const { data: leads } = trpc.leads.list.useQuery({ limit: 10 });
  const { data: people, isLoading: peopleLoading } = trpc.people.search.useQuery(
    { query: debouncedQuery || "a", limit: 20 },
    { enabled: debouncedQuery.length > 0 }
  );
  const { data: companies, isLoading: companiesLoading } = trpc.companies.search.useQuery(
    { query: debouncedQuery || "a", limit: 20 },
    { enabled: debouncedQuery.length > 0 }
  );

  const handleSearch = () => {
    setDebouncedQuery(searchQuery);
  };

  if (authLoading) return <DashboardLayout>Loading...</DashboardLayout>;
  if (!user) return <DashboardLayout>Please log in.</DashboardLayout>;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Customer Intelligence</h1>
          <p className="text-muted-foreground mt-2">
            Lead mining, prospect analysis, customer profiles, and relationship intelligence.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Leads</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{leads?.length || 0}</div>
              <p className="text-xs text-muted-foreground">Qualified prospects</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">People Database</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{people?.length || 0}</div>
              <p className="text-xs text-muted-foreground">Contacts tracked</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Companies</CardTitle>
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{companies?.length || 0}</div>
              <p className="text-xs text-muted-foreground">Organizations</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Search Contacts & Companies</CardTitle>
            <CardDescription>Find prospects, decision makers, and target organizations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search people or companies..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  className="pl-9"
                />
              </div>
              <Button onClick={handleSearch}>Search</Button>
            </div>

            {(peopleLoading || companiesLoading) ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            ) : debouncedQuery ? (
              <div className="space-y-6">
                {people && people.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-3">People ({people.length})</h3>
                    <div className="space-y-3">
                      {people.slice(0, 5).map((person) => (
                        <div key={person.id} className="flex items-start gap-3 p-3 rounded-lg border">
                          <Users className="h-5 w-5 text-primary mt-1" />
                          <div>
                            <p className="font-medium">{person.name}</p>
                            {person.currentTitle && <p className="text-sm text-muted-foreground">{person.currentTitle}</p>}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {companies && companies.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-3">Companies ({companies.length})</h3>
                    <div className="space-y-3">
                      {companies.slice(0, 5).map((company) => (
                        <div key={company.id} className="flex items-start gap-3 p-3 rounded-lg border">
                          <Building2 className="h-5 w-5 text-primary mt-1" />
                          <div>
                            <p className="font-medium">{company.name}</p>
                            {company.domain && <p className="text-sm text-muted-foreground">{company.domain}</p>}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                Enter a search query to find people and companies.
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
