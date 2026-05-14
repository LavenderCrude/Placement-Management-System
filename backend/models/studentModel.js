const pool = require("../config/db");

function profileCompletionPercent(row) {
  if (!row) return 0;
  const checks = [
    row.branch && String(row.branch).trim(),
    Number(row.cgpa) > 0,
    row.skills && String(row.skills).trim(),
    row.projects && String(row.projects).trim(),
    row.resume_path && String(row.resume_path).trim(),
  ];
  return checks.filter(Boolean).length * 20;
}

async function getByUserId(userId) {
  const [rows] = await pool.query(
    `SELECT s.*, u.name, u.email
     FROM students s
     INNER JOIN users u ON u.id = s.user_id
     WHERE s.user_id = ?`,
    [userId]
  );
  return rows[0] || null;
}

async function updateByUserId(userId, body) {
  const cur = await getByUserId(userId);
  if (!cur) return null;
  const branch = body.branch !== undefined ? body.branch : cur.branch;
  const cgpa = body.cgpa !== undefined ? Number(body.cgpa) : cur.cgpa;
  const skills = body.skills !== undefined ? body.skills : cur.skills;
  const projects = body.projects !== undefined ? body.projects : cur.projects;
  await pool.query(
    "UPDATE students SET branch = ?, cgpa = ?, skills = ?, projects = ? WHERE user_id = ?",
    [branch, cgpa, skills, projects, userId]
  );
  return getByUserId(userId);
}

async function setResumePath(userId, resumePath) {
  await pool.query("UPDATE students SET resume_path = ? WHERE user_id = ?", [resumePath, userId]);
  return getByUserId(userId);
}

async function listAllForTpo() {
  const [rows] = await pool.query(
    `SELECT s.id, s.user_id, s.branch, s.cgpa, s.verified, s.blocked, u.name, u.email
     FROM students s
     INNER JOIN users u ON u.id = s.user_id
     ORDER BY s.id DESC`
  );
  return rows;
}

async function setVerifiedBlocked(studentId, { verified, blocked }) {
  const fields = [];
  const vals = [];
  if (verified !== undefined) {
    fields.push("verified = ?");
    vals.push(verified ? 1 : 0);
  }
  if (blocked !== undefined) {
    fields.push("blocked = ?");
    vals.push(blocked ? 1 : 0);
  }
  if (!fields.length) return null;
  vals.push(studentId);
  await pool.query(`UPDATE students SET ${fields.join(", ")} WHERE id = ?`, vals);
  const [rows] = await pool.query(
    `SELECT s.id, s.verified, s.blocked FROM students s WHERE s.id = ?`,
    [studentId]
  );
  return rows[0] || null;
}

async function listResumes() {
  const [rows] = await pool.query(
    `SELECT s.id, u.name, u.email, s.branch, s.resume_path
     FROM students s
     INNER JOIN users u ON u.id = s.user_id
     WHERE s.resume_path IS NOT NULL AND TRIM(s.resume_path) <> ''`
  );
  return rows;
}

module.exports = {
  getByUserId,
  updateByUserId,
  setResumePath,
  profileCompletionPercent,
  listAllForTpo,
  setVerifiedBlocked,
  listResumes,
};
