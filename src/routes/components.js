"use strict";
const express = require("express");
const { listComponents, getComponent } = require("../data/components");
const router = express.Router();

router.get("/", (req, res) => {
  res.json({ components: listComponents() });
});

router.get("/:name", (req, res) => {
  const component = getComponent(req.params.name);
  if (!component) return res.status(404).json({ error: "unknown component" });
  res.json(component);
});

module.exports = router;
