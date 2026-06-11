import { getSession } from "next-auth/react";
import { getAllUsers, setRole } from "../../../lib/roles";

// API solo para administradores:
//  GET  -> lista todos los usuarios registrados con su rol
//  PUT  -> cambia el rol de un usuario ({ email, role })
export default async function handler(req, res) {
  const session = await getSession({ req });

  if (!session) {
    return res.status(401).json({ message: "No autorizado" });
  }
  if (session.user.role !== "admin") {
    return res.status(403).json({ message: "Solo administradores" });
  }

  if (req.method === "GET") {
    return res.status(200).json({ users: getAllUsers() });
  }

  if (req.method === "PUT") {
    const { email, role } = req.body || {};
    if (!email || !role) {
      return res.status(400).json({ message: "Faltan campos: email y role" });
    }
    // Un admin no puede quitarse el rol a sí mismo (evita quedarse sin admins)
    if (email === session.user.email && role !== "admin") {
      return res.status(400).json({ message: "No puedes quitarte tu propio rol de admin" });
    }
    try {
      const user = setRole(email, role);
      return res.status(200).json({ message: "Rol actualizado", email, user });
    } catch (e) {
      return res.status(400).json({ message: e.message });
    }
  }

  res.setHeader("Allow", ["GET", "PUT"]);
  return res.status(405).json({ message: "Método no permitido" });
}
