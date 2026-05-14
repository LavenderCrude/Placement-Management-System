const studentModel = require("../models/studentModel");

async function listResumes(_req, res) {
  try {
    const rows = await studentModel.listResumes();
    res.json(rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
}

module.exports = { listResumes };
