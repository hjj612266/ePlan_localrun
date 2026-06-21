# SIMstation 版本追踪

## 版本号规则
遵循语义化版本：`主版本.次版本.修订号`

- **主版本**：架构重写或重大不兼容变更
- **次版本**：功能新增、优化（向下兼容）
- **修订号**：Bug 修复、细微调整

---

## v1.0.0 (2026-06-10)

### 里程碑
- **正式版发布**：SIMstation 达到 1.0.0 稳定版本
- 完整的 6 视图系统（时间轴 / 统计 / 工作流 / 便签 / 思维导图 / 设置）
- 系统性能优化：防抖写入、节流渲染、内存泄漏修复、rAF 动画

### 变更
- `APP_VERSION`：0.10.1 → 1.0.0

### 备份
- `SIMstation-v1.0.0-deploy.zip`

---

## v0.10.1 (2026-06-10)

### 优化
- **文件写入防抖**：CRUD 操作不再即时写盘，合并为 1.5s 窗口批量写入，大幅减少 File System Access API 调用
- **减少冗余渲染**：周/月视图仅在日期切换时重建，消除每次 CRUD 后的全量重渲染
- **思维导图拖拽节流**：卡片拖动期间连线渲染改用 `requestAnimationFrame` 节流，避免每像素触发全量 SVG 重建
- **便签拖动/缩放内存泄漏修复**：`mousemove`/`mouseup` 监听器仅在拖拽激活期间存在，防止监听器累积
- **setStatus 超时竞态修复**：清除前一次未完成的 3s 恢复定时器，防止状态文字闪烁回退
- **标准任务生成范围限制**：无结束日期的任务上限 6 个月（原为全年 365+ 天），减少迭代
- **标准任务生成微优化**：`startTime` 时间组件预缓存，避免循环内重复 `new Date()`

### 新增
- **便签尺寸调整**：便签右下角新增拖拽手柄，支持自由调整便签宽度和高度
- **便签卡通风格重设计**：全新圆角卡片造型、图钉装饰、圆润工具栏、手写风格字体
- 便签数据模型新增 `width`、`height` 字段

### 变更
- `APP_VERSION`：0.9.4 → 0.10.1
- `src/script.js`：新增 debounced save 系统（`scheduleSave`/`flushSaves`/`saveNow`）
- `src/script.js`：`renderTimelineView()` 新增日期缓存，避免周/月视图重复渲染
- `src/script.js`：`mmOnCardDrag()` 新增 `requestAnimationFrame` 节流
- `src/script.js`：便签拖动/缩放监听器改为按需绑定（`mousedown` 时注册，`mouseup` 时移除）
- `src/script.js`：`setStatus()` 新增 `_statusTimer` 追踪，防止超时竞态
- `src/script.js`：`generateStandardTaskEvents()` 限制窗口为 6 个月，预缓存 `startTime`

### 备份
- `SIMstation-v0.10.1-backup.zip`

---

## v0.9.3 (2026-06-02)

### 修复
- **导图核心功能修复**：恢复丢失的 10+ 个函数（`mmOnCardDrag`、`mmSelectCard`、`mmDeleteCard` 等），修复卡片拖拽和连线功能
- **拖拽范围扩大**：拖动触发区从 tiny grip 图标扩展至整个卡片头部区域
- **拖拽算法重写**：改用偏移量算法替代 `getBoundingClientRect` 方案
- **连线检测修复**：恢复锚点 `data-card`/`data-dir` 属性，拖线时临时禁用 SVG `pointer-events`

### 变更
- `APP_VERSION`：0.9.2 → 0.9.3

### 备份
- `SIMstation-v0.9.3-backup.zip`

---

## v0.9.2 (2026-06-02)

### 变更
- **统计视图重构**：任务类型耗时 → 图标类别耗时，按 6 种图标类别（工作/差旅/健身/美食/学习/编程）堆叠柱状图展示
- 新增 `ICON_CATEGORIES`、`ICON_LABELS`、`ICON_COLORS`、`iconCategoryOf()` 辅助常量/函数
- `index.html` 统计标题更新为「图标类别耗时趋势」

### 变更
- `APP_VERSION`：0.9.1 → 0.9.2

### 备份
- `SIMstation-v0.9.2-backup.zip`

---

## v0.9.1 (2026-06-02)

### 修复
- **卡片拖动优化**：为卡片增加专用拖动手柄（顶部 grip 图标），解决点击卡片区域误进入文本编辑的问题

### 变更
- `APP_VERSION`：0.9.0 → 0.9.1
- `script.js` 卡片头部新增 `.mm-card-drag` 拖动手柄，mousedown 逻辑分离
- `styles.css` 新增 `.mm-card-drag` 样式

