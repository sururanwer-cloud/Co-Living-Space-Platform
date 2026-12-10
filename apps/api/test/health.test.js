import request from "supertest";
import { describe, expect, it } from "vitest";
import app from "../src/app.js";

describe("API health check", () => {
  it("returns status ok", async () => {
    const res = await request(app).get("/api/health");

    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ok");
    expect(res.body.service).toBe("coliving-api");
  });
});
