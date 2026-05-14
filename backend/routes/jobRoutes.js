const express = require("express");
const { auth } = require("../middleware/auth");
const { listEligible } = require("../controllers/jobController");

const router = express.Router();

router.get("/eligible", auth(["student"]), listEligible);

module.exports = router;
