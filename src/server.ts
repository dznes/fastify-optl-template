import { env } from "./env";
import { app } from './app'

app
  .listen({ port: env.PORT })
  .then(() => {
    app.log.info(`HTTP Server running in port ${env.PORT}`);
    console.info('TESTE PRA VER SE CONTABILIZA')
  })
  .catch(() => {
    app.log.error("Failed to start HTTP Server");
  });
