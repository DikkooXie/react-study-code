export function isUndefined(obj: unknown): obj is undefined {
  return obj === undefined;
}

export function isFunction(obj: unknown): obj is (...args: unknown[]) => unknown {
  return typeof obj === "function";
}