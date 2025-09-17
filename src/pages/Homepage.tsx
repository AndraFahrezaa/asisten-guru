import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen } from "lucide-react";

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

        {/* Footer */}
        <div className="relative z-10 py-6" style={{ background: 'var(--gradient-footer)' }}>
          <div className="text-center text-white text-sm">
            <p>© 2024 Asisten Guru. Platform digital untuk pendidik Indonesia.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Homepage;