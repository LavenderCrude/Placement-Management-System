const express = require("express");
const { auth } = require("../middleware/auth");
const {
  postCompany,
  getCompanies,
  postJob,
  listStudents,
  patchStudent,
} = require("../controllers/tpoController");

const router = express.Router();

router.use(auth(["tpo"]));

router.get("/companies", getCompanies);
router.post("/companies", postCompany);
router.post("/jobs", postJob);
router.get("/students", listStudents);
router.patch("/students/:studentId", patchStudent);

module.exports = router;
