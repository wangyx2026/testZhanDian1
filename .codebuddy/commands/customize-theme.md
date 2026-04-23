# Instructions for customize-theme action

## Purpose

本指令引导 AI 模型自定义演示站点的主题样式，包括颜色、字体、布局等视觉效果。

## Language Detection

语言检测：中文环境。所有生成的文件和内容使用简体中文。

## Context Injection

### Context Files to Read (Required)

1. **Toolset README.md** (Required)
   - Path: `.asdm/toolsets/presentation-builder/README.md`
   - Purpose: 理解工具集功能

2. **Current Site CSS** (Required)
   - Path: `.asdm/workspace/presentation/<project-name>/css/presentation.css`
   - Purpose: 了解当前样式结构

### Context Files to Read (Optional)

1. **Theme Spec**
   - Path: `.asdm/toolsets/presentation-builder/spec/theme-spec.md`
   - Purpose: 了解主题配置格式

## Steps to Customize Theme

### 1. 确定目标站点

识别要自定义的站点：
- 列出 `.asdm/workspace/presentation/` 下的站点项目
- 或使用用户指定的站点路径

### 2. 收集主题偏好

询问用户的主题偏好：

**预设主题**（快速选择）：
- `light`：明亮主题，白色背景
- `dark`：深色主题，暗色背景
- `minimalist`：极简风格
- `corporate`：企业风格

**自定义选项**：
- 主色调（primary color）
- 背景色（background color）
- 文字颜色（text color）
- 强调色（accent color）
- 字体族（font family）
- 动画效果（animation）

### 3. 生成或更新 CSS

根据选择生成新的 CSS：

**预设主题应用**：
```css
/* dark theme */
:root {
    --bg-primary: #1a1a2e;
    --bg-secondary: #16213e;
    --text-primary: #eaeaea;
    --accent: #0f3460;
}
```

**自定义颜色应用**：
```css
:root {
    --primary-color: #your-color;
    --bg-color: #your-bg;
    --text-color: #your-text;
    --accent-color: #your-accent;
}
```

### 4. 更新动画效果

如果用户选择了动画效果：
```css
.slide {
    transition: all 0.5s ease-in-out;
}

.slide-enter {
    animation: slideIn 0.5s forwards;
}

@keyframes slideIn {
    from { opacity: 0; transform: translateX(50px); }
    to { opacity: 1; transform: translateX(0); }
}
```

### 5. 预览效果

自动打开预览：
- 启动本地服务器（如未运行）
- 打开浏览器查看效果
- 展示调整前后的对比

## Execution Guidelines

### When to Use This Action

使用此 action 的场景：
- 用户想要更改演示站点的外观
- 需要适配品牌颜色
- 想要不同的视觉风格

### Customization Options

| 选项 | 说明 | 可选值 |
|------|------|--------|
| theme | 预设主题 | light, dark, minimalist, corporate |
| primaryColor | 主色调 | HEX 颜色值 |
| bgColor | 背景色 | HEX 颜色值 |
| textColor | 文字颜色 | HEX 颜色值 |
| font | 字体 | 系统字体或 Google Fonts |
| animation | 动画效果 | fade, slide, zoom, none |

## Usage

用户使用方式：
```
/customize-theme
/customize-theme --theme dark
/customize-theme --primary #3498db --bg #2c3e50
```

## Output Summary

完成主题定制后：
- 更新 `.asdm/workspace/presentation/<project>/css/presentation.css`
- 如果需要，更新 `index.html` 中的字体引用
- 提示用户预览查看效果
