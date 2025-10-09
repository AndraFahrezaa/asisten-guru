import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { supabase } from "@/integrations/supabase/client";

// 🔹 Fungsi pengecekan login
const checkAuthAndRedirect = (session: any) => {
  const currentPath = window.location.pathname;

  if (session) {
    // User login
    if (
      currentPath === "/" ||
      currentPath === "/login" ||
      currentPath === "/register" ||
      currentPath === "/tentang"
    ) {
      window.location.href = "/dashboard/";
      return false; // stop render, sedang redirect
    }
  } else {
    // User belum login
    if (currentPath.startsWith("/dashboard")) {
      window.location.href = "/";
      return false;
    }
  }

  return true; // aman untuk render app
};

// 🔹 Cek session saat halaman dimuat
supabase.auth.getSession().then(({ data: { session } }) => {
  const shouldRender = checkAuthAndRedirect(session);

  if (shouldRender) {
    // Render app hanya jika tidak redirect
    createRoot(document.getElementById("root")!).render(<App />);
  }

  // 🔹 Pantau perubahan login/logout
  supabase.auth.onAuthStateChange((event, session) => {
    if (event === "SIGNED_IN") {
      window.location.href = "/dashboard/";
    } else if (event === "SIGNED_OUT") {
      window.location.href = "/";
    }
  });
});
