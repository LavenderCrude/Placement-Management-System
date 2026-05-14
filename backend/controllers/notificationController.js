const notificationModel = require("../models/notificationModel");

async function listMine(req, res) {
  try {
    const rows = await notificationModel.listByUserId(req.user.id);
    res.json(rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
}

module.exports = { listMine };
