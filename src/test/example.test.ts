import { describe, it, expect } from "vitest";
import { orderStatusOptions } from "../types";

describe("example", () => {
  it("should pass", () => {
    expect(true).toBe(true);
  });
});

describe("admin order status options", () => {
  it("includes the four requested order statuses", () => {
    expect(orderStatusOptions.map(({ label }) => label)).toEqual([
      "New",
      "Out for Delivery",
      "Delivered",
      "Cancelled",
    ]);
  });
});
