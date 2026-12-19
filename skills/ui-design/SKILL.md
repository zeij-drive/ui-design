---
name: ui-design
description: "UI Design Studio (ui-design) — 设计、实现、审查或优化前端界面，按需调用 UI UX Pro Max、Impeccable、shadcn/ui 和 Playwright。"
---

# UI Design Studio

When selected, execute the accompanying task directly. Do not show a menu or require another invocation. If invoked alone, review the current frontend or selected page without edits and report the highest-impact issues first. If no UI target can be identified, ask for a page, file, URL or brief.

Use this skill as the entry point for frontend work. It combines four focused capabilities that remain available as their own skills:

- **UI UX Pro Max**: searchable design intelligence for styles, palettes, typography, UX rules, charts, motion, and framework-specific guidance.
- **Impeccable**: design direction and production polish through `context`, `shape`, `critique`, `audit`, `polish`, `harden`, `typeset`, `layout`, `animate`, and related commands.
- **shadcn/ui**: source-based components, registry search, composition rules, design-system guidance, and the shadcn MCP server.
- **Playwright**: browser automation and verification through the `playwright-cli` skill plus the Playwright MCP server.

## Routing

Read only the relevant sibling guides linked below. Resolve links relative to this file, not the project. Keep the project as the working directory. Respect explicit scope: planning stops before edits, an audit alone reports findings, and a browser check alone never installs components. Treat project tokens and the approved brief as constraints, not suggestions to replace with search results.

1. **New visual direction or design system**
   - Follow [Impeccable setup](../impeccable/SKILL.md) once, then read the relevant playbook. `shape`, `audit`, and `polish` are playbooks, not engine subcommands.
   - Use [UI UX Pro Max](../ui-ux-pro-max/SKILL.md): `python -B "<absolute path to ../ui-ux-pro-max/scripts/search.py>" "inventory dashboard" --design-system`. Replace the example with a short product query. Use `--domain ux` for a narrow issue. Don't persist files unless requested.
   - Turn the chosen direction into semantic colors, type scale, spacing, and interaction states. Map those roles to existing theme tokens before introducing new ones.
   - If the project uses shadcn/ui, inspect its current configuration before choosing components.

2. **Build or refactor components**
   - Read [shadcn/ui](../shadcn/SKILL.md). Check local components and `components.json` first; use `ui_design_shadcn` to search, view and compare registry items. If project context is missing, run `npx -y shadcn@4.24.1 info --json` in the app directory; treat `@latest` in examples as `@4.24.1`. Never silently initialize a project, overwrite customized components or migrate a non-React stack.
   - Use semantic tokens, accessible labels, keyboard support, responsive layout, and the project's existing package manager.
   - Use UI UX Pro Max stack guidance when the framework or styling approach is known.

3. **Review or polish an existing interface**
   - Follow [Impeccable setup](../impeccable/SKILL.md) if not already done, then select the `critique`, `audit`, `polish`, `layout`, `typeset`, or `harden` playbook. Report each issue with location, observed impact, and proposed fix.
   - Use UI UX Pro Max UX searches for a specific observable concern rather than accepting generic advice.

4. **Verify behavior and appearance**
   - When browser use is permitted and a target is available, prefer `ui_design_playwright`. Otherwise, if CLI use is permitted, see [Playwright CLI](../playwright-cli/SKILL.md) and use `npx -y @playwright/cli@0.1.27` in place of `playwright-cli`. Do not install globally.
   - Navigate to the requested page, resize to 390×844 and 1440×900 or the project's breakpoints. Inspect snapshots for controls and screenshots for layout. Check the primary keyboard path, overflow, loading/error states and console errors. Avoid real purchases or other irreversible actions. Recheck after fixes and distinguish observed results from checks skipped.

## Combined delivery checklist

- Preserve product requirements and existing behavior unless the requested work changes them.
- Verify contrast, focus visibility, labels, touch target size, and keyboard navigation.
- Prefer existing shadcn/ui components and composition patterns over one-off styled markup.
- Keep responsive behavior intentional at the shipped viewport sizes.
- Capture evidence with Playwright after meaningful UI changes.
- Report the files changed, commands run, and any environment-dependent verification.
