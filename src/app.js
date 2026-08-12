"use strict";
const express = require("express");
const tokensRouter = require("./routes/tokens");
const componentsRouter = require("./routes/components");

const app = express();
app.use(express.json());

// Design-System Cross-Framework Test Harness: single source of truth
// for both design tokens and the component registry that documents
// which tokens each shared component must use.
app.use("/api/design-tokens", tokensRouter);
app.use("/api/components", componentsRouter);
app.get("/health", (req, res) => res.json({ status: "ok" }));

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`designsystemharness-backend-nodejs listening on ${port}`));
}
module.exports = app;
