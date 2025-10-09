import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { supabase } from "@/integrations/supabase/client";

// Check authentication status on page load
supabase.auth.getSession().then(({ data: { session } }) => {
  const currentPath = window.location.pathname;
  
  if (session) {
    // User is logged in
    if (!currentPath.startsWith('/dashboard')) {
      window.location.href = '/dashboard/';
    }
  } else {
    // User is not logged in
    if (currentPath.startsWith('/dashboard')) {
      window.location.href = '/';
    }
  }
  
  // Render the app after auth check
  createRoot(document.getElementById("root")!).render(<App />);
});
