import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { fastify } from "../src/server.ts";

describe("POST /v0/echo", () => {
  beforeAll(async () => {
    await fastify.ready();
  });

  afterAll(async () => {
    await fastify.close();
  });

  it("returns 200 with echoed message and length for valid input", async () => {
    const response = await fastify.inject({
      method: "POST",
      url: "/v0/echo",
      payload: { message: "hello world" },
    });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({
      echoed: "hello world",
      length: 11,
    });
  });

  it("returns 400 for missing message field", async () => {
    const response = await fastify.inject({
      method: "POST",
      url: "/v0/echo",
      payload: {},
    });

    expect(response.statusCode).toBe(400);
  });

  it("returns 400 for non-string message", async () => {
    const response = await fastify.inject({
      method: "POST",
      url: "/v0/echo",
      payload: { message: 123 },
    });

    expect(response.statusCode).toBe(400);
  });

  it("returns 400 for message exceeding 200 characters", async () => {
    const longMessage = "a".repeat(201);
    const response = await fastify.inject({
      method: "POST",
      url: "/v0/echo",
      payload: { message: longMessage },
    });

    expect(response.statusCode).toBe(400);
  });

  it("accepts message with exactly 200 characters", async () => {
    const messageOf200Chars = "a".repeat(200);
    const response = await fastify.inject({
      method: "POST",
      url: "/v0/echo",
      payload: { message: messageOf200Chars },
    });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({
      echoed: messageOf200Chars,
      length: 200,
    });
  });

  it("returns 400 for empty message string", async () => {
    const response = await fastify.inject({
      method: "POST",
      url: "/v0/echo",
      payload: { message: "" },
    });

    expect(response.statusCode).toBe(400);
  });
});