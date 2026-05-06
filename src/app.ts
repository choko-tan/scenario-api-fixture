import Fastify from "fastify";
import { registerEchoRoutes } from "./routes/echo.ts";

const fastify = Fastify({ logger: true });

await registerEchoRoutes(fastify);

const start = async () => {
  try {
    await fastify.listen({ port: 3000, host: "0.0.0.0" });
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();