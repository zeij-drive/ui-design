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

安装后，在 Codex 输入 `/plugins`，选择 **UI Design Studio** 并执行 **Setup**，即可直接启动统一技能工作流；之后直接描述 UI 设计、实现或审查任务即可。也可以输入 `/skills`，选择 **UI Design Studio** 后附上任务。

插件设置已声明统一入口为 onboarding skill，所以执行 **Setup** 会直接打开 UI Design Studio。Codex 不支持把插件技能注册成一个任意的 `/ui-design` 自定义斜杠命令；这里使用 `/plugins → Setup` 作为真正可执行的斜杠启动流程。运行 `codex plugin list --marketplace ui-design` 可查看插件安装状态。

## 使用示例

先通过 `/skills` 选择 **UI Design Studio**，再发送：

```text
为现有 React 项目设计订单管理页，复用 shadcn/ui，包含加载、空列表和失败重试状态。
只审查结账页，不改代码。按影响排序列出键盘操作、表单反馈和手机布局问题。
用 Playwright 检查 http://localhost:3000 的筛选流程，对比桌面与手机截图。
```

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

插件注册两个独立命名的 MCP 服务，避免与已有配置冲突：

- `ui_design_shadcn`：`npx -y shadcn@4.24.1 mcp`
- `ui_design_playwright`：`npx -y @playwright/mcp@0.0.88 --headless --isolated`

- **Node.js ≥ 20.18.1**（含 npm、npx）用于 MCP；本地设计检索需要 **Python 3**（建议 3.11+，仅使用标准库）。
- 首次使用需联网获取 npm 包和 Impeccable 原生引擎。引擎按上游校验和验证，插件不包含浏览器或引擎二进制文件。
- Playwright MCP 默认使用 Chrome，采用无头、隔离会话。如果找不到浏览器，请安装 Chrome 后重试。CLI 备用入口为 `npx -y @playwright/cli@0.1.27 --help`，不需要全局安装。

## 锁定的上游版本

| 组件 | 上游版本或提交 |
| --- | --- |
| UI UX Pro Max | `2.15.0` · `0e3b53b6ee21e4c5e7c2b8a0a2daf55238f98eb2` |
| Impeccable | `4.13.16` · `46fe6de8d5e75961bf8c950f2b6126ca9044c7a6` |
| shadcn/ui | MCP `4.24.1` · `b37b8de86abf8da35698ac8a0249118959330ed6` |
| Playwright CLI | `0.1.27` · `d699ce8a1bab86b75e25caf3c465b821b1ca24a1` |
| Playwright MCP | npm `0.0.88` |

## 开发与检查

```bash
npm run verify
```

**许可：** 各上游内容遵循其原始开源许可证。完整文本和第三方声明见 [`LICENSES/`](LICENSES/)；本仓库集成代码采用 MIT License，见 [`LICENSE`](LICENSE)。
