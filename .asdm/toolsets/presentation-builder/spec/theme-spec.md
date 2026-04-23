# Theme Specification

## Language Guidelines

本文档必须使用检测到的环境响应语言。确保文档中的所有内容遵循：

1. **语言一致性**：整个文档使用相同的语言
2. **写作规范**：遵循检测到语言的写作风格和格式
3. **清晰性**：确保内容在所选语言中清晰易懂

**支持的语言**：
- 中文 (zh)
- English (en)
- 其他基于环境检测的语言

---

## Overview

本规范定义了演示站点的主题配置格式和预设主题样式。主题包括颜色方案、字体设置、动画效果等视觉元素。

**主要用途**：
- 定义主题配置结构
- 提供预设主题样式参考
- 指导主题定制流程

---

## Document Structure

### Theme Configuration

```json
{
  "theme": {
    "name": "<主题名称>",
    "type": "<主题类型: preset|custom>",
    "colors": {
      "primary": "<主色调 HEX>",
      "secondary": "<次要色 HEX>",
      "background": "<背景色 HEX>",
      "surface": "<表面色 HEX>",
      "text": "<文字色 HEX>",
      "textSecondary": "<次要文字色 HEX>",
      "accent": "<强调色 HEX>",
      "border": "<边框色 HEX>",
      "error": "<错误色 HEX>",
      "success": "<成功色 HEX>"
    },
    "typography": {
      "fontFamily": "<主字体>",
      "fontFamilyMono": "<代码字体>",
      "fontSizeBase": "<基础字号>",
      "lineHeight": "<行高>"
    },
    "spacing": {
      "unit": "<间距单位 px>",
      "small": "<小间距>",
      "medium": "<中间距>",
      "large": "<大间距>"
    },
    "animation": {
      "type": "<动画类型: fade|slide|zoom|none>",
      "duration": "<动画时长 ms>",
      "easing": "<缓动函数>"
    },
    "effects": {
      "shadow": "<阴影效果>",
      "borderRadius": "<圆角>",
      "transparency": "<透明度>"
    }
  }
}
```

---

## Preset Themes

### 1. Light Theme (明亮主题)

```css
:root {
    --bg-primary: #ffffff;
    --bg-secondary: #f5f7fa;
    --text-primary: #1a1a2e;
    --text-secondary: #666666;
    --accent: #3498db;
    --border: #e1e5eb;
}
```

**适用场景**：正式演示、商务汇报

### 2. Dark Theme (深色主题)

```css
:root {
    --bg-primary: #1a1a2e;
    --bg-secondary: #16213e;
    --text-primary: #eaeaea;
    --text-secondary: #a0a0a0;
    --accent: #00d9ff;
    --border: #2a2a4e;
}
```

**适用场景**：技术分享、夜间演示

### 3. Minimalist Theme (极简主题)

```css
:root {
    --bg-primary: #fafafa;
    --bg-secondary: #ffffff;
    --text-primary: #000000;
    --text-secondary: #888888;
    --accent: #000000;
    --border: #eeeeee;
}
```

**适用场景**：艺术展示、设计提案

### 4. Corporate Theme (企业主题)

```css
:root {
    --bg-primary: #ffffff;
    --bg-secondary: #f0f4f8;
    --text-primary: #2c3e50;
    --text-secondary: #7f8c8d;
    --accent: #2c5282;
    --border: #cbd5e0;
}
```

**适用场景**：企业内部培训

---

## Color Guidelines

### Color Format

所有颜色使用 HEX 格式：
- 6位HEX：`#3498db`
- 3位HEX：`#fff`

### Color Usage

| 颜色变量 | 用途 | 使用场景 |
|----------|------|----------|
| `primary` | 主色调 | 按钮、链接、重要元素 |
| `secondary` | 次要色 | 次要按钮、辅助元素 |
| `background` | 背景色 | 页面背景 |
| `surface` | 表面色 | 卡片、面板背景 |
| `text` | 文字色 | 主要文字 |
| `textSecondary` | 次要文字 | 辅助说明文字 |
| `accent` | 强调色 | 高亮、图标、装饰 |
| `border` | 边框色 | 分隔线、边框 |
| `error` | 错误色 | 错误提示 |
| `success` | 成功色 | 成功提示 |

