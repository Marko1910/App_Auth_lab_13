import { useSession, signOut } from "next-auth/react";
import Link from "next/link";

// Página protegida: solo visible con sesión activa
export default function Dashboard() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <p style={{ textAlign: "center", marginTop: 100 }}>Cargando...</p>;
  }

  if (!session) {
    return (
      <p style={{ textAlign: "center", marginTop: 100 }}>
        No tienes acceso. <Link href="/login">Inicia sesión</Link>.
      </p>
    );
  }

  return (
    <div style={{ textAlign: "center", marginTop: 50, fontFamily: "system-ui, sans-serif" }}>
      <h1>Bienvenido, {session.user.name}</h1>
      <p>Email: {session.user.email}</p>
      <p>
        Rol:{" "}
        <strong style={{ color: session.user.role === "admin" ? "#c0392b" : "#2980b9" }}>
          {session.user.role}
        </strong>
      </p>
      {session.user.image && (
        <img
          src={session.user.image}
          alt="Foto de perfil"
          width={100}
          style={{ borderRadius: "50%" }}
        />
      )}
      <br />
      <br />
      {session.user.role === "admin" && (
        <p>
          <Link href="/admin">Ir al Panel de Administración →</Link>
        </p>
      )}
      <button
        onClick={() => signOut({ callbackUrl: "/login" })}
        style={{ padding: "10px 24px", cursor: "pointer" }}
      >
        Cerrar Sesión
      </button>
    </div>
  );
}
