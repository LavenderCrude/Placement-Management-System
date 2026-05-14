const { eligibleJobsForUser } = require("../models/jobModel");

async function listEligible(req, res) {
  try {
    if (req.user.role !== "student") {
      return res.status(403).json({ message: "Students only" });
    }
    const jobs = await eligibleJobsForUser(req.user.id);
    res.json(jobs);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
}

module.exports = { listEligible };
