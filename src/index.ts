import Fastify from "fastify";

const app = Fastify({ logger: false });

app.get("/v0/greet", async () => {
  return { message: "Hello" };
});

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

const port = Number(process.env["PORT"] ?? 3000);
await app.listen({ port, host: "0.0.0.0" });
console.log(`listening on ${port}`);
