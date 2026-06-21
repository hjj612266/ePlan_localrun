// ============================================================
// EnergyManagement i18n — Chinese / English
// Auto-detects browser language, manual override in Settings
// ============================================================
const I18N_DICT = {
    zh: {
        // Common / General
        'common.save': '保存',
        'common.cancel': '取消',
        'common.confirm': '确认',
        'common.delete': '删除',
        'common.edit': '编辑',
        'common.close': '关闭',
        'common.back': '返回',
        'common.rename': '重命名',
        'common.add': '添加',
        'common.search': '搜索',
        'common.loading': '加载中...',
        'common.ready': '就绪',
        'common.error': '错误',
        'common.success': '成功',
        'common.hint': '提示',
        'common.title': '标题',
        'common.notes': '备注',
        'common.description': '描述',
        'common.operation': '操作',
        'common.yes': '是',
        'common.no': '否',
        'common.all': '全部',
        'common.default': '默认',
        'common.type': '类型',
        'common.status': '状态',
        'common.priority': '优先级',
        'common.name': '名称',
        'common.color': '颜色',
        'common.icon': '图标',

        // Confirm dialog
        'confirm.delete': '确认删除',
        'confirm.cancelText': '取消',
        'confirm.confirmText': '确认',

        // Weekdays
        'weekday.0': '周日',
        'weekday.1': '周一',
        'weekday.2': '周二',
        'weekday.3': '周三',
        'weekday.4': '周四',
        'weekday.5': '周五',
        'weekday.6': '周六',
        'weekday.short.0': '日',
        'weekday.short.1': '一',
        'weekday.short.2': '二',
        'weekday.short.3': '三',
        'weekday.short.4': '四',
        'weekday.short.5': '五',
        'weekday.short.6': '六',

        // Event Types
        'type.work': '工作',
        'type.body': '身体',
        'type.growth': '成长',
        'type.free': '自由',

        // Priority
        'priority.low': '低',
        'priority.normal': '普通',
        'priority.high': '高',
        'priority.urgent': '紧急',

        // Icon Categories
        'iconcat.work': '工作',
        'iconcat.travel': '差旅',
        'iconcat.fitness': '健身',
        'iconcat.food': '美食',
        'iconcat.study': '学习',
        'iconcat.coding': '编程',
        'iconcat.noIcon': '无图标',

        // Recurring
        'recurring.none': '不重复',
        'recurring.daily': '每天',
        'recurring.weekly': '每周',
        'recurring.monthly': '每月',
        'recurring.days': '重复日',
        'recurring.endDate': '重复至',
        'recurring.mode': '方式',
        'recurring.byDate': '按日期',
        'recurring.byWeekday': '按周次',
        'recurring.monthDay': '每月',
        'recurring.dayUnit': '日',
        'recurring.weekPrefix': '第',
        'recurring.weekSuffix': '周',
        'recurring.minutes': '分钟',
        'recurring.reminderLabel': '提前提醒',
        'recurring.reminderHint': '分钟，0=不提醒',

        // Timeline
        'timeline.today': '今天',
        'timeline.now': '现在',
        'timeline.addEvent': '事件',
        'timeline.newEvent': '新建事件',
        'timeline.editEvent': '编辑事件',
        'timeline.eventDeleted': '事件已删除',
        'timeline.eventCreated': '事件已创建',
        'timeline.deleteEventConfirm': '确定要删除此事件吗？',
        'timeline.formTitle': '标题',
        'timeline.formStart': '开始',
        'timeline.formDuration': '持续(分)',
        'timeline.formType': '类型',
        'timeline.formPriority': '优先级',
        'timeline.formRepeat': '重复',
        'timeline.formNotes': '备注',
        'timeline.formIcon': '图标',
        'timeline.eventTitlePlaceholder': '事件标题',

        // Timer
        'timer.title': '计时器',
        'timer.start': '开始',
        'timer.pause': '暂停',
        'timer.continue': '继续',
        'timer.reset': '停止',
        'timer.ready': '就绪',
        'timer.running': '计时中...',
        'timer.paused': '计时暂停',
        'timer.resetDone': '计时已重置',
        'timer.timeUp': '时间到',
        'timer.gotIt': '知道了',

        // Standard Tasks
        'stdtask.title': '标准化任务',
        'stdtask.new': '新建标准化任务',
        'stdtask.edit': '编辑标准化任务',
        'stdtask.namePlaceholder': '标准化任务名称',
        'stdtask.defaultTime': '默认时间',
        'stdtask.updated': '标准化任务已更新',
        'stdtask.created': '标准化任务已创建',
        'stdtask.deleted': '标准化任务已删除',
        'stdtask.deleteConfirm': '确定要删除此标准任务吗？',
        'stdtask.empty': '暂无标准化任务',
        'stdtask.emptyHint': '点击 + 新建',

        // Stats
        'stats.title': '数据统计',
        'stats.weekly': '本周统计',
        'stats.energyTrend': '精力消耗趋势',
        'stats.iconCategoryTrend': '图标类别耗时趋势',

        // Workflow
        'workflow.title': '工作流',
        'workflow.management': '工作流管理',
        'workflow.contacts': '联系人',
        'workflow.templates': '模板',
        'workflow.newTask': '新建任务',
        'workflow.editTask': '编辑工作任务',
        'workflow.newWorkTask': '新建工作任务',
        'workflow.searchPlaceholder': '搜索工作任务...',
        'workflow.empty': '暂无工作任务',
        'workflow.emptyHint': '点击头部「新建任务」开始',
        'workflow.backToList': '返回列表',
        'workflow.edit': '编辑',
        'workflow.save': '保存',
        'workflow.delete': '删除',
        'workflow.goal': '目标',
        'workflow.dueDate': '截止日期',
        'workflow.taskContent': '任务内容',
        'workflow.defaultAssignee': '默认负责人',
        'workflow.estDays': '预估耗时(天)',
        'workflow.daysUnit': '天',
        'workflow.seq': '序号',
        'workflow.who': '负责人',
        'workflow.doWhat': '工作内容',
        'workflow.addSubtask': '添加子任务',
        'workflow.addWorkflow': '添加工作流',
        'workflow.selectTemplate': '选择模板',
        'workflow.aiEmail': 'AI 写邮件',
        'workflow.aiAssistant': 'AI 邮件助手',
        'workflow.dataSaved': '工作流数据已保存',
        'workflow.deleteWorkflowConfirm': '确定要删除此工作流及其所有子任务吗？',
        'workflow.deleteSubtaskConfirm': '确定要删除此子任务吗？',
        'workflow.editSubtask': '编辑子任务',
        'workflow.status': '状态',
        'workflow.active': '进行中',
        'workflow.completed': '已完成',
        'workflow.archived': '已归档',
        'workflow.pending': '待开始',
        'workflow.inProgress': '执行中',
        'workflow.done': '完成',

        // Templates
        'template.management': '模板管理',
        'template.edit': '编辑模板',
        'template.new': '新建模板',
        'template.deleteConfirm': '确定要删除此模板吗？',
        'template.id': '模板编号',
        'template.description': '描述',
        'template.taskCount': '任务数',

        // Contacts
        'contact.management': '联系人管理',
        'contact.edit': '编辑联系人',
        'contact.new': '新建联系人',
        'contact.select': '选择联系人',
        'contact.deleteConfirm': '确定要删除此联系人吗？',
        'contact.name': '姓名',
        'contact.department': '部门',
        'contact.title': '职位',
        'contact.email': '邮箱',

        // MindMap
        'mindmap.title': '思维导图',
        'mindmap.navLabel': '导图',
        'mindmap.new': '新建导图',
        'mindmap.rename': '重命名导图',
        'mindmap.empty': '暂无导图，点击上方「新建导图」开始',
        'mindmap.nameLabel': '导图名称',
        'mindmap.namePlaceholder': '请输入导图名称',
        'mindmap.renameTitle': '重命名导图',
        'mindmap.deleteConfirm': '确定要删除此思维导图吗？',
        'mindmap.canvasSettings': '画布设置',
        'mindmap.canvasBgColor': '画布背景颜色',
        'mindmap.export': '导出图片',
        'mindmap.exporting': '正在导出图片...',
        'mindmap.exportDone': '图片已导出',
        'mindmap.exportFail': '导出失败',
        'mindmap.exportRequireLib': '导出功能需要加载 html2canvas 库，请检查网络连接',
        'mindmap.saved': '导图已保存',
        'mindmap.tools': '工具',
        'mindmap.addCard': '添加卡片',
        'mindmap.clearCanvas': '清空画布',
        'mindmap.clearConfirm': '确定要清空所有卡片和连线吗？此操作不可撤销。',
        'mindmap.cardColor': '卡片颜色',
        'mindmap.default': '默认',
        'mindmap.newCard': '新卡片',
        'mindmap.cardDescPlaceholder': '双击编辑描述…',
        'mindmap.cardTitlePlaceholder': '标题',
        'mindmap.deleteCard': '删除卡片',
        'mindmap.card': '卡片',
        'mindmap.cards': '个卡片',
        'mindmap.connectionStyle': '连线样式',
        'mindmap.styleSolid': '实线',
        'mindmap.styleDashed': '虚线',
        'mindmap.styleBreathing': '呼吸发光',
        'mindmap.styleArrowRight': 'A→B 方向',
        'mindmap.styleArrowLeft': 'B→A 亮斑',
        'mindmap.styleArrowBoth': '双向',
        'mindmap.deleteConnection': '删除连线',
        'mindmap.deleteConnConfirm': '确定要删除此连线吗？',

        // Notes
        'notes.title': '便签',
        'notes.new': '新建便签',
        'notes.deleteConfirm': '确定要删除此便签吗？',
        'notes.emptyHint': '点击任意位置添加便签，或使用新建便签按钮',
        'notes.placeholder': '输入内容...',
        'notes.colorYellow': '黄色',
        'notes.colorGreen': '绿色',
        'notes.colorBlue': '蓝色',
        'notes.colorPink': '粉色',
        'notes.colorPeach': '桃色',
        'notes.colorPurple': '紫色',
        'notes.colorTeal': '青色',
        'notes.colorOrange': '橙色',

        // Settings
        'settings.title': '设置',
        'settings.themeAppearance': '主题与外观',
        'settings.systemName': '系统名称',
        'settings.themeMode': '主题模式',
        'settings.themeDark': '深色',
        'settings.themeLight': '浅色',
        'settings.language': '语言',
        'settings.eventColors': '事件颜色',
        'settings.opacity': '不透明度',
        'settings.dataManagement': '数据管理',
        'settings.dataFolder': '数据文件夹',
        'settings.noFolder': '未设置',
        'settings.rechooseFolder': '重新选择数据文件夹',
        'settings.saveNow': '立即保存',
        'settings.license': '授权',
        'settings.productId': '产品编号',
        'settings.activationStatus': '激活状态',
        'settings.activated': '已激活',
        'settings.notActivated': '未激活',
        'settings.reactivate': '重新激活',
        'settings.about': '关于',
        'settings.version': '版本',
        'settings.techArch': '技术架构',
        'settings.techArchValue': 'LocalNexus 纯前端',
        'settings.reminderTitle': '通知与提醒',
        'settings.defaultReminder': '默认提醒时间',
        'settings.minutes': '分钟',
        'settings.sound': '提醒音效',
        'settings.soundSelect': '选择音效文件',
        'settings.soundReset': '重置为默认',
        'settings.soundFileTooBig': '文件过大',
        'settings.soundFileTooBigHint': '请选择小于1MB的音效文件',
        'settings.soundUpdated': '音效已更新',
        'settings.soundResetDone': '音效已重置',
        'settings.soundResetHint': '已恢复为默认音效',
        'settings.reminderUpdated': '提醒设置已更新',

        // Licensing
        'license.verifying': '正在验证授权...',
        'license.required': '需要授权',
        'license.activatePrompt': '请激活产品以继续使用',
        'license.productBadge': 'P001 — EnergyManagement',
        'license.placeholder': '请输入授权码',
        'license.activateBtn': '激活',
        'license.activating': '激活中...',
        'license.activateFail': '激活失败，请检查授权码',
        'license.activateError': '激活过程出错',
        'license.cannotConnect': '无法连接授权服务器',
        'license.continueTrial': '继续试用',
        'license.authorized': '已授权',
        'license.unauthorized': '未授权',
        'license.verified': '授权验证通过',

        // Wizard
        'wizard.welcomeTitle': '欢迎使用 EnergyManagement',
        'wizard.welcomeSubtitle': '您的个人精力管理平台',
        'wizard.welcomeDesc': '管理日程和事件，一切数据存储在您自己的电脑上。',
        'wizard.selectFolder': '选择数据文件夹',
        'wizard.browserHint': '需要 Chrome/Edge 86+ 浏览器 | 数据仅存储在本地',
        'wizard.reconnectTitle': '重新连接数据源',
        'wizard.reconnectSubtitle': '上次的数据文件夹',
        'wizard.reconnectDesc': '页面刷新后需要重新授权数据文件夹访问权限。请点击下方按钮重新选择同一文件夹。',
        'wizard.reconnectBtn': '选择数据文件夹 (重新连接)',
        'wizard.reconnectHint': '请选择与上次相同的文件夹',

        // Status / Data
        'status.connected': '已连接',
        'status.notConnected': '未连接数据源',
        'status.initializing': '正在初始化数据...',
        'status.loading': '正在加载数据...',
        'status.saving': '正在保存所有数据...',
        'status.saved': '所有数据已保存',
        'status.saveFailed': '保存失败',
        'status.loadFailed': '加载数据失败',
        'status.initFailed': '初始化数据失败',
        'status.permissionDenied': '权限被拒绝',
        'status.connectFailed': '连接失败',
        'status.dataSourceConnected': '数据源已连接',
        'status.events': '事件',
        'status.standards': '标准',
        'status.tasks': '任务',
        'status.contacts': '联系人',
        'status.activationState': '激活状态',

        // Help
        'help.title': 'EnergyManagement 使用帮助',
        'help.timeline': '时间轴',
        'help.timelineDesc': '默认视图，按小时显示当天所有事件。点击空白时段可快速创建事件，点击已有事件可编辑。',
        'help.timelineNav': '导航',
        'help.timelineNavDesc': '顶部 ← → 切换日期，「今天」回到当日',
        'help.timelineEvent': '事件',
        'help.timelineEventDesc': '可设置类型（工作/身体/成长/自由）、优先级、重复规则、图标',
        'help.timelineDrag': '拖拽',
        'help.timelineDragDesc': '按住事件可调整时间位置（开发中）',
        'help.stats': '统计',
        'help.statsDesc': '展示近 14 天的精力消耗趋势和图标类别耗时分布，通过 Canvas 图表呈现。',
        'help.workflow': '工作流',
        'help.workflowDesc': '管理工作任务（WT-xxx）及其工作流模板。支持内联编辑、联系人管理、AI 辅助生成邮件。',
        'help.workflowTask': '任务',
        'help.workflowTaskDesc': '新建 → 添加工作流（从模板）→ 逐级拆解子任务',
        'help.workflowTemplate': '模板',
        'help.workflowTemplateDesc': '5 套预置模板（客户获取、机会开发、内部审批、合同签署、交付收款）',
        'help.workflowContact': '联系人',
        'help.workflowContactDesc': '工作流头部「联系人」按钮管理',
        'help.notes': '便签',
        'help.notesDesc': '自由放置的便签纸，支持拖拽、缩放、换色、编辑内容。',
        'help.mindmap': '导图',
        'help.mindmapDesc': '思维导图编辑器，支持多画布管理。可创建卡片并通过四方向锚点连线。',
        'help.mindmapCard': '卡片',
        'help.mindmapCardDesc': '双击空白处创建，拖动标题栏移动，右下角缩放',
        'help.mindmapLine': '连线',
        'help.mindmapLineDesc': '从锚点拖出连线到其他卡片，支持实线/虚线/箭头/呼吸发光样式',
        'help.mindmapExport': '导出',
        'help.mindmapExportDesc': '导出为 PNG 图片',
        'help.energy': '精力系统',
        'help.energyDesc': '精力值初始 1000，随事件类型动态变化：工作 -100/h、成长 -80/h、身体 +100/h、自由 +20/h，每 10 秒刷新。',
        'help.timer': '计时器',
        'help.timerDesc': '右侧面板内置计时器，支持开始/暂停/重置，可用于番茄工作法。',
        'help.data': '数据',
        'help.dataDesc': '所有数据存储在您选择的本地文件夹中（JSON 格式），通过浏览器 File System Access API 读写。刷新页面需重新授权文件夹权限。',

        // Browser check
        'browser.unsupported': '浏览器不支持',
        'browser.unsupportedHint': '请使用 Chrome 86+ 或 Edge 86+ 浏览器。',

        // Misc
        'misc.testReminder': '测试提醒弹窗',
        'misc.testReminderEvent': '测试提醒',
        'misc.prevDay': '前一天',
        'misc.nextDay': '后一天',
        'misc.toggleTheme': '切换主题',
        'misc.help': '帮助',
    },

    en: {
        // Common / General
        'common.save': 'Save',
        'common.cancel': 'Cancel',
        'common.confirm': 'Confirm',
        'common.delete': 'Delete',
        'common.edit': 'Edit',
        'common.close': 'Close',
        'common.back': 'Back',
        'common.rename': 'Rename',
        'common.add': 'Add',
        'common.search': 'Search',
        'common.loading': 'Loading...',
        'common.ready': 'Ready',
        'common.error': 'Error',
        'common.success': 'Success',
        'common.hint': 'Hint',
        'common.title': 'Title',
        'common.notes': 'Notes',
        'common.description': 'Description',
        'common.operation': 'Actions',
        'common.yes': 'Yes',
        'common.no': 'No',
        'common.all': 'All',
        'common.default': 'Default',
        'common.type': 'Type',
        'common.status': 'Status',
        'common.priority': 'Priority',
        'common.name': 'Name',
        'common.color': 'Color',
        'common.icon': 'Icon',

        // Confirm dialog
        'confirm.delete': 'Confirm Delete',
        'confirm.cancelText': 'Cancel',
        'confirm.confirmText': 'Confirm',

        // Weekdays
        'weekday.0': 'Sun',
        'weekday.1': 'Mon',
        'weekday.2': 'Tue',
        'weekday.3': 'Wed',
        'weekday.4': 'Thu',
        'weekday.5': 'Fri',
        'weekday.6': 'Sat',
        'weekday.short.0': 'Su',
        'weekday.short.1': 'Mo',
        'weekday.short.2': 'Tu',
        'weekday.short.3': 'We',
        'weekday.short.4': 'Th',
        'weekday.short.5': 'Fr',
        'weekday.short.6': 'Sa',

        // Event Types
        'type.work': 'Work',
        'type.body': 'Body',
        'type.growth': 'Growth',
        'type.free': 'Free',

        // Priority
        'priority.low': 'Low',
        'priority.normal': 'Normal',
        'priority.high': 'High',
        'priority.urgent': 'Urgent',

        // Icon Categories
        'iconcat.work': 'Work',
        'iconcat.travel': 'Travel',
        'iconcat.fitness': 'Fitness',
        'iconcat.food': 'Food',
        'iconcat.study': 'Study',
        'iconcat.coding': 'Coding',
        'iconcat.noIcon': 'No Icon',

        // Recurring
        'recurring.none': 'None',
        'recurring.daily': 'Daily',
        'recurring.weekly': 'Weekly',
        'recurring.monthly': 'Monthly',
        'recurring.days': 'Repeat Days',
        'recurring.endDate': 'Repeat Until',
        'recurring.mode': 'Mode',
        'recurring.byDate': 'By Date',
        'recurring.byWeekday': 'By Weekday',
        'recurring.monthDay': 'Monthly',
        'recurring.dayUnit': 'day',
        'recurring.weekPrefix': '',
        'recurring.weekSuffix': 'Week',
        'recurring.minutes': 'minutes',
        'recurring.reminderLabel': 'Reminder',
        'recurring.reminderHint': 'min, 0=no reminder',

        // Timeline
        'timeline.today': 'Today',
        'timeline.now': 'Now',
        'timeline.addEvent': 'Event',
        'timeline.newEvent': 'New Event',
        'timeline.editEvent': 'Edit Event',
        'timeline.eventDeleted': 'Event deleted',
        'timeline.eventCreated': 'Event created',
        'timeline.deleteEventConfirm': 'Are you sure you want to delete this event?',
        'timeline.formTitle': 'Title',
        'timeline.formStart': 'Start',
        'timeline.formDuration': 'Duration (min)',
        'timeline.formType': 'Type',
        'timeline.formPriority': 'Priority',
        'timeline.formRepeat': 'Repeat',
        'timeline.formNotes': 'Notes',
        'timeline.formIcon': 'Icon',
        'timeline.eventTitlePlaceholder': 'Event title',

        // Timer
        'timer.title': 'Timer',
        'timer.start': 'Start',
        'timer.pause': 'Pause',
        'timer.continue': 'Continue',
        'timer.reset': 'Stop',
        'timer.ready': 'Ready',
        'timer.running': 'Timing...',
        'timer.paused': 'Paused',
        'timer.resetDone': 'Timer reset',
        'timer.timeUp': 'Time\'s up',
        'timer.gotIt': 'Got it',

        // Standard Tasks
        'stdtask.title': 'Standard Tasks',
        'stdtask.new': 'New Standard Task',
        'stdtask.edit': 'Edit Standard Task',
        'stdtask.namePlaceholder': 'Standard task name',
        'stdtask.defaultTime': 'Default Time',
        'stdtask.updated': 'Standard task updated',
        'stdtask.created': 'Standard task created',
        'stdtask.deleted': 'Standard task deleted',
        'stdtask.deleteConfirm': 'Delete this standard task?',
        'stdtask.empty': 'No standard tasks yet',
        'stdtask.emptyHint': 'Click + to create',

        // Stats
        'stats.title': 'Statistics',
        'stats.weekly': 'Weekly Stats',
        'stats.energyTrend': 'Energy Trend',
        'stats.iconCategoryTrend': 'Icon Category Trend',

        // Workflow
        'workflow.title': 'Workflow',
        'workflow.management': 'Workflow Management',
        'workflow.contacts': 'Contacts',
        'workflow.templates': 'Templates',
        'workflow.newTask': 'New Task',
        'workflow.editTask': 'Edit Work Task',
        'workflow.newWorkTask': 'New Work Task',
        'workflow.searchPlaceholder': 'Search work tasks...',
        'workflow.empty': 'No work tasks yet',
        'workflow.emptyHint': 'Click "New Task" in the header to start',
        'workflow.backToList': 'Back to list',
        'workflow.edit': 'Edit',
        'workflow.save': 'Save',
        'workflow.delete': 'Delete',
        'workflow.goal': 'Goal',
        'workflow.dueDate': 'Due Date',
        'workflow.taskContent': 'Task Content',
        'workflow.defaultAssignee': 'Default Assignee',
        'workflow.estDays': 'Est. Days',
        'workflow.daysUnit': 'd',
        'workflow.seq': 'No.',
        'workflow.who': 'Who',
        'workflow.doWhat': 'What',
        'workflow.addSubtask': 'Add Subtask',
        'workflow.addWorkflow': 'Add Workflow',
        'workflow.selectTemplate': 'Select Template',
        'workflow.aiEmail': 'AI Email',
        'workflow.aiAssistant': 'AI Email Assistant',
        'workflow.dataSaved': 'Workflow data saved',
        'workflow.deleteWorkflowConfirm': 'Delete this workflow and all its subtasks?',
        'workflow.deleteSubtaskConfirm': 'Delete this subtask?',
        'workflow.editSubtask': 'Edit Subtask',
        'workflow.status': 'Status',
        'workflow.active': 'Active',
        'workflow.completed': 'Completed',
        'workflow.archived': 'Archived',
        'workflow.pending': 'Pending',
        'workflow.inProgress': 'In Progress',
        'workflow.done': 'Done',

        // Templates
        'template.management': 'Template Management',
        'template.edit': 'Edit Template',
        'template.new': 'New Template',
        'template.deleteConfirm': 'Delete this template?',
        'template.id': 'Template ID',
        'template.description': 'Description',
        'template.taskCount': 'Tasks',

        // Contacts
        'contact.management': 'Contact Management',
        'contact.edit': 'Edit Contact',
        'contact.new': 'New Contact',
        'contact.select': 'Select Contact',
        'contact.deleteConfirm': 'Delete this contact?',
        'contact.name': 'Name',
        'contact.department': 'Department',
        'contact.title': 'Title',
        'contact.email': 'Email',

        // MindMap
        'mindmap.title': 'Mind Map',
        'mindmap.navLabel': 'MindMap',
        'mindmap.new': 'New Map',
        'mindmap.rename': 'Rename Map',
        'mindmap.empty': 'No mind maps yet. Click "New Map" to get started.',
        'mindmap.nameLabel': 'Map Name',
        'mindmap.namePlaceholder': 'Enter map name',
        'mindmap.renameTitle': 'Rename Map',
        'mindmap.deleteConfirm': 'Delete this mind map?',
        'mindmap.canvasSettings': 'Canvas Settings',
        'mindmap.canvasBgColor': 'Canvas Background',
        'mindmap.export': 'Export Image',
        'mindmap.exporting': 'Exporting image...',
        'mindmap.exportDone': 'Image exported',
        'mindmap.exportFail': 'Export failed',
        'mindmap.exportRequireLib': 'Export requires html2canvas library. Please check your network connection.',
        'mindmap.saved': 'Map saved',
        'mindmap.tools': 'Tools',
        'mindmap.addCard': 'Add Card',
        'mindmap.clearCanvas': 'Clear Canvas',
        'mindmap.clearConfirm': 'Clear all cards and connections? This cannot be undone.',
        'mindmap.cardColor': 'Card Color',
        'mindmap.default': 'Default',
        'mindmap.newCard': 'New Card',
        'mindmap.cardDescPlaceholder': 'Double-click to edit description...',
        'mindmap.cardTitlePlaceholder': 'Title',
        'mindmap.deleteCard': 'Delete Card',
        'mindmap.card': 'card',
        'mindmap.cards': 'cards',
        'mindmap.connectionStyle': 'Line Style',
        'mindmap.styleSolid': 'Solid',
        'mindmap.styleDashed': 'Dashed',
        'mindmap.styleBreathing': 'Breathing Glow',
        'mindmap.styleArrowRight': 'A→B Arrow',
        'mindmap.styleArrowLeft': 'B→A Arrow',
        'mindmap.styleArrowBoth': 'Bidirectional',
        'mindmap.deleteConnection': 'Delete Connection',
        'mindmap.deleteConnConfirm': 'Delete this connection?',

        // Notes
        'notes.title': 'Notes',
        'notes.new': 'New Note',
        'notes.deleteConfirm': 'Delete this note?',
        'notes.emptyHint': 'Click anywhere to add a note, or use the New Note button',
        'notes.placeholder': 'Type something...',
        'notes.colorYellow': 'Yellow',
        'notes.colorGreen': 'Green',
        'notes.colorBlue': 'Blue',
        'notes.colorPink': 'Pink',
        'notes.colorPeach': 'Peach',
        'notes.colorPurple': 'Purple',
        'notes.colorTeal': 'Teal',
        'notes.colorOrange': 'Orange',

        // Settings
        'settings.title': 'Settings',
        'settings.themeAppearance': 'Theme & Appearance',
        'settings.systemName': 'System Name',
        'settings.themeMode': 'Theme Mode',
        'settings.themeDark': 'Dark',
        'settings.themeLight': 'Light',
        'settings.language': 'Language',
        'settings.eventColors': 'Event Colors',
        'settings.opacity': 'Opacity',
        'settings.dataManagement': 'Data Management',
        'settings.dataFolder': 'Data Folder',
        'settings.noFolder': 'Not set',
        'settings.rechooseFolder': 'Re-select Data Folder',
        'settings.saveNow': 'Save Now',
        'settings.license': 'License',
        'settings.productId': 'Product ID',
        'settings.activationStatus': 'Activation Status',
        'settings.activated': 'Activated',
        'settings.notActivated': 'Not Activated',
        'settings.reactivate': 'Re-activate',
        'settings.about': 'About',
        'settings.version': 'Version',
        'settings.techArch': 'Architecture',
        'settings.techArchValue': 'LocalNexus Pure Frontend',
        'settings.reminderTitle': 'Notifications & Reminders',
        'settings.defaultReminder': 'Default Reminder',
        'settings.minutes': 'minutes',
        'settings.sound': 'Notification Sound',
        'settings.soundSelect': 'Select Sound File',
        'settings.soundReset': 'Reset to Default',
        'settings.soundFileTooBig': 'File Too Large',
        'settings.soundFileTooBigHint': 'Please select a sound file under 1MB',
        'settings.soundUpdated': 'Sound Updated',
        'settings.soundResetDone': 'Sound Reset',
        'settings.soundResetHint': 'Restored to default sound',
        'settings.reminderUpdated': 'Reminder setting updated',

        // Licensing
        'license.verifying': 'Verifying license...',
        'license.required': 'License Required',
        'license.activatePrompt': 'Please activate the product to continue',
        'license.productBadge': 'P001 — EnergyManagement',
        'license.placeholder': 'Enter license key',
        'license.activateBtn': 'Activate',
        'license.activating': 'Activating...',
        'license.activateFail': 'Activation failed. Please check your license key.',
        'license.activateError': 'Activation error',
        'license.cannotConnect': 'Cannot connect to license server',
        'license.continueTrial': 'Continue Trial',
        'license.authorized': 'Authorized',
        'license.unauthorized': 'Unauthorized',
        'license.verified': 'License verified',

        // Wizard
        'wizard.welcomeTitle': 'Welcome to EnergyManagement',
        'wizard.welcomeSubtitle': 'Your Personal Energy Management Platform',
        'wizard.welcomeDesc': 'Manage schedules and events. All data is stored on your own computer.',
        'wizard.selectFolder': 'Select Data Folder',
        'wizard.browserHint': 'Requires Chrome/Edge 86+ | Data stored locally only',
        'wizard.reconnectTitle': 'Reconnect Data Source',
        'wizard.reconnectSubtitle': 'Previous data folder',
        'wizard.reconnectDesc': 'File system permission must be re-granted after page refresh. Please select the same folder again.',
        'wizard.reconnectBtn': 'Select Data Folder (Reconnect)',
        'wizard.reconnectHint': 'Select the same folder as before',

        // Status / Data
        'status.connected': 'Connected',
        'status.notConnected': 'Not Connected',
        'status.initializing': 'Initializing data...',
        'status.loading': 'Loading data...',
        'status.saving': 'Saving all data...',
        'status.saved': 'All data saved',
        'status.saveFailed': 'Save failed',
        'status.loadFailed': 'Failed to load data',
        'status.initFailed': 'Failed to initialize data',
        'status.permissionDenied': 'Permission denied',
        'status.connectFailed': 'Connection failed',
        'status.dataSourceConnected': 'Data source connected',
        'status.events': 'Events',
        'status.standards': 'Std',
        'status.tasks': 'Tasks',
        'status.contacts': 'Contacts',
        'status.activationState': 'Activation',

        // Help
        'help.title': 'EnergyManagement Help',
        'help.timeline': 'Timeline',
        'help.timelineDesc': 'Default view showing all events by hour. Click empty slots to create events; click existing events to edit.',
        'help.timelineNav': 'Navigation',
        'help.timelineNavDesc': 'Use ← → to switch dates, "Today" to return to current day',
        'help.timelineEvent': 'Events',
        'help.timelineEventDesc': 'Set type (Work/Body/Growth/Free), priority, recurrence, and icon',
        'help.timelineDrag': 'Drag & Drop',
        'help.timelineDragDesc': 'Hold event to adjust time position (in development)',
        'help.stats': 'Statistics',
        'help.statsDesc': 'Displays 14-day energy trend and icon category time distribution via Canvas charts.',
        'help.workflow': 'Workflow',
        'help.workflowDesc': 'Manage work tasks (WT-xxx) and their workflow templates. Supports inline editing, contact management, and AI-assisted email generation.',
        'help.workflowTask': 'Tasks',
        'help.workflowTaskDesc': 'Create → add workflow (from template) → break down into subtasks',
        'help.workflowTemplate': 'Templates',
        'help.workflowTemplateDesc': '5 built-in templates (Client Acquisition, Opportunity Development, Internal Approval, Contract Signing, Delivery & Payment)',
        'help.workflowContact': 'Contacts',
        'help.workflowContactDesc': 'Managed via "Contacts" button in workflow header',
        'help.notes': 'Notes',
        'help.notesDesc': 'Free-form sticky notes supporting drag, resize, color change, and content editing.',
        'help.mindmap': 'Mind Map',
        'help.mindmapDesc': 'Mind map editor with multi-canvas management. Create cards and connect them via four-direction anchors.',
        'help.mindmapCard': 'Cards',
        'help.mindmapCardDesc': 'Double-click empty space to create, drag title bar to move, resize from bottom-right corner',
        'help.mindmapLine': 'Connections',
        'help.mindmapLineDesc': 'Drag from anchors to other cards; supports solid/dashed/arrow/breathing glow styles',
        'help.mindmapExport': 'Export',
        'help.mindmapExportDesc': 'Export as PNG image',
        'help.energy': 'Energy System',
        'help.energyDesc': 'Energy starts at 1000, changes with event type: Work -100/h, Growth -80/h, Body +100/h, Free +20/h. Refreshes every 10s.',
        'help.timer': 'Timer',
        'help.timerDesc': 'Built-in timer in the right panel supports start/pause/reset for Pomodoro technique.',
        'help.data': 'Data',
        'help.dataDesc': 'All data is stored as JSON files in your chosen local folder via the File System Access API. Permission must be re-granted after page refresh.',

        // Browser check
        'browser.unsupported': 'Browser Not Supported',
        'browser.unsupportedHint': 'Please use Chrome 86+ or Edge 86+ browser.',

        // Misc
        'misc.testReminder': 'Test Reminder',
        'misc.testReminderEvent': 'Test Reminder',
        'misc.prevDay': 'Previous Day',
        'misc.nextDay': 'Next Day',
        'misc.toggleTheme': 'Toggle Theme',
        'misc.help': 'Help',
    }
};

