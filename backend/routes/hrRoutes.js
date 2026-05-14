const express = require("express");
const { auth } = require("../middleware/auth");
const { listResumes } = require("../controllers/hrController");

const router = express.Router();

router.use(auth(["hr"]));
router.get("/resumes", listResumes);

module.exports = router;
