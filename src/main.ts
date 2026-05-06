import Fastify from "fastify";
import { echoHandler } from "./handlers/echo.ts";

const app = Fastify();

app.get("/health", async () => {
  return { status: "ok" };
});

app.post<{ Body: { message: string } }>("/v0/echo", echoHandler);

const start = async () => {
  try {
    await app.listen({ port: 3000 });
    console.log("Server listening on port 3000");
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();