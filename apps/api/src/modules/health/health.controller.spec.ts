import { HealthController } from "./health.controller";

describe("HealthController", () => {
  it("returns service status", () => {
    const controller = new HealthController();
    const result = controller.health();
    expect(result.status).toBe("ok");
    expect(result.service).toBe("social-api");
  });
});
