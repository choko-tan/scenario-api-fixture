import { describe, it, expect, beforeEach, afterEach } from "vitest";
import Fastify, { FastifyInstance } from "fastify";
import { echoHandler } from "../src/handlers/echo.ts";

describe("POST /v0/echo", () => {
  let app: FastifyInstance;

  beforeEach(async () => {
    app = Fastify();
    app.post<{ Body: { message: string } }>("/v0/echo", echoHandler);
  });

  afterEach(async () => {
    await app.close();
  });

  it("returns 200 with echoed message and length for valid input", async () => {
    const response = await app.inject({
      method: "POST",
      url: "/v0/echo",
      payload: { message: "hello" },
    });

    expect(response.statusCode).toBe(200);
    const body = JSON.parse(response.body);
    expect(body).toEqual({
      echoed: "hello",
      length: 5,
    });
  });

  it("returns 400 when message is missing", async () => {
    const response = await app.inject({
      method: "POST",
      url: "/v0/echo",
      payload: {},
    });

    expect(response.statusCode).toBe(400);
    const body = JSON.parse(response.body);
    expect(body.error).toBe("Validation failed");
  });

  it("returns 400 when message is not a string", async () => {
    const response = await app.inject({
      method: "POST",
      url: "/v0/echo",
      payload: { message: 123 },
    });

    expect(response.statusCode).toBe(400);
    const body = JSON.parse(response.body);
    expect(body.error).toBe("Validation failed");
  });

  it("returns 400 when message exceeds 200 characters", async () => {
    const longMessage = "a".repeat(201);
    const response = await app.inject({
      method: "POST",
      url: "/v0/echo",
      payload: { message: longMessage },
    });

    expect(response.statusCode).toBe(400);
    const body = JSON.parse(response.body);
    expect(body.error).toBe("Validation failed");
  });

  it("returns 200 with correct length for a 200 character message", async () => {
    const messageAt200 = "x".repeat(200);
    const response = await app.inject({
      method: "POST",
      url: "/v0/echo",
      payload: { message: messageAt200 },
    });

    expect(response.statusCode).toBe(200);
    const body = JSON.parse(response.body);
    expect(body).toEqual({
      echoed: messageAt200,
      length: 200,
    });
  });

  it("returns 200 with correct length for a 1 character message", async () => {
    const response = await app.inject({
      method: "POST",
      url: "/v0/echo",
      payload: { message: "a" },
    });

    expect(response.statusCode).toBe(200);
    const body = JSON.parse(response.body);
    expect(body).toEqual({
      echoed: "a",
      length: 1,
    });
  });
});