### 备份
- `SIMstation-v0.9.1-backup.zip`

---

## v0.9.0 (2026-06-02)

### 新增
- **思维导图功能**：全新导图子页面，支持多导图管理
- **卡片系统**：自由添加、拖拽、编辑标题/描述、更换颜色、删除卡片
- **锚点连线**：每卡片 4 方向锚点（上/下/左/右），拖拽锚点建立连线
- **贝塞尔曲线**：连线自动使用三次贝塞尔曲线，控制点沿锚点方向延伸
- **避障路由**：连线路径自动检测障碍卡片，计算偏移路径绕行
- **线段样式**：实线/虚线/点线/右箭头/左箭头/双箭头/无箭头，流动动画
- **样式浮板**：点击连线弹出浮板选择样式
- **画布设置**：可自定义背景颜色
- **卡片颜色**：可单独设置卡片背景色
- **导出图片**：使用 html2canvas 导出为 PNG 图片
- **数据持久化**：通过 File System Access API 保存到 `mindmaps.json`

### 变更
- `APP_VERSION`：0.8.0 → 0.9.0
- `script.js` 新增完整思维导图模块（~600 行）
- `styles.css` 新增思维导图全部样式
- `index.html` 新增导图视图按钮、视图区、样式浮板、html2canvas CDN
- `DATA_FILES` 新增 `mindmaps.json`
- `state.data` 新增 `mindmaps` 数组

### 备份
- `SIMstation-v0.9.0-backup.zip`

## v0.8.0 (2026-05-30)

### 变更
- `APP_VERSION`：0.7.0 → 0.8.0
- `DATA_FILES` 新增 `notes.json`、`contacts.json`、`workflowTemplates.json`、`workTasks.json`
- `state.data` 扩展为 6 个数据数组
- 5 个视图：timeline, stats, workflow, notes, settings
- HTML badge 硬编码 `v0.7.0` 但运行时被 JS 覆盖

## v0.7.0 (2026-05-11)

### 变更
- **任务类型耗时趋势图**：折线图 → 堆叠柱状图，每根柱按类型（工作/身体/成长/自由）分色堆叠
- 图例移至左上角日期标签上方，水平排列
- Y 轴最大值基于每日总耗时计算

### 变更
- `APP_VERSION`：0.6.0 → 0.7.0
- `script.js` 重写 `drawTypeChart()` 为堆叠柱状图

### 备份
- `SIMstation-v0.7.0-backup.zip`

---

## v0.6.0 (2026-05-11)

### 新增
- **数据统计页面**：新增独立统计视图，通过左侧导航栏「统计」按钮切换
- **精力消耗趋势柱状图**：展示最近 14 天每日剩余精力值（彩色柱状：绿 > 黄 > 橙 > 红）
- **任务类型耗时趋势折线图**：四种事件类型（工作/身体/成长/自由）各自颜色折线，展示每日耗时趋势
- **图例系统**：折线图右上角显示类型颜色图例

### 变更
- `APP_VERSION`：0.5.0 → 0.6.0
- `index.html` 新增 `#view-stats` 视图和统计按钮
- `script.js` 新增 `getDailyStats()`、`setupCanvas()`、`drawEnergyChart()`、`drawTypeChart()`、`renderStatsView()` 函数
- `styles.css` 新增 `.stats-body`、`.chart-section` 样式

### 备份
- `SIMstation-v0.6.0-backup.zip`

---

## v0.5.0 (2026-05-08)

### 新增
- **每日精力管理系统**：0-1000 精力值进度条
  - 每天开始精力值为 1000
  - 工作事件每 60 分钟消耗 100 点
  - 学习/成长事件每 60 分钟消耗 80 点
  - 身体/运动事件每 60 分钟增加 100 点
  - 自由事件每 60 分钟增加 20 点
- **精力值横条**：位于 24H 时间轴下方，30px 高
  - 左侧 0，右侧 1000
  - 仅计算当天 0 点至当前时间已发生的事件
  - 实时更新（每 10 秒刷新）
  - 渐变色进度条（红 → 黄 → 绿）

### 变更
- `APP_VERSION`：0.4.0 → 0.5.0
- `script.js` 新增 `ENERGY_RATES`、`MAX_ENERGY` 常量
- `script.js` 新增 `calcEnergy()`、`renderEnergyBar()` 函数
- `state` 新增 `energyInterval` 属性
- `styles.css` 新增 `.energy-bar` 及相关样式

### 备份
- `SIMstation-v0.5.0-backup.zip`

---

## v0.4.0 (2026-05-08)

### 变更
- **系统精简**：移除任务、客户、培训模块，专注日程事件规划
- **系统更名**：SIMstation → MySchedul
- 数据文件裁剪：只需 `schedule.json`、`standardTasks.json`
- 移除联系人健康度评分、沟通记录、任务管理、培训追踪等全部代码

