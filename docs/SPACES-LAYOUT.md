# NexusGrid Spaces 分区面板布局系统

> 基于 **分区面板 (Spaces Panel)** + **Bento Grid** 的内容布局方案。用户按场景（工作/个人/学习等）组织网址，每个场景一个颜色编码的独立面板，面板内部以 Bento Grid 排列 URL 卡片。

---

## 1. 布局架构

### 1.1 整体页面结构（继承 LAYOUT-SYSTEM.md）

```
┌─ #top-bar ───────────────────── 52px ──┐
│  [≡ 菜单] NexusGrid  │  [+]  [CMD+K]   │
├─ #main-container ────── flex:1 ────────┤
│  ┌ #view-switcher ┤  ┌ .view-content ┐ │
│  │  (48px 纵向导航) │  │              │ │
│  │  工作 🟠        │  │  Spaces      │ │
│  │  个人 🟢        │  │  面板区域     │ │
│  │  学习 🔵        │  │              │ │
│  │  设计 🟣        │  │              │ │
│  └─────────────────┘  └──────────────┘ │
├─ #status-bar ────────────── 28px ──────┤
│  📦 42 个收藏 · 🟢 3个在线             │
└────────────────────────────────────────┘
```

### 1.2 关键尺寸

| 区域 | 高度/宽度 | 说明 |
|------|----------|------|
| `#top-bar` | 52px | 固定顶部栏 |
| `#view-switcher` | 48px 宽 | Space 切换器（纵向） |
| `.view-content` | `flex: 1` | 主内容区，填充剩余空间 |
| `#status-bar` | 28px | 固定底部状态栏 |

---

## 2. Spaces 面板系统

### 2.1 面板结构

```
┌─ panel-header ───────────────────── 40px ─┐
│  🟠 工作  ·  12 个网址     [━][+][⋯]      │
├─ panel-body ──────────────── auto ────────┤
│  ┌──────────────────────────────────────┐ │
│  │       Bento Grid  卡片区域            │ │
│  │  ┌────┐ ┌────┐ ┌────┐ ┌────┐       │ │
│  │  │    │ │    │ │    │ │    │       │ │
│  │  │ A  │ │ B  │ │ C  │ │ D  │       │ │
│  │  │    │ │    │ │    │ │    │       │ │
│  │  └────┘ └────┘ └────┘ └────┘       │ │
│  │  ┌──────────┐ ┌────┐ ┌────┐       │ │
│  │  │    E     │ │ F  │ │ G  │       │ │
│  │  │  2×1     │ │    │ │    │       │ │
│  │  └──────────┘ └────┘ └────┘       │ │
│  └──────────────────────────────────────┘ │
└────────────────────────────────────────────┘
    ↑ 1px 半透明边框，毛玻璃背景
```

### 2.2 面板头部 (Panel Header)

```html
<div class="panel" data-space="work">
  <div class="panel__header">
    <div class="panel__header-left">
      <span class="panel__indicator" style="--space-color: var(--space-work)"></span>
      <span class="panel__title">工作</span>
      <span class="panel__count">12 个网址</span>
    </div>
    <div class="panel__header-right">
      <button class="panel__btn" title="折叠">━</button>
      <button class="panel__btn" title="添加">+</button>
      <button class="panel__btn" title="更多">⋯</button>
    </div>
  </div>
  <div class="panel__body">
    <!-- Bento Grid 卡片区域 -->
  </div>
</div>
```

