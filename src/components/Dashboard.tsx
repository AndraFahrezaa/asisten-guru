import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

interface StatisticsData {
  promptCategories: number;
  prompts: number;
  webs: number;
  webCategories: number;
}

const Dashboard = () => {
  const [statistics, setStatistics] = useState<StatisticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLogout = async () => {
    try {
      await signOut();
      toast({
        title: "Logout Berhasil",
        description: "Anda telah keluar dari sistem.",
      });
      navigate('/login');
    } catch (error) {
      toast({
        title: "Logout Gagal",
        description: "Terjadi kesalahan saat logout.",
        variant: "destructive",
      });
    }
  };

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
    <Card style={{ background: 'var(--card-transparent)', border: 'none', backdropFilter: 'blur(10px)' }}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-white">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-white">{value}</div>
        <p className="text-xs text-white/70">{description}</p>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen" style={{ background: 'var(--gradient-hero)' }}>
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8 flex justify-between items-center">
          <h1 className="text-4xl font-bold text-white">Asisten Guru</h1>
          <Button 
            onClick={handleLogout}
            size="sm"
            className="flex items-center gap-2 text-white border-white/30"
            style={{ backgroundColor: 'var(--card-transparent)', backdropFilter: 'blur(10px)' }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--card-transparent-hover)'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--card-transparent)'}
          >
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </header>

        <div className="grid gap-4 grid-cols-2">
          {loading ? (
            <>
              <Card style={{ background: 'var(--card-transparent)', border: 'none', backdropFilter: 'blur(10px)' }}>
                <CardHeader>
                  <Skeleton className="h-4 w-32" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-8 w-16 mb-2" />
                  <Skeleton className="h-3 w-24" />
                </CardContent>
              </Card>
              <Card style={{ background: 'var(--card-transparent)', border: 'none', backdropFilter: 'blur(10px)' }}>
                <CardHeader>
                  <Skeleton className="h-4 w-32" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-8 w-16 mb-2" />
                  <Skeleton className="h-3 w-24" />
                </CardContent>
              </Card>
              <Card style={{ background: 'var(--card-transparent)', border: 'none', backdropFilter: 'blur(10px)' }}>
                <CardHeader>
                  <Skeleton className="h-4 w-32" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-8 w-16 mb-2" />
                  <Skeleton className="h-3 w-24" />
                </CardContent>
              </Card>
              <Card style={{ background: 'var(--card-transparent)', border: 'none', backdropFilter: 'blur(10px)' }}>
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
                title="Jumlah Kategori Web" 
                value={statistics?.webCategories || 0}
                description="Total kategori web tersedia"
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
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;