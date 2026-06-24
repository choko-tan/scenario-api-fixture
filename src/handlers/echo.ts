import { FastifyRequest, FastifyReply } from "fastify";
import { z } from "zod";

const echoRequestSchema = z.object({
  message: z
    .string()
    .min(1, "message must be at least 1 character")
    .max(200, "message must be at most 200 characters"),
});

type EchoRequest = z.infer<typeof echoRequestSchema>;

export async function handleEcho(
  request: FastifyRequest,
  reply: FastifyReply
): Promise<void> {
  try {
    const body = echoRequestSchema.parse(request.body);
    reply.code(200).send({
      echoed: body.message,
      length: body.message.length,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      reply.code(400).send({
        code: "validation_error",
        message: error.errors[0]?.message || "Validation failed",
      });
      return;
    }
    throw error;
  }
}