### Contrast Requirements

**WCAG 2.1 合规**：
- 文字与背景对比度 ≥ 4.5:1
- 大文字对比度 ≥ 3:1
- 交互元素对比度 ≥ 3:1

---

## Typography Guidelines

### Font Stack

**推荐字体**：
```css
/* 中文 */
--font-zh: "PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif;

/* 英文 */
--font-en: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;

/* 代码 */
--font-mono: "SF Mono", "Fira Code", Consolas, monospace;
```

### Font Sizes

```css
:root {
    --font-size-xs: 12px;
    --font-size-sm: 14px;
    --font-size-base: 16px;
    --font-size-lg: 18px;
    --font-size-xl: 24px;
    --font-size-2xl: 32px;
    --font-size-3xl: 48px;
    --font-size-4xl: 64px;
}
```

### Line Height

```css
--line-height-tight: 1.25;
--line-height-normal: 1.5;
--line-height-relaxed: 1.75;
```

---

## Animation Guidelines

### Animation Types

| 类型 | 效果 | 适用场景 |
|------|------|----------|
| `fade` | 淡入淡出 | 内容切换 |
| `slide` | 滑动 | 页面导航 |
| `zoom` | 缩放 | 强调展示 |
| `none` | 无动画 | 简单演示 |

### Animation Properties

```css
.slide {
    transition-property: opacity, transform;
    transition-duration: 500ms;
    transition-timing-function: ease-in-out;
}

.slide-enter {
    animation: slideIn 0.5s ease-out forwards;
}

@keyframes slideIn {
    from {
        opacity: 0;
        transform: translateX(50px);
    }
    to {
        opacity: 1;
        transform: translateX(0);
    }
}
```

### Animation Performance

1. **使用 transform**：避免使用 top/left 动画
2. **启用 GPU 加速**：`transform: translateZ(0)`
3. **减少重绘**：`will-change` 属性谨慎使用

---

## Effects Guidelines

### Shadows

```css
--shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
--shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
--shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1);
--shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.15);
```

### Border Radius

```css
--radius-sm: 4px;
--radius-md: 8px;
--radius-lg: 12px;
--radius-full: 9999px;
```

### Transparency

```css
--opacity-hover: 0.8;
--opacity-active: 0.6;
--opacity-disabled: 0.4;
```

---

## Usage Guidelines

当自定义主题时：

1. **选择预设或自定义**：
   - 快速方案：选择预设主题
   - 定制方案：修改颜色和样式

2. **应用主题变量**：
   - 在 CSS 中使用 CSS 变量
   - 确保变量定义在 `:root`

3. **测试响应式**：
   - 在不同设备上测试
   - 验证对比度和可读性

---

## Output Format

**主题配置文件**：
- JSON：`config/theme-config.json`
- CSS：`css/presentation.css`

**主题应用流程**：
1. 读取主题配置
2. 生成 CSS 变量
3. 应用到页面元素

---

## Best Practices

1. **颜色协调**：主色调和背景色保持协调
2. **可访问性**：确保满足对比度要求
3. **性能优先**：动画简洁、不卡顿
4. **一致性**：保持整体风格统一

### 常见错误避免

- ❌ 颜色对比度不足
- ❌ 字体过小难阅读
- ❌ 动画过于花哨
- ❌ 风格不统一

---

## Related Documents

此规范与以下文件配合使用：

- **Action: /customize-theme**：自定义主题操作
- **Action: /build-demo**：构建时应用主题
- **Spec: site-config-spec**：站点配置中的主题部分

---

## Checklist

应用主题前，检查：

- [ ] 颜色值格式正确
- [ ] 对比度满足要求
- [ ] 字体加载正常
- [ ] 动画流畅
- [ ] 响应式正常
- [ ] 无视觉错误
