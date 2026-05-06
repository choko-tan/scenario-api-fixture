import { FastifyRequest, FastifyReply } from "fastify";
import { z } from "zod";

const echoRequestSchema = z.object({
  message: z.string().min(1).max(200),
});

type EchoRequest = z.infer<typeof echoRequestSchema>;

interface EchoResponse {
  readonly echoed: string;
  readonly length: number;
}

export async function echoHandler(
  request: FastifyRequest<{ Body: unknown }>,
  reply: FastifyReply
): Promise<void> {
  const parseResult = echoRequestSchema.safeParse(request.body);

  if (!parseResult.success) {
    reply.status(400).send({
      error: "Invalid request",
      details: parseResult.error.format(),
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