"use strict";
const request = require("supertest");
const { expect } = require("chai");
const app = require("../src/app");

describe("GET /api/components", () => {
  it("lists the shared component registry", async () => {
    const res = await request(app).get("/api/components");
    expect(res.body.components).to.have.lengthOf(3);
  });
});

describe("GET /api/components/:name", () => {
  it("returns a single component's token usage", async () => {
    const res = await request(app).get("/api/components/Button");
    expect(res.body.tokensUsed).to.include("color.primary");
  });

  it("404s for an unknown component", async () => {
    const res = await request(app).get("/api/components/nope");
    expect(res.status).to.equal(404);
  });
});
