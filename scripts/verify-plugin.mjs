import { readFile } from "node:fs/promises";
import { access } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const files = [
  ".codex-plugin/plugin.json", ".mcp.json", "skills/ui-design/SKILL.md",
  "skills/ui-ux-pro-max/SKILL.md", "skills/impeccable/SKILL.md",
  "skills/shadcn/SKILL.md", "skills/playwright-cli/SKILL.md", "LICENSE",
  "LICENSES/ui-ux-pro-max-MIT.txt", "LICENSES/impeccable-Apache-2.0.txt",
  "LICENSES/impeccable-NOTICE.md", "LICENSES/shadcn-ui-MIT.md",
  "LICENSES/playwright-cli-Apache-2.0.txt"
];
for (const relative of files) await access(join(root, relative));
const manifest = JSON.parse(await readFile(join(root, ".codex-plugin/plugin.json"), "utf8"));
const mcp = JSON.parse(await readFile(join(root, ".mcp.json"), "utf8"));
if (manifest.name !== "ui-design" || manifest.skills !== "./skills/") throw new Error("invalid plugin manifest");
for (const name of ["ui_design_shadcn", "ui_design_playwright"]) if (!mcp.mcpServers?.[name]?.command || !Array.isArray(mcp.mcpServers[name].args)) throw new Error(`missing MCP server: ${name}`);
console.log(`ui-design plugin OK (${files.length} required files, ${Object.keys(mcp.mcpServers).length} MCP servers)`);
