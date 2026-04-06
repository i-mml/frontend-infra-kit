import { describe, expect, it } from "vitest";
import { normalizeError } from "@/core/errors/normalize-error";

describe("normalizeError", () => {
  it("returns message for Error instance", () => {
    expect(normalizeError(new Error("Boom"))).toEqual({ message: "Boom" });
  });

  it("normalizes generic object", () => {
    expect(normalizeError({ message: "Bad", status: 400, code: "BAD_REQ" })).toEqual({
      message: "Bad",
      status: 400,
      code: "BAD_REQ",
    });
  });
});
