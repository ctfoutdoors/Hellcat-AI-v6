import { useAuth } from "@/_core/hooks/useAuth";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import { Loader2, Search, User } from "lucide-react";
import { useState } from "react";

export default function People() {
  const { user, loading: authLoading } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  const { data: people, isLoading } = trpc.people.search.useQuery(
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
    return <DashboardLayout>Please log in to access people intelligence.</DashboardLayout>;
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">People Intelligence</h1>
          <p className="text-muted-foreground mt-2">
            Industry "who's who" database with AI-powered background analysis.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Search People</CardTitle>
            <CardDescription>Find industry leaders and decision makers</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name or title..."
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
              ) : people && people.length > 0 ? (
                <div className="space-y-4">
                  {people.map((person) => (
                    <div
                      key={person.id}
                      className="flex items-start gap-4 p-4 rounded-lg border hover:bg-accent/50 transition-colors"
                    >
                      <div className="p-2 rounded-lg bg-primary/10">
                        <User className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold">{person.name}</h3>
                        {person.currentTitle && (
                          <p className="text-sm text-muted-foreground">{person.currentTitle}</p>
                        )}
                        {person.location && (
                          <p className="text-sm text-muted-foreground mt-1">{person.location}</p>
                        )}
                        {person.bio && <p className="text-sm mt-2">{person.bio}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              ) : debouncedQuery ? (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">No people found.</p>
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">Enter a search query.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
