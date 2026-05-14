const pool = require("../config/db");

async function createJob({ company_id, title, description, min_cgpa, branch, deadline }) {
  const [r] = await pool.query(
    `INSERT INTO jobs (company_id, title, description, min_cgpa, branch, deadline)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [
      company_id,
      title,
      description || null,
      min_cgpa != null ? Number(min_cgpa) : 0,
      branch || null,
      deadline || null,
    ]
  );
  return r.insertId;
}

module.exports = { createJob };
