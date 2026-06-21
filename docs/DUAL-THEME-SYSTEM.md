# XTodo 双色调 UI/UX 设计系统

> 一套基于 CSS 自定义属性的**深色/浅色双主题**方案，适用于纯前端、零构建的项目。
> 核心理念：通过 `data-theme` 属性切换，所有颜色由 CSS 变量驱动，JS 仅负责切换开关。

---

## 目录

1. [架构总览](#1-架构总览)
2. [主题变量清单](#2-主题变量清单)
3. [深色主题（默认）](#3-深色主题默认)
4. [浅色主题](#4-浅色主题)
5. [主题切换机制](#5-主题切换机制)
6. [组件级覆盖](#6-组件级覆盖)
7. [按钮系统](#7-按钮系统)
8. [排版与字体](#8-排版与字体)
9. [动效与阴影](#9-动效与阴影)
10. [迁移指南](#10-迁移指南)

---

## 1. 架构总览

### 1.1 文件结构

| 文件 | 用途 |
|------|------|
| `styles.css` | 全部样式（~1900 行），两套主题变量 + 组件样式 |
| `script.js` | `defaultSettings.theme` 配置 + `applySettings()` 切换 |
| `index.html` | `<html>` 无默认 `data-theme`，JS 启动时设置 |

### 1.2 技术原理

```
:root  （深色变量）            [data-theme="light"]  （浅色变量）
  ├── --bg-dark: #030507         ├── --bg-dark: #eef0f3
  ├── --text-primary: #eef5ff    ├── --text-primary: #1a2332
  └── ...                        └── ...

       ↓ 组件 CSS 中使用 var()        ↓
  所有组件自动响应主题切换，无需改组件样式
```

主题切换即 `document.documentElement.dataset.theme = 'dark' | 'light'`，CSS 变量自动级联生效。

### 1.3 关键设计决策

- **CSS 变量驱动**：两套变量完全覆盖，组件不写死颜色
- **主题色分离**：`--primary` 可在运行时由用户自定义覆盖（JS 设置 `style.setProperty`）
- **深色为默认**：`:root` 为深色变量，`[data-theme="light"]` 为增量覆盖
- **中性灰边框**：浅色模式使用中性灰边框而非绿调，保持清爽

---

## 2. 主题变量清单

所有 CSS 变量按功能分组，每个变量在两个主题中有独立取值。

### 2.1 品牌色

| 变量 | 深色值 | 浅色值 | 用途 |
|------|--------|--------|------|
| `--primary` | `#4bcfa0` | `#3cb38a` | 主色（按钮高亮、选中态） |
| `--primary-light` | `#76ffc4` | `#5ece9e` | 主色高亮（hover 文本） |
| `--primary-dark` | `#0e5a43` | `#1a7a58` | 主色深色（选中背景） |

### 2.2 背景层级

| 变量 | 深色值 | 浅色值 | 用途 |
|------|--------|--------|------|
| `--bg-dark` | `#030507` | `#eef0f3` | 整体画布背景 |
| `--bg-surface` | `rgba(18,24,34,0.85)` | `rgba(255,255,255,0.98)` | 顶栏/模态框表面 |
| `--bg-surface-hover` | `rgba(24,32,44,0.92)` | `#f5f6f8` | 表面 hover 态 |
| `--bg-card` | `rgba(30,40,55,0.6)` | `#ffffff` | 卡片底色 |
| `--bg-card-hover` | `rgba(36,48,66,0.7)` | `#fafbfc` | 卡片 hover |
| `--bg-column` | `rgba(8,12,18,0.55)` | `rgba(235,237,240,0.6)` | 看板列背景 |
| `--bg-input` | `rgba(0,0,0,0.3)` | `rgba(0,0,0,0.03)` | 输入框背景 |

### 2.3 文字层级

| 变量 | 深色值 | 浅色值 | 用途 |
|------|--------|--------|------|
| `--text-primary` | `#eef5ff` | `#1a2332` | 主标题、重要数据 |
| `--text-secondary` | `#b9d9ff` | `#4a5568` | 正文、标签 |
| `--text-muted` | `#7c9eb0` | `#8896a6` | 辅助说明、占位符 |
| `--text-dim` | `#4a6a7a` | `#bcc4d0` | 最弱层级、装饰文字 |

**层级关系**：primary > secondary > muted > dim，每个层级降低约 30% 对比度。

### 2.4 状态色

| 变量 | 深色值 | 浅色值 | 用途 |
|------|--------|--------|------|
| `--danger` | `#ff6666` | `#d94c4c` | 紧急、删除、逾期 |
| `--danger-bg` | `rgba(255,102,102,0.12)` | `rgba(217,76,76,0.08)` | danger 背景 |
| `--warning` | `#ffcc00` | `#d49c00` | 警告、ALT 标志 |
| `--warning-bg` | `rgba(255,204,0,0.12)` | `rgba(212,156,0,0.08)` | warning 背景 |
| `--info` | `#4fbcff` | `#3a9bd5` | 信息、CQO 标志 |
| `--info-bg` | `rgba(79,188,255,0.12)` | `rgba(58,155,213,0.08)` | info 背景 |
| `--success` | `#4bcfa0` | `#3cb38a` | 成功、完成状态 |

### 2.5 边框

| 变量 | 深色值 | 浅色值 | 用途 |
|------|--------|--------|------|
| `--border-color` | `rgba(90,215,175,0.5)` | `rgba(0,0,0,0.16)` | 高可见边框 |
| `--border-color-dim` | `rgba(80,210,165,0.28)` | `rgba(0,0,0,0.08)` | 默认边框 |
| `--border-color-faint` | `rgba(80,210,165,0.16)` | `rgba(0,0,0,0.04)` | 极弱边框 |

> 浅色主题使用中性灰边框（非绿色调），以获得更干净的视觉表现。

### 2.6 阴影

| 变量 | 深色值 | 浅色值 | 用途 |
|------|--------|--------|------|
| `--shadow-card` | `0 2px 10px rgba(0,0,0,0.25)` | `0 1px 3px rgba(0,0,0,0.06)` | 卡片 hover |
| `--shadow-card-dragging` | `0 8px 24px rgba(0,0,0,0.3)` | `0 4px 16px rgba(0,0,0,0.08)` | 拖拽态 |
| `--shadow-modal` | `0 16px 48px rgba(0,0,0,0.4)` | `0 4px 24px rgba(0,0,0,0.10)` | 模态框 |
| `--shadow-datepicker` | `0 8px 24px rgba(0,0,0,0.5)` | `0 4px 16px rgba(0,0,0,0.08)` | 日期选择器 |

### 2.7 杂项

| 变量 | 深色值 | 浅色值 | 用途 |
|------|--------|--------|------|
| `--bg-overlay` | `rgba(0,0,0,0.7)` | `rgba(200,205,210,0.55)` | 模态遮罩 |
| `--bg-overlay-heavy` | `rgba(0,0,0,0.8)` | `rgba(200,205,210,0.75)` | 加载遮罩 |
| `--bg-datepicker` | `#1a2230` | `#ffffff` | 日历背景 |
| `--hover-bg` | `rgba(255,255,255,0.04)` | `rgba(0,0,0,0.03)` | 通用悬停 |
| `--hover-bg-strong` | `rgba(255,255,255,0.06)` | `rgba(0,0,0,0.06)` | 强悬停 |
| `--primary-rgb` | `75, 207, 160` | `60, 179, 138` | RGB 分量（用于 rgba） |
| `--tag-bg` | `rgba(75,207,160,0.1)` | `rgba(60,179,138,0.07)` | 标签背景 |
| `--primary-hover-bg` | `rgba(75,207,160,0.04)` | `rgba(60,179,138,0.05)` | 主色悬停背景 |
| `--drag-over-bg` | `rgba(75,207,160,0.06)` | `rgba(60,179,138,0.07)` | 拖拽经过背景 |
| `--scrollbar-thumb` | `rgba(75,207,160,0.25)` | `rgba(0,0,0,0.15)` | 滚动条滑块 |
| `--scrollbar-thumb-hover` | `rgba(75,207,160,0.4)` | `rgba(0,0,0,0.25)` | 滑块悬停 |
| `--column-count-bg` | `rgba(255,255,255,0.04)` | `rgba(0,0,0,0.04)` | 列计数徽章 |
| `--select-arrow` | SVG `fill=#7c9eb0` | SVG `fill=#8896a6` | 下拉箭头 |

---

## 3. 深色主题（默认）

### 3.1 视觉风格

```
背景：极深黑 #030507
表面：半透明 RGBA 分层，backdrop-filter: blur(16px) 毛玻璃
卡片：半透明深蓝灰，hover 轻微提亮
文字：冷白 #eef5ff → 冰蓝 #b9d9ff → 灰蓝 #7c9eb0
边框：暗绿色调，半透明
阴影：深沉 rgba(0,0,0,0.25~0.5)
氛围：沉浸、专注、工业感
```

### 3.2 适用场景

- 暗光环境下的长时间使用
- 数据密集的后台/看板工具
- 强调沉浸感与专注度的工具型应用

---

## 4. 浅色主题

### 4.1 视觉风格

```
背景：浅灰 #eef0f3
表面：近乎实心白 rgba(255,255,255,0.98)，无毛玻璃
卡片：纯白 #ffffff，hover 极浅灰 #fafbfc
文字：深蓝黑 #1a2332 → 灰蓝 #4a5568 → 灰 #8896a6
边框：中性灰 rgba(0,0,0,0.04~0.16)
阴影：极淡 rgba(0,0,0,0.03~0.10)
氛围：清爽、干净、高效
```

### 4.2 浅色主题独有处理

- **无毛玻璃**：`backdrop-filter: none`
- **中性灰边框**：非绿色调，所有 `.column`、`.card`、`.form-input` 等均有清晰边界
- **更多结构边框**：column-header、column-footer、modal-header/footer 均有分割线
- **按钮边框实线**：`.btn-add-card`、`.btn-add-column` 从虚线改为实线

---

## 5. 主题切换机制

### 5.1 CSS 层

```css
/* 深色（默认）- 作用于所有元素 */
:root { --bg-dark: #030507; ... }

/* 浅色 - 通过 data-theme 激活 */
[data-theme="light"] { --bg-dark: #eef0f3; ... }
```

组件样式只引用变量，不写具体颜色：

```css
.card {
    background: var(--bg-card);
    border: 1px solid var(--border-color-faint);
}
```

### 5.2 JS 切换

```js
// defaultSettings
const defaultSettings = {
    theme: 'dark',  // 'dark' | 'light'
    themeColor: '#4bcfa0',
    systemName: 'XTodo'
};

// applySettings
function applySettings() {
    document.documentElement.dataset.theme = userSettings.theme;
    // 用户自定义主色覆盖
    if (userSettings.themeColor) {
        document.documentElement.style.setProperty('--primary', userSettings.themeColor);
    }
}
```

### 5.3 关键实现细节

1. **初始化**：`init()` 中调用 `loadSettings()` → `applySettings()`，启动时即设定 `data-theme`
2. **持久化**：`userSettings` 存入 `localStorage.xtodo_settings`
3. **用户覆盖**：`--primary` 通过 `style.setProperty` 运行时覆盖，优先级高于主题默认
4. **组件级覆盖**：少数硬编码颜色（如 flag 徽章）需额外 `[data-theme="light"] .xxx` 规则

---

## 6. 组件级覆盖

部分组件使用了硬编码颜色（非变量），需在浅色主题下单独覆盖：

### 6.1 卡片标志徽章

```css
[data-theme="light"] .card-flag.flag-urgent {
    color: #d94c4c;
    border: 1px solid rgba(217, 76, 76, 0.3);
    background: rgba(217, 76, 76, 0.06);
}
[data-theme="light"] .card-flag.flag-cqo {
    color: #3a9bd5;
    border: 1px solid rgba(58, 155, 213, 0.3);
    background: rgba(58, 155, 213, 0.06);
}
[data-theme="light"] .card-flag.flag-alt {
    color: #d49c00;
    border: 1px solid rgba(212, 156, 0, 0.3);
    background: rgba(212, 156, 0, 0.06);
}
```

### 6.2 界面结构

```css
[data-theme="light"] .column {
    border: 1px solid rgba(0, 0, 0, 0.08);
}
[data-theme="light"] .card {
    border: 1px solid rgba(0, 0, 0, 0.07);
}
[data-theme="light"] .form-input,
[data-theme="light"] .form-select {
    border: 1px solid rgba(0, 0, 0, 0.10);
}
[data-theme="light"] .column-header {
    border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}
[data-theme="light"] .modal-header {
    border-bottom: 1px solid rgba(0, 0, 0, 0.08);
}
[data-theme="light"] .modal-footer {
    border-top: 1px solid rgba(0, 0, 0, 0.08);
}
[data-theme="light"] #status-bar {
    border-top: 1px solid rgba(0, 0, 0, 0.08);
}
```

### 6.3 开关控件

```css
[data-theme="light"] .toggle-slider {
    background: rgba(0, 0, 0, 0.06);
}
[data-theme="light"] .toggle-slider::after {
    background: #b0bac8;
}
```

### 6.4 滚动条

```css
[data-theme="light"] ::-webkit-scrollbar-thumb {
    background: rgba(0, 0, 0, 0.12);
}
[data-theme="light"] ::-webkit-scrollbar-thumb:hover {
    background: rgba(0, 0, 0, 0.2);
}
```

---

## 7. 按钮系统

### 7.1 基础按钮 `.btn`

```css
.btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 5px 12px;
    height: 30px;
    border: 1px solid var(--border-color-dim);
    background: transparent;
    color: var(--text-secondary);
    font-size: var(--font-size-sm);
    font-weight: 500;
    cursor: pointer;
    transition: all var(--transition-fast);
}
.btn:hover {
    background: var(--bg-surface-hover);
    border-color: var(--border-color);
    color: var(--text-primary);
}
```

### 7.2 按钮变体

| 类名 | 用途 | 关键样式 |
|------|------|---------|
| `.btn-primary` | 主要操作 | `rgba(var(--primary-rgb), 0.08)` 背景 |
| `.btn-accent` | 强调操作 | `rgba(var(--primary-rgb), 0.12)` 背景 + `--primary-light` 文字 |
| `.btn-icon` | 图标按钮 | `30x30` 方形，透明边框，hover 时显示 |
| `.btn-danger` | 危险操作 | `--danger` 边框 + 文字 |
| `.btn-ghost` | 次要用 | 透明边框，仅 hover 显示背景 |
| `.btn-lg` | 大尺寸 | 高度 36px |

### 7.3 主题色覆盖

所有 `.btn-primary` 和 `.btn-accent` 的色值均使用 `rgba(var(--primary-rgb), X)` 模式，确保跟随用户自定义主色：

```css
.btn-primary {
    background: rgba(var(--primary-rgb), 0.08);
    border-color: rgba(var(--primary-rgb), 0.35);
    color: var(--primary);
}
```

---

## 8. 排版与字体

### 8.1 字体栈

```css
--font-family: 'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif;
--font-mono: 'Roboto Mono', 'Cascadia Code', 'Fira Code', monospace;
```

### 8.2 字号系统

| 变量 | 值 | 用途 |
|------|----|------|
| `--font-size-xs` | 11px | 徽章、标签、辅助信息 |
| `--font-size-sm` | 12px | 按钮、表单标签、统计数据 |
| `--font-size-base` | 13px | 正文、卡片标题 |
| `--font-size-lg` | 15px | 模态框标题 |
| `--font-size-xl` | 18px | Logo |

### 8.3 文字色阶

每个主题 4 级文字色阶，依次递减约 30% 对比度：

```
深色：eef5ff → b9d9ff → 7c9eb0 → 4a6a7a
浅色：1a2332 → 4a5568 → 8896a6 → bcc4d0
```

始终使用 `var(--text-xxx)`，不出现硬编码文字颜色。

---

## 9. 动效与阴影

### 9.1 过渡

| 变量 | 值 | 用途 |
|------|----|------|
| `--transition-fast` | 0.12s ease | hover、focus 即时反馈 |
| `--transition-normal` | 0.2s ease | 拖拽、弹窗等较复杂动效 |

### 9.2 动画关键帧

```css
@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}
@keyframes modalSlideIn {
    from { opacity: 0; transform: translateY(12px) scale(0.98); }
    to { opacity: 1; transform: translateY(0) scale(1); }
}
```

### 9.3 阴影策略

两种主题的阴影方向相反：
- **深色**：阴影较大、较暗（`rgba(0,0,0,0.25~0.5)`），模拟环境光吸收
- **浅色**：阴影较小、较淡（`rgba(0,0,0,0.03~0.10)`），模拟环境光反射

---

## 10. 迁移指南

### 10.1 将本方案引入新项目

1. **复制变量**：将 `:root` 和 `[data-theme="light"]` 所有变量复制到项目 CSS
2. **组件改造**：将所有硬编码颜色替换为 `var(--xxx)` 引用
3. **JS 集成**：复制 `defaultSettings` + `loadSettings()` + `applySettings()`
4. **主题切换 UI**：参考 `settings-modal` 中的 `theme-toggle-group`

### 10.2 常见坑点

- **`rgba(var(--primary), 0.1)` 不生效**：因 `--primary` 是 HEX 值。解决方案是用 `--primary-rgb` 存 RGB 分量，写作 `rgba(var(--primary-rgb), 0.1)`
- **backdrop-filter 在浅色模式显得脏**：浅色模式去掉 blu r，用实色背景 + 细边框替代
- **selection 颜色**：需用 `rgba(var(--primary-rgb), 0.3)` 避免主题切换后颜色不协调

### 10.3 变量命名约定

```
--{category}-{property}[-modifier]

示例：
--bg-card          背景 - 卡片
--text-secondary   文字 - 次级
--border-color-dim 边框 - 颜色 - 暗淡
--shadow-card      阴影 - 卡片
```

遵循此约定，新变量名一目了然，无需查阅文档。

---

> **XTodo** — LocalNexus 卡片式任务管理系统
> 版本 `0.2.0` | 设计系统文档 `v1.0`
