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
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Bank Web AI</h1>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <Card key={i}>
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
    );
  }

  if (selectedCategory) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="outline" size="sm" onClick={handleBackToCategories}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Kembali ke Kategori
          </Button>
          <h1 className="text-3xl font-bold">Websites - {selectedCategory.name}</h1>
        </div>

        {websLoading ? (
          <div className="grid gap-4">
            {[...Array(3)].map((_, i) => (
              <Card key={i}>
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
          <Card>
            <CardContent className="text-center py-8">
              <Globe className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">Belum ada website dalam kategori ini</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {webs.map((web) => (
              <Card key={web.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">{web.title || 'Untitled Website'}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{web.description}</p>
                  {web.url && (
                    <a
                      href={formatUrl(web.url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-primary hover:underline"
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
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Bank Web AI</h1>
      <p className="text-muted-foreground mb-8">Pilih kategori untuk melihat daftar website AI</p>
      
      {categories.length === 0 ? (
        <Card>
          <CardContent className="text-center py-8">
            <Globe className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground">Belum ada kategori web tersedia</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Card 
              key={category.id} 
              className="cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => handleCategoryClick(category)}
            >
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  {category.name}
                </CardTitle>
                <CardDescription>
                  Klik untuk melihat website dalam kategori ini
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default WebBank;