"use strict";
const request = require("supertest");
const { expect } = require("chai");
const app = require("../src/app");

describe("GET /api/design-tokens", () => {
  it("returns all token categories", async () => {
    const res = await request(app).get("/api/design-tokens");
    expect(res.body).to.have.all.keys("color", "spacing", "typography");
  });
});

describe("GET /api/design-tokens/:category", () => {
  it("returns a single category", async () => {
    const res = await request(app).get("/api/design-tokens/color");
    expect(res.body.primary).to.equal("#2563eb");
  });

  it("404s for an unknown category", async () => {
    const res = await request(app).get("/api/design-tokens/nope");
    expect(res.status).to.equal(404);
  });
});
