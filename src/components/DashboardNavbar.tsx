import { Home, FileText, Globe, LogOut } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

const menuItems = [
  { title: "Home", url: "/dashboard", icon: Home },
  { title: "Prompt AI", url: "/dashboard/prompt-bank", icon: FileText },
  { title: "Web AI", url: "/dashboard/web-bank", icon: Globe },
];

export function DashboardNavbar() {
  const navigate = useNavigate();
  const { signOut } = useAuth();
  const { toast } = useToast();

  const handleLogout = async () => {
    try {
      await signOut();
      toast({
        title: "Logout Berhasil",
        description: "Anda telah keluar dari sistem.",
      });
      navigate('/login');
    } catch (error) {
      toast({
        title: "Logout Gagal",
        description: "Terjadi kesalahan saat logout.",
        variant: "destructive",
      });
    }
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-primary">Asisten Guru</span>
          </div>
          
          <div className="flex items-center gap-8">
            {menuItems.map((item) => (
              <NavLink
                key={item.title}
                to={item.url}
                end
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
                    isActive
                      ? "text-primary font-bold"
                      : "text-gray-600 hover:text-blue-600 font-medium"
                  }`
                }
              >
                <item.icon className="h-5 w-5" />
                <span>{item.title}</span>
              </NavLink>
            ))}
          </div>

          <Button
            onClick={handleLogout}
            variant="ghost"
            size="sm"
            className="flex items-center gap-2 text-gray-600 hover:text-red-600"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>
      </div>
    </nav>
  );
}
