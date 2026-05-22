import { describe, it, expect, beforeAll, afterAll } from "vitest";
import Fastify, { FastifyInstance } from "fastify";
import { registerEchoRoutes } from "../../src/routes/echo.ts";

let fastify: FastifyInstance;

beforeAll(async () => {
  fastify = Fastify();
  await registerEchoRoutes(fastify);
  await fastify.ready();
});

afterAll(async () => {
  await fastify.close();
});

describe("POST /v0/echo", () => {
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

  it("returns 400 for non-string message field", async () => {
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
    const maxMessage = "x".repeat(200);
    const response = await fastify.inject({
      method: "POST",
      url: "/v0/echo",
      payload: { message: maxMessage },
    });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({
      echoed: maxMessage,
      length: 200,
    });
  });
});