```css
.panel {
  background: var(--glass-heavy);
  backdrop-filter: blur(var(--blur-heavy));
  border: 1px solid var(--border-default);
  /* 直角工业风 */
  border-radius: 0;
  transition: border-color 0.2s ease;
}

.panel:hover {
  border-color: var(--border-hover);
}

.panel__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 40px;
  padding: 0 12px;
  border-bottom: 1px solid var(--border-default);
  user-select: none;
}

.panel__header-left {
  display: flex;
  align-items: center;
  gap: 8px;
}

.panel__indicator {
  width: 8px;
  height: 8px;
  background: var(--space-color);
  border-radius: 0;  /* 直角指示器 */
}

.panel__title {
  font-size: var(--text-md);
  font-weight: var(--weight-semibold);
  color: var(--text-primary);
}

.panel__count {
  font-size: var(--text-xs);
  font-family: var(--font-mono);
  color: var(--text-dim);
}

.panel__header-right {
  display: flex;
  align-items: center;
  gap: 2px;
  opacity: 0;
  transition: opacity 0.15s ease;
}

.panel:hover .panel__header-right {
  opacity: 1;
}

.panel__btn {
  width: 26px;
  height: 26px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  color: var(--text-muted);
  font-size: 14px;
  cursor: pointer;
  transition: color 0.15s, background 0.15s;
}

.panel__btn:hover {
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.05);
}

.panel__body {
  padding: var(--space-3);
}
```

### 2.3 面板折叠/展开

```css
.panel--collapsed .panel__body {
  display: none;
}

.panel--collapsed .panel__header {
  border-bottom: none;
}

/* 动画折叠 - 使用 grid-template-rows 实现平滑高度过渡 */
.panel__body-wrapper {
  display: grid;
  grid-template-rows: 1fr;
  transition: grid-template-rows 0.3s var(--ease-out);
}

.panel--collapsed .panel__body-wrapper {
  grid-template-rows: 0fr;
}

.panel__body-inner {
  overflow: hidden;
}
```

### 2.4 颜色编码系统

| Space | CSS 变量 | 色值 | 用途示例 |
|-------|---------|------|---------|
| 工作 🟠 | `--space-work` | `#f59e0b` | Jira, GitHub, Slack, Email |
| 个人 🟢 | `--space-personal` | `#4bcfa0` | Notion, 银行, 购物 |
| 学习 🔵 | `--space-study` | `#3b82f6` | MDN, Udemy, 博客, 文档 |
| 设计 🟣 | `--space-design` | `#8b5cf6` | Figma, Dribbble, Behance |
| 娱乐 🔴 | `--space-entertain` | `#ef4444` | YouTube, Twitch, Netflix |
| 其他 ⚪ | `--space-other` | `#6b7280` | 未分类 |

颜色编码的使用：

```css
/* 面板指示点 */
.panel__indicator {
  background: var(--space-color);
}

/* 面板头部左侧色条 */
.panel--space-work   { border-left: 2px solid var(--space-work); }
.panel--space-personal  { border-left: 2px solid var(--space-personal); }
.panel--space-study     { border-left: 2px solid var(--space-study); }
.panel--space-design    { border-left: 2px solid var(--space-design); }
.panel--space-entertain { border-left: 2px solid var(--space-entertain); }
.panel--space-other     { border-left: 2px solid var(--space-other); }

/* 卡片 accent 边框（hover 时对应分组的颜色） */
.panel--space-work .url-card:hover {
  border-color: rgba(245, 158, 11, 0.3);
}
.panel--space-personal .url-card:hover {
  border-color: rgba(75, 207, 160, 0.3);
}
/* ... 以此类推 */
```

---

## 3. Bento Grid 卡片布局

### 3.1 默认网格：统一 1×1 卡片

```css
.bento-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: var(--space-3);
}

.bento-grid__item {
  /* 卡片高度自适应内容 */
  min-height: 100px;
}
```

### 3.2 进阶网格：非对称 Bento（可为特定面板启用）

```css
.bento-grid--advanced {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-3);
  grid-auto-flow: dense;
}

/* 卡片尺寸控制 */
.bento-grid__item { grid-column: span 1; grid-row: span 1; }
.bento-grid__item--wide { grid-column: span 2; }
.bento-grid__item--tall { grid-row: span 2; }
.bento-grid__item--hero { grid-column: span 2; grid-row: span 2; }
```

### 3.3 Bento 布局示例

