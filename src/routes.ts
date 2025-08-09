import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";

export function routes(app: FastifyInstance) {
  app.post("/", async (request: FastifyRequest, reply: FastifyReply) => {
    request.log.info("Home page logger");
    reply.log.info("ok");
    return reply.status(200).send("ok");
  });
  app.get("/error", async (request: FastifyRequest, reply: FastifyReply) => {
    request.log.error("Error page logger");
    throw new Error("ERROR BY DZNES")
    return reply.status(500).send();
  });
}
