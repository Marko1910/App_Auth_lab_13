// Next.js 16 renombró "middleware.js" a "proxy.js" (middleware quedó obsoleto).
// withAuth redirige a /login si el usuario no está autenticado.
import { withAuth } from "next-auth/middleware";

export default withAuth({
  pages: {
    signIn: "/login",
  },
});

// Solo protegemos las rutas privadas (no /login ni los assets estáticos)
export const config = {
  matcher: ["/dashboard/:path*", "/admin/:path*"],
};
