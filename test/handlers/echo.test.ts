import { describe, it, before, after } from "vitest";
import assert from "node:assert/strict";
import Fastify from "fastify";
import { handleEcho } from "../../src/handlers/echo.ts";

describe("Echo Handler", () => {
  let app: ReturnType<typeof Fastify>;

  before(async () => {
    app = Fastify();
    app.post("/v0/echo", handleEcho);
    await app.ready();
  });

  after(async () => {
    await app.close();
  });

  it("should return 200 with echoed message and length for valid input", async () => {
    const response = await app.inject({
      method: "POST",
      url: "/v0/echo",
      payload: { message: "hello world" },
    });

    assert.equal(response.statusCode, 200);
    const body = JSON.parse(response.payload);
    assert.equal(body.echoed, "hello world");
    assert.equal(body.length, 11);
  });

  it("should return 400 for missing message field", async () => {
    const response = await app.inject({
      method: "POST",
      url: "/v0/echo",
      payload: {},
    });

    assert.equal(response.statusCode, 400);
    const body = JSON.parse(response.payload);
    assert.equal(body.error, "Bad Request");
  });

  it("should return 400 for non-string message", async () => {
    const response = await app.inject({
      method: "POST",
      url: "/v0/echo",
      payload: { message: 123 },
    });

    assert.equal(response.statusCode, 400);
    const body = JSON.parse(response.payload);
    assert.equal(body.error, "Bad Request");
  });

  it("should return 400 for message exceeding 200 characters", async () => {
    const longMessage = "a".repeat(201);
    const response = await app.inject({
      method: "POST",
      url: "/v0/echo",
      payload: { message: longMessage },
    });

    assert.equal(response.statusCode, 400);
    const body = JSON.parse(response.payload);
    assert.equal(body.error, "Bad Request");
  });

  it("should return 200 for message exactly at 200 character limit", async () => {
    const maxMessage = "a".repeat(200);
    const response = await app.inject({
      method: "POST",
      url: "/v0/echo",
      payload: { message: maxMessage },
    });

    assert.equal(response.statusCode, 200);
    const body = JSON.parse(response.payload);
    assert.equal(body.echoed, maxMessage);
    assert.equal(body.length, 200);
  });

  it("should return 200 for single character message", async () => {
    const response = await app.inject({
      method: "POST",
      url: "/v0/echo",
      payload: { message: "a" },
    });

    assert.equal(response.statusCode, 200);
    const body = JSON.parse(response.payload);
    assert.equal(body.echoed, "a");
    assert.equal(body.length, 1);
  });

  it("should return 400 for empty string message", async () => {
    const response = await app.inject({
      method: "POST",
      url: "/v0/echo",
      payload: { message: "" },
    });

    assert.equal(response.statusCode, 400);
    const body = JSON.parse(response.payload);
    assert.equal(body.error, "Bad Request");
  });
});