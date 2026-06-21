# LocalNexus — 本地文件系统应用通用架构

> **LocalNexus** 是基于浏览器 File System Access API 的纯前端本地数据管理技术体系。
> 从 "客户管理系统 (CCT)" 项目提炼，适用于所有零构建、无服务器、直接读写本地文件的 Web 应用。

---

## LocalNexus 技术概述

### 定义

**LocalNexus** 是一套完整的本地数据管理技术方案，核心特征为：

- **纯前端**：仅使用 HTML + CSS + JavaScript，无后端、无数据库、无构建步骤
- **本地存储**：通过浏览器 File System Access API 直接读写用户本地文件系统中的 JSON 文件
- **离线可用**：不依赖网络，所有数据存储在用户自己的设备上
- **零基础设施**：无需服务器、无需云服务、无需部署，双击 HTML 文件即可运行

### 适用场景

| 场景 | 说明 |
|------|------|
| 个人数据管理工具 | CRM、笔记、清单、仪表盘等单人使用的数据应用 |
| 内部工具原型 | 团队内部使用的轻量管理工具，无需部署服务器 |
| 数据录入/查看界面 | 对本地 JSON 数据文件提供可视化编辑界面的需求 |
| 技术验证 (PoC) | 快速验证数据模型和交互逻辑，之后再决定是否迁移到服务端架构 |

### 核心原则

1. **数据主权在用户**：所有文件存储在用户本地，应用不持有任何数据副本
2. **文件即 API**：数据以 JSON 文件形式组织，用户可随时用任何文本编辑器手动修改
3. **Schema 补全**：通过空模板 + 深度合并机制确保新老数据格式兼容
4. **渐进增强**：从单 HTML 文件起步，需要时再拆分 CSS/JS；从 CDN 引入依赖，需要时再本地化

### 与主流方案对比

| 维度 | LocalNexus | Electron | PWA | 传统 Web 应用 |
|------|-----------|----------|-----|-------------|
| 安装步骤 | 无（双击 HTML） | 需打包安装 | 需 HTTPS + Service Worker | 需部署服务器 |
| 数据位置 | 用户本地文件 | 应用沙盒 | 浏览器缓存 | 服务器数据库 |
| 构建工具 | 不需要 | Webpack/Vite | 通常需要 | 通常需要 |
| 跨平台 | Chrome/Edge | Windows/Mac/Linux | 浏览器 | 所有浏览器 |
| 离线能力 | 完全离线 | 完全离线 | 部分离线 | 依赖网络 |
| 数据可移植性 | 直接操作 .json 文件 | 需导出 | 受限 | 需 API 导出 |

---

## 一、技术栈

## 一、技术栈

| 层 | 技术选型 | 理由 |
|---|---|---|
| 语言 | 纯 ES6+ JavaScript | 零构建，浏览器原生执行 |
| 样式 | 自定义 CSS（或 Tailwind CDN） | 无构建步骤，CDN 即用 |
| 图标 | Font Awesome 6 CDN | 丰富的图标库，CDN 引入 |
| 字体 | Google Fonts (Inter / Roboto Mono) | 现代 UI 字体，CDN 引入 |
| 存储 | File System Access API | 直接读写本地文件，无需服务器 |
| 持久化 | localStorage | 用户设置、缓存、草稿 |

**核心约束**：不得引入 Node.js、npm 构建工具、TypeScript 编译等。一切开发 = 编辑 HTML/CSS/JS + 浏览器双击运行。

---

## 二、File System Access API — LocalNexus 核心协议

> 这是所有本地文件应用的基础协议。浏览器通过 `FileSystemFileHandle` / `FileSystemDirectoryHandle` 提供对用户本地文件系统的受控访问。

### 2.1 API 可用性检测

```javascript
if (!('showOpenFilePicker' in window)) {
    // 显示错误：仅 Chrome/Edge 86+ 支持
}
```

### 2.2 两种访问模式

#### 模式 A：单文件（demo 使用）

```javascript
// 打开文件选择器
[fileHandle] = await window.showOpenFilePicker({
    types: [{
        description: 'Text Files',
        accept: { 'text/plain': ['.txt', '.md', '.json'] }
    }],
    multiple: false
});

// 读取
const file = await fileHandle.getFile();
const content = await file.text();

// 写入
const writable = await fileHandle.createWritable();
await writable.write(content);
await writable.close();
```

