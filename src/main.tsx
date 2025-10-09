import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { supabase } from "@/integrations/supabase/client";

// Function to check and redirect based on auth status
const checkAuthAndRedirect = (session: any) => {
  const currentPath = window.location.pathname;
  
  if (session) {
    // User is logged in - redirect to dashboard if not already there
    if (currentPath === '/' || currentPath === '/login' || currentPath === '/register' || currentPath === '/tentang') {
      window.location.href = '/dashboard/';
      return false; // Don't render app, we're redirecting
    }
  } else {
    // User is not logged in - redirect to homepage if trying to access dashboard
    if (currentPath.startsWith('/dashboard')) {
      window.location.href = '/';
      return false; // Don't render app, we're redirecting
    }
  }
  return true; // OK to render app
};

// Initial auth check on page load
supabase.auth.getSession().then(({ data: { session } }) => {
  const shouldRender = checkAuthAndRedirect(session);
  
  if (shouldRender) {
    // Render the app
    createRoot(document.getElementById("root")!).render(<App />);
    
    // Listen for auth state changes
    supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_IN') {
        // User just logged in - redirect to dashboard
        window.location.href = '/dashboard/';
      } else if (event === 'SIGNED_OUT') {
        // User just logged out - redirect to homepage
        window.location.href = '/';
      }
    });
  }
});
