/**
 * Reads the Klaviyo OpenAPI spec and generates a TypeScript module
 * exporting tool definitions for every operation.
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const SPEC_PATH = join(__dirname, "..", "openapi-spec.json");
const OUT_PATH = join(__dirname, "..", "src", "generated-tools.ts");

/** Convert an OpenAPI schema to a Zod string expression. */
function schemaToZod(schema, depth = 0) {
  if (!schema) return "z.unknown()";
  if (depth > 6) return "z.unknown()";

  if (schema.oneOf || schema.anyOf) {
    const variants = (schema.oneOf || schema.anyOf).map((s) =>
      schemaToZod(s, depth + 1)
    );
    if (variants.length === 1) return variants[0];
    return `z.union([${variants.join(", ")}])`;
  }

  if (schema.allOf) {
    // Merge into a single object
    const merged = { type: "object", properties: {}, required: [] };
    for (const sub of schema.allOf) {
      if (sub.properties) Object.assign(merged.properties, sub.properties);
      if (sub.required) merged.required.push(...sub.required);
    }
    return schemaToZod(merged, depth + 1);
  }

  if (schema.enum) {
    const allStrings = schema.enum.every((v) => typeof v === "string");
    const vals = schema.enum.map((v) => JSON.stringify(v));
    if (vals.length === 1) return `z.literal(${vals[0]})`;
    if (allStrings) return `z.enum([${vals.join(", ")}])`;
    // Mixed types — use z.union of literals
    return `z.union([${vals.map((v) => `z.literal(${v})`).join(", ")}])`;
  }

  switch (schema.type) {
    case "string":
      return "z.string()";
    case "integer":
    case "number":
      return "z.number()";
    case "boolean":
      return "z.boolean()";
    case "array": {
      const items = schemaToZod(schema.items, depth + 1);
      return `z.array(${items})`;
    }
    case "object": {
      if (
        !schema.properties ||
        Object.keys(schema.properties).length === 0
      ) {
        return "z.record(z.unknown())";
      }
      const required = new Set(schema.required || []);
      const props = Object.entries(schema.properties).map(([key, val]) => {
        const zodType = schemaToZod(val, depth + 1);
        const safeName = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(key)
          ? key
          : JSON.stringify(key);
        if (required.has(key)) {
          return `  ${safeName}: ${zodType}`;
        }
        return `  ${safeName}: ${zodType}.optional()`;
      });
      return `z.object({\n${props.join(",\n")}\n})`;
    }
    default:
      return "z.unknown()";
  }
}

/** Resolve a $ref to its schema object. */
function resolveRef(ref, spec) {
  const path = ref.replace("#/", "").split("/");
  let node = spec;
  for (const seg of path) {
    node = node?.[seg];
  }
  return node;
}

/** Recursively resolve all $ref in a schema. */
function resolveSchema(schema, spec, seen = new Set()) {
  if (!schema) return schema;
  if (schema.$ref) {
    if (seen.has(schema.$ref)) return { type: "object" };
    seen = new Set(seen);
    seen.add(schema.$ref);
    return resolveSchema(resolveRef(schema.$ref, spec), spec, seen);
  }
  if (schema.allOf) {
    return {
      ...schema,
      allOf: schema.allOf.map((s) => resolveSchema(s, spec, seen)),
    };
  }
  if (schema.oneOf) {
    return {
      ...schema,
      oneOf: schema.oneOf.map((s) => resolveSchema(s, spec, seen)),
    };
  }
  if (schema.anyOf) {
    return {
      ...schema,
      anyOf: schema.anyOf.map((s) => resolveSchema(s, spec, seen)),
    };
  }
  if (schema.type === "array" && schema.items) {
    return { ...schema, items: resolveSchema(schema.items, spec, seen) };
  }
  if (schema.type === "object" && schema.properties) {
    const props = {};
    for (const [k, v] of Object.entries(schema.properties)) {
      props[k] = resolveSchema(v, spec, seen);
    }
    return { ...schema, properties: props };
  }
  return schema;
}

