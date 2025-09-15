import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Globe, ExternalLink } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

interface WebCategory {
  id: string;
  name: string;
}

interface Web {
  id: string;
  title: string;
  description: string;
  url: string;
  category_id: string;
  created_at: string;
}

const WebBank = () => {
  const [categories, setCategories] = useState<WebCategory[]>([]);
  const [webs, setWebs] = useState<Web[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<WebCategory | null>(null);
  const [loading, setLoading] = useState(true);
  const [websLoading, setWebsLoading] = useState(false);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const { data, error } = await supabase
        .from('web_categories')
        .select('*')
        .order('name');

      if (error) throw error;
      setCategories(data || []);
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchWebs = async (categoryId: string) => {
    setWebsLoading(true);
    try {
      const { data, error } = await supabase
        .from('webs')
        .select('*')
        .eq('category_id', categoryId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setWebs(data || []);
    } catch (error) {
      console.error('Error fetching webs:', error);
    } finally {
      setWebsLoading(false);
    }
  };

  const handleCategoryClick = (category: WebCategory) => {
    setSelectedCategory(category);
    fetchWebs(category.id);
  };

  const handleBackToCategories = () => {
    setSelectedCategory(null);
    setWebs([]);
  };

  const formatUrl = (url: string) => {
    if (!url) return '#';
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      return `https://${url}`;
    }
    return url;
  };

  if (loading) {
    return (
      <div className="min-h-screen" style={{ background: 'var(--gradient-hero)' }}>
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-6 text-white">Bank Web AI</h1>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <Card key={i} style={{ background: 'var(--card-transparent)', border: 'none', backdropFilter: 'blur(10px)' }}>
                <CardHeader>
                  <Skeleton className="h-5 w-32" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-4 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (selectedCategory) {
    return (
      <div className="min-h-screen" style={{ background: 'var(--gradient-hero)' }}>
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center gap-4 mb-6">
            <Button 
              size="sm" 
              onClick={handleBackToCategories}
              className="text-white border-white/30"
              style={{ backgroundColor: 'var(--card-transparent)', backdropFilter: 'blur(10px)' }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--card-transparent-hover)'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--card-transparent)'}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Kembali ke Kategori
            </Button>
            <h1 className="text-3xl font-bold text-white">Websites - {selectedCategory.name}</h1>
          </div>

        {websLoading ? (
            <div className="grid gap-4">
              {[...Array(3)].map((_, i) => (
                <Card key={i} style={{ background: 'var(--card-transparent)', border: 'none', backdropFilter: 'blur(10px)' }}>
                  <CardHeader>
                    <Skeleton className="h-5 w-48" />
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-4 w-full mb-2" />
                    <Skeleton className="h-4 w-3/4 mb-2" />
                    <Skeleton className="h-4 w-32" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : webs.length === 0 ? (
            <Card style={{ background: 'var(--card-transparent)', border: 'none', backdropFilter: 'blur(10px)' }}>
              <CardContent className="text-center py-8">
                <Globe className="h-12 w-12 mx-auto mb-4 text-white/70" />
                <p className="text-white/70">Belum ada website dalam kategori ini</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {webs.map((web) => (
                <Card 
                  key={web.id} 
                  className="transition-shadow"
                  style={{ background: 'var(--card-transparent)', border: 'none', backdropFilter: 'blur(10px)' }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--card-transparent-hover)'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--card-transparent)'}
                >
                  <CardHeader>
                    <CardTitle className="text-lg text-white">{web.title || 'Untitled Website'}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-white/80 mb-4">{web.description}</p>
                    {web.url && (
                      <a
                        href={formatUrl(web.url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-white hover:underline"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Kunjungi Website
                      </a>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: 'var(--gradient-hero)' }}>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6 text-white">Bank Web AI</h1>
        <p className="text-white/80 mb-8">Pilih kategori untuk melihat daftar website AI</p>
        
        {categories.length === 0 ? (
          <Card style={{ background: 'var(--card-transparent)', border: 'none', backdropFilter: 'blur(10px)' }}>
            <CardContent className="text-center py-8">
              <Globe className="h-12 w-12 mx-auto mb-4 text-white/70" />
              <p className="text-white/70">Belum ada kategori web tersedia</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <Card 
                key={category.id} 
                className="cursor-pointer transition-shadow"
                style={{ background: 'var(--card-transparent)', border: 'none', backdropFilter: 'blur(10px)' }}
                onClick={() => handleCategoryClick(category)}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--card-transparent-hover)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--card-transparent)'}
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-white">
                    <Globe className="h-5 w-5" />
                    {category.name}
                  </CardTitle>
                  <CardDescription className="text-white/70">
                    Klik untuk melihat website dalam kategori ini
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default WebBank;