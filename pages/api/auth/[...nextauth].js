import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import GitHubProvider from "next-auth/providers/github";
import { registerUser, getRole } from "../../../lib/roles";

export default NextAuth({
  providers: [
    // Proveedor 1: Google OAuth
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    // Proveedor 2 (TAREA): GitHub OAuth
    GitHubProvider({
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: "/login", // usamos nuestra página de login personalizada
  },
  callbacks: {
    // Se ejecuta al iniciar sesión: registramos al usuario en data/users.json
    async signIn({ user }) {
      if (user?.email) {
        registerUser({
          email: user.email,
          name: user.name,
          image: user.image,
        });
      }
      return true;
    },
    // Se ejecuta al crear/leer el JWT: guardamos el rol en el token
    async jwt({ token }) {
      if (token?.email) {
        token.role = getRole(token.email);
      }
      return token;
    },
    // Se ejecuta al consultar la sesión: pasamos id y rol al cliente
    async session({ session, token }) {
      session.user.id = token.sub;
      session.user.role = token.role || "user";
      return session;
    },
  },
});