```
4 列基础网格 - 非对称排列示例：

┌──────────┬──────────┬──────┬──────┐
│    A     │    B     │  C   │  D   │
│  (2×1)   │  (2×1)   │ (1×1)│ (1×1)│
├──────────┴──────────┼──────┼──────┤
│         E           │  F   │  G   │
│      (2×1)          │ (1×1)│ (1×1)│
├──────┬──────┬───────┴──────┴──────┤
│  H   │  I   │         J          │
│(1×1) │(1×1) │      (2×1)         │
└──────┴──────┴────────────────────┘
```

### 3.4 响应式断点

```css
/* Desktop: 4 列 */
@media (min-width: 1200px) {
  .bento-grid { grid-template-columns: repeat(4, 1fr); }
}

/* Small desktop: 3 列 */
@media (min-width: 992px) and (max-width: 1199px) {
  .bento-grid { grid-template-columns: repeat(3, 1fr); }
}

/* Tablet: 2 列 */
@media (min-width: 576px) and (max-width: 991px) {
  .bento-grid { grid-template-columns: repeat(2, 1fr); }
}

/* Mobile: 1 列 */
@media (max-width: 575px) {
  .bento-grid { grid-template-columns: 1fr; }
  .bento-grid__item--wide,
  .bento-grid__item--hero {
    grid-column: span 1;
  }
  .bento-grid__item--tall,
  .bento-grid__item--hero {
    grid-row: span 1;
  }
}
```

### 3.5 面板宽度自适应

面板（panel）本身是垂直堆叠的，宽度始终为父容器 `.view-content` 的 100%。面板内部的 Bento Grid 响应式变化无需修改面板本身。

---

## 4. Spaces 切换器 (#view-switcher)

### 4.1 结构

```
┌── #view-switcher ── 48px ──┐
│  🟠                       │  ← 工作 (已选中)
│  🟢                       │  ← 个人
│  🔵                       │  ← 学习
│  🟣                       │  ← 设计
│  🔴                       │  ← 娱乐
│  ⚪                       │  ← 其他
│  ───                     │  ← 分割线
│  +                       │  ← 添加 Space
│  ≡                       │  ← 排序/管理
└──────────────────────────┘
```

### 4.2 切换行为

| 交互 | 行为 |
|------|------|
| **点击切换器项** | 仅显示该 Space 的面板，隐藏其他 |
| **全部显示** | 点击当前选中的项，或点击顶部 "全部" |
| **添加** | 弹出命名对话框，创建新 Space |
| **拖拽排序** | 支持在切换器中拖拽调整顺序 |
| **右键** | 重命名/删除/更改颜色 |

```css
.view-switcher {
  width: 48px;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 8px 0;
  gap: 4px;
  border-right: 1px solid var(--border-default);
  background: var(--bg-surface);
}

.switcher-item {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border: none;
  background: transparent;
  font-size: 16px;
  transition: background 0.15s ease;
  position: relative;
}

.switcher-item:hover {
  background: rgba(255, 255, 255, 0.04);
}

.switcher-item--active {
  background: rgba(255, 255, 255, 0.08);
}

.switcher-item--active::before {
  content: '';
  position: absolute;
  left: -8px;
  top: 25%;
  width: 2px;
  height: 50%;
  background: var(--space-color);
}
```

### 4.3 面板显示逻辑

```css
/* 默认：所有面板显示 */
.panel { display: block; }

/* 当选中某个 Space 时，隐藏其他 */
.view-switcher--filtering .panel--hidden {
  display: none;
}
```

JS 逻辑：

```javascript
// 切换 Space
function setActiveSpace(spaceId) {
  const panels = document.querySelectorAll('.panel');
  
  if (currentActive === spaceId) {
    // 点击已选中的 => 显示全部
    panels.forEach(p => p.classList.remove('panel--hidden'));
    currentActive = null;
  } else {
    // 仅显示对应 Space
    panels.forEach(p => {
      if (p.dataset.space === spaceId) {
        p.classList.remove('panel--hidden');
      } else {
        p.classList.add('panel--hidden');
      }
    });
    currentActive = spaceId;
  }
}
```

---

## 5. 交互系统

### 5.1 键盘快捷键

