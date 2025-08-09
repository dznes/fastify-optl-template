import { sdk } from "./infra/tracer";
sdk.start();
import { fastify } from "fastify";
import { routes } from "./routes";

export const app = fastify({
  logger: {
    level: "debug",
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
  },
});

app.register(routes);
