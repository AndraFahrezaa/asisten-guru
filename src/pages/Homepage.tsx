import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { BookOpen, Clock, ExternalLink } from "lucide-react";

const Homepage = () => {
  // Sample data for slider
  const sliderData = [
    {
      id: 1,
      title: "Otomatisasi Penilaian",
      description: "AI membantu guru menghemat waktu dengan sistem penilaian otomatis yang akurat dan konsisten.",
      image: "/api/placeholder/400/300"
    },
    {
      id: 2,
      title: "Personalisasi Pembelajaran",
      description: "Ciptakan materi pembelajaran yang disesuaikan dengan kebutuhan individu setiap siswa.",
      image: "/api/placeholder/400/300"
    },
    {
      id: 3,
      title: "Analisis Data Siswa",
      description: "Dapatkan insight mendalam tentang progress dan kebutuhan belajar siswa melalui analisis AI.",
      image: "/api/placeholder/400/300"
    }
  ];

  // Sample articles data
  const articlesData = [
    {
      id: 1,
      title: "Cara Menggunakan ChatGPT untuk Membuat Soal Ujian",
      summary: "Panduan lengkap menggunakan AI untuk membuat soal ujian yang berkualitas dengan berbagai tingkat kesulitan.",
      readTime: "5 menit"
    },
    {
      id: 2,
      title: "AI Tools Terbaik untuk Manajemen Kelas Digital",
      summary: "Eksplorasi berbagai tools AI yang dapat membantu guru mengelola kelas digital dengan lebih efektif.",
      readTime: "7 menit"
    },
    {
      id: 3,
      title: "Membuat Media Pembelajaran Interaktif dengan AI",
      summary: "Tutorial step-by-step menggunakan AI untuk menciptakan media pembelajaran yang menarik dan interaktif.",
      readTime: "10 menit"
    }
  ];

  // Sample news data
  const newsData = [
    {
      id: 1,
      title: "Kemendikbud Luncurkan Program AI untuk Pendidikan 2024",
      date: "15 Desember 2024",
      summary: "Inisiatif baru pemerintah untuk mengintegrasikan AI dalam sistem pendidikan nasional."
    },
    {
      id: 2,
      title: "OpenAI Rilis ChatGPT Edu Khusus untuk Sektor Pendidikan",
      date: "10 Desember 2024",
      summary: "Platform AI khusus pendidikan dengan fitur keamanan dan kontrol konten yang ditingkatkan."
    },
    {
      id: 3,
      title: "Penelitian: AI Tingkatkan Efektivitas Pembelajaran hingga 40%",
      date: "5 Desember 2024",
      summary: "Studi terbaru menunjukkan dampak positif penggunaan AI dalam proses belajar mengajar."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'var(--gradient-hero)' }}></div>
        <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
          <div className="max-w-4xl w-full text-center space-y-12">
            {/* Hero Header */}
            <div className="space-y-6">
              <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 flex items-center justify-center gap-4">
                <BookOpen className="w-16 h-16 md:w-20 md:h-20" />
                Asisten Guru
                <BookOpen className="w-16 h-16 md:w-20 md:h-20" />
              </h1>
              <p className="text-xl md:text-2xl text-white/90 font-light max-w-3xl mx-auto leading-relaxed">
                Asisten digital untuk mendukung guru lebih mudah, cepat, dan kreatif.
              </p>
            </div>

            {/* Description Card */}
            <div 
              className="mx-auto max-w-3xl rounded-2xl shadow-2xl p-8"
              style={{ background: 'var(--gradient-card)' }}
            >
              <div className="space-y-4 text-center">
                <h2 className="text-2xl font-semibold text-white mb-4">
                  Selamat datang di Asisten Guru!
                </h2>
                <p className="text-lg text-white/90 leading-relaxed">
                  Platform ini membantu guru menemukan Prompt AI dan Web AI terbaik 
                  untuk mendukung proses belajar mengajar. Mulai dari administrasi, 
                  evaluasi, sampai media pembelajaran interaktif — semua ada di sini.
                </p>
              </div>
            </div>

            {/* Call to Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Button 
                asChild 
                size="lg" 
                className="w-full sm:w-auto h-12 px-8 text-lg font-semibold rounded-full text-white border-0 transition-all duration-300 hover:opacity-90"
                style={{ 
                  backgroundColor: 'var(--button-purple)',
                }}
              >
                <Link to="/login">
                  Login
                </Link>
              </Button>
              <Button 
                asChild 
                size="lg" 
                className="w-full sm:w-auto h-12 px-8 text-lg font-semibold rounded-full text-white border-0 transition-all duration-300 hover:opacity-90"
                style={{ 
                  backgroundColor: 'var(--button-blue)',
                }}
              >
                <Link to="/register">
                  Daftar Akun Baru
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* AI Benefits Slider Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-primary to-secondary">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-12">
            Manfaat AI untuk Guru Modern
          </h2>
          
          <Carousel className="w-full">
            <CarouselContent>
              {sliderData.map((slide) => (
                <CarouselItem key={slide.id} className="md:basis-1/2 lg:basis-1/3">
                  <Card className="mx-2 bg-white/10 backdrop-blur border-white/20">
                    <CardContent className="p-6">
                      <div className="aspect-video bg-white/20 rounded-lg mb-4 flex items-center justify-center">
                        <BookOpen className="w-16 h-16 text-white/80" />
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-3">
                        {slide.title}
                      </h3>
                      <p className="text-white/90 leading-relaxed">
                        {slide.description}
                      </p>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="text-white border-white/30 hover:bg-white/20" />
            <CarouselNext className="text-white border-white/30 hover:bg-white/20" />
          </Carousel>
        </div>
      </section>

      {/* Articles Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-foreground text-center mb-12">
            Artikel Tentang AI untuk Guru
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articlesData.map((article) => (
              <Card key={article.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg leading-tight">
                    {article.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {article.summary}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      {article.readTime}
                    </div>
                    
                    <Button 
                      size="sm" 
                      className="bg-primary hover:bg-primary/90 text-primary-foreground"
                    >
                      Baca Selengkapnya
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="py-16 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-foreground text-center mb-12">
            Berita & Hot News
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {newsData.map((news) => (
              <Card key={news.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="text-sm text-muted-foreground mb-3 flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {news.date}
                  </div>
                  
                  <h3 className="text-lg font-semibold mb-3 leading-tight">
                    {news.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {news.summary}
                  </p>
                  
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="w-full flex items-center gap-2"
                  >
                    Lihat Berita
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8" style={{ background: 'var(--gradient-footer)' }}>
        <div className="text-center text-white text-sm">
          <p>© 2024 Asisten Guru. Platform digital untuk pendidik Indonesia.</p>
        </div>
      </footer>
    </div>
  );
};

export default Homepage;