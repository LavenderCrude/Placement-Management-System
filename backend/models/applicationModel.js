const pool = require("../config/db");

async function getStudentRow(userId) {
  const [rows] = await pool.query(
    "SELECT id, blocked FROM students WHERE user_id = ? LIMIT 1",
    [userId]
  );
  return rows[0] || null;
}

async function create(studentId, jobId) {
  const [result] = await pool.query(
    "INSERT INTO applications (student_id, job_id, status) VALUES (?, ?, 'Applied')",
    [studentId, jobId]
  );
  return result.insertId;
}

async function listByStudentUserId(userId) {
  const [rows] = await pool.query(
    `SELECT a.id, a.status, a.applied_at, j.title, j.id AS job_id, c.company_name
     FROM applications a
     INNER JOIN students s ON s.id = a.student_id
     INNER JOIN jobs j ON j.id = a.job_id
     INNER JOIN companies c ON c.id = j.company_id
     WHERE s.user_id = ?
     ORDER BY a.applied_at DESC`,
    [userId]
  );
  return rows;
}

module.exports = { getStudentRow, create, listByStudentUserId };