| 快捷键 | 动作 |
|--------|------|
| `CMD+K` / `Ctrl+K` | 打开搜索命令面板 |
| `ESC` | 关闭命令面板 |
| `1`-`6` | 切换到对应 Space（按顺序） |
| `CMD+1`-`CMD+6` | 跳到第 N 个收藏的网址 |
| `↑` `↓` | 在搜索结果中导航 |
| `Enter` | 打开选中的 URL |
| `CMD+,` | 打开设置 |

### 5.2 鼠标交互

| 元素 | hover | click | double click |
|------|-------|-------|-------------|
| URL 卡片 | 上浮 + 边框发光 | 打开 URL | — |
| 卡片操作按钮 | 显现图标 | 编辑/删除 | — |
| 面板头部 | 显示操作按钮 | — | 折叠/展开面板 |
| 面板空白区 | — | 聚焦面板 | — |
| 切换器项 | 背景微亮 | 筛选该 Space | — |

### 5.3 搜索/过滤

```css
/* 搜索结果为隐藏态 */
.url-card--hidden {
  display: none;
}

/* 面板无匹配结果时显示空状态 */
.panel--no-results .bento-grid {
  display: none;
}
.panel--no-results .panel__empty {
  display: flex;
}
```

搜索逻辑：

```javascript
function filterCards(query) {
  const cards = document.querySelectorAll('.url-card');
  const query_lower = query.toLowerCase();
  let resultsCount = 0;

  cards.forEach(card => {
    const title = card.querySelector('.url-card__title').textContent.toLowerCase();
    const url = card.querySelector('.url-card__url').textContent.toLowerCase();
    const tags = card.querySelector('.url-card__tags')?.textContent.toLowerCase() || '';

    if (title.includes(query_lower) || url.includes(query_lower) || tags.includes(query_lower)) {
      card.classList.remove('url-card--hidden');
      resultsCount++;
    } else {
      card.classList.add('url-card--hidden');
    }
  });

  updateResultsCount(resultsCount);
}
```

### 5.4 拖拽排序

实现要点（使用 HTML5 Drag & Drop API）：

```javascript
// URL 卡片拖拽重排
document.querySelectorAll('.url-card').forEach(card => {
  card.draggable = true;
  card.addEventListener('dragstart', handleDragStart);
  card.addEventListener('dragover', handleDragOver);
  card.addEventListener('drop', handleDrop);
  card.addEventListener('dragend', handleDragEnd);
});

function handleDragStart(e) {
  e.dataTransfer.setData('text/plain', this.dataset.id);
  this.classList.add('url-card--dragging');
}

function handleDragOver(e) {
  e.preventDefault();
  this.classList.add('url-card--drag-over');
}

function handleDrop(e) {
  e.preventDefault();
  const fromId = e.dataTransfer.getData('text/plain');
  const toCard = this;
  // 交换 Bento Grid 中的位置
  swapCards(fromId, toCard.dataset.id);
  // 持久化新顺序到 data.json
  saveOrder();
}
```

```css
.url-card--dragging {
  opacity: 0.3;
  transform: scale(0.95);
}

.url-card--drag-over {
  border-color: var(--accent-primary);
  box-shadow: var(--shadow-glow);
}
```

### 5.5 右键菜单

```html
<div class="context-menu" id="context-menu">
  <div class="context-menu__item" data-action="open">在新标签页打开</div>
  <div class="context-menu__item" data-action="edit">编辑</div>
  <div class="context-menu__item" data-action="duplicate">复制</div>
  <div class="context-menu__divider"></div>
  <div class="context-menu__item" data-action="move">移动到...</div>
  <div class="context-menu__item" data-action="delete" class="text-danger">删除</div>
</div>
```

```css
.context-menu {
  position: fixed;
  z-index: 2000;
  min-width: 180px;
  padding: 4px 0;
  background: var(--glass-heavy);
  backdrop-filter: blur(var(--blur-heavy));
  border: 1px solid var(--border-default);
  box-shadow: var(--shadow-lg);
  display: none;
}

.context-menu--open {
  display: block;
}

.context-menu__item {
  padding: 6px 12px;
  font-size: var(--text-sm);
  color: var(--text-secondary);
  cursor: pointer;
  transition: background 0.1s, color 0.1s;
}

.context-menu__item:hover {
  background: rgba(255, 255, 255, 0.06);
  color: var(--text-primary);
}

.context-menu__divider {
  height: 1px;
  margin: 4px 8px;
  background: var(--border-default);
}
```

