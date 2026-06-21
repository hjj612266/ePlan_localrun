# EnergyManagement (ePlan)

> 个人时间安排与任务管理的得力助手 — 纯本地、零依赖、即开即用

**Personal time scheduling & task management — local-first, zero-dependency, plug-and-play**

---

## 核心特点 | Key Features

- **纯本地存储** — 数据通过 File System Access API 保存在你选择的本地文件夹，不上传任何服务器
- **零构建** — 纯 HTML/CSS/JS，双击 `index.html` 即运行，无需 Node.js / npm
- **中英双语** — 完整中英文界面，自动检测浏览器语言，设置中可手动切换
- **6 大视图** — 时间轴 / 统计 / 工作流 / 便签 / 思维导图 / 设置
- **精力管理** — 精力值系统，随事件类型动态变化（工作 -100/h | 成长 -80/h | 身体 +100/h | 自由 +20/h）
- **标准化任务** — 支持每日/每周/每月重复任务模板，自动生成日程事件
- **工作流管理** — 任务→模板→子任务三级递进，内联编辑，联系人管理
- **思维导图** — 自由卡片 + 四方向锚点连线，支持贝塞尔曲线避障路由、多种线段样式
- **便签纸** — 拖拽/缩放/换色/编辑，卡通手写风格
- **深色/浅色双主题** — CSS 变量驱动，支持主题色自定义

---

> **Local-first storage** — data saved to your chosen local folder via File System Access API, never uploaded anywhere
> **Zero build** — pure HTML/CSS/JS, just double-click `index.html`, no Node.js / npm needed
> **Bilingual** — full Chinese/English UI, auto-detects browser language with manual override
> **6 views** — Timeline / Statistics / Workflow / Sticky Notes / Mind Map / Settings
> **Energy system** — energy bar changes with event types (Work -100/h | Growth -80/h | Body +100/h | Free +20/h)
> **Standard tasks** — daily/weekly/monthly recurring templates, auto-generate schedule events
> **Workflow** — three-level hierarchy (Task → Template → Subtask), inline editing, contacts
> **Mind map** — free cards + 4-direction anchor connections, Bezier obstacle avoidance, multiple line styles
> **Sticky notes** — drag/resize/color/edit, cartoon handwriting style
> **Dual theme** — CSS variable driven dark/light mode with custom accent color

---

## 快速开始 | Quick Start

### 运行要求 | Requirements
- **Chrome 86+** 或 **Edge 86+** 浏览器
- 支持 File System Access API

### 运行步骤 | Steps
1. 双击 `index.html` （或用浏览器打开）
2. 首次使用会弹出欢迎向导，点击「选择数据文件夹」
3. 选择一个本地文件夹作为数据存储位置
4. 开始使用！

> 1. Double-click `index.html` (or open in browser)
> 2. Welcome wizard appears on first launch — click "Select Data Folder"
> 3. Choose a local folder for data storage
> 4. Start using!

---

## 数据说明 | Data

所有数据以 JSON 格式存储在用户选择的本地文件夹中：

| 文件 | 说明 |
|------|------|
| `schedule.json` | 日程事件 |
| `standardTasks.json` | 标准化任务模板 |
| `workflowTemplates.json` | 工作流模板 |
| `workTasks.json` | 工作任务 |
| `contacts.json` | 联系人 |
| `notes.json` | 便签 |
| `mindmaps.json` | 思维导图 |

网页刷新后需重新授权文件夹访问权限（浏览器安全策略）。

> Web page refresh requires re-granting folder permission (browser security policy).

---

## 技术栈 | Tech Stack

- 纯 ES6+ JavaScript（~3900 行）
- 纯 CSS3（双主题变量系统）
- [Font Awesome 6](https://fontawesome.com)（CDN 图标）
- [Google Fonts](https://fonts.google.com)（Inter + Roboto Mono）
- [html2canvas](https://html2canvas.hertzen.com)（导图导出 PNG）

---

## 项目结构 | Project Structure

```
ePlan/
├── index.html          # 入口页面
├── LICENSE             # MIT 协议
├── README.md           # 本文件
├── src/
│   ├── licensing.js    # 授权验证
│   ├── i18n.js         # 中英文双语字典
│   ├── script.js       # 主逻辑（~3900 行）
│   └── styles.css      # 样式（双主题 CSS 变量）
├── docs/               # 设计文档
│   ├── VERSION.md
│   ├── corelogic.md
│   ├── LAYOUT-SYSTEM.md
│   └── DUAL-THEME-SYSTEM.md
└── data/               # 示例数据（非运行时使用）
```

---

## 许可证 | License

[MIT](LICENSE)
