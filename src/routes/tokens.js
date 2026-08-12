"use strict";
const express = require("express");
const { getAllTokens, getCategory } = require("../data/tokens");
const router = express.Router();

router.get("/", (req, res) => {
  res.json(getAllTokens());
});

router.get("/:category", (req, res) => {
  const category = getCategory(req.params.category);
  if (!category) return res.status(404).json({ error: "unknown token category" });
  res.json(category);
});

module.exports = router;