---

## 6. 状态系统

### 6.1 空状态（Space 无收藏时）

```
┌─ panel ────────────────────────────┐
│  [🟠] 工作 · 0 个网址              │
├────────────────────────────────────┤
│        ★                            │
│   还没有收藏网址                     │
│   点击下方按钮添加第一个             │
│                                     │
│    [+ 添加网址]                      │
│                                     │
│   💡 提示：右键收藏或拖拽链接到面板  │
└─────────────────────────────────────┘
```

### 6.2 搜索无结果

```
┌─ 命令面板 ─────────────────────────┐
│  > xyz                             │
├────────────────────────────────────┤
│                                     │
│     🔍 未找到匹配结果               │
│     试试其他关键词                  │
│                                     │
│     [提示：搜索标题、URL、标签]      │
│                                     │
└─────────────────────────────────────┘
```

### 6.3 加载状态

```css
.skeleton-card {
  background: linear-gradient(
    90deg,
    var(--glass-default) 25%,
    rgba(255, 255, 255, 0.03) 50%,
    var(--glass-default) 75%
  );
  background-size: 200% 100%;
  animation: skeleton-shimmer 1.5s ease-in-out infinite;
  min-height: 100px;
  border: 1px solid var(--border-default);
}

@keyframes skeleton-shimmer {
  0%   { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
```

---

## 7. 页面层级 (z-index)

| 层级 | z-index | 元素 |
|------|---------|------|
| 背景 | 0 | `.aurora-bg` 极光 |
| 页面内容 | 10 | `#main-container` 主内容 |
| 顶部栏 | 100 | `#top-bar` |
| 面板操作 | 200 | 下拉菜单、tooltip |
| 右键菜单 | 500 | `.context-menu` |
| 模态框 | 800 | `.modal` 弹窗 |
| 命令面板 | 1000 | `.command-palette` |
| 通知/提示 | 1500 | `.toast` 消息 |

---

## 8. 响应式策略

### 8.1 断点

| 断点 | 宽度 | 布局变化 |
|------|------|---------|
| Desktop 大 | ≥ 1400px | 4 列 Bento，面板全部展开 |
| Desktop 中 | 992-1399px | 3 列 Bento |
| Tablet | 576-991px | 2 列 Bento，切换器可折叠 |
| Mobile | < 576px | 1 列 Bento，面板全宽堆叠，切换器变底部 Tab |

### 8.2 Tablet / Mobile 调整

```css
/* Tablet: 切换器可折叠为汉堡菜单 */
@media (max-width: 991px) {
  #view-switcher {
    position: fixed;
    left: -48px;
    transition: left 0.2s ease;
    z-index: 100;
  }
  
  #view-switcher--open {
    left: 0;
  }
  
  .view-switcher-toggle {
    display: block;
    position: fixed;
    left: 8px;
    bottom: 48px;
    z-index: 101;
  }
}

/* Mobile: 切换器变为底部 Tab 栏 */
@media (max-width: 575px) {
  #view-switcher {
    width: 100%;
    height: 48px;
    flex-direction: row;
    justify-content: space-around;
    border-right: none;
    border-top: 1px solid var(--border-default);
    position: fixed;
    bottom: 28px;  /* status-bar 之上 */
    left: 0;
    z-index: 100;
  }
  
  .switcher-item--active::before {
    left: 25%;
    right: 25%;
    top: auto;
    bottom: -1px;
    width: auto;
    height: 2px;
  }
  
  .panel-resp { padding-bottom: 76px; }  /* 底部空间 */
}
```

---

## 9. 布局模板 HTML 骨架

