# UI Design Studio

把 **UI UX Pro Max、Impeccable、shadcn/ui 与 Playwright** 整合为一个可直接安装的 Codex 插件：统一入口、各自保留独立技能、开箱即用的 MCP 配置。

| 能力 | 集成内容 |
| --- | --- |
| 设计方案与体验准则 | [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)：搜索视觉风格、配色、字体、无障碍规范和技术栈建议 |
| UI 设计审查与打磨 | [Impeccable](https://github.com/pbakaus/impeccable)：设计方向、UX 审查、无障碍审计及 polish 等工作流 |
| 组件与设计系统 | [shadcn/ui](https://github.com/shadcn-ui/ui)：原生源码组件、组件注册表、组合规范和 MCP 工具 |
| 浏览器检查与验证 | [Playwright CLI](https://github.com/microsoft/playwright-cli) 与 [Playwright MCP](https://github.com/microsoft/playwright-mcp)：页面交互、截图与浏览器自动化 |

## 安装

安装 [Codex CLI](https://developers.openai.com/codex/cli/) 后，在 PowerShell 或终端运行：

```bash
codex plugin marketplace add zeij-drive/ui-design
codex plugin add ui-design --marketplace ui-design
```

或者先检出到本地，再指定本地市场：

```bash
git clone https://github.com/zeij-drive/ui-design.git
codex plugin marketplace add ./ui-design
codex plugin add ui-design --marketplace ui-design
```

安装后，在 Codex 中描述你要设计、实现、审查或验证的界面；统一技能会按任务组合这四项能力。

## 包含内容

```text
.codex-plugin/plugin.json  # 插件清单
.agents/plugins/marketplace.json # 可发布的插件市场清单
.mcp.json                  # shadcn 与 Playwright MCP
skills/ui-design/          # 统一工作流和任务路由
skills/ui-ux-pro-max/      # UI UX Pro Max 2.15.0
skills/impeccable/         # Impeccable 4.13.16（engine 0.1.51）
skills/shadcn/             # shadcn/ui 技能与文档
skills/playwright-cli/     # Playwright CLI 0.1.27 技能
LICENSES/                  # 上游开源协议与第三方声明
```

各上游技能分别保存在独立目录中，便于正确解析它们各自的脚本和文档引用；`ui-design` 技能负责统一协作流程。

## MCP 配置与环境要求

插件按需启动两个独立命名的 MCP 服务，避免与已有配置冲突：

- `ui_design_shadcn`：`npx -y shadcn@4.24.1 mcp`
- `ui_design_playwright`：`npx -y @playwright/mcp@0.0.88 --headless --isolated`

需要 **Node.js 20.18.1 或更高版本**。首次使用时，npm 会下载 MCP 及浏览器相关依赖，因此需要网络连接。浏览器采用无头、隔离会话，不会共享或持久化个人浏览器配置。

更喜欢命令行浏览器工作流时，使用内置的 Playwright CLI 技能；Impeccable Windows 启动器会在首次运行时按上游校验和下载对应的引擎。

## 锁定的上游版本

| 组件 | 上游版本或提交 |
| --- | --- |
| UI UX Pro Max | `2.15.0` · `0e3b53b6ee21e4c5e7c2b8a0a2daf55238f98eb2` |
| Impeccable | `4.13.16` · `46fe6de8d5e75961bf8c950f2b6126ca9044c7a6` |
| shadcn/ui | `b37b8de86abf8da35698ac8a0249118959330ed6` |
| Playwright CLI | `0.1.27` · `d699ce8a1bab86b75e25caf3c465b821b1ca24a1` |
| Playwright MCP | npm `0.0.88` |

## 开发与检查

```bash
npm run verify
```

**许可：** 各上游内容遵循其原始开源许可证。完整文本和第三方声明见 [`LICENSES/`](LICENSES/)；本仓库集成代码采用 MIT License，见 [`LICENSE`](LICENSE)。
