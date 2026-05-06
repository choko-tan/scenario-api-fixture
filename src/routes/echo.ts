import { FastifyInstance } from "fastify";
import { handleEcho } from "../handlers/echo.ts";

export async function registerEchoRoutes(
  fastify: FastifyInstance
): Promise<void> {
  fastify.post("/v0/echo", handleEcho);
}