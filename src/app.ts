import { sdk } from "./infra/tracer";
sdk.start();
import { fastify } from "fastify";
import { routes } from "./routes";
import { logger } from "./infra/logger";

export const app = fastify({
  logger,
  disableRequestLogging: true, // Disable Fastify's default request logs
});

app.addHook("preHandler", function(req, reply, done) {
  if (req.body) {
    req.log.info(`req body: ${JSON.stringify(req?.body)}`);
  }
  done();
});

app.register(routes);
