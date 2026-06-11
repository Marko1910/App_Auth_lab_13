import "@/styles/globals.css";
import { SessionProvider } from "next-auth/react";

// SessionProvider permite usar useSession() en cualquier página
export default function App({ Component, pageProps: { session, ...pageProps } }) {
  return (
    <SessionProvider session={session}>
      <Component {...pageProps} />
    </SessionProvider>
  );
}
