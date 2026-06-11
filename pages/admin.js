import { useSession } from "next-auth/react";
import { useEffect, useState, useCallback } from "react";
import Link from "next/link";

// Página restringida: solo usuarios con rol "admin".
// Permite ver todos los usuarios registrados y cambiarles el rol.
export default function AdminPage() {
  const { data: session, status } = useSession();
  const [users, setUsers] = useState({});
  const [mensaje, setMensaje] = useState("");

  const cargarUsuarios = useCallback(async () => {
    const res = await fetch("/api/admin/users");
    if (res.ok) {
      const data = await res.json();
      setUsers(data.users);
    }
  }, []);

  useEffect(() => {
    if (session?.user?.role === "admin") cargarUsuarios();
  }, [session, cargarUsuarios]);

  if (status === "loading") {
    return <p style={{ textAlign: "center", marginTop: 100 }}>Cargando...</p>;
  }

  // Validación de rol (TAREA): solo los admin pueden ver esta página
  if (!session || session.user.role !== "admin") {
    return (
      <p style={{ textAlign: "center", marginTop: 100 }}>
        Acceso denegado. Debes ser administrador.
      </p>
    );
  }

  async function cambiarRol(email, role) {
    setMensaje("");
    const res = await fetch("/api/admin/users", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, role }),
    });
    const data = await res.json();
    setMensaje(res.ok ? `✅ ${data.message}: ${email} → ${role}` : `❌ ${data.message}`);
    cargarUsuarios();
  }

  return (
    <div style={{ maxWidth: 700, margin: "50px auto", fontFamily: "system-ui, sans-serif" }}>
      <h1>Panel de Administración</h1>
      <p>
        Sesión: {session.user.email} (<strong>{session.user.role}</strong>) ·{" "}
        <Link href="/dashboard">Volver al dashboard</Link>
      </p>

      {mensaje && <p>{mensaje}</p>}

      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 20 }}>
        <thead>
          <tr style={{ background: "#f0f0f0", textAlign: "left" }}>
            <th style={celda}>Usuario</th>
            <th style={celda}>Email</th>
            <th style={celda}>Rol</th>
            <th style={celda}>Cambiar rol</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(users).map(([email, u]) => (
            <tr key={email}>
              <td style={celda}>{u.name || "—"}</td>
              <td style={celda}>{email}</td>
              <td style={celda}>
                <strong style={{ color: u.role === "admin" ? "#c0392b" : "#2980b9" }}>
                  {u.role}
                </strong>
              </td>
              <td style={celda}>
                <select
                  value={u.role}
                  onChange={(e) => cambiarRol(email, e.target.value)}
                >
                  <option value="user">user</option>
                  <option value="admin">admin</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {Object.keys(users).length === 0 && (
        <p style={{ color: "#666" }}>Aún no hay usuarios registrados.</p>
      )}
    </div>
  );
}

const celda = { border: "1px solid #ddd", padding: "8px 12px" };
