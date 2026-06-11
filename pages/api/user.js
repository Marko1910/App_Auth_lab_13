import { getSession } from "next-auth/react";

// Devuelve los datos del usuario autenticado (sesión leída desde la cookie)
export default async function handler(req, res) {
  const session = await getSession({ req });

  if (!session) {
    return res.status(401).json({ message: "No autorizado" });
  }

  res.status(200).json({ user: session.user });
}
