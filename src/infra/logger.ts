import { FastifyBaseLogger, FastifyInstance, FastifyLoggerOptions } from "fastify";
import { PinoLoggerOptions } from "fastify/types/logger";

// Logger config with type-safe serializers
export const logger: PinoLoggerOptions = {
  level: "info",
  serializers: {
    res(res) {
      // res is not the full FastifyReply type
      const reply = res as any;
      return {
        statusCode: reply.statusCode,
        headers:
          typeof reply.getHeaders === "function" ? reply.getHeaders() : {},
      };
    },
    req(req) {
      const request = req as any;
      return {
        method: request.method,
        url: request.url,
        path: request.routeOptions?.url, // optional chaining to avoid undefined errors
        parameters: request.params,
        headers: request.headers,
      };
    },
  },
  transport: {
    targets: [
      {
        target: "pino-pretty",
        level: "error",
        options: {
          name: "dev-terminal",
          colorize: true,
          levelFirst: true,
          include: "level,time",
          translateTime: "yyyy-mm-dd HH:MM:ss Z",
        },
      },
    ],
  },
};
