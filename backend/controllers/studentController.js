const studentModel = require("../models/studentModel");

async function getMe(req, res) {
  try {
    const row = await studentModel.getByUserId(req.user.id);
    if (!row) {
      return res.status(404).json({ message: "Student profile not found" });
    }
    const profile_completion_percent = studentModel.profileCompletionPercent(row);
    res.json({ ...row, profile_completion_percent });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
}

async function patchMe(req, res) {
  try {
    const updated = await studentModel.updateByUserId(req.user.id, req.body);
    if (!updated) {
      return res.status(404).json({ message: "Student profile not found" });
    }
    const profile_completion_percent = studentModel.profileCompletionPercent(updated);
    res.json({ ...updated, profile_completion_percent });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
}

async function uploadResume(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Resume file required (field name: resume)" });
    }
    const publicPath = `/uploads/${req.file.filename}`;
    const updated = await studentModel.setResumePath(req.user.id, publicPath);
    const profile_completion_percent = studentModel.profileCompletionPercent(updated);
    res.json({ resume_path: publicPath, profile_completion_percent, student: updated });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
}

module.exports = { getMe, patchMe, uploadResume };
