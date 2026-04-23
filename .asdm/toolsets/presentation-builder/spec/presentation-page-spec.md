# Presentation Page Specification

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

本规范定义了演示站点中每个页面（幻灯片）的 HTML 结构要求。每个 Markdown 一级标题生成一个独立的演示页面，包含标题、内容和交互元素。

**主要用途**：
- 定义演示页面的 HTML 结构
- 指导 Markdown 到 HTML 的转换
- 确保页面响应式和可访问性

---

## Document Structure

### HTML Page Structure

使用以下模板结构生成演示页面：

```html
<!DOCTYPE html>
<html lang="<语言代码>">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><页面标题></title>
    <link rel="stylesheet" href="css/presentation.css">
</head>
<body>
    <div class="presentation-container">
        <div class="slides-wrapper">
            <!-- Slide 1 -->
            <section class="slide" data-slide="1">
                <div class="slide-content">
                    <h1 class="slide-title"><一级标题></h1>
                    <div class="slide-body">
                        <h2><二级标题></h2>
                        <p><段落内容></p>
                        <!-- 更多内容 -->
                    </div>
                </div>
            </section>
        </div>

        <!-- Navigation Controls -->
        <nav class="presentation-nav">
            <button class="nav-btn prev-btn" aria-label="上一页">←</button>
            <div class="slide-indicator">
                <span class="current">1</span> / <span class="total">N</span>
            </div>
            <button class="nav-btn next-btn" aria-label="下一页">→</button>
        </nav>

        <!-- Control Bar -->
        <div class="control-bar">
            <button class="control-btn play-btn" aria-label="播放">
                <span class="icon">▶</span>
            </button>
            <button class="control-btn fullscreen-btn" aria-label="全屏">
                <span class="icon">⛶</span>
            </button>
            <div class="progress-bar">
                <div class="progress-fill"></div>
            </div>
        </div>
    </div>

    <script src="js/presentation.js"></script>
</body>
</html>
```

---

## Section Guidelines

### 1. Slide Structure

每个幻灯片（slide）代表 Markdown 的一个一级标题。

**HTML 结构**：
```html
<section class="slide" data-slide="<序号>">
    <div class="slide-content">
        <h1 class="slide-title"><标题></h1>
        <div class="slide-body">
            <!-- 二级/三级标题内容 -->
        </div>
    </div>
</section>
```

**必需元素**：
- `section.slide`：幻灯片容器
- `data-slide`：页面序号属性
- `.slide-title`：页面标题（h1）
- `.slide-body`：内容区域

### 2. Content Elements

#### 2.1 标题

**支持级别**：
| Markdown | HTML | 样式类 |
|----------|------|--------|
| `## 二级标题` | `<h2>` | `.slide-h2` |
| `### 三级标题` | `<h3>` | `.slide-h3` |

**示例**：
```html
<h2 class="slide-h2">功能特性</h2>
<h3 class="slide-h3">核心功能</h3>
```

#### 2.2 段落

```html
<p class="slide-p"><文本内容></p>
```

#### 2.3 列表

**无序列表**：
```html
<ul class="slide-ul">
    <li><列表项></li>
</ul>
```

**有序列表**：
```html
<ol class="slide-ol">
    <li><列表项></li>
</ol>
```

#### 2.4 代码块

```html
<pre class="slide-pre"><code class="slide-code"><代码></code></pre>
```

#### 2.5 图片

```html
<figure class="slide-figure">
    <img src="<图片路径>" alt="<替代文本>" class="slide-img">
    <figcaption class="slide-figcaption"><说明></figcaption>
</figure>
```

#### 2.6 链接

```html
<a href="<链接地址>" class="slide-link" target="_blank"><链接文本></a>
```

### 3. Navigation Controls

导航控制区域。

**元素说明**：
| 元素 | 类名 | 功能 |
|------|------|------|
| 上一页按钮 | `.prev-btn` | 切换到上一页 |
| 下一页按钮 | `.next-btn` | 切换到下一页 |
| 页码指示器 | `.slide-indicator` | 显示当前页/总页数 |

### 4. Control Bar

控制栏区域。

**元素说明**：
| 元素 | 类名 | 功能 |
|------|------|------|
| 播放按钮 | `.play-btn` | 自动播放/暂停 |
| 全屏按钮 | `.fullscreen-btn` | 切换全屏模式 |
| 进度条 | `.progress-bar` | 显示播放进度 |

---

## Responsive Design

### Breakpoints

```css
/* 桌面端 */
@media (min-width: 1024px) {
    .slide-title { font-size: 3rem; }
}

/* 平板端 */
@media (min-width: 768px) and (max-width: 1023px) {
    .slide-title { font-size: 2.5rem; }
}

/* 移动端 */
@media (max-width: 767px) {
    .slide-title { font-size: 2rem; }
}
```

### Accessibility

**必需的无障碍特性**：
- 所有按钮有 `aria-label`
- 图片有 `alt` 属性
- 键盘导航支持
- 焦点状态可见

---

## Usage Guidelines

当转换 Markdown 到演示页面时：

1. **解析标题层级**：
   - `# 标题` → 新幻灯片
   - `## 标题` → 幻灯片内容
   - `### 标题` → 幻灯片子内容

2. **保持格式**：
   - 代码块保留缩进和语法高亮
   - 列表保持嵌套结构
   - 图片保持比例

3. **处理链接**：
   - 外部链接添加 `target="_blank"`
   - 内部链接保持相对路径

4. **优化图片**：
   - 复制图片到 `assets/` 目录
   - 更新 HTML 中的图片路径

---

## Output Format

**格式**：HTML5
**位置**：`.asdm/workspace/presentation/<project-name>/index.html`
**CSS 文件**：`.asdm/workspace/presentation/<project-name>/css/presentation.css`
**JS 文件**：`.asdm/workspace/presentation/<project-name>/js/presentation.js`

---

## Best Practices

### 内容优化

1. **标题精简**：每个幻灯片标题控制在 50 字符以内
2. **内容聚焦**：每页内容不超过 5 个要点
3. **视觉层次**：合理使用二级、三级标题

### 性能优化

1. **延迟加载**：图片使用 `loading="lazy"`
2. **CSS 压缩**：生产环境压缩 CSS
3. **JS 优化**：按需加载动画

### 常见错误避免

- ❌ 标题层级混乱
- ❌ 内容过于拥挤
- ❌ 图片路径错误
- ❌ 缺少替代文本

---

## Related Documents

此规范与以下文件配合使用：

- **Action: /build-demo**：使用此规范生成页面
- **Spec: site-config-spec**：站点配置规范
- **Action: /customize-theme**：自定义页面样式

---

## Checklist

生成演示页面前，检查：

- [ ] HTML 结构完整
- [ ] 幻灯片标题正确
- [ ] 内容元素格式正确
- [ ] 导航控制存在
- [ ] 控制按钮可用
- [ ] 响应式样式已设置
- [ ] 无障碍属性完整
