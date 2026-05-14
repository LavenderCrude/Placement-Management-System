const express = require("express");
const { auth } = require("../middleware/auth");
const { list, patchStatus } = require("../controllers/coordinatorController");

const router = express.Router();

router.use(auth(["coordinator"]));
router.get("/queries", list);
router.patch("/queries/:queryId", patchStatus);

module.exports = router;
