const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const pool = require("../config/db");

async function register({ name, email, password, role }) {
  const allowed = ["student", "tpo", "hr", "coordinator"];
  const r = allowed.includes(role) ? role : "student";
  const hash = await bcrypt.hash(password, 10);
  const [result] = await pool.query(
    "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
    [name, email, hash, r]
  );
  const userId = result.insertId;
  if (r === "student") {
    await pool.query(
      "INSERT INTO students (user_id, branch, cgpa, skills, projects) VALUES (?, NULL, 0, '', '')",
      [userId]
    );
  }
  return { id: userId, name, email, role: r };
}

async function login({ email, password }) {
  const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);
  const user = rows[0];
  if (!user) return null;
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return null;
  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
  );
  return {
    token,
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
  };
}

module.exports = { register, login };
