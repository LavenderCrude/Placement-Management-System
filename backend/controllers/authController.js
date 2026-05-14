const { register, login } = require("../models/userModel");

async function signup(req, res) {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "name, email, password required" });
    }
    const user = await register({ name, email, password, role });
    res.status(201).json(user);
  } catch (e) {
    if (e.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ message: "Email already registered" });
    }
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
}

async function signin(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "email and password required" });
    }
    const result = await login({ email, password });
    if (!result) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    res.json(result);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error" });
  }
}

module.exports = { signup, signin };
