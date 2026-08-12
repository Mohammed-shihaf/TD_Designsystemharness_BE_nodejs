"use strict";
// Registry of shared design-system components both frontends must
// implement identically - what the parity test checks against.
const components = [
  { name: "Button", tokensUsed: ["color.primary", "spacing.md"] },
  { name: "Card", tokensUsed: ["color.background", "spacing.lg"] },
  { name: "Alert", tokensUsed: ["color.danger", "spacing.sm"] },
];

function listComponents() {
  return components;
}

function getComponent(name) {
  return components.find((c) => c.name.toLowerCase() === name.toLowerCase());
}

module.exports = { listComponents, getComponent };
