import { FastifyInstance, FastifyRequest, FastifyReply } from "fastify";
import { z } from "zod";

const echoRequestSchema = z.object({
  message: z
    .string("Missing or non-string message field")
    .min(1, "Message must not be empty")
    .max(200, "Message must not exceed 200 characters"),
});

type EchoRequest = z.infer<typeof echoRequestSchema>;

interface EchoResponse {
  readonly echoed: string;
  readonly length: number;
}

async function echoHandler(
  request: FastifyRequest<{ Body: unknown }>,
  reply: FastifyReply
): Promise<EchoResponse> {
  const parseResult = echoRequestSchema.safeParse(request.body);

  if (!parseResult.success) {
    reply.code(400);
    throw new Error("Invalid request");
  }

  const { message } = parseResult.data;

  return {
    echoed: message,
    length: message.length,
  };
}

export async function registerEchoRoutes(
  fastify: FastifyInstance
): Promise<void> {
  fastify.post<{ Body: EchoRequest }>(
    "/v0/echo",
    async (request, reply) => echoHandler(request, reply)
  );
}