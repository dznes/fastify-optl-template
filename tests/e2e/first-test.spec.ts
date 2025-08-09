// tests/e2e/hello.test.ts
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { app } from "../../src/server"; 

describe("Fastify e2e tests", () => {
  beforeAll(async () => {
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it("GET / (example route) should return 200", async () => {
    const response = await app.inject({
      method: "GET",
      url: "/",
    });

    expect(response.statusCode).toBe(200);
  });
});
