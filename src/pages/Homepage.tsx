import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const Homepage = () => {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0" style={{ background: 'var(--gradient-hero)' }}></div>
      
      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Hero Section */}
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="max-w-4xl w-full text-center space-y-12">
            {/* Hero Header */}
            <div className="space-y-6">
              <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
                  Asisten Guru
                </h1>
                <p className="text-xl md:text-2xl text-white/90 font-medium max-w-3xl mx-auto leading-relaxed">
                  Asisten digital untuk mendukung guru lebih mudah, cepat, dan kreatif.
                </p>
              </div>
              
              {/* Placeholder Banner */}
              <div className="mx-auto max-w-2xl h-32 bg-white/10 rounded-lg backdrop-blur-sm border border-white/20 flex items-center justify-center">
                <div className="text-white/60 text-lg font-medium">
                  [Illustration Placeholder]
                </div>
              </div>
            </div>

            {/* Description Card */}
            <Card className="mx-auto max-w-3xl bg-white shadow-2xl border-0">
              <CardContent className="p-8">
                <div className="space-y-4 text-left">
                  <h2 className="text-2xl font-semibold text-foreground mb-4">
                    Selamat datang di Asisten Guru!
                  </h2>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Platform ini membantu guru menemukan Prompt AI dan Web AI terbaik 
                    untuk mendukung proses belajar mengajar. Mulai dari administrasi, 
                    evaluasi, sampai media pembelajaran interaktif — semua ada di sini.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Call to Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Button asChild size="lg" className="w-full sm:w-auto h-12 px-8 text-lg font-semibold rounded-full bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link to="/login">
                  Login
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg" className="w-full sm:w-auto h-12 px-8 text-lg font-semibold rounded-full bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                <Link to="/register">
                  Daftar Akun Baru
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 py-6" style={{ background: 'var(--gradient-footer)' }}>
          <div className="text-center text-white/80 text-sm">
            <p>© 2024 Asisten Guru. Platform digital untuk pendidik Indonesia.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Homepage;