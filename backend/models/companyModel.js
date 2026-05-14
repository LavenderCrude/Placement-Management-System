const pool = require("../config/db");

async function create({ company_name, hr_name, email }) {
  const [r] = await pool.query(
    "INSERT INTO companies (company_name, hr_name, email) VALUES (?, ?, ?)",
    [company_name, hr_name || null, email || null]
  );
  return r.insertId;
}

async function listAll() {
  const [rows] = await pool.query("SELECT * FROM companies ORDER BY company_name ASC");
  return rows;
}

module.exports = { create, listAll };
