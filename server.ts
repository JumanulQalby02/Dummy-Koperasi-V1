import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("koperasi.db");

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    password TEXT,
    name TEXT,
    role TEXT, -- 'admin', 'cashier', 'member'
    unit TEXT, -- 'wilco', 'waserda', 'kopikilo', or NULL
    balance REAL DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    member_id INTEGER,
    cashier_id INTEGER,
    amount REAL,
    unit TEXT,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(member_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS config (
    key TEXT PRIMARY KEY,
    value TEXT
  );
`);

// Seed initial admin if not exists
const adminExists = db.prepare("SELECT * FROM users WHERE username = ?").get("admin");
if (!adminExists) {
  db.prepare("INSERT INTO users (username, password, name, role) VALUES (?, ?, ?, ?)").run(
    "admin",
    "admin123",
    "Administrator",
    "admin"
  );
  
  // Seed some cashiers
  db.prepare("INSERT INTO users (username, password, name, role, unit) VALUES (?, ?, ?, ?, ?)").run(
    "cashier_wilco", "wilco123", "Kasir Wilco", "cashier", "wilco"
  );
  db.prepare("INSERT INTO users (username, password, name, role, unit) VALUES (?, ?, ?, ?, ?)").run(
    "cashier_waserda", "waserda123", "Kasir Waserda", "cashier", "waserda"
  );
  db.prepare("INSERT INTO users (username, password, name, role, unit) VALUES (?, ?, ?, ?, ?)").run(
    "cashier_kopikilo", "kopikilo123", "Kasir Kopikilo", "cashier", "kopikilo"
  );

  // Seed a sample member
  db.prepare("INSERT INTO users (username, password, name, role) VALUES (?, ?, ?, ?)").run(
    "member1", "member123", "Budi Santoso", "member"
  );
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // API Routes
  app.post("/api/login", (req, res) => {
    const { username, password } = req.body;
    const user = db.prepare("SELECT id, username, name, role, unit FROM users WHERE username = ? AND password = ?").get(username, password);
    if (user) {
      res.json({ success: true, user });
    } else {
      res.status(401).json({ success: false, message: "Invalid credentials" });
    }
  });

  app.get("/api/members", (req, res) => {
    const members = db.prepare("SELECT id, name, username FROM users WHERE role = 'member'").all();
    res.json(members);
  });

  app.post("/api/transactions", (req, res) => {
    const { member_id, cashier_id, amount, unit } = req.body;
    db.prepare("INSERT INTO transactions (member_id, cashier_id, amount, unit) VALUES (?, ?, ?, ?)").run(
      member_id, cashier_id, amount, unit
    );
    res.json({ success: true });
  });

  app.get("/api/member/:id/stats", (req, res) => {
    const id = req.params.id;
    const transactions = db.prepare("SELECT * FROM transactions WHERE member_id = ? ORDER BY timestamp DESC").all(id);
    const totalSpent = db.prepare("SELECT SUM(amount) as total FROM transactions WHERE member_id = ?").get(id).total || 0;
    res.json({ transactions, totalSpent });
  });

  app.get("/api/admin/stats", (req, res) => {
    const totalMembers = db.prepare("SELECT COUNT(*) as count FROM users WHERE role = 'member'").get().count;
    const totalTransactions = db.prepare("SELECT SUM(amount) as total FROM transactions").get().total || 0;
    const unitStats = db.prepare("SELECT unit, SUM(amount) as total FROM transactions GROUP BY unit").all();
    res.json({ totalMembers, totalTransactions, unitStats });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  const PORT = 3000;
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
