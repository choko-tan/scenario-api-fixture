import { FastifyRequest, FastifyReply } from "fastify";
import { z } from "zod";

const echoRequestSchema = z.object({
  message: z
    .string({
      required_error: "message is required",
      invalid_type_error: "message must be a string",
    })
    .min(1, "message must be at least 1 character")
    .max(200, "message must be at most 200 characters"),
});

type EchoRequest = z.infer<typeof echoRequestSchema>;

interface EchoResponse {
  readonly echoed: string;
  readonly length: number;
}

export async function echoHandler(
  request: FastifyRequest,
  reply: FastifyReply,
): Promise<void> {
  const parseResult = echoRequestSchema.safeParse(request.body);

  if (!parseResult.success) {
    reply.code(400).send({
      error: "Validation failed",
      details: parseResult.error.errors,
    });
    return;
  }

  const { message } = parseResult.data;
  const response: EchoResponse = {
    echoed: message,
    length: message.length,
  };

  reply.code(200).send(response);
}