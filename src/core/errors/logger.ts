export const logger = {
  info: (...args: unknown[]) => console.info("[FIT]", ...args),
  warn: (...args: unknown[]) => console.warn("[FIT]", ...args),
  error: (...args: unknown[]) => console.error("[FIT]", ...args),
};
