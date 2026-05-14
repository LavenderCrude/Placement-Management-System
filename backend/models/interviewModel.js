const pool = require("../config/db");

async function listUpcomingByStudentUserId(userId) {
  const [rows] = await pool.query(
    `SELECT i.id, i.round_name, i.interview_date, i.slot, c.company_name, j.title AS job_title
     FROM interviews i
     INNER JOIN applications a ON a.id = i.application_id
     INNER JOIN students s ON s.id = a.student_id
     INNER JOIN jobs j ON j.id = a.job_id
     INNER JOIN companies c ON c.id = j.company_id
     WHERE s.user_id = ?
       AND (i.interview_date IS NULL OR i.interview_date >= CURDATE())
     ORDER BY i.interview_date ASC, i.slot ASC`,
    [userId]
  );
  return rows;
}

module.exports = { listUpcomingByStudentUserId };
