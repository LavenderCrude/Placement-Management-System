const express = require("express");
const { auth } = require("../middleware/auth");
const { listMine } = require("../controllers/notificationController");

const router = express.Router();

router.get("/me", auth(["student"]), listMine);

module.exports = router;
