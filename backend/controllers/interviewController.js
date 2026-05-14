const interviewModel = require("../models/interviewModel");

async function listMine(req, res) {
  try {
    const rows = await interviewModel.listUpcomingByStudentUserId(req.user.id);
    res.json(rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
}

module.exports = { listMine };
