"use strict";
// Design tokens - the single source of truth both frontends consume
// and are parity-tested against.
const tokens = {
  color: { primary: "#2563eb", danger: "#dc2626", background: "#ffffff" },
  spacing: { sm: "4px", md: "8px", lg: "16px" },
  typography: { fontFamily: "Inter, sans-serif", baseSize: "16px" },
};

const tokensByCategory = new Map(Object.entries(tokens));

function getAllTokens() {
  return tokens;
}

function getCategory(name) {
  return tokensByCategory.get(name);
}

module.exports = { getAllTokens, getCategory };
