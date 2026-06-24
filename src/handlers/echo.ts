import { z } from "zod";
import type { FastifyRequest, FastifyReply } from "fastify";

const EchoRequestSchema = z.object({
  message: z
    .string()
    .min(1, "message must be at least 1 character")
    .max(200, "message must be at most 200 characters"),
});

type EchoRequest = z.infer<typeof EchoRequestSchema>;

interface EchoResponse {
  readonly echoed: string;
  readonly length: number;
}

export async function handleEcho(
  request: FastifyRequest,
  reply: FastifyReply
): Promise<void> {
  const parseResult = EchoRequestSchema.safeParse(request.body);

  if (!parseResult.success) {
    reply.status(400).send({
      error: "Bad Request",
      details: parseResult.error.errors,
    });
    return;
  }

  const { message } = parseResult.data;

  const response: EchoResponse = {
    echoed: message,
    length: message.length,
  };

  reply.status(200).send(response);
}