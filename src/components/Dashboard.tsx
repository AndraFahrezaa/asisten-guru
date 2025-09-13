import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { supabase } from "@/integrations/supabase/client";

interface StatisticsData {
  promptCategories: number;
  prompts: number;
  webs: number;
  webCategories: number;
}

const Dashboard = () => {
  const [statistics, setStatistics] = useState<StatisticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStatistics = async () => {
      try {
        const [promptCategoriesResponse, promptsResponse, websResponse, webCategoriesResponse] = await Promise.all([
          supabase.from('prompt_categories').select('*', { count: 'exact', head: true }),
          supabase.from('prompts').select('*', { count: 'exact', head: true }),
          supabase.from('webs').select('*', { count: 'exact', head: true }),
          supabase.from('web_categories').select('*', { count: 'exact', head: true })
        ]);

        setStatistics({
          promptCategories: promptCategoriesResponse.count || 0,
          prompts: promptsResponse.count || 0,
          webs: websResponse.count || 0,
          webCategories: webCategoriesResponse.count || 0
        });
      } catch (error) {
        console.error('Error fetching statistics:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStatistics();
  }, []);

  const StatCard = ({ title, value, description }: { title: string; value: number; description: string }) => (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-primary">{value}</div>
        <p className="text-xs text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-center text-foreground">Asisten Guru</h1>
        </header>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {loading ? (
            <>
              <Card>
                <CardHeader>
                  <Skeleton className="h-4 w-32" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-8 w-16 mb-2" />
                  <Skeleton className="h-3 w-24" />
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <Skeleton className="h-4 w-32" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-8 w-16 mb-2" />
                  <Skeleton className="h-3 w-24" />
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <Skeleton className="h-4 w-32" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-8 w-16 mb-2" />
                  <Skeleton className="h-3 w-24" />
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <Skeleton className="h-4 w-32" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-8 w-16 mb-2" />
                  <Skeleton className="h-3 w-24" />
                </CardContent>
              </Card>
            </>
          ) : (
            <>
              <StatCard 
                title="Jumlah Kategori Prompt" 
                value={statistics?.promptCategories || 0}
                description="Total kategori prompt tersedia"
              />
              <StatCard 
                title="Jumlah Prompt AI" 
                value={statistics?.prompts || 0}
                description="Total prompt AI dalam database"
              />
              <StatCard 
                title="Jumlah Web AI" 
                value={statistics?.webs || 0}
                description="Total website AI terdaftar"
              />
              <StatCard 
                title="Jumlah Kategori Web" 
                value={statistics?.webCategories || 0}
                description="Total kategori web tersedia"
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;