### 新增
- **事件图标选择器**：支持为事件选择分类图标（工作、差旅、健身、美食、学习、编程）
- **本周统计环图**：右侧面板展示工作/身体/成长/自由四类事件时间占比环形饼图
- 事件类型重命名：会议/任务/提醒/个人 → 工作/身体/成长/自由
- 图标字段 `icon` 加入事件模型

---

## v0.3.0 (2026-05-08)

### 新增
- 标准化循环任务：保存后自动生成从今天到结束日的日程事件（带加载提示）
- 标准化任务编号 ID 系统（`STD-001`、`STD-002` 顺序编号）
- 事件颜色自定义：设置界面新增拾色器，支持会议/任务/提醒/个人四种类型颜色自定义
- 事件不透明度滑块（5%–80%）
- 底部状态栏测试提醒按钮
- 日期辅助函数 `toLocalDatetimeString` / `toLocalDateString`

### 优化
- **24H 时间轴事件显示重构**：
  - 事件块改为不透明色块，按类型着色（会议绿/任务橙/提醒蓝/个人紫）
  - 标题改为覆盖层显示，向右无限延伸，Y 轴阶梯错位（18/66/114px）避免重叠
  - 同时开始的事件垂直分槽排列，均分高度
  - CSS 变量驱动颜色，实时响应设置变更
- **周视图**：日格子拉伸填满高度，事件列表 `flex: 1` 自适应
- **设置界面**：重新分组（主题与外观/事件颜色/通知与提醒/数据管理/关于），弹窗宽度增大 50%
- **提醒弹窗 UI**：圆形改为黄→绿→蓝→紫循环渐变动画，带 `blur(28px)` 模糊光圈
- 编辑标准化任务时保留历史事件，仅重新生成未来事件
- 删除标准化任务时同步清除所有关联日程事件

### 修复
- 时间轴点击创建事件时区偏移 bug（`toISOString` → `toLocalDatetimeString`）
- 事件标题 CSS 基类缺失导致标题定位到最右侧
- `normalizeRecurring` ISO 时间戳与 `T23:59:59` 拼接生成无效日期，导致循环事件生成循环永不执行
- `generateStandardTaskEvents` 异步时序导致视图刷新滞后

### 变更
- `defaultSettings` 新增 `eventOpacity` / `eventColors` 字段
- `--ev-color-{type}-rgb` / `--ev-opacity` CSS 变量
- 提醒轮询间隔：10s → 30s
- 默认提醒时间：10 分钟 → 5 分钟
- 事件块背景类型化着色替代统一半透明色
- 标准任务删除逻辑同步清理 `schedule`

### 备份
- `SIMstation-v0.3.0-backup.zip`

---

## v0.2.0 (2026-05-08)

### 新增
- 事件提醒默认提前 5 分钟，可在设置中自定义（设置 > 提醒设置）
- 事件创建/编辑表单增加「提前提醒」字段，支持按事件单独设置
- 培训记录表单增加「开始日期」「结束日期」字段（type=date 日历选择）
- 时间轴事件悬浮气泡提示（错位排列，避免重叠）
- 版本追踪文档 `VERSION.md`

### 优化
- 周视图：每天方框内以列表展示当天事件（时间 + 标题，按类型彩色左边框）
- 时间轴点击创建事件：修复时区偏移 bug（`toISOString` → `toLocalDatetimeString`）
- 提醒轮询间隔：10s → 30s，降低资源占用
- `reminder = 0` 时跳过事件提醒

### 变更
- 默认提醒时间：10 分钟 → 5 分钟
- `defaultSettings` 新增字段 `defaultReminder: 5`
- 系统文件备份 `SIMstation-v0.2.0-backup.zip`

---

## v0.1.0 (初始版本)

### 功能
- 24H 时间轴视图（横向），支持单击空白处创建事件
- 事件 CRUD（日程、类型、优先级、重复规则）
- 周视图 / 月视图导航
- 任务管理（待办/进行中/已完成）
- 客户关系管理（健康度评分、沟通记录）
- 培训学习追踪
- 标准化任务（每日/每周/每月重复模板）
- 深色/浅色双主题切换、主题色自定义
- 计时器（秒表）
- 数字时钟
- 数据通过 File System Access API 存储本地 JSON 文件
- 事件提醒弹窗（默认 10 分钟前）

### 技术架构
- 纯前端 ES6+ JavaScript + CSS
- 零构建、零依赖（Font Awesome 6 CDN + Google Fonts CDN）
- 单文件 JS（script.js）/ 单文件 CSS（styles.css）
- LocalNexus 架构设计模式