```html
<div id="app">
  <!-- 极光背景 -->
  <div class="aurora-bg">
    <div class="aurora-blob"></div>
    <div class="aurora-blob"></div>
    <div class="aurora-blob"></div>
    <div class="aurora-blob"></div>
  </div>

  <!-- 顶部栏 -->
  <header id="top-bar">
    <div class="top-bar__left">
      <span class="top-bar__logo">◆</span>
      <span class="top-bar__title">NexusGrid</span>
    </div>
    <div class="top-bar__center">
      <div class="search-bar">
        <span class="search-bar__icon">🔍</span>
        <input type="text" class="search-bar__input" placeholder="搜索网址...">
        <span class="search-bar__hint">CMD+K</span>
      </div>
    </div>
    <div class="top-bar__right">
      <button class="top-bar__btn" title="添加网址">＋</button>
      <button class="top-bar__btn" title="主题切换">🌓</button>
      <button class="top-bar__btn" title="设置">⚙</button>
    </div>
  </header>

  <!-- 主容器 -->
  <main id="main-container">
    <!-- Space 切换器 -->
    <nav id="view-switcher">
      <button class="switcher-item switcher-item--active"
              data-space="work" style="--space-color: var(--space-work)">🟠</button>
      <button class="switcher-item"
              data-space="personal" style="--space-color: var(--space-personal)">🟢</button>
      <button class="switcher-item"
              data-space="study" style="--space-color: var(--space-study)">🔵</button>
      <button class="switcher-item"
              data-space="design" style="--space-color: var(--space-design)">🟣</button>
      <button class="switcher-item"
              data-space="entertain" style="--space-color: var(--space-entertain)">🔴</button>
      <div class="switcher-divider"></div>
      <button class="switcher-item switcher-item--add" title="添加 Space">＋</button>
    </nav>

    <!-- 内容区 -->
    <section class="view-content">
      <!-- 工作 Space -->
      <div class="panel panel--space-work" data-space="work">
        <div class="panel__header">
          <div class="panel__header-left">
            <span class="panel__indicator" style="--space-color: var(--space-work)"></span>
            <span class="panel__title">工作</span>
            <span class="panel__count">12 个网址</span>
          </div>
          <div class="panel__header-right">
            <button class="panel__btn panel__btn--collapse">━</button>
            <button class="panel__btn panel__btn--add">＋</button>
            <button class="panel__btn panel__btn--menu">⋯</button>
          </div>
        </div>
        <div class="panel__body">
          <div class="bento-grid" id="grid-work">
            <!-- URL 卡片由 JS 动态渲染 -->
          </div>
        </div>
      </div>

      <!-- 其他 Space 结构同上，data-space 不同 -->
    </section>
  </main>

  <!-- 状态栏 -->
  <footer id="status-bar">
    <span class="status-bar__left">📦 42 个收藏</span>
    <span class="status-bar__right">🟢 3 个在线</span>
  </footer>
</div>

<!-- 命令面板 -->
<div class="command-palette" id="command-palette">
  <input class="command-palette__input" type="text" placeholder="搜索网址...">
  <div class="command-palette__results" id="search-results"></div>
</div>

<!-- 右键菜单 -->
<div class="context-menu" id="context-menu"></div>
```

---

## 10. 兼容现有文件

| 现有文件 | 与本文件关系 |
|---------|------------|
| `LAYOUT-SYSTEM.md` | 定义页面骨架（top-bar, main-container, status-bar），本文件继承并扩展 view-content 内部的 Spaces 面板布局 |
| `DUAL-THEME-SYSTEM.md` | 定义深/浅主题 CSS 变量，本文件引用这些变量实现主题适配 |
| `corelogic.md` | 定义数据架构和 CRUD 模式，本文件中的面板/卡片数据由 corelogic 的 File System Access API 提供 |
| `DESIGN-SYSTEM.md` | 定义视觉设计系统（玻璃效果、卡片、色彩等），本文件直接引用其中的 CSS 变量和组件样式 |

---

> 此文件是开发阶段的主要布局参考。在实现时，先从 HTML 骨架入手，再依次实现：CSS 变量引入 → 面板渲染 → Bento Grid → 卡片组件 → 交互系统。
