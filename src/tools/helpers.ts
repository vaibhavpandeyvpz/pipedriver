import type { CallToolResult } from "@modelcontextprotocol/sdk/types.js";

export function success(result: unknown): CallToolResult {
  return {
    content: [
      {
        type: "text" as const,
        text: JSON.stringify(result, null, 2),
      },
    ],
  };
}

export function error(message: string, detail?: unknown): CallToolResult {
  const text =
    detail != null ? `${message}\n${JSON.stringify(detail, null, 2)}` : message;
  return {
    content: [{ type: "text" as const, text }],
    isError: true,
  };
}

export async function runTool<T>(
  fn: () => Promise<T>,
): Promise<CallToolResult> {
  try {
    const result = await fn();
    return success(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    const detail =
      err && typeof err === "object" && "response" in err
        ? (err as { response?: { data?: unknown } }).response?.data
        : undefined;
    return error(message, detail);
  }
}
