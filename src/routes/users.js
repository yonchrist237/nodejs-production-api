"use strict";

const express = require("express");
const router = express.Router();

const db = new Map();   // in-memory store - swap for Postgres/DynamoDB in production

router.get("/", (req, res) => {
  res.json({ users: [...db.values()] });
});

router.get("/:id", (req, res) => {
  const user = db.get(req.params.id);
  if (!user) return res.status(404).json({ error: "user_not_found" });
  res.json(user);
});

router.post("/", (req, res) => {
  const { name, email } = req.body || {};
  if (!name || !email) {
    return res.status(400).json({ error: "name and email are required" });
  }
  const id = String(db.size + 1);
  const user = { id, name, email, created_at: new Date().toISOString() };
  db.set(id, user);
  res.status(201).json(user);
});

router.delete("/:id", (req, res) => {
  if (!db.delete(req.params.id)) {
    return res.status(404).json({ error: "user_not_found" });
  }
  res.status(204).end();
});

module.exports = router;
