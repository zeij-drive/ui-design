import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const read = (path) => readFile(join(root, path), "utf8");
const json = async (path) => JSON.parse(await read(path));
const files = [
  "skills/ui-ux-pro-max/scripts/search.py", "skills/ui-ux-pro-max/data/styles.csv",
  "skills/impeccable/scripts/impeccable", "skills/impeccable/scripts/impeccable.cmd",
  "skills/impeccable/scripts/engine-checksums.txt", "skills/impeccable/reference/craft-floor.md",
  "skills/shadcn/mcp.md", "skills/playwright-cli/references/playwright-tests.md", "LICENSE",
  "LICENSES/ui-ux-pro-max-MIT.txt", "LICENSES/impeccable-Apache-2.0.txt",
  "LICENSES/impeccable-NOTICE.md", "LICENSES/shadcn-ui-MIT.md",
  "LICENSES/playwright-cli-Apache-2.0.txt"
];
for (const relative of files) await access(join(root, relative));
const marketplace = await json(".agents/plugins/marketplace.json");
const manifest = await json(".codex-plugin/plugin.json");
assert.equal(marketplace.name, "ui-design");
assert.deepEqual(marketplace.plugins.map(p => p.name), [manifest.name]);
assert.deepEqual(marketplace.plugins[0].source, { source: "local", path: "./" });
assert.equal(manifest.name, "ui-design");
assert.equal(manifest.skills, "./skills/");
assert.equal(manifest.mcpServers, "./.mcp.json");

const router = await read("skills/ui-design/SKILL.md");
for (const name of [manifest.name, "impeccable", "ui-ux-pro-max", "shadcn", "playwright-cli"]) {
  const skill = await read(`skills/${name}/SKILL.md`);
  assert.equal(skill.match(/^---\r?\nname: ([\w-]+)\r?\n/)?.[1], name);
  if (name !== manifest.name) assert.ok(router.includes(`../${name}/SKILL.md`), name);
}

const { mcpServers } = await json(manifest.mcpServers);
for (const name of ["ui_design_shadcn", "ui_design_playwright"]) {
  assert.equal(mcpServers[name].command, "npx");
  assert.ok(router.includes(name), name);
}
const pluginInterface = await read("skills/ui-design/agents/openai.yaml");
assert.match(pluginInterface, /display_name: "UI Design Studio"/);
assert.match(pluginInterface, /default_prompt: "[^"\n]*\$ui-design\b/);
assert.match(pluginInterface, /short_description: "ui-design .{15,53}"/);
assert.match(mcpServers.ui_design_shadcn.args.join(" "), /^-y shadcn@\d+\.\d+\.\d+ mcp$/);
assert.match(mcpServers.ui_design_playwright.args.join(" "), /^-y @playwright\/mcp@\d+\.\d+\.\d+ --headless --isolated$/);
console.log(`ui-design ${manifest.version} OK: 1 marketplace entry, 5 skills, 2 MCP configurations`);
