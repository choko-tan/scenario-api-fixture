import Fastify from "fastify";
import { echoHandler } from "./routes/echo.ts";

const fastify = Fastify({
  logger: true,
});

fastify.post<{ Body: unknown }>("/v0/echo", echoHandler);

export async function start(port: number = 3000): Promise<void> {
  await fastify.listen({ port, host: "0.0.0.0" });
}

export { fastify };