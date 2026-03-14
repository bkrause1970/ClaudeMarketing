// @ts-expect-error — @vercel/mcp-adapter does not ship type declarations
import { createMcpHandler } from "@vercel/mcp-adapter";
import { createServer } from "../src/server.js";

const server = createServer();

const handler = createMcpHandler(server);

export { handler as GET, handler as POST, handler as DELETE };
