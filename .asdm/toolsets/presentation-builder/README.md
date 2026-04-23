# ASDM Toolset - Markdown转站点工具集

toolset-id: presentation-builder
toolset-name: Markdown转站点工具集
version: 0.0.1
updated-date: 2026-04-22
toolset-description: 使用此Toolset构建一个有关ASDM产品的演示站点，注意这个toolset的产出物是一个演示站点不是一个PPT文档

## Overview

本工具集旨在帮助开发者将 Markdown 内容快速转换为可交互的演示站点。与传统的 PPT 文档不同，产出的演示站点可以直接在浏览器中运行，支持响应式布局，便于分享和在线展示。

**目标用户**：产品经理、开发者、技术讲师

**解决的问题**：
- 传统 PPT 需要安装软件才能查看
- PPT 分享不方便，无法直接在浏览器中展示
- Markdown 内容无法直接生成为演示站点

## Features

### Common features

- Markdown 到 HTML 的自动转换
- 响应式演示站点生成
- 支持多页面导航
- 自定义主题和样式

**核心功能要求**：
1. 用户可以使用一个 markdown 文件作为输入完成此演示站点的搭建，站点本身可以使用任何技术栈
2. 用户可以在站点首页上点击播放按钮，站点可以进入全屏播放状态
3. README.md 中的每一个一级标题将成为一个独立的演示页面
4. 每个二级/三级标题成为页面的展示内容
5. 用户可以使用左右键完成页面切换

### Feature 1: 构建演示站点 (build-demo)

根据输入的 Markdown 文件构建一个可交互的演示站点。

**输入**：Markdown 文件路径
**输出**：完整的演示站点（HTML + CSS + JS）
**使用场景**：需要将 Markdown 文档转换为可演示的站点时使用

### Feature 2: 预览站点 (preview-site)

启动本地预览服务器，在浏览器中查看演示效果。

**输入**：站点项目路径（可选，默认最新项目）
**输出**：本地预览地址
**使用场景**：构建完成后需要预览效果时使用

### Feature 3: 主题定制 (customize-theme)

自定义演示站点的主题样式，包括颜色、字体、动画等。

**输入**：主题配置（预设主题或自定义颜色）
**输出**：更新后的 CSS 文件
**使用场景**：需要更改站点外观以适配品牌或偏好时使用

## Toolset Workflow

Once Markdown转站点工具集 is installed, user can use the following commands:

- `/build-demo <markdown-file>`: 根据 Markdown 文件构建演示站点
- `/preview-site [project-name]`: 预览已构建的站点
- `/customize-theme [options]`: 自定义站点主题

## Toolset Structure

The Markdown转站点工具集 toolset has the following structure:

```
.asdm/
└── toolsets/
    └── presentation-builder/
        ├── INSTALL.md
        ├── README.md
        ├── actions/
        │   ├── build-demo.md
        │   ├── preview-site.md
        │   └── customize-theme.md
        └── spec/
            ├── site-config-spec.md      # 站点配置规范
            ├── presentation-page-spec.md # 页面结构规范
            └── theme-spec.md            # 主题配置规范
```

## Toolset Workspace

The Markdown转站点工具集 toolset has the following workspace structure:

```
.asdm/workspace/presentation/<project-name>/
├── index.html
├── css/
│   └── presentation.css
├── js/
│   └── presentation.js
└── assets/
    └── (image files)
```

## 站点功能清单

| 功能 | 描述 | 实现方式 |
|------|------|----------|
| Markdown 转站点 | 将 Markdown 转换为 HTML | 解析标题结构 |
| 页面导航 | 每个一级标题一个页面 | 幻灯片切换 |
| 全屏播放 | 点击按钮进入全屏 | Fullscreen API |
| 键盘控制 | 左右键切换页面 | JavaScript keydown |
| 播放控制 | 播放/暂停自动切换 | setInterval |

## 键盘快捷键

| 按键 | 功能 |
|------|------|
| `←` | 上一页 |
| `→` | 下一页 |
| `F` | 全屏模式 |
| `空格` | 播放/暂停 |

## Copyright & License

Copyright (c) 2026 LeansoftX.com & iSoftStone. All rights reserved.

Licensed under the PROPRIETARY SOFTWARE LICENSE. See [LICENSE](LICENSE) in the project root for license information.
