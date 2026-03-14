/**
 * Klaviyo MCP Server — registers all OpenAPI operations as MCP tools.
 */
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { TOOLS } from "./generated-tools.js";
import { executeKlaviyoRequest } from "./klaviyo-client.js";
import { z } from "zod";

export function createServer() {
  const server = new McpServer({
    name: "Klaviyo",
    version: "1.0.0",
  });

  for (const tool of TOOLS) {
    // McpServer.tool() expects a ZodRawShape, not a ZodObject.
    const shape =
      tool.inputSchema instanceof z.ZodObject
        ? (tool.inputSchema as z.ZodObject<z.ZodRawShape>).shape
        : {};
    server.tool(
      tool.name,
      tool.description,
      shape,
      async (args: Record<string, unknown>) => {
        const apiKey = process.env.KLAVIYO_API_KEY;
        if (!apiKey) {
          return {
            content: [
              {
                type: "text" as const,
                text: "Error: KLAVIYO_API_KEY environment variable is not set.",
              },
            ],
          };
        }

        try {
          const result = await executeKlaviyoRequest({
            method: tool.method,
            pathTemplate: tool.pathTemplate,
            params: tool.params,
            args,
            apiKey,
            revision: process.env.KLAVIYO_API_REVISION,
          });

          const text =
            typeof result.body === "string"
              ? result.body
              : JSON.stringify(result.body, null, 2);

          return {
            content: [
              {
                type: "text" as const,
                text: `HTTP ${result.status}\n\n${text}`,
              },
            ],
          };
        } catch (err: unknown) {
          const message =
            err instanceof Error ? err.message : String(err);
          return {
            content: [
              { type: "text" as const, text: `Request failed: ${message}` },
            ],
            isError: true,
          };
        }
      }
    );
  }

  return server;
}
