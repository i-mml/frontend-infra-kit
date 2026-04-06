import type { NormalizedError } from "@/core/errors/types";

export function normalizeError(error: unknown): NormalizedError {
  if (error instanceof Error) {
    return { message: error.message };
  }

  if (typeof error === "object" && error !== null) {
    const maybeError = error as Record<string, unknown>;
    return {
      message: typeof maybeError.message === "string" ? maybeError.message : "Unexpected error",
      status: typeof maybeError.status === "number" ? maybeError.status : undefined,
      code: typeof maybeError.code === "string" ? maybeError.code : undefined,
    };
  }

  return { message: "Unexpected error" };
}
