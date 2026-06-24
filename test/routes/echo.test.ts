import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { build } from "../../src/app.js";
import type { FastifyInstance } from "fastify";

describe("POST /v0/echo", () => {
  let app: FastifyInstance;

  beforeAll(async () => {
    app = await build();
  });

  afterAll(async () => {
    await app.close();
  });

  it("returns 200 with echoed message and length for valid input", async () => {
    const response = await app.inject({
      method: "POST",
      url: "/v0/echo",
      payload: {
        message: "Hello, World!",
      },
    });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({
      echoed: "Hello, World!",
      length: 13,
    });
  });

  it("returns 400 when message is missing", async () => {
    const response = await app.inject({
      method: "POST",
      url: "/v0/echo",
      payload: {},
    });

    expect(response.statusCode).toBe(400);
  });

  it("returns 400 when message is not a string", async () => {
    const response = await app.inject({
      method: "POST",
      url: "/v0/echo",
      payload: {
        message: 123,
      },
    });

    expect(response.statusCode).toBe(400);
  });

  it("returns 400 when message exceeds 200 characters", async () => {
    const longMessage = "a".repeat(201);

    const response = await app.inject({
      method: "POST",
      url: "/v0/echo",
      payload: {
        message: longMessage,
      },
    });

    expect(response.statusCode).toBe(400);
  });

  it("accepts message at exactly 200 characters", async () => {
    const maxMessage = "a".repeat(200);

    const response = await app.inject({
      method: "POST",
      url: "/v0/echo",
      payload: {
        message: maxMessage,
      },
    });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({
      echoed: maxMessage,
      length: 200,
    });
  });

  it("returns 400 when message is empty string", async () => {
    const response = await app.inject({
      method: "POST",
      url: "/v0/echo",
      payload: {
        message: "",
      },
    });

    expect(response.statusCode).toBe(400);
  });
});