#### 模式 B：目录级别（CSsystem 使用）

```javascript
// 选择目录
dirHandle = await window.showDirectoryPicker({ mode: 'readwrite' });

// 读取目录中的文件
const fileHandle = await dirHandle.getFileHandle('filename.json');
const file = await fileHandle.getFile();
const data = JSON.parse(await file.text());

// 写入目录中的文件
const writable = await fileHandle.createWritable();
await writable.write(JSON.stringify(data, null, 2));
await writable.close();

// 创建新目录/文件
const subDir = await dirHandle.getDirectoryHandle('new-dir', { create: true });
const newFile = await subDir.getFileHandle('data.json', { create: true });

// 删除目录/文件
await dirHandle.removeEntry('target-dir', { recursive: true });
```

### 2.3 权限管理生命周期

```
页面加载 → 用户操作触发 → showDirectoryPicker / showOpenFilePicker
  → 浏览器弹出权限对话框 → 用户授权
  → 获取 FileSystemHandle（会话级有效）
  → 读写操作
  → 页面刷新 → 权限丢失 → 需重新选择

关键问题：
  - 权限是会话绑定的，刷新页面后丢失
  - 文件句柄可以存储在内存中，但不能跨会话
  - 写入前可检查/请求权限：
    const permission = await fileHandle.queryPermission({ mode: 'readwrite' });
    if (permission !== 'granted') {
        await fileHandle.requestPermission({ mode: 'readwrite' });
    }
```

### 2.4 错误处理最佳实践

| 错误 | 原因 | 处理 |
|------|------|------|
| `AbortError` | 用户取消选择 | 静默忽略 |
| `NotFoundError` | 文件/目录被删除 | 提示重新选择 |
| `NotAllowedError` | 权限被拒绝 | 请求权限或重新选择 |
| `InvalidStateError` | 句柄已失效 | 提示刷新页面 |
| 文件被占用 | 其他程序打开 | 提示关闭其他程序 |

---

## 三、数据架构

### 3.1 目录结构标准

```
data-root/
├── index.json              # 实体索引文件（记录所有实体摘要）
├── entity-1/               # 每个实体一个子目录
│   ├── data.json           # 实体完整数据
│   └── attachments/        # 附件目录（可选）
├── entity-2/
│   └── data.json
└── ...
```

### 3.2 索引文件 (index.json)

```json
{
    "version": "1.0",
    "lastUpdated": "2025-01-15T10:30:00Z",
    "items": [
        {
            "id": "CUST-001",
            "name": "实体显示名称",
            "directory": "entity-dir-name",
            "summaryField1": "A类",
            "summaryField2": "类型",
            "lastUpdated": "2025-01-15T10:30:00Z"
        }
    ]
}
```

**作用**：快速列出所有实体，无需逐个读取 data.json。每次保存时同步更新。

### 3.3 实体数据文件 (data.json)

```json
{
    "id": "CUST-001",
    "name": "实体名称",
    "lastUpdated": "2025-01-15T10:30:00Z",
    "version": "1.0",
    "section1": { /* 分类数据 1 */ },
    "section2": { /* 分类数据 2 */ },
    "section3": { /* 分类数据 3 */ }
}
```

### 3.4 空数据模板 + 深度合并模式

**这是最关键的架构模式**：用空模板定义完整 schema，加载时深度合并实际数据。

```javascript
// 1. 定义完整空模板（所有字段的默认值）
const emptyItemData = {
    id: "",
    name: "",
    lastUpdated: new Date().toISOString(),
    section1: {
        field1: "",
        field2: 0,
        subObject: { sub1: "", sub2: "" },
        arrayField: []
    },
    section2: {
        /* ... */
    }
};

// 2. 加载时深度合并（避免修改模板）
function loadItemData(rawData) {
    const mergedData = JSON.parse(JSON.stringify(emptyItemData)); // 深拷贝模板
    deepMerge(mergedData, rawData); // 用实际数据覆盖
    return mergedData;
}

// 3. 深度合并工具函数
function deepMerge(target, source) {
    for (const key in source) {
        if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
            if (!target[key] || typeof target[key] !== 'object') {
                target[key] = {};
            }
            deepMerge(target[key], source[key]);
        } else {
            target[key] = source[key];
        }
    }
    return target;
}
```

**优势**：
- 新增字段只需修改模板，所有旧数据自动补全
- 数据 schema 一处定义，全局可见
- 避免因数据缺失导致的渲染报错

### 3.5 数据流

```
用户编辑表单
     ↓
collectFormData() ← 从 DOM id / data-path 收集
     ↓
更新内存 Map<id, data>
     ↓
saveCurrentItemData()
     ├── fileHandle.createWritable()
     ├── JSON.stringify(data, null, 2)
     ├── writable.close()
     └── 更新 index.json
```

### 3.6 内存数据管理

```javascript
// 使用 Map 存储，key = 实体 ID，value = 数据对象 + 文件句柄
const itemsData = new Map();

// 加载后附加文件句柄，用于快速保存
data.fileHandle = dataFileHandle;
itemsData.set(entityId, data);

// 保存时从 Map 取数据，通过 fileHandle 直接写入
const data = itemsData.get(entityId);
const writable = await data.fileHandle.createWritable();
```

---

## 四、UI 架构

### 4.1 三栏布局（适用于"列表-详情-编辑"场景）

```
┌──────────────────────────────────────────────────┐
│ Top Bar: 系统名称 + 操作按钮（设置/帮助/加载）      │
├──────┬──────────────┬──────────────────────────────┤
│      │              │                              │
│ 图标 │ 实体卡片      │ 主内容区                     │
│ 列表 │ + 分类导航    │ ┌ 表单 / KPI卡片 / 表格 ┐   │
│      │              │ │                        │   │
│ 一级 │ 二级          │ 右侧（内容区）            │   │
│      │              │                          │   │
│ 80px │ 280px        │ flex: 1                  │   │
└──────┴──────────────┴──────────────────────────────┘
```

### 4.2 分类导航模式

```javascript
// 分类定义（可配置）
const sections = [
    { id: "section1", label: "分类一", icon: "fas fa-icon1" },
    { id: "section2", label: "分类二", icon: "fas fa-icon2" },
    // ...
];

// 渲染主内容（根据当前分类分发）
function renderMainContent() {
    const itemData = itemsData.get(currentItemId);
    const renderFunction = {
        section1: renderSection1,
        section2: renderSection2,
    }[currentSection];

    mainContentArea.innerHTML = renderFunction(itemData);
    // 添加保存按钮
    addSaveButton();
}
```

### 4.3 表单数据绑定

**方法一：通过 id 路径绑定（适用于简单表单字段）**

```javascript
// HTML input 的 id 使用点号路径
<input type="text" id="section1.field1" value="${escapeHtml(data.section1.field1)}">

// 收集时按路径解析
function collectFormData() {
    document.querySelectorAll('input, select, textarea').forEach(el => {
        const path = el.id.split('.');
        let target = data;
        for (let i = 0; i < path.length - 1; i++) {
            if (!target[path[i]]) target[path[i]] = {};
            target = target[path[i]];
        }
        const lastKey = path[path.length - 1];
        if (el.type === 'number') target[lastKey] = parseFloat(el.value) || 0;
        else if (el.type === 'checkbox') target[lastKey] = el.checked;
        else target[lastKey] = el.value;
    });
}
```

**方法二：通过 data-path 属性绑定（适用于表格/动态行）**

```javascript
// HTML
<input type="text" data-path="section1.items.0.name" value="...">
<input type="text" data-path="section1.items.1.name" value="...">

// 收集时按数组路径解析
document.querySelectorAll('[data-path]').forEach(el => {
    const path = el.getAttribute('data-path').split('.');
    // ... 类似但需要处理数字索引
});
```

### 4.4 KPI 卡片模式（仪表盘数值快速编辑）

```html
<!-- KPI 卡片结构 -->
<div class="kpi-card" data-field="fieldName">
    <div class="kpi-card-header">
        <h3>指标名称</h3>
        <button onclick="toggleKpiEdit(this, 'sectionName')">
            <i class="fas fa-edit"></i>
        </button>
    </div>
    <!-- 显示模式 -->
    <div class="kpi-card-value">
        <span class="kpi-card-number">1,234.5</span>
        <span class="kpi-card-unit">M USD</span>
    </div>
    <!-- 编辑模式 -->
    <div class="kpi-card-input" style="display: none;">
        <input type="number" value="1234.5">
        <button onclick="saveKpiValue(this, 'sectionName')">保存</button>
    </div>
    <!-- 趋势指示器 -->
    <div class="kpi-card-comparison positive/negative">
        <i class="fas fa-arrow-up/down"></i>
        <span>+12.3%</span>
    </div>
</div>
```

### 4.5 Promise 模态框系统（替换 alert/confirm/prompt）

```javascript
// 消息模态框（类似 alert）
async function showMessage(title, message, type = 'info') {
    // 显示模态框...
    return new Promise(resolve => {
        // 绑定确定事件
        okBtn.onclick = () => { hide(); resolve(); };
    });
}

// 确认模态框（类似 confirm）
async function showConfirm(title, message, type = 'warning') {
    return new Promise(resolve => {
        okBtn.onclick = () => { hide(); resolve(true); };
        cancelBtn.onclick = () => { hide(); resolve(false); };
    });
}

// 输入模态框（类似 prompt）
async function showPrompt(title, message, defaultValue = '', hint = '') {
    return new Promise(resolve => {
        okBtn.onclick = () => { resolve(input.value.trim()); };
        cancelBtn.onclick = () => { resolve(null); };
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') okBtn.click();
            if (e.key === 'Escape') cancelBtn.click();
        });
    });
}
```

### 4.6 加载动画覆盖层

```javascript
function showLoading(message = '加载中...', subtext = '请稍候') {
    overlay.querySelector('.loading-text').textContent = message;
    overlay.style.display = 'flex';
    setTimeout(() => overlay.classList.add('show'), 10);
    // 禁用交互
    document.querySelectorAll('.clickable').forEach(el => {
        el.style.pointerEvents = 'none';
    });
}

function hideLoading() {
    overlay.classList.remove('show');
    setTimeout(() => overlay.style.display = 'none', 300);
    // 恢复交互
}
```

---

## 五、CRUD 操作模式

### 5.1 Create（创建新实体）

```javascript
async function createNewItem(itemName) {
    // 1. 生成标识符
    const dirName = itemName.replace(/[^\w\u4e00-\u9fa5]/g, '-').toLowerCase();

    // 2. 检查重名
    if (index.items.some(i => i.directory === dirName)) {
        showStatus('error', '已存在', '同名实体已存在');
        return;
    }

    // 3. 创建目录和文件
    const itemDir = await rootDirHandle.getDirectoryHandle(dirName, { create: true });
    const dataFile = await itemDir.getFileHandle('data.json', { create: true });

    // 4. 写入初始数据
    const newData = { ...emptyItemData, id: generateId(), name: itemName };
    const writable = await dataFile.createWritable();
    await writable.write(JSON.stringify(newData, null, 2));
    await writable.close();

    // 5. 更新索引
    index.items.push({ id: newData.id, name: itemName, directory: dirName, ... });
    await saveIndex();

    // 6. 加载到内存并刷新 UI
    itemsData.set(dirName, { ...newData, fileHandle: dataFile });
    currentItemId = dirName;
    renderAll();
}
```

### 5.2 Read（加载已有数据）

```javascript
async function loadItemData(itemId) {
    showLoading('加载数据中...');
    try {
        const itemDir = await rootDirHandle.getDirectoryHandle(itemId);
        const dataFile = await itemDir.getFileHandle('data.json');
        const raw = JSON.parse(await (await dataFile.getFile()).text());

        // 深度合并确保 schema 完整
        const merged = JSON.parse(JSON.stringify(emptyItemData));
        deepMerge(merged, raw);
        merged.fileHandle = dataFile;

        itemsData.set(itemId, merged);
    } catch (err) {
        // 加载失败使用空数据
        itemsData.set(itemId, { ...emptyItemData, fileHandle: null });
    }
    hideLoading();
}
```

### 5.3 Update（保存数据）

```javascript
async function saveCurrentItemData() {
    const data = itemsData.get(currentItemId);
    data.lastUpdated = new Date().toISOString();

    let fileHandle = data.fileHandle;
    if (!fileHandle) {
        // 尝试获取句柄
        const dir = await rootDirHandle.getDirectoryHandle(currentItemId, { create: true });
        fileHandle = await dir.getFileHandle('data.json', { create: true });
        data.fileHandle = fileHandle;
    }

    // 检查权限
    const perm = await fileHandle.queryPermission({ mode: 'readwrite' });
    if (perm !== 'granted') {
        const newPerm = await fileHandle.requestPermission({ mode: 'readwrite' });
        if (newPerm !== 'granted') throw new Error('权限被拒绝');
    }

    // 写入
    const writable = await fileHandle.createWritable();
    await writable.write(JSON.stringify(data, null, 2));
    await writable.close();

    // 更新索引
    updateIndexEntry(currentItemId);
    await saveIndex();
}
```

### 5.4 Delete（删除实体）

```javascript
async function deleteItem(itemId) {
    // 1. 确认
    if (!await showConfirm('确认删除', '此操作不可撤销！', 'danger')) return;

    // 2. 删除文件目录
    try {
        await rootDirHandle.removeEntry(itemId, { recursive: true });
    } catch (e) {
        // 目录删除失败（浏览器限制），至少从索引移除
    }

    // 3. 从索引移除
    index.items = index.items.filter(i => i.directory !== itemId);
    await saveIndex();

    // 4. 从内存移除
    itemsData.delete(itemId);

    // 5. 切换到其他实体
    if (index.items.length > 0) {
        currentItemId = index.items[0].directory;
        await loadItemData(currentItemId);
    } else {
        currentItemId = null;
    }
    renderAll();
}
```

---

## 六、工具函数库

```javascript
// HTML 转义（防止 XSS）
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// 深度合并对象
function deepMerge(target, source) { /* 见 3.4 */ }

// 数值格式化（千位分隔符）
function formatNumber(value) {
    if (value === null || value === undefined) return '0';
    const num = parseFloat(value);
    if (isNaN(num)) return '0';
    return Math.abs(num).toLocaleString('en-US', {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1
    });
}

// 数组转逗号分隔字符串（用于表单显示）
function arrayToCommaString(arr) {
    return Array.isArray(arr) ? arr.join(', ') : '';
}

// 逗号分隔字符串转数组（用于表单收集）
function commaStringToArray(str) {
    return str.split(',').map(s => s.trim()).filter(s => s);
}

// 生成唯一 ID
function generateId() {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
```

---

## 七、Settings 持久化模式

```javascript
// 默认设置
const defaultSettings = {
    themeColor: '#4bcfa0',
    autoSave: false,
    systemName: 'Default System',
    // ...
};

let userSettings = { ...defaultSettings };

// 加载
function loadSettings() {
    const saved = localStorage.getItem('app_settings');
    if (saved) {
        try {
            userSettings = { ...defaultSettings, ...JSON.parse(saved) };
        } catch (e) { /* ignore */ }
    }
    applySettings();
}

// 保存
function saveSettings() {
    localStorage.setItem('app_settings', JSON.stringify(userSettings));
    applySettings();
}

// 应用到界面
function applySettings() {
    document.documentElement.style.setProperty('--primary-color', userSettings.themeColor);
    // 更新 UI 元素...
}
```

---

## 八、CSS 设计系统

### 8.1 变量系统

```css
:root {
    --primary-color: #4bcfa0;
    --primary-color-light: #76ffc4;
    --primary-color-dark: #0e5a43;
    --bg-dark: #030507;
    --bg-surface: rgba(18, 24, 34, 0.8);
    --text-primary: #eef5ff;
    --text-secondary: #b9d9ff;
    --text-muted: #7c9eb0;
    --border-color: rgba(72, 187, 150, 0.4);
    --danger-color: #ff6666;
    --warning-color: #ffcc00;
    --info-color: #4fbcff;
    --success-color: #4bcfa0;
    --font-family: 'Inter', 'Segoe UI', system-ui, sans-serif;
    --font-mono: 'Roboto Mono', monospace;
}
```

### 8.2 深色主题最佳实践

```
- 背景：radial-gradient 或纯色深色背景
- 表面：半透明 rgba 背景 + backdrop-filter: blur()
- 边框：半透明亮色边框，营造发光感
- 文字层级：纯白 > 浅蓝 > 灰色 表示信息层级
- 动效：hover 时边框亮起 + 微位移
- 滚动条：窄 + 主题色
- 所有元素直角（border-radius: 0）— 工业风
```

### 8.3 布局组件

| 组件 | 实现要点 |
|------|---------|
| Top Bar | 56px 高，半透明背景 + blur，弹性布局 |
| 侧边栏 | 定宽（80px / 280px），独立滚动 |
| 卡片 | 半透明背景 + 1px 边框 + padding |
| 表单输入 | 深色背景，focus 时边框变亮 |
| 表格 | 深色表头 + 交替行背景 + 小字号 |
| 按钮 | 渐变色 + 亮色边框 + hover 发光 |
| 模态框 | 固定定位 + 深色遮罩 + 居中卡片 |
| 进度条 | 渐变填充 + 圆角（或直角）|
| 徽章 | 小字号 + 半透明背景 + 左边框 |

---

## 九、LocalNexus 项目标准结构

```
project-root/
├── index.html          # 入口 HTML（加载 CSS + JS）
├── styles.css          # 所有样式（单文件）
├── script.js           # 所有逻辑（单文件）
├── data/               # 用户数据目录（可选）
│   ├── index.json      # 索引
│   └── item-1/data.json
├── docs/               # 文档（可选）
│   └── corelogic.md    # LocalNexus 技术参考
└── AGENTS.md           # AI 代理指南（可选）
```

**为什么单文件**：零构建项目不需要模块拆分。单文件在 2000-3000 行以内完全可维护。

### 快速启动新项目的步骤

```bash
# 1. 复制 corelogic.md 中"最小模板"章节的 HTML 骨架
# 2. 修改 <title> 和应用名称
# 3. 按需引入章节「技术栈」中的 CDN 库
# 4. 定义 emptyItemData 模板（参考 3.4）
# 5. 实现第一个分类的渲染函数（参考 4.2）
# 6. 双击 index.html 在 Chrome/Edge 中运行
```

---

## 十、为新项目搭建的最小模板（LocalNexus 脚手架）

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>App Name</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <style>
        :root { --primary: #4bcfa0; --bg: #030507; --text: #eef5ff; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Inter', system-ui, sans-serif; background: var(--bg); color: var(--text); height: 100vh; overflow: hidden; font-size: 13px; }
        /* ... 按需添加组件样式 ... */
    </style>
</head>
<body>
    <div id="app"><!-- 渲染目标 --></div>

    <script>
        // ============ 浏览器兼容性检查 ============
        if (!('showOpenFilePicker' in window)) {
            document.body.innerHTML = '<p style="padding:40px;text-align:center;">当前浏览器不支持 File System Access API。请使用 Chrome 86+ 或 Edge 86+。</p>';
        }

        // ============ 核心逻辑 ============
        // ... 在此处粘贴上述模式和工具函数 ...

        // ============ 启动 ============
        function init() { /* ... */ }
        init();
    </script>
</body>
</html>
```

---

## 十一、已确认的已知问题

| 问题 | 说明 | 对策 |
|------|------|------|
| 权限会话级 | 刷新页面后文件句柄丢失 | 提醒用户不要刷新；用 localStorage 保存编辑中的草稿 |
| 大文件写入覆盖 | API 不提供增量写入，每次覆盖整个文件 | 对大数据保持 JSON 在合理大小；考虑分片 |
| 浏览器兼容 | 仅 Chrome/Edge 86+ | 启动时检测 API 存在性并给出明确提示 |
| 目录删除限制 | 浏览器可能不允许 `removeEntry` 删除目录 | 优雅降级：至少从索引移除，提示手动删除 |
| 数据模板漂移 | 代码更新后 `emptyData` 新增字段，旧数据缺失 | 使用 `deepMerge` 模式自动补全 |
| 单位不一致 | 文档和代码可能用不同单位 | 以代码为准，保持一处修改 |

---

*本文档是 LocalNexus 技术体系的完整参考，从 CCT (客户管理系统) 项目提炼。每个章节代表一个可独立复用的架构决策或实现模式。新项目可以直接引用对应章节的代码片段快速启动。*
