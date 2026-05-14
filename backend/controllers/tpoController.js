const companyModel = require("../models/companyModel");
const jobCreate = require("../models/tpoJobModel");
const studentModel = require("../models/studentModel");

async function postCompany(req, res) {
  try {
    const { company_name, hr_name, email } = req.body;
    if (!company_name) {
      return res.status(400).json({ message: "company_name required" });
    }
    const id = await companyModel.create({ company_name, hr_name, email });
    res.status(201).json({ id, company_name });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
}

async function getCompanies(_req, res) {
  try {
    const rows = await companyModel.listAll();
    res.json(rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
}

async function postJob(req, res) {
  try {
    const { company_id, title, description, min_cgpa, branch, deadline } = req.body;
    if (!company_id || !title) {
      return res.status(400).json({ message: "company_id and title required" });
    }
    const id = await jobCreate.createJob({
      company_id,
      title,
      description,
      min_cgpa,
      branch,
      deadline,
    });
    res.status(201).json({ id });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
}

async function listStudents(_req, res) {
  try {
    const rows = await studentModel.listAllForTpo();
    res.json(rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
}

async function patchStudent(req, res) {
  try {
    const studentId = Number(req.params.studentId);
    if (!studentId) {
      return res.status(400).json({ message: "Invalid student id" });
    }
    const { verified, blocked } = req.body;
    const row = await studentModel.setVerifiedBlocked(studentId, { verified, blocked });
    if (!row) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json(row);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
}

module.exports = { postCompany, getCompanies, postJob, listStudents, patchStudent };
