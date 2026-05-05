import { describe, it, expect, beforeAll, afterAll } from "vitest";
import Fastify from "fastify";

function buildApp() {
  const app = Fastify({ logger: false });

  app.get("/v0/greet", async () => ({ message: "Hello" }));

  app.get<{ Querystring: { a?: string; b?: string } }>("/v0/sum", async (req) => {
    const a = Number(req.query.a ?? 0);
    const b = Number(req.query.b ?? 0);
    return { result: a + b };
  });

  app.get<{ Querystring: { a?: string; b?: string } }>("/v0/product", async (req) => {
    const a = Number(req.query.a ?? 0);
    const b = Number(req.query.b ?? 0);
    return { result: a * b };
  });

  return app;
}

describe("scenario-api-fixture", () => {
  const app = buildApp();

  beforeAll(async () => { await app.ready(); });
  afterAll(async () => { await app.close(); });

  it("GET /v0/greet → { message: 'Hello' }", async () => {
    const res = await app.inject({ method: "GET", url: "/v0/greet" });
    expect(res.statusCode).toBe(200);
    expect(JSON.parse(res.payload)).toEqual({ message: "Hello" });
  });

  it("GET /v0/sum?a=3&b=4 → { result: 7 }", async () => {
    const res = await app.inject({ method: "GET", url: "/v0/sum?a=3&b=4" });
    expect(res.statusCode).toBe(200);
    expect(JSON.parse(res.payload)).toEqual({ result: 7 });
  });

  it("GET /v0/sum defaults to 0", async () => {
    const res = await app.inject({ method: "GET", url: "/v0/sum" });
    expect(res.statusCode).toBe(200);
    expect(JSON.parse(res.payload)).toEqual({ result: 0 });
  });

  it("GET /v0/product?a=3&b=4 → { result: 12 }", async () => {
    const res = await app.inject({ method: "GET", url: "/v0/product?a=3&b=4" });
    expect(res.statusCode).toBe(200);
    expect(JSON.parse(res.payload)).toEqual({ result: 12 });
  });

  it("GET /v0/product defaults to 0", async () => {
    const res = await app.inject({ method: "GET", url: "/v0/product" });
    expect(res.statusCode).toBe(200);
    expect(JSON.parse(res.payload)).toEqual({ result: 0 });
  });
});
