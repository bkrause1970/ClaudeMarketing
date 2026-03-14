/**
 * Lightweight HTTP client that dispatches MCP tool calls to the Klaviyo API.
 */

const BASE_URL = "https://a.klaviyo.com";
const DEFAULT_REVISION = "2026-01-15";

export interface KlaviyoRequestOptions {
  method: string;
  pathTemplate: string;
  params: Array<{ name: string; in: string; required: boolean }>;
  args: Record<string, unknown>;
  apiKey: string;
  revision?: string;
}

/**
 * Execute a single Klaviyo API request and return the parsed response.
 */
export async function executeKlaviyoRequest(
  opts: KlaviyoRequestOptions
): Promise<{ status: number; body: unknown }> {
  const { method, pathTemplate, params, args, apiKey, revision } = opts;

  // Build URL — substitute path params
  let path = pathTemplate;
  for (const p of params) {
    if (p.in === "path") {
      const value = args[p.name];
      if (value !== undefined) {
        path = path.replace(`{${p.name}}`, encodeURIComponent(String(value)));
      }
    }
  }

  // Build query string
  const query = new URLSearchParams();
  for (const p of params) {
    if (p.in === "query") {
      const value = args[p.name];
      if (value !== undefined) {
        if (Array.isArray(value)) {
          for (const v of value) {
            query.append(p.name, String(v));
          }
        } else {
          query.set(p.name, String(value));
        }
      }
    }
  }

  const qs = query.toString();
  const url = `${BASE_URL}${path}${qs ? `?${qs}` : ""}`;

  // Headers
  const headers: Record<string, string> = {
    Authorization: `Klaviyo-API-Key ${apiKey}`,
    revision: revision || DEFAULT_REVISION,
    Accept: "application/vnd.api+json",
  };

  // Body
  let body: string | undefined;
  if (args.body !== undefined && ["POST", "PUT", "PATCH"].includes(method)) {
    headers["Content-Type"] = "application/vnd.api+json";
    body = JSON.stringify(args.body);
  }

  const resp = await fetch(url, { method, headers, body });

  let responseBody: unknown;
  const contentType = resp.headers.get("content-type") || "";
  if (contentType.includes("json")) {
    responseBody = await resp.json();
  } else {
    const text = await resp.text();
    responseBody = text || null;
  }

  return { status: resp.status, body: responseBody };
}
