const queryModel = require("../models/queryModel");

async function postMyQuery(req, res) {
  try {
    const { message } = req.body;
    if (!message || !String(message).trim()) {
      return res.status(400).json({ message: "message required" });
    }
    const id = await queryModel.createQueryForUser(req.user.id, message.trim());
    if (!id) {
      return res.status(404).json({ message: "Student profile not found" });
    }
    res.status(201).json({ id });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
}

module.exports = { postMyQuery };
