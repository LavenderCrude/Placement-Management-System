const pool = require("../config/db");

async function createQueryForUser(userId, message) {
  const [rows] = await pool.query("SELECT id FROM students WHERE user_id = ? LIMIT 1", [userId]);
  const sid = rows[0]?.id;
  if (!sid) return null;
  const [r] = await pool.query("INSERT INTO student_queries (student_id, message) VALUES (?, ?)", [
    sid,
    message,
  ]);
  return r.insertId;
}

async function listQueries() {
  const [rows] = await pool.query(
    `SELECT q.id, q.message, q.status, q.created_at, u.name, u.email, s.branch
     FROM student_queries q
     INNER JOIN students s ON s.id = q.student_id
     INNER JOIN users u ON u.id = s.user_id
     ORDER BY q.created_at DESC`
  );
  return rows;
}

async function updateQueryStatus(queryId, status) {
  const allowed = ["open", "in_progress", "closed"];
  if (!allowed.includes(status)) return null;
  await pool.query("UPDATE student_queries SET status = ? WHERE id = ?", [status, queryId]);
  const [rows] = await pool.query("SELECT id, status FROM student_queries WHERE id = ?", [queryId]);
  return rows[0] || null;
}

module.exports = { createQueryForUser, listQueries, updateQueryStatus };