function main() {
  console.log("Reading OpenAPI spec...");
  const spec = JSON.parse(readFileSync(SPEC_PATH, "utf-8"));
  const paths = spec.paths || {};

  const tools = [];

  for (const [pathTemplate, methods] of Object.entries(paths)) {
    for (const [method, op] of Object.entries(methods)) {
      if (!["get", "post", "put", "patch", "delete"].includes(method))
        continue;

      const operationId = op.operationId;
      if (!operationId) continue;

      const summary = op.summary || "";
      const description = op.description || summary;

      // Collect parameters
      const params = [];
      for (const param of op.parameters || []) {
        const resolved =
          param.$ref ? resolveRef(param.$ref, spec) : param;
        if (!resolved) continue;
        // Skip the revision header — we handle it automatically
        if (resolved.name === "revision") continue;

        const paramSchema = resolved.schema
          ? resolveSchema(resolved.schema, spec)
          : { type: "string" };

        params.push({
          name: resolved.name,
          in: resolved.in,
          required: resolved.required || false,
          schema: paramSchema,
          description: resolved.description || "",
        });
      }

      // Request body
      let bodySchema = null;
      if (op.requestBody) {
        const rb = op.requestBody.$ref
          ? resolveRef(op.requestBody.$ref, spec)
          : op.requestBody;
        const content =
          rb?.content?.["application/vnd.api+json"] ||
          rb?.content?.["application/json"];
        if (content?.schema) {
          bodySchema = resolveSchema(content.schema, spec);
        }
      }

      tools.push({
        operationId,
        method: method.toUpperCase(),
        pathTemplate,
        summary,
        description: description.slice(0, 300),
        params,
        bodySchema,
      });
    }
  }

  console.log(`Generating ${tools.length} tools...`);

  // Build the output TypeScript file
  const lines = [
    '// AUTO-GENERATED — do not edit. Run `npm run generate` to regenerate.',
    '/* eslint-disable */',
    'import { z } from "zod";',
    "",
    "export interface ToolDef {",
    "  name: string;",
    "  description: string;",
    "  method: string;",
    "  pathTemplate: string;",
    "  inputSchema: z.ZodType;",
    "  params: Array<{ name: string; in: string; required: boolean }>;",
    "  hasBody: boolean;",
    "}",
    "",
    "export const TOOLS: ToolDef[] = [",
  ];

  for (const tool of tools) {
    // Build the combined input schema (query/path params + body)
    const zodFields = [];

    for (const p of tool.params) {
      const safeName = JSON.stringify(p.name);
      const zodType = schemaToZod(p.schema);
      const desc = p.description
        ? `.describe(${JSON.stringify(p.description.slice(0, 200))})`
        : "";
      const opt = p.required ? "" : ".optional()";
      zodFields.push(`    ${safeName}: ${zodType}${desc}${opt}`);
    }

    if (tool.bodySchema) {
      const bodyZod = schemaToZod(tool.bodySchema);
      zodFields.push(
        `    "body": ${bodyZod}.describe("JSON request body")`
      );
    }

    const schemaStr =
      zodFields.length > 0
        ? `z.object({\n${zodFields.join(",\n")}\n  })`
        : "z.object({})";

    const paramsJson = JSON.stringify(
      tool.params.map((p) => ({
        name: p.name,
        in: p.in,
        required: p.required,
      }))
    );

    lines.push(`  {`);
    lines.push(`    name: ${JSON.stringify(tool.operationId)},`);
    lines.push(
      `    description: ${JSON.stringify(`[${tool.method}] ${tool.summary}`)},`
    );
    lines.push(`    method: ${JSON.stringify(tool.method)},`);
    lines.push(`    pathTemplate: ${JSON.stringify(tool.pathTemplate)},`);
    lines.push(`    inputSchema: ${schemaStr},`);
    lines.push(`    params: ${paramsJson},`);
    lines.push(`    hasBody: ${!!tool.bodySchema},`);
    lines.push(`  },`);
  }

  lines.push("];");
  lines.push("");

  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, lines.join("\n"));
  console.log(`Wrote ${OUT_PATH} (${tools.length} tools)`);
}

main();
