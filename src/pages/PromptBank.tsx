import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, FileText, Copy } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface PromptCategory {
  id: string;
  name: string;
}

interface Prompt {
  id: string;
  title: string;
  content: string;
  category_id: string;
  created_at: string;
}

const PromptBank = () => {
  const [categories, setCategories] = useState<PromptCategory[]>([]);
  const [prompts, setPrompts] = useState<Prompt[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<PromptCategory | null>(null);
  const [loading, setLoading] = useState(true);
  const [promptsLoading, setPromptsLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const { data, error } = await supabase
        .from('prompt_categories')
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

  const fetchPrompts = async (categoryId: string) => {
    setPromptsLoading(true);
    try {
      const { data, error } = await supabase
        .from('prompts')
        .select('*')
        .eq('category_id', categoryId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setPrompts(data || []);
    } catch (error) {
      console.error('Error fetching prompts:', error);
    } finally {
      setPromptsLoading(false);
    }
  };

  const handleCategoryClick = (category: PromptCategory) => {
    setSelectedCategory(category);
    fetchPrompts(category.id);
  };

  const handleBackToCategories = () => {
    setSelectedCategory(null);
    setPrompts([]);
  };

  const handleCopyPrompt = async (content: string) => {
    try {
      await navigator.clipboard.writeText(content);
      toast({
        title: "Prompt berhasil disalin!",
        description: "Prompt telah disalin ke clipboard Anda.",
        duration: 2000,
      });
    } catch (error) {
      toast({
        title: "Gagal menyalin prompt",
        description: "Terjadi kesalahan saat menyalin prompt.",
        variant: "destructive",
        duration: 2000,
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen" style={{ background: 'var(--gradient-hero)' }}>
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-6 text-white">Bank Prompt AI</h1>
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
            <h1 className="text-3xl font-bold text-white">Prompts - {selectedCategory.name}</h1>
          </div>

        {promptsLoading ? (
            <div className="grid gap-4">
              {[...Array(3)].map((_, i) => (
                <Card key={i} style={{ background: 'var(--card-transparent)', border: 'none', backdropFilter: 'blur(10px)' }}>
                  <CardHeader>
                    <Skeleton className="h-5 w-48" />
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-4 w-full mb-2" />
                    <Skeleton className="h-4 w-3/4" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : prompts.length === 0 ? (
            <Card style={{ background: 'var(--card-transparent)', border: 'none', backdropFilter: 'blur(10px)' }}>
              <CardContent className="text-center py-8">
                <FileText className="h-12 w-12 mx-auto mb-4 text-white/70" />
                <p className="text-white/70">Belum ada prompt dalam kategori ini</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {prompts.map((prompt) => (
                <Card 
                  key={prompt.id} 
                  className="transition-shadow"
                  style={{ background: 'var(--card-transparent)', border: 'none', backdropFilter: 'blur(10px)' }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--card-transparent-hover)'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--card-transparent)'}
                >
                  <CardHeader>
                    <CardTitle className="text-lg text-white">{prompt.title || 'Untitled Prompt'}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-white/80 whitespace-pre-wrap break-words mb-4">{prompt.content}</p>
                    <Button
                      size="sm"
                      onClick={() => handleCopyPrompt(prompt.content)}
                      className="text-white border-white/30 inline-flex items-center gap-2"
                      style={{ backgroundColor: 'var(--card-transparent)', backdropFilter: 'blur(10px)' }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--card-transparent-hover)'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--card-transparent)'}
                    >
                      <Copy className="h-4 w-4" />
                      Salin Prompt
                    </Button>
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
        <h1 className="text-3xl font-bold mb-6 text-white">Bank Prompt AI</h1>
        <p className="text-white/80 mb-8">Pilih kategori untuk melihat daftar prompt AI</p>
        
        {categories.length === 0 ? (
          <Card style={{ background: 'var(--card-transparent)', border: 'none', backdropFilter: 'blur(10px)' }}>
            <CardContent className="text-center py-8">
              <FileText className="h-12 w-12 mx-auto mb-4 text-white/70" />
              <p className="text-white/70">Belum ada kategori prompt tersedia</p>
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
                    <FileText className="h-5 w-5" />
                    {category.name}
                  </CardTitle>
                  <CardDescription className="text-white/70">
                    Klik untuk melihat prompt dalam kategori ini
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

export default PromptBank;