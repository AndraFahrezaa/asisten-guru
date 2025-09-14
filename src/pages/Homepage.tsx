import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const Homepage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted flex items-center justify-center p-4">
      <div className="max-w-4xl w-full text-center space-y-8">
        {/* Logo/Header */}
        <div className="space-y-2">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="text-5xl">📘</span>
            <h1 className="text-4xl md:text-5xl font-bold text-primary">
              Asisten Guru
            </h1>
          </div>
          <p className="text-xl md:text-2xl text-muted-foreground font-medium">
            Asisten digital untuk mendukung guru lebih mudah, cepat, dan kreatif.
          </p>
        </div>

        {/* Description Card */}
        <Card className="mx-auto max-w-3xl">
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
          <Button asChild size="lg" className="w-full sm:w-auto">
            <Link to="/login" className="flex items-center gap-2">
              🔑 Login
            </Link>
          </Button>
          <Button asChild variant="secondary" size="lg" className="w-full sm:w-auto">
            <Link to="/register" className="flex items-center gap-2">
              🆕 Daftar Akun Baru
            </Link>
          </Button>
        </div>

        {/* Footer */}
        <div className="pt-8 text-sm text-muted-foreground">
          <p>© 2024 Asisten Guru. Platform digital untuk pendidik Indonesia.</p>
        </div>
      </div>
    </div>
  );
};

export default Homepage;