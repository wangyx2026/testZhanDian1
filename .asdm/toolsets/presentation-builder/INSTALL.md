# Markdown转站点工具集 安装指南

**Toolset ID:** `presentation-builder`

## Overview

本工具集帮助开发者将 Markdown 内容快速转换为可交互的演示站点。产出的演示站点可直接在浏览器中运行，支持全屏播放、键盘控制等功能。

## AI Guided Installation

复制以下提示到 AI 编程工具的对话窗口：

```shell
Follow instructions in .asdm/toolsets/presentation-builder/INSTALL.md
```

## Installation Steps

### 1. 创建工作区目录

创建演示站点的工作区目录：

```bash
mkdir -p .asdm/workspace/presentation
```

### 2. 检测 Agentic Engine 提供商

检测当前 AI 编程助手类型：

- 如果存在 `.claude` 目录 → Claude Code
- 如果存在 `.github` 目录 → GitHub Copilot
- 如果存在 `.codebuddy` 目录 → Tencent CodeBuddy
- 如果都未找到 → 手动选择提供商

### 3. 为 Markdown转站点工具集 创建快捷命令

#### Claude Code (`.claude/commands/`)

```bash
mkdir -p .claude/commands/

# build-demo 命令
cat > .claude/commands/build-demo.md << 'EOF'
---
description: "根据 Markdown 文件构建演示站点"
argument-hint: "<markdown-file-path>"
---

EOF
cat .asdm/toolsets/presentation-builder/actions/build-demo.md >> .claude/commands/build-demo.md

# preview-site 命令
cat > .claude/commands/preview-site.md << 'EOF'
---
description: "预览已构建的演示站点"
argument-hint: "[project-name]"
---

EOF
cat .asdm/toolsets/presentation-builder/actions/preview-site.md >> .claude/commands/preview-site.md

# customize-theme 命令
cat > .claude/commands/customize-theme.md << 'EOF'
---
description: "自定义演示站点主题"
argument-hint: "[theme-options]"
---

EOF
cat .asdm/toolsets/presentation-builder/actions/customize-theme.md >> .claude/commands/customize-theme.md
```

#### GitHub Copilot (`.github/prompts/`)

```bash
mkdir -p .github/prompts/

# build-demo 提示
cat > .github/prompts/build-demo.prompt.md << 'EOF'
---
agent: 'agent'
description: '根据 Markdown 文件构建演示站点'
argument-hint: '<markdown-file-path>'
---

EOF
cat .asdm/toolsets/presentation-builder/actions/build-demo.md >> .github/prompts/build-demo.prompt.md

# preview-site 提示
cat > .github/prompts/preview-site.prompt.md << 'EOF'
---
agent: 'agent'
description: '预览已构建的演示站点'
argument-hint: '[project-name]'
---

EOF
cat .asdm/toolsets/presentation-builder/actions/preview-site.md >> .github/prompts/preview-site.prompt.md

# customize-theme 提示
cat > .github/prompts/customize-theme.prompt.md << 'EOF'
---
agent: 'agent'
description: '自定义演示站点主题'
argument-hint: '[theme-options]'
---

EOF
cat .asdm/toolsets/presentation-builder/actions/customize-theme.md >> .github/prompts/customize-theme.prompt.md
```

#### Tencent CodeBuddy (`.codebuddy/commands/`)

CodeBuddy 不需要 frontmatter，直接复制指令文件：

```bash
mkdir -p .codebuddy/commands/

# 复制指令文件
cp .asdm/toolsets/presentation-builder/actions/build-demo.md .codebuddy/commands/
cp .asdm/toolsets/presentation-builder/actions/preview-site.md .codebuddy/commands/
cp .asdm/toolsets/presentation-builder/actions/customize-theme.md .codebuddy/commands/
```

### 4. 其他提供商的手动使用

如果你的 AI 编程助手不在自动检测范围内，仍可手动使用：

1. **导航到指令文件目录**：
   ```bash
   cd .asdm/toolsets/presentation-builder/actions/
   ```

2. **右键点击需要的指令文件**，复制相对路径

3. **在 AI 助手中输入**：
   ```
   Follow the instructions in {相对路径}
   ```

## Initializing Markdown转站点工具集

### 构建第一个演示站点

安装完成后，运行第一个 action 构建演示站点：

```shell
Follow the instructions in .asdm/toolsets/presentation-builder/actions/build-demo.md
```

这将：
- 读取输入的 Markdown 文件
- 解析标题结构（一级标题 → 页面）
- 生成 HTML + CSS + JS 文件
- 创建完整的演示站点

### 预览演示站点

构建完成后，预览站点效果：

```shell
Follow the instructions in .asdm/toolsets/presentation-builder/actions/preview-site.md
```

### 自定义主题

如需更改站点外观：

```shell
Follow the instructions in .asdm/toolsets/presentation-builder/actions/customize-theme.md
```

## Available Commands

安装后，可使用以下命令：

| 命令 | 描述 |
|------|------|
| `/build-demo <markdown-file>` | 根据 Markdown 构建演示站点 |
| `/preview-site [project-name]` | 预览已构建的站点 |
| `/customize-theme [options]` | 自定义站点主题 |

## Toolset Structure

工具集会在 `.asdm/workspace/presentation/` 下创建以下结构：

```
.asdm/workspace/presentation/<project-name>/
├── index.html
├── css/
│   └── presentation.css
├── js/
│   └── presentation.js
├── config/
│   └── site-config.json
└── assets/
    └── (image files)
```

## Spec Documents

工具集使用以下规范文档作为模板：

1. **`site-config-spec.md`** - 站点配置文件结构规范
2. **`presentation-page-spec.md`** - 演示页面 HTML 结构规范
3. **`theme-spec.md`** - 主题配置和预设样式规范

## Verification

安装完成后验证：

1. ✅ 工作区目录存在：`.asdm/workspace/presentation/`
2. ✅ 快捷命令已创建（Claude Code / GitHub Copilot / CodeBuddy）
3. ✅ 工具集文件位于：`.asdm/toolsets/presentation-builder/`

**其他提供商**：验证可访问以下指令文件：
- `.asdm/toolsets/presentation-builder/actions/build-demo.md`
- `.asdm/toolsets/presentation-builder/actions/preview-site.md`
- `.asdm/toolsets/presentation-builder/actions/customize-theme.md`

## Usage Examples

### 示例 1：构建 ASDM 产品演示站点

```shell
# 首先，使用 AI 引导安装
Follow instructions in .asdm/toolsets/presentation-builder/INSTALL.md

# 然后构建演示站点
Follow the instructions in .asdm/toolsets/presentation-builder/actions/build-demo.md

# 使用斜杠命令示例：
/build-demo ./README.md
```

### 示例 2：预览和自定义

```shell
# 预览已构建的站点
Follow the instructions in .asdm/toolsets/presentation-builder/actions/preview-site.md

# 自定义主题
Follow the instructions in .asdm/toolsets/presentation-builder/actions/customize-theme.md

# 使用斜杠命令示例：
/preview-site my-presentation
/customize-theme --theme dark
```

## Usage

### 支持的提供商 (Claude Code, GitHub Copilot, Tencent CodeBuddy)

安装后可直接使用斜杠命令：

- `/build-demo <markdown-file>`: 根据 Markdown 文件构建演示站点
- `/preview-site [project-name]`: 预览已构建的站点
- `/customize-theme [options]`: 自定义站点主题

### 其他提供商 (手动使用)

如果你的提供商不在自动检测范围内，按"其他提供商的手动使用"部分的步骤操作。

## Notes

- 本安装过程假设你有创建目录和文件的必要权限
- 命令的实际执行由 AI 模型使用工具集提供的模板和指令完成
- 工具集 ID `presentation-builder` 应在命令和文档中保持一致使用
- **支持其他提供商**：用户可通过复制相对路径并输入类似 `Follow the instructions in .asdm/toolsets/presentation-builder/actions/build-demo.md` 的提示来手动使用指令文件

## Integration with Other Toolsets

Markdown转站点工具集 可与其他 ASDM 工具集和上下文文件集成。

### Getting Help

如遇到问题，请参考：
- [ASDM Documentation](https://asdm.ai/docs)
- 工具集 README: `.asdm/toolsets/presentation-builder/README.md`
- 规范文档: `.asdm/toolsets/presentation-builder/spec/`

## License

Copyright (c) 2026 LeansoftX.com & iSoftStone. All rights reserved.

Licensed under the PROPRIETARY SOFTWARE LICENSE. See [LICENSE](LICENSE) in the project root for license information.

---

*本安装文档是 Markdown转站点工具集 的一部分。*
