import { env } from "./env";
import { app } from './app'

app
  .listen({ port: env.PORT })
  .then(() => {
    console.log(`HTTP Server running in port ${env.PORT}`);
  })
  .catch(() => {
    app.log.error("Failed to start HTTP Server");
  });
