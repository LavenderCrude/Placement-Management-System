const queryModel = require("../models/queryModel");

async function list(_req, res) {
  try {
    const rows = await queryModel.listQueries();
    res.json(rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
}

async function patchStatus(req, res) {
  try {
    const id = Number(req.params.queryId);
    const { status } = req.body;
    if (!id || !status) {
      return res.status(400).json({ message: "queryId and status required" });
    }
    const row = await queryModel.updateQueryStatus(id, status);
    if (!row) {
      return res.status(400).json({ message: "Invalid query or status" });
    }
    res.json(row);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
}

module.exports = { list, patchStatus };