const I18N = {
    _lang: 'zh',
    _loaded: false,

    init() {
        if (this._loaded) return;
        this._loaded = true;

        // 1. Check settings override
        if (window._appState && window._appState.settings && window._appState.settings.lang) {
            this._lang = window._appState.settings.lang;
        } else {
            // 2. Auto-detect from browser
            const navLang = (navigator.language || 'zh').toLowerCase();
            this._lang = navLang.startsWith('zh') ? 'zh' : 'en';
        }

        this._applyToDOM();
    },

    t(key, ...args) {
        const dict = I18N_DICT[this._lang] || I18N_DICT['zh'];
        let value = dict[key];
        if (value === undefined) {
            // Fallback to zh
            value = (I18N_DICT['zh'] && I18N_DICT['zh'][key]) || key;
        }
        if (args.length > 0) {
            for (let i = 0; i < args.length; i++) {
                value = value.replace('{' + i + '}', args[i]);
            }
        }
        return value;
    },

    setLang(lang) {
        if (lang !== 'zh' && lang !== 'en') return;
        this._lang = lang;
        this._applyToDOM();
        // Trigger re-render of current view
        if (typeof renderTimelineView === 'function') {
            const activeView = document.querySelector('.view-btn.active');
            if (activeView && typeof switchView === 'function') {
                switchView(activeView.dataset.view);
            } else {
                renderTimelineView();
            }
        }
    },

    getLang() {
        return this._lang;
    },

    _applyToDOM() {
        // Apply data-i18n attributes
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (key) el.textContent = this.t(key);
        });
        document.querySelectorAll('[data-i18n-title]').forEach(el => {
            const key = el.getAttribute('data-i18n-title');
            if (key) el.title = this.t(key);
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (key) el.placeholder = this.t(key);
        });
        document.querySelectorAll('[data-i18n-html]').forEach(el => {
            const key = el.getAttribute('data-i18n-html');
            if (key) el.innerHTML = this.t(key);
        });
    }
};

// Shortcut for use in template literals
function __(key, ...args) {
    return I18N.t(key, ...args);
}
