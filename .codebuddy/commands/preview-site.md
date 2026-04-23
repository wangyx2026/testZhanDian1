# Instructions for preview-site action

## Purpose

本指令引导 AI 模型预览已构建的演示站点。通过启动本地预览服务器，让用户可以在浏览器中实时查看演示效果。

## Language Detection

语言检测：中文环境。所有生成的文件和内容使用简体中文。

## Context Injection

### Context Files to Read (Optional)

1. **Toolset README.md** (Recommended)
   - Path: `.asdm/toolsets/presentation-builder/README.md`
   - Purpose: 了解工具集功能

2. **Built Site** (Required)
   - Path: `.asdm/workspace/presentation/<project-name>/`
   - Purpose: 确认站点文件存在

## Steps to Preview Site

### 1. 定位站点目录

确定要预览的站点路径：
- 扫描 `.asdm/workspace/presentation/` 目录
- 列出可用的站点项目
- 如果只有一个项目，直接使用
- 如果有多个，提示用户选择

**默认路径**：
- 最新创建的站点项目
- 或用户指定的路径

### 2. 验证站点文件

检查站点文件完整性：
- 确认 `index.html` 存在
- 确认 `css/` 和 `js/` 目录存在
- 如有缺失，提示用户先运行 `/build-demo`

### 3. 启动预览服务器

使用 Python 或 Node.js 启动本地服务器：

**Python 方式**：
```bash
cd .asdm/workspace/presentation/<project-name>
python -m http.server 8080
```

**Node.js 方式**：
```bash
cd .asdm/workspace/presentation/<project-name>
npx serve .
```

### 4. 打开浏览器预览

自动打开默认浏览器：
- 使用系统命令打开浏览器
- 导航到预览地址（通常是 `http://localhost:8080`）

### 5. 显示控制说明

向用户展示控制方式：
- **键盘控制**：
  - `←` 左箭头：上一页
  - `→` 右箭头：下一页
  - `F`：全屏模式
  - `空格`：播放/暂停
- **鼠标控制**：
  - 点击控制按钮

## Execution Guidelines

### When to Use This Action

使用此 action 的场景：
- 完成站点构建后需要预览效果
- 调整样式或内容后需要查看更新
- 演示前需要确认站点正常

### Prerequisites

**前置条件**：
- 已运行 `/build-demo` 完成站点构建
- 预览端口（默认 8080）未被占用

## Usage

用户使用方式：
```
/preview-site
/preview-site my-project
```

## Output Summary

预览启动后显示：
- 预览地址：`http://localhost:8080`
- 控制方式说明
- 停止服务的方法

**注意**：预览服务器需要保持终端运行，关闭终端会停止服务器。
