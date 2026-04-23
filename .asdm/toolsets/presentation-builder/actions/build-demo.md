# Instructions for build-demo action

## Purpose

本指令引导 AI 模型根据输入的 Markdown 文件构建一个可交互的演示站点。演示站点支持全屏播放、多页面导航、键盘切换等功能，产出物是可直接在浏览器中运行的 HTML 站点，而非 PPT 文档。

## Language Detection

语言检测：中文环境。所有生成的文件和内容使用简体中文。

## Context Injection

### Context Files to Read (Required)

1. **Toolset README.md** (Required)
   - Path: `.asdm/toolsets/presentation-builder/README.md`
   - Purpose: 理解工具集的功能和设计要求

2. **Site Config Spec** (Optional)
   - Path: `.asdm/toolsets/presentation-builder/spec/site-config-spec.md`
   - Purpose: 了解站点配置文件格式

## Steps to Build Demo

### 1. 解析输入参数

验证输入参数：
- 接收 Markdown 文件路径作为输入
- 示例输入：`/build-demo ./README.md` 或 `/build-demo ./docs/introduction.md`
- 如果未提供路径，提示用户输入

**输入验证**：
- 检查文件是否存在
- 检查文件扩展名是否为 `.md`
- 检查文件内容是否包含至少一个一级标题

### 2. 读取并解析 Markdown 内容

读取输入的 Markdown 文件：
- 解析一级标题（`# `）作为独立页面
- 解析二级标题（`## `）和三级标题（`### `）作为页面内容
- 保留代码块、列表、链接等 Markdown 格式
- 提取图片路径（如有）

**解析规则**：
```
# 一级标题 1  →  演示页面 1
## 二级标题 1.1  →  页面 1 的内容区块
### 三级标题 1.1.1  →  子内容区块
内容段落  →  内容文本

# 一级标题 2  →  演示页面 2
...
```

### 3. 生成站点结构

创建演示站点目录结构：

```
.asdm/workspace/presentation/<project-name>/
├── index.html          # 主入口页面
├── css/
│   └── presentation.css
├── js/
│   └── presentation.js
└── assets/             # 图片等资源
```

**项目名称**：从输入文件名或用户指定获取

### 4. 生成 HTML 结构

生成 `index.html`，包含：
- 响应式布局设计
- 幻灯片容器
- 导航控制按钮（上一页、下一页、播放/暂停）
- 全屏按钮
- 页码指示器
- 键盘事件监听区域

**HTML 核心结构**：
```html
<div class="presentation-container">
    <div class="slide" data-slide="1">
        <h1>页面标题</h1>
        <div class="content">
            <!-- 二级/三级标题内容 -->
        </div>
    </div>
    <!-- 更多幻灯片 -->
</div>
<div class="controls">
    <button class="play-btn">▶ 播放</button>
    <button class="fullscreen-btn">⛶ 全屏</button>
</div>
```

### 5. 生成 CSS 样式

生成 `css/presentation.css`，包含：
- 响应式布局（支持桌面、平板、手机）
- 幻灯片切换动画
- 全屏模式样式
- 控制按钮样式
- 页码指示器样式

**关键样式**：
```css
.presentation-container {
    width: 100%;
    height: 100vh;
    overflow: hidden;
}

.slide {
    display: none;
    width: 100%;
    height: 100vh;
}

.slide.active {
    display: flex;
}

.fullscreen-mode {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 9999;
}
```

### 6. 生成 JavaScript 交互

生成 `js/presentation.js`，实现：
- 幻灯片切换逻辑
- 键盘左右键监听
- 全屏播放功能
- 播放/暂停功能
- 自动播放定时器（可选）

**JavaScript 核心逻辑**：
```javascript
// 键盘控制
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') prevSlide();
    if (e.key === 'ArrowRight') nextSlide();
    if (e.key === 'F' || e.key === 'f') toggleFullscreen();
    if (e.key === ' ') togglePlay(); // 空格键播放/暂停
});

// 全屏切换
function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
    } else {
        document.exitFullscreen();
    }
}
```

### 7. 处理资源文件

如果 Markdown 中包含图片：
- 将图片复制到 `assets/` 目录
- 更新 HTML 中的图片路径

### 8. 生成配置说明

创建 `README.html` 文件，说明：
- 如何打开演示站点
- 如何使用全屏播放
- 如何使用键盘控制

## Execution Guidelines

### When to Use This Action

使用此 action 的场景：
- 用户想要根据 Markdown 文档创建一个可演示的站点
- 用户需要一个可全屏播放的演示页面
- 用户需要一个无需安装软件即可查看的演示

### Input Requirements

**必需输入**：
- Markdown 文件路径

**可选输入**：
- 项目名称
- 主题风格（light/dark）

### Output Artifacts

**生成文件**：
- `index.html` - 主页面
- `css/presentation.css` - 样式文件
- `js/presentation.js` - 交互脚本
- `README.html` - 使用说明

## Usage

用户使用方式：
```
/build-demo ./README.md
/build-demo ./docs/product-intro.md 我的产品介绍
/build-demo ./content/overview.md --theme dark
```

## Output Summary

完成构建后，将生成以下文件：
- `.asdm/workspace/presentation/<project-name>/index.html`
- `.asdm/workspace/presentation/<project-name>/css/presentation.css`
- `.asdm/workspace/presentation/<project-name>/js/presentation.js`
- `.asdm/workspace/presentation/<project-name>/README.html`

用户可通过浏览器打开 `index.html` 查看演示站点。

## 站点功能清单

| 功能 | 描述 | 实现方式 |
|------|------|----------|
| Markdown 转站点 | 将 Markdown 转换为 HTML | 解析标题结构 |
| 页面导航 | 每个一级标题一个页面 | 幻灯片切换 |
| 全屏播放 | 点击按钮进入全屏 | Fullscreen API |
| 键盘控制 | 左右键切换页面 | JavaScript keydown |
| 播放控制 | 播放/暂停自动切换 | setInterval |
