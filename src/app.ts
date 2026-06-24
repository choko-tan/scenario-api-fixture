import Fastify from "fastify";
import { registerEchoRoute } from "./routes/echo.js";

export async function build() {
  const app = Fastify({
    logger: true,
  });

  await registerEchoRoute(app);

  return app;
}