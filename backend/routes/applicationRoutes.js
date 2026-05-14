const express = require("express");
const { auth } = require("../middleware/auth");
const { apply, listMine } = require("../controllers/applicationController");

const router = express.Router();

router.post("/", auth(["student"]), apply);
router.get("/me", auth(["student"]), listMine);

module.exports = router;
