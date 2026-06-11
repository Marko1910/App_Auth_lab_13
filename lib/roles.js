// Almacén simple de usuarios y roles en un archivo JSON (data/users.json).
// En un proyecto real esto sería una base de datos.
import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "users.json");

function readUsers() {
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
  } catch {
    return {};
  }
}

function writeUsers(users) {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(users, null, 2));
}

// Registra al usuario la primera vez que inicia sesión.
// El primer rol se decide con la variable de entorno ADMIN_EMAILS.
export function registerUser({ email, name, image }) {
  const users = readUsers();
  if (!users[email]) {
    const adminEmails = (process.env.ADMIN_EMAILS || "")
      .split(",")
      .map((e) => e.trim().toLowerCase())
      .filter(Boolean);
    users[email] = {
      name: name || "",
      image: image || "",
      role: adminEmails.includes(email.toLowerCase()) ? "admin" : "user",
    };
    writeUsers(users);
  }
  return users[email];
}

export function getRole(email) {
  const users = readUsers();
  return users[email]?.role || "user";
}

export function getAllUsers() {
  return readUsers();
}

export function setRole(email, role) {
  if (!["admin", "user"].includes(role)) {
    throw new Error("Rol inválido: " + role);
  }
  const users = readUsers();
  if (!users[email]) throw new Error("Usuario no encontrado: " + email);
  users[email].role = role;
  writeUsers(users);
  return users[email];
}
