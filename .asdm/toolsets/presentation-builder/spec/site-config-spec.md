# Site Config Specification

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

本规范定义了演示站点配置文件（`site-config.json`）的结构和格式要求。配置文件用于存储站点的元数据、主题设置和页面信息。

**主要用途**：
- 定义站点基本信息（名称、描述）
- 配置主题和样式选项
- 管理页面列表和导航结构
- 存储演示播放设置

---

## Document Structure

使用以下模板结构生成站点配置文件：

```json
{
  "site": {
    "name": "<站点名称>",
    "description": "<站点描述>",
    "version": "<版本号>",
    "createdAt": "<创建日期 YYYY-MM-DD>",
    "updatedAt": "<更新日期 YYYY-MM-DD>"
  },
  "theme": {
    "preset": "<预设主题: light|dark|minimalist|corporate>",
    "primaryColor": "<主色调 HEX>",
    "backgroundColor": "<背景色 HEX>",
    "textColor": "<文字颜色 HEX>",
    "accentColor": "<强调色 HEX>",
    "font": "<字体>",
    "animation": "<动画效果: fade|slide|zoom|none>"
  },
  "presentation": {
    "autoPlay": false,
    "playInterval": 5000,
    "showControls": true,
    "showProgress": true,
    "keyboardEnabled": true
  },
  "pages": [
    {
      "id": "<页面ID>",
      "title": "<页面标题>",
      "level": 1,
      "content": "<内容摘要>"
    }
  ]
}
```

**Key Elements**:
- `site`: 站点基本信息
- `theme`: 主题配置
- `presentation`: 演示播放配置
- `pages`: 页面列表

---

## Section Guidelines

### 1. Site Section

站点基本信息区域。

**必需字段**：
- `name`: 站点名称（字符串）
- `description`: 站点描述（字符串）
- `createdAt`: 创建日期（YYYY-MM-DD 格式）

**可选字段**：
- `version`: 版本号（默认 "0.0.1"）
- `updatedAt`: 最后更新日期

### 2. Theme Section

主题样式配置区域。

**预设主题选项**：
| 值 | 说明 |
|----|------|
| `light` | 明亮主题，白色背景 |
| `dark` | 深色主题，暗色背景 |
| `minimalist` | 极简风格 |
| `corporate` | 企业风格 |

**自定义颜色字段**：
- `primaryColor`: 主色调（HEX 格式，如 #3498db）
- `backgroundColor`: 背景色
- `textColor`: 文字颜色
- `accentColor`: 强调色

**其他配置**：
- `font`: 字体名称（可选）
- `animation`: 页面切换动画

### 3. Presentation Section

演示播放配置区域。

**配置选项**：
| 字段 | 类型 | 说明 |
|------|------|------|
| `autoPlay` | boolean | 是否自动播放 |
| `playInterval` | number | 自动播放间隔（毫秒） |
| `showControls` | boolean | 显示控制按钮 |
| `showProgress` | boolean | 显示进度指示器 |
| `keyboardEnabled` | boolean | 启用键盘控制 |

### 4. Pages Section

页面列表区域。

**每页配置**：
| 字段 | 类型 | 说明 |
|------|------|------|
| `id` | string | 页面唯一标识 |
| `title` | string | 页面标题 |
| `level` | number | 标题级别（1 = 一级标题） |
| `content` | string | 内容摘要 |

---

## Usage Guidelines

当生成站点配置时：

1. **读取源 Markdown**：从输入文件提取页面标题
2. **应用主题设置**：使用用户选择或默认主题
3. **生成页面列表**：根据 Markdown 结构生成页面配置
4. **保存配置文件**：输出为 JSON 格式

**重要提示**：
- 确保 JSON 格式正确
- 页面 ID 保持唯一性
- 日期使用 YYYY-MM-DD 格式

---

## Output Format

**格式**：JSON
**位置**：`.asdm/workspace/presentation/<project-name>/config/site-config.json`
**编码**：UTF-8

**示例输出路径**：
```
.asdm/workspace/presentation/my-site/config/site-config.json
```

---

## Best Practices

使用站点配置时：

1. **版本管理**：更新配置时递增版本号
2. **日期追踪**：记录创建和更新时间
3. **主题一致性**：自定义颜色时保持整体协调
4. **页面同步**：Markdown 变更时更新 pages 列表

### 常见错误避免

- ❌ 使用无效的 HEX 颜色值
- ❌ 页面 ID 重复
- ❌ 日期格式不正确
- ❌ JSON 语法错误

---

## Related Documents

此规范与以下文件配合使用：

- **Action: /build-demo**：使用此规范生成站点配置
- **Action: /customize-theme**：修改主题配置
- **Spec: presentation-page-spec**：定义页面输出格式

---

## Checklist

生成站点配置前，检查：

- [ ] JSON 格式正确
- [ ] 站点名称已设置
- [ ] 主题配置完整
- [ ] 播放设置合理
- [ ] 页面列表与 Markdown 对应
- [ ] 日期格式正确
