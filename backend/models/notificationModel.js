const pool = require("../config/db");

async function listByUserId(userId, limit = 50) {
  const [rows] = await pool.query(
    `SELECT id, message, read_at, created_at
     FROM notifications
     WHERE user_id = ?
     ORDER BY created_at DESC
     LIMIT ?`,
    [userId, limit]
  );
  return rows;
}

async function insertForUser(userId, message) {
  const [r] = await pool.query("INSERT INTO notifications (user_id, message) VALUES (?, ?)", [
    userId,
    message,
  ]);
  return r.insertId;
}

module.exports = { listByUserId, insertForUser };
