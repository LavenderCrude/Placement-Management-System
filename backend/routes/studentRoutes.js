const express = require("express");
const { auth } = require("../middleware/auth");
const { upload } = require("../middleware/upload");
const { getMe, patchMe, uploadResume } = require("../controllers/studentController");
const { postMyQuery } = require("../controllers/queryController");

const router = express.Router();

router.get("/me", auth(["student"]), getMe);
router.patch("/me", auth(["student"]), patchMe);
router.post("/me/resume", auth(["student"]), upload.single("resume"), uploadResume);
router.post("/me/query", auth(["student"]), postMyQuery);

module.exports = router;
