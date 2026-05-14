const applicationModel = require("../models/applicationModel");
const jobModel = require("../models/jobModel");

async function apply(req, res) {
  try {
    const jobId = Number(req.body.job_id);
    if (!jobId) {
      return res.status(400).json({ message: "job_id required" });
    }
    const student = await applicationModel.getStudentRow(req.user.id);
    if (!student) {
      return res.status(404).json({ message: "Student profile not found" });
    }
    if (student.blocked) {
      return res.status(403).json({ message: "Your account is blocked from applying" });
    }

    const eligible = await jobModel.eligibleJobsForUser(req.user.id);
    const ok = eligible.some((j) => j.id === jobId);
    if (!ok) {
      return res.status(400).json({ message: "Job is not eligible or does not exist" });
    }

    const applicationId = await applicationModel.create(student.id, jobId);
    res.status(201).json({ id: applicationId, job_id: jobId, status: "Applied" });
  } catch (e) {
    if (e.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ message: "Already applied to this job" });
    }
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
}

async function listMine(req, res) {
  try {
    const rows = await applicationModel.listByStudentUserId(req.user.id);
    res.json(rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
}

module.exports = { apply, listMine };
