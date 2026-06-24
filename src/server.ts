import Fastify from "fastify";
import { handleEcho } from "./handlers/echo.ts";

const server = Fastify({
  logger: true,
});

// Register the echo endpoint
server.post<{ Body: { message: string } }>("/v0/echo", handleEcho);

export async function start(port: number = 3000): Promise<void> {
  await server.listen({ port, host: "0.0.0.0" });
}

export async function stop(): Promise<void> {
  await server.close();
}

export default server;