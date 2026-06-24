import { describe, it, expect, beforeAll, afterAll } from "vitest";
import Fastify, { FastifyInstance } from "fastify";
import { registerEchoRoutes } from "../src/routes/echo.ts";

describe("POST /v0/echo", () => {
  let fastify: FastifyInstance;

  beforeAll(async () => {
    fastify = Fastify();
    await registerEchoRoutes(fastify);
  });

  afterAll(async () => {
    await fastify.close();
  });

  it("happy path: echoes message and returns length", async () => {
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

  it("missing field: returns 400 validation error", async () => {
    const response = await fastify.inject({
      method: "POST",
      url: "/v0/echo",
      payload: {},
    });

    expect(response.statusCode).toBe(400);
    const body = response.json();
    expect(body.code).toBe("validation_error");
    expect(body.message).toBeDefined();
  });

  it("oversize: message exceeds 200 chars", async () => {
    const oversizedMessage = "x".repeat(201);
    const response = await fastify.inject({
      method: "POST",
      url: "/v0/echo",
      payload: { message: oversizedMessage },
    });

    expect(response.statusCode).toBe(400);
    const body = response.json();
    expect(body.code).toBe("validation_error");
    expect(body.message).toContain("200");
  });
});