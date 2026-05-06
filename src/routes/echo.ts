import { FastifyInstance, FastifyRequest, FastifyReply } from "fastify";
import { z } from "zod";

const EchoRequestSchema = z.object({
  message: z.string().min(1).max(200),
});

type EchoRequest = z.infer<typeof EchoRequestSchema>;

interface EchoResponse {
  readonly echoed: string;
  readonly length: number;
}

export async function registerEchoRoute(app: FastifyInstance): Promise<void> {
  app.post<{ Body: EchoRequest }>(
    "/v0/echo",
    async (request: FastifyRequest<{ Body: EchoRequest }>, reply: FastifyReply) => {
      try {
        const parsed = EchoRequestSchema.parse(request.body);

        const response: EchoResponse = {
          echoed: parsed.message,
          length: parsed.message.length,
        };

        return reply.code(200).send(response);
      } catch (error) {
        if (error instanceof z.ZodError) {
          return reply.code(400).send({
            error: "Invalid request",
            details: error.errors,
          });
        }

        throw error;
      }
    }
  );
}