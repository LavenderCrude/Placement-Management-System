const pool = require('../config/db');

/** Example: eligible jobs for logged-in student (expects student row linked by user_id) */
async function eligibleJobsForUser(userId) {
  const [students] = await pool.query(
    'SELECT id, branch, cgpa, blocked FROM students WHERE user_id = ? LIMIT 1',
    [userId]
  );
  const s = students[0];
  if (!s) return [];
  if (s.blocked) return [];

  const [jobs] = await pool.query(
    `SELECT j.*, c.company_name
   FROM jobs j
   INNER JOIN companies c ON c.id = j.company_id
   WHERE j.min_cgpa <= ?
     AND (
       j.branch IS NULL OR TRIM(j.branch) = ''
       OR ? IS NULL OR TRIM(?) = ''
       OR j.branch = ?
     )
     AND (j.deadline IS NULL OR j.deadline >= CURDATE())`,
    [s.cgpa, s.branch, s.branch, s.branch]
  );
  return jobs;
}

module.exports = { eligibleJobsForUser };
