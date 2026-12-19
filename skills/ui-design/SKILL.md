---
name: ui-design
description: "Unified UI design workflow that coordinates UI UX Pro Max, Impeccable, shadcn/ui, and Playwright for frontend design, implementation, audit, and browser verification."
---

# UI Design Studio

Use this skill as the entry point for frontend work. It combines four focused capabilities that remain available as their own skills:

- **UI UX Pro Max**: searchable design intelligence for styles, palettes, typography, UX rules, charts, motion, and framework-specific guidance.
- **Impeccable**: design direction and production polish through `context`, `shape`, `critique`, `audit`, `polish`, `harden`, `typeset`, `layout`, `animate`, and related commands.
- **shadcn/ui**: source-based components, registry search, composition rules, design-system guidance, and the shadcn MCP server.
- **Playwright**: browser automation and verification through the `playwright-cli` skill plus the Playwright MCP server.

## Routing

1. **New visual direction or design system**
   - Read the UI UX Pro Max skill and run its `scripts/search.py` from its own installed skill directory using `--design-system`; use its quoted absolute path and write generated artifacts only to the user's project.
   - Run Impeccable context and use its new-work or shape guidance.
   - If the project uses shadcn/ui, inspect its current configuration before choosing components.

2. **Build or refactor components**
   - Read the relevant shadcn/ui guidance first and search existing components before writing custom markup.
   - Use semantic tokens, accessible labels, keyboard support, responsive layout, and the project's existing package manager.
   - Use UI UX Pro Max stack guidance when the framework or styling approach is known.

3. **Review or polish an existing interface**
   - Run Impeccable `critique`, `audit`, or a targeted command such as `polish`, `layout`, `typeset`, or `harden`.
   - Use UI UX Pro Max UX searches for a specific observable concern rather than accepting generic advice.

4. **Verify behavior and appearance**
   - Prefer Playwright MCP tools when available for an interactive browser session.
   - Otherwise use `playwright-cli` for deterministic navigation, snapshots, interaction, screenshots, network mocks, and test generation.
   - Check desktop and mobile sizes, keyboard paths, loading and error states, reduced motion, and console errors.

## Combined delivery checklist

- Preserve product requirements and existing behavior unless the requested work changes them.
- Verify contrast, focus visibility, labels, touch target size, and keyboard navigation.
- Prefer existing shadcn/ui components and composition patterns over one-off styled markup.
- Keep responsive behavior intentional at the shipped viewport sizes.
- Capture evidence with Playwright after meaningful UI changes.
- Report the files changed, commands run, and any environment-dependent verification.

## Local entry points

Read each standalone skill by its registered plugin skill name: `ui-ux-pro-max`, `impeccable`, `shadcn`, or `playwright-cli`. Resolve its references and scripts relative to that installed skill; never assume the user's project contains the plugin checkout.

The plugin-local MCP configuration is `.mcp.json`.
