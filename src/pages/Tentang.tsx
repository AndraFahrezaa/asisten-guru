import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Target, Lightbulb, Users } from "lucide-react";

const Tentang = () => {
  const features = [
    {
      icon: BookOpen,
      title: "Bank Prompt AI",
      description: "Koleksi prompt AI terbaik untuk membantu guru dalam berbagai aspek pembelajaran, dari pembuatan soal hingga evaluasi."
    },
    {
      icon: Target,
      title: "Efisiensi Waktu",
      description: "Menghemat waktu guru dalam persiapan mengajar dengan tools AI yang telah teruji dan terpercaya."
    },
    {
      icon: Lightbulb,
      title: "Inovasi Pembelajaran",
      description: "Mendorong kreativitas guru dengan teknologi AI untuk menciptakan metode pembelajaran yang lebih menarik."
    },
    {
      icon: Users,
      title: "Komunitas Guru",
      description: "Platform untuk berbagi pengalaman dan best practice penggunaan AI di dunia pendidikan."
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'var(--gradient-hero)' }}></div>
        <div className="relative z-10 py-20 px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Tentang Asisten Guru
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Platform digital yang dirancang khusus untuk membantu guru Indonesia 
              memanfaatkan teknologi AI dalam proses belajar mengajar.
            </p>
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <section className="py-16 px-4" style={{ background: 'var(--gradient-card)' }}>
        <div className="max-w-4xl mx-auto text-center">
          <Card className="bg-white/10 backdrop-blur border-white/20">
            <CardHeader>
              <CardTitle className="text-3xl text-white mb-4">
                Misi Kami
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg text-white/90 leading-relaxed">
                Memberdayakan guru Indonesia dengan teknologi AI untuk menciptakan 
                pengalaman pembelajaran yang lebih efektif, efisien, dan menyenangkan. 
                Kami percaya bahwa dengan bantuan AI yang tepat, setiap guru dapat 
                memberikan pendidikan berkualitas tinggi kepada siswa-siswanya.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-primary to-secondary">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-12">
            Fitur Utama
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="bg-white/10 backdrop-blur border-white/20 hover:bg-white/15 transition-all">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-3">
                        {feature.title}
                      </h3>
                      <p className="text-white/90 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-16 px-4" style={{ background: 'var(--gradient-footer)' }}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-8">
            Visi Kami
          </h2>
          <p className="text-lg text-white/90 leading-relaxed">
            Menjadi platform terdepan dalam integrasi AI untuk pendidikan di Indonesia, 
            membantu setiap guru menghadapi tantangan era digital dengan percaya diri 
            dan memberikan dampak positif bagi kemajuan pendidikan nasional.
          </p>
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

export default Tentang;