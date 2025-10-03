import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselApi } from "@/components/ui/carousel";
import { BookOpen, ExternalLink } from "lucide-react";
import { useEffect, useState } from "react";
import Autoplay from "embla-carousel-autoplay";

const Homepage = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;

    setCurrent(api.selectedScrollSnap());

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  // Sample data for slider
  const sliderData = [
    {
      id: 1,
      title: "Otomatisasi Penilaian",
      description: "AI membantu guru menghemat waktu dengan sistem penilaian otomatis yang akurat dan konsisten.",
      image: "https://img.freepik.com/premium-vector/artificial-intelligence-vector-illustration-featuring-digital-brain-technology-engineering-with-programmer-analyzing-data-scientific_2175-30846.jpg"
    },
    {
      id: 2,
      title: "Personalisasi Pembelajaran",
      description: "Ciptakan materi pembelajaran yang disesuaikan dengan kebutuhan individu setiap siswa.",
      image: "https://i.ibb.co.com/yn5RNZLn/7578078.jpg"
    },
    {
      id: 3,
      title: "Analisis Data Siswa",
      description: "Dapatkan insight mendalam tentang progress dan kebutuhan belajar siswa melalui analisis AI.",
      image: "https://i.ibb.co.com/bgpxHZX1/Multitasking-1.jpg"
    }
  ];

  // Static articles data
  const articlesData = [
    {
      id: 1,
      title: "AI Sebagai Asisten Pribadi Guru di Kelas",
      content: "Artificial Intelligence (AI) kini dapat berperan sebagai asisten pribadi guru di kelas. Dengan bantuan AI, guru dapat mengelola jadwal, menyiapkan materi pelajaran, hingga memberikan rekomendasi sumber belajar tambahan.",
      image: "https://img.freepik.com/free-vector/teacher-concept-illustration_114360-1636.jpg"
    },
    {
      id: 2,
      title: "AI untuk Memberikan Feedback Otomatis kepada Siswa",
      content: "AI mampu memberikan umpan balik otomatis terhadap tugas atau latihan siswa. Sistem berbasis AI bisa langsung memberikan penilaian, menjelaskan jawaban yang benar, serta memberikan saran perbaikan.",
      image: "https://img.freepik.com/premium-vector/aienhanced-curriculum-development-abstract-concept-vector-illustration_107173-94574.jpg"
    },
    {
      id: 3,
      title: "Cara AI Membantu Menyusun Soal Ujian",
      content: "Guru sering membutuhkan waktu lama untuk menyusun soal ujian. Dengan AI, soal dapat dibuat secara otomatis sesuai tingkat kesulitan, topik, atau kurikulum yang dipilih.",
      image: "https://img.freepik.com/free-vector/quiz-time-neon-sign_52683-46980.jpg"
    },
    {
      id: 4,
      title: "Menggunakan AI untuk Menganalisis Gaya Belajar Siswa",
      content: "AI bisa menganalisis pola belajar siswa berdasarkan data aktivitas mereka. Dengan analisis ini, guru bisa memberikan metode pengajaran yang sesuai sehingga hasil belajar lebih maksimal.",
      image: "https://img.freepik.com/free-vector/data-analysis-concept_114360-921.jpg"
    },
    {
      id: 5,
      title: "Pemanfaatan AI untuk Membuat RPP Lebih Cepat",
      content: "AI dapat membantu menyusun RPP dengan cepat berdasarkan kompetensi dasar, indikator pencapaian, dan tujuan pembelajaran yang diinput.",
      image: "https://img.freepik.com/free-vector/project-planning-concept-illustration_114360-1572.jpg"
    }
  ];

  // News data
  const newsData = [
    {
      id: 1,
      title: "AI dalam Pendidikan: Revolusi Pembelajaran Menuju Masa Depan yang Lebih Cerdas",
      summary: "Ketua Pusat Artificial Intelligence Institut Teknologi Bandung (ITB), Nugraha Priya Utama, S.T., M.A., Ph.D., mengatakan bahwa peran AI dalam pendidikan untuk personalized pengalaman belajar, meningkatkan efisiensi, meningkatkan aksesibilitas, serta...",
      url: "https://itb.ac.id/berita/ai-dalam-pendidikan-revolusi-pembelajaran-menuju-masa-depan-yang-lebih-cerdas/61183"
    },
    {
      id: 2,
      title: "10 Aplikasi Kecerdasan Buatan (AI) Gratis yang Mempermudah Guru dalam Membuat Media Pembelajaran",
      summary: "Di era teknologi informasi yang terus berkembang, pendidikan telah menjadi salah satu sektor yang paling terpengaruh. Salah satu inovasi terbesar yang memengaruhi dunia pendidikan adalah penggunaan kecerdasan buatan (AI) untuk membuat media pembelajaran yang lebih menarik dan...",
      url: "https://guruinovatif.id/artikel/10-aplikasi-kecerdasan-buatan-ai-gratis-yang-mempermudah-guru-dalam-membuat-media-pembelajaran"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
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
          </div>
        </div>
      </div>

      {/* AI Benefits Slider Section */}
      <section className="py-16 px-4" style={{ background: 'var(--gradient-card)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-12">
            Manfaat AI untuk Guru Modern
          </h2>
          
          <Carousel 
            className="w-full"
            setApi={setApi}
            plugins={[
              Autoplay({
                delay: 4000,
              }),
            ]}
            opts={{
              align: "start",
              loop: true,
            }}
          >
            <CarouselContent>
              {sliderData.map((slide) => (
                <CarouselItem key={slide.id} className="md:basis-1/2 lg:basis-1/3">
                  <Card className="mx-2 bg-white/10 backdrop-blur border-white/20 shadow-lg rounded-xl overflow-hidden">
                    <CardContent className="p-0">
                      <div className="w-full aspect-video overflow-hidden">
                        <img 
                          src={slide.image} 
                          alt={slide.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-6">
                        <h3 className="text-xl font-semibold text-white mb-3">
                          {slide.title}
                        </h3>
                        <p className="text-white/90 leading-relaxed">
                          {slide.description}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>

          {/* Dot Navigation */}
          <div className="flex justify-center gap-2 mt-6">
            {sliderData.map((_, index) => (
              <button
                key={index}
                onClick={() => api?.scrollTo(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  current === index ? "bg-blue-500 w-8" : "bg-gray-400"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Articles Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-primary to-secondary">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-12">
            Artikel Tentang AI untuk Guru
          </h2>
          
          <div className="space-y-8">
            {articlesData.map((article, index) => (
              <Card key={article.id} className="bg-white/10 backdrop-blur border-white/20 shadow-lg rounded-xl overflow-hidden">
                <CardContent className="p-0">
                  <div className={`grid md:grid-cols-2 gap-0 ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                    {/* Image */}
                    <div className={`${index % 2 === 1 ? 'md:order-2' : 'md:order-1'}`}>
                      <div className="w-full aspect-square">
                        <img 
                          src={article.image} 
                          alt={article.title}
                          className="w-full h-full object-contain bg-white/5"
                        />
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className={`p-8 flex flex-col justify-center ${index % 2 === 1 ? 'md:order-1' : 'md:order-2'}`}>
                      <h3 className="text-2xl font-bold text-white mb-4">
                        {article.title}
                      </h3>
                      <p className="text-white/90 leading-relaxed text-lg">
                        {article.content}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="py-16 px-4" style={{ background: 'var(--gradient-footer)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-12">
            Berita & Hot News
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {newsData.map((news) => (
              <Card key={news.id} className="bg-white/10 backdrop-blur border-white/20 hover:bg-white/15 transition-all shadow-lg rounded-xl">
                <CardContent className="p-6 flex flex-col h-full">
                  <h3 className="text-xl font-semibold mb-4 leading-tight text-white">
                    {news.title}
                  </h3>
                  
                  <p className="text-white/90 mb-6 leading-relaxed flex-grow">
                    {news.summary}
                  </p>
                  
                  <div className="flex justify-center">
                    <Button 
                      asChild
                      className="bg-blue-600 hover:bg-blue-700 text-white px-8"
                    >
                      <a href={news.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                        Baca Selengkapnya
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </Button>
                  </div>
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