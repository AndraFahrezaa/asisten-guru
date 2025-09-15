import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';

const Register = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { signUp, user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  // Redirect authenticated users to dashboard
  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await signUp(email, password);
    
    if (error) {
      toast({
        title: "Register Gagal",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Register Berhasil",
        description: "Akun berhasil dibuat! Silakan login.",
      });
      navigate('/login');
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ background: 'var(--gradient-hero)' }}>
      <Card className="w-full max-w-md" style={{ background: 'var(--card-transparent)', border: 'none', backdropFilter: 'blur(10px)' }}>
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-white">Register Akun Baru</CardTitle>
          <CardDescription className="text-white/80">
            Buat akun baru untuk mengakses Asisten Guru
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Masukkan email Anda"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Masukkan password Anda"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
              />
            </div>
            <Button 
              type="submit" 
              className="w-full text-white"
              style={{ backgroundColor: 'var(--button-purple)' }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--button-purple-hover)'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--button-purple)'}
              disabled={loading}
            >
              {loading ? 'Loading...' : 'Register'}
            </Button>
          </form>
          <div className="mt-4 text-center">
            <p className="text-sm text-white/80">
              Sudah punya akun?{' '}
              <Link to="/login" className="text-white hover:underline font-medium">
                Login di sini
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Register;