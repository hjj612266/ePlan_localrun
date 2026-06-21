// ============================================================
// EnergyManagement v1.0.0 — Energy Management Platform
// LocalNexus Architecture: Pure frontend, File System Access API
// ============================================================

// ============ 1. CONSTANTS ============
const APP_VERSION = '1.0.0';
const MAX_ENERGY = 1000;
const ENERGY_RATES = {
    work: -100,
    growth: -80,
    body: 100,
    free: 20
};
const APP_NAME = 'EnergyManagement';
const STORAGE_KEY = 'myschedul_settings';
const EVENT_ICONS = {
    work: { label: __('iconcat.work'), icons: ['fa-briefcase', 'fa-building', 'fa-file-invoice', 'fa-envelope', 'fa-phone', 'fa-users', 'fa-chart-bar', 'fa-handshake'] },
    travel: { label: __('iconcat.travel'), icons: ['fa-plane', 'fa-train', 'fa-car', 'fa-ship', 'fa-bus', 'fa-map-marked-alt', 'fa-luggage-cart'] },
    fitness: { label: __('iconcat.fitness'), icons: ['fa-dumbbell', 'fa-running', 'fa-bicycle', 'fa-swimmer', 'fa-walking', 'fa-heartbeat', 'fa-fire'] },
    food: { label: __('iconcat.food'), icons: ['fa-utensils', 'fa-coffee', 'fa-mug-hot', 'fa-cocktail', 'fa-pizza-slice', 'fa-apple-alt', 'fa-carrot'] },
    study: { label: __('iconcat.study'), icons: ['fa-book', 'fa-pen-fancy', 'fa-graduation-cap', 'fa-language', 'fa-microscope', 'fa-flask', 'fa-pencil-alt'] },
    coding: { label: __('iconcat.coding'), icons: ['fa-code', 'fa-laptop-code', 'fa-terminal', 'fa-database', 'fa-cogs', 'fa-bug', 'fa-keyboard'] }
};
const HOUR_HEIGHT = 80;
const DATA_FILES = ['schedule.json', 'standardTasks.json', 'workflowTemplates.json', 'workTasks.json', 'contacts.json', 'notes.json', 'mindmaps.json'];

// ============ 2. DEFAULTS ============
const defaultSettings = {
    theme: 'dark',
    themeColor: '#4bcfa0',
    lang: '',
    autoSave: true,
    systemName: '',
    dataDirName: '',
    defaultReminder: 5,
    eventOpacity: 20,
    eventColors: {
        work: '#4bcfa0',
        body: '#ff9f1c',
        growth: '#4fbcff',
        free: '#8b5cf6'
    }
};

const emptyEvent = {
    id: '', title: '', startTime: '', duration: 30, type: 'work',
    priority: 'normal', status: 'scheduled', notes: '',
    relatedContactId: '',     reminder: 5, icon: '',
    recurring: { type: 'none', endDate: '' }
};

const emptyStandardTask = {
    id: '', title: '', startTime: '', duration: 30, type: 'work',
    priority: 'normal', notes: '', icon: '',
    recurring: { type: 'daily', endDate: '' }, createdAt: ''
};

const blankData = { schedule: [], standardTasks: [], workflowTemplates: [], workTasks: [], contacts: [] };

const emptyContact = {
    id: '', name: '', department: '', title: '', email: ''
};

const emptyWorkTask = {
    id: '', title: '', description: '', goal: '', date: '',
    type: 'work', status: 'active', workflows: [], createdAt: ''
};

const emptyWorkflowTemplate = {
    id: '', title: '', description: '', tasks: [{ seq: 1, who: '', doWhat: '' }]
};

const DEFAULT_WORKFLOW_TEMPLATES = [
    { id: 'WFT-001', title: 'Client Acquisition', description: 'Client development & relationship building', tasks: [
        { seq: 1, who: '', doWhat: 'Target prospect screening' }, { seq: 2, who: '', doWhat: 'Initial contact & outreach' },
        { seq: 3, who: '', doWhat: 'Needs assessment & analysis' }, { seq: 4, who: '', doWhat: 'Establish partnership' }
    ]},
    { id: 'WFT-002', title: 'Opportunity Development', description: 'Sales opportunity identification & progression', tasks: [
        { seq: 1, who: '', doWhat: 'Pain point analysis' }, { seq: 2, who: '', doWhat: 'Solution customization' },
        { seq: 3, who: '', doWhat: 'Product demo / presentation' }, { seq: 4, who: '', doWhat: 'Business negotiation' },
        { seq: 5, who: '', doWhat: 'Quotation & proposal' }
    ]},
    { id: 'WFT-003', title: 'Internal Approval', description: 'Internal company approval process', tasks: [
        { seq: 1, who: '', doWhat: 'Project initiation request' }, { seq: 2, who: '', doWhat: 'Cost & risk assessment' },
        { seq: 3, who: '', doWhat: 'Department head approval' }, { seq: 4, who: '', doWhat: 'Executive approval' }
    ]},
    { id: 'WFT-004', title: 'Contract Signing', description: 'End-to-end contract process', tasks: [
        { seq: 1, who: '', doWhat: 'Draft contract terms' }, { seq: 2, who: '', doWhat: 'Bilateral review & confirmation' },
        { seq: 3, who: '', doWhat: 'Legal review' }, { seq: 4, who: '', doWhat: 'Formal signing' },
        { seq: 5, who: '', doWhat: 'Contract filing' }
    ]},
    { id: 'WFT-005', title: 'Delivery & Payment', description: 'Project delivery & collection management', tasks: [
        { seq: 1, who: '', doWhat: 'Project kickoff meeting' }, { seq: 2, who: '', doWhat: 'Milestone delivery' },
        { seq: 3, who: '', doWhat: 'Client acceptance' }, { seq: 4, who: '', doWhat: 'Invoicing & collection' },
        { seq: 5, who: '', doWhat: 'Post-sale handover' }
    ]}
];

function getIconPickerHTML(prefix, currentIcon) {
    let html = '<div class="icon-picker"><input type="hidden" id="' + prefix + '.icon" value="' + (currentIcon || '') + '">';
    html += '<div class="ip-categories">';
    for (const [cat, group] of Object.entries(EVENT_ICONS)) {
        html += '<div class="ip-category"><span class="ip-cat-label">' + group.label + '</span><div class="ip-icons">';
        for (const icon of group.icons) {
            const sel = icon === currentIcon ? ' ip-selected' : '';
            html += '<span class="ip-icon' + sel + '" data-icon="' + icon + '" onclick="selectIcon(\'' + prefix + '\',\'' + icon + '\')"><i class="fas ' + icon + '"></i></span>';
        }
        html += '</div></div>';
    }
    html += '</div><div class="ip-clear"><span class="ip-icon' + (!currentIcon ? ' ip-selected' : '') + '" onclick="selectIcon(\'' + prefix + '\',\'\')"><i class="fas fa-times"></i> ' + __('iconcat.noIcon') + '</span></div></div>';
    return html;
}

function selectIcon(prefix, icon) {
    const input = document.getElementById(prefix + '.icon');
    if (input) input.value = icon;
    document.querySelectorAll('.ip-icon').forEach(el => el.classList.remove('ip-selected'));
    if (icon) {
        const sel = document.querySelector('.ip-icon[data-icon="' + icon + '"]');
        if (sel) sel.classList.add('ip-selected');
    } else {
        const clear = document.querySelector('.ip-clear .ip-icon');
        if (clear) clear.classList.add('ip-selected');
    }
}

const EMPTY_TEMPLATES = {
    event: emptyEvent,
    standardTask: emptyStandardTask,
    workTask: emptyWorkTask,
    workflowTemplate: emptyWorkflowTemplate,
    contact: emptyContact,
    note: { id: '', content: '', x: 100, y: 100, width: 220, height: 200, color: '#fff9c4', zIndex: 1, createdAt: '' },
    mindmap: { id: '', name: '', canvasBgColor: '#0a0e14', cards: [], connections: [], nextCardId: 1, nextConnId: 1, createdAt: '', updatedAt: '' }
};

// ============ 3. STATE ============
const state = {
    dirHandle: null,
    data: { schedule: [], standardTasks: [], workflowTemplates: [], workTasks: [], contacts: [], notes: [], mindmaps: [] },
    currentWorkTaskId: null,
    workflowSubView: 'list',
    currentView: 'timeline',
    currentItemType: null,
    currentItemId: null,
    selectedDate: new Date(),
    settings: { ...defaultSettings },
    timer: { running: false, seconds: 0, interval: null, label: '' },
    nowInterval: null,
    clockInterval: null,
    reminderInterval: null,
    energyInterval: null,
    remindedEvents: new Set(),
    dirty: false,
    aiMemory: {},
    _aiEmailState: {}
};

// ============ 4. UTILITY FUNCTIONS ============
function escapeHtml(text) {
    if (text == null) return '';
    const d = document.createElement('div');
    d.textContent = String(text);
    return d.innerHTML;
}

function deepMerge(target, source) {
    for (const key in source) {
        if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
            if (!target[key] || typeof target[key] !== 'object') target[key] = {};
            deepMerge(target[key], source[key]);
        } else {
            if (source[key] !== undefined) target[key] = source[key];
        }
    }
    return target;
}

function generateId() {
    return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
}

function toLocalDatetimeString(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    const h = String(date.getHours()).padStart(2, '0');
    const min = String(date.getMinutes()).padStart(2, '0');
    return y + '-' + m + '-' + d + 'T' + h + ':' + min;
}

function toLocalDateString(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + d;
}

function formatTime(seconds) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
}

function formatDate(date) {
    const d = date instanceof Date ? date : new Date(date);
    const weekdays = ['日', '一', '二', '三', '四', '五', '六'];
    const m = d.getMonth() + 1;
    const day = d.getDate();
    const w = weekdays[d.getDay()];
    return d.getFullYear() + '年' + m + '月' + day + '日 周' + w;
}

function formatTimeHM(d) {
    d = d instanceof Date ? d : new Date(d);
    return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
}

function todayStr() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

function isSameDay(d1, d2) {
    return d1.getFullYear() === d2.getFullYear() && d1.getMonth() === d2.getMonth() && d1.getDate() === d2.getDate();
}

function minutesToY(minutes) {
    return (minutes / 60) * HOUR_HEIGHT;
}

// ============ 5. SETTINGS ============
function loadSettings() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            const parsed = JSON.parse(saved);
            state.settings = { ...defaultSettings, ...parsed };
        }
        applySettings();
    } catch (e) { /* ignore */ }
}

function saveSettings() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state.settings));
    } catch (e) { /* ignore */ }
    applySettings();
}

function applySettings() {
    document.documentElement.dataset.theme = state.settings.theme;
    if (state.settings.themeColor) {
        document.documentElement.style.setProperty('--primary', state.settings.themeColor);
        document.documentElement.style.setProperty('--primary-light', state.settings.themeColor + '88');
    }
    // Apply event type colors
    const ec = state.settings.eventColors || defaultSettings.eventColors;
    for (const type of ['work', 'body', 'growth', 'free']) {
        const hex = ec[type] || defaultSettings.eventColors[type];
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        document.documentElement.style.setProperty('--ev-color-' + type + '-rgb', r + ',' + g + ',' + b);
    }
    const opacity = Math.max(0, Math.min(100, state.settings.eventOpacity || 20)) / 100;
    document.documentElement.style.setProperty('--ev-opacity', String(opacity));
    const icon = document.querySelector('#themeToggleBtn i');
    if (icon) icon.className = state.settings.theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    updateStatusBar();
}

// ============ 6. FILE SYSTEM ============
async function checkFSApi() {
    if (!('showDirectoryPicker' in window)) {
        document.body.innerHTML = '<div style="padding:40px;text-align:center;color:#ff6666;">' +
            '<h2>' + __('browser.unsupported') + '</h2><p>' + __('browser.unsupportedHint') + '</p></div>';
        return false;
    }
    return true;
}

async function pickDataDirectory() {
    try {
        state.dirHandle = await window.showDirectoryPicker({ mode: 'readwrite' });
        showLoading(__('status.initializing'));
        state.settings.dataDirName = state.dirHandle.name;
        saveSettings();
        await initDataDirectory();
        showLoading(__('status.loading'));
        await loadAllData();
        document.getElementById('wizardOverlay').style.display = 'none';
        hideLoading();
        initApp();
        setStatus(__('status.dataSourceConnected') + ': ' + state.dirHandle.name, 'success');
        return true;
    } catch (err) {
        hideLoading();
        if (err.name === 'AbortError') return false;
        showToast(__('status.connectFailed'), err.message, 'error');
        return false;
    }
}

async function ensureDataFile(filename, defaultContent) {
    try {
        const handle = await state.dirHandle.getFileHandle(filename, { create: true });
        const file = await handle.getFile();
        if (file.size === 0) {
            await writeFileHandle(handle, JSON.stringify(defaultContent, null, 2));
            return JSON.parse(JSON.stringify(defaultContent));
        }
        const text = await file.text();
        return JSON.parse(text);
    } catch (e) {
        if (e.name === 'NotFoundError') {
            const handle = await state.dirHandle.getFileHandle(filename, { create: true });
            await writeFileHandle(handle, JSON.stringify(defaultContent, null, 2));
            return JSON.parse(JSON.stringify(defaultContent));
        }
        throw e;
    }
}

async function writeFileHandle(handle, content) {
    try {
        const perm = await handle.queryPermission({ mode: 'readwrite' });
        if (perm !== 'granted') {
            const newPerm = await handle.requestPermission({ mode: 'readwrite' });
            if (newPerm !== 'granted') throw new Error(__('status.permissionDenied'));
        }
        const writable = await handle.createWritable();
        await writable.write(content);
        await writable.close();
    } catch (e) {
        if (e.name === 'InvalidStateError' || e.name === 'AbortError') return;
        throw e;
    }
}

async function initDataDirectory() {
    try {
        await ensureDataFile('index.json', { version: APP_VERSION, lastUpdated: new Date().toISOString() });
        for (const f of DATA_FILES) {
            const key = f.replace('.json', '');
            const def = [];
            await ensureDataFile(f, def || []);
        }
    } catch (e) {
        setStatus(__('status.initFailed') + ': ' + e.message, 'error');
    }
}

async function readDataFile(filename) {
    try {
        const handle = await state.dirHandle.getFileHandle(filename);
        const file = await handle.getFile();
        const text = await file.text();
        return JSON.parse(text);
    } catch (e) {
        if (e.name === 'NotFoundError') return null;
        throw e;
    }
}

async function writeDataFile(filename, data) {
    try {
        const handle = await state.dirHandle.getFileHandle(filename, { create: true });
        await writeFileHandle(handle, JSON.stringify(data, null, 2));
    } catch (e) {
        setStatus(__('status.saveFailed') + ': ' + e.message, 'error');
        throw e;
    }
}

async function loadAllData() {
    try {
        const keys = ['schedule', 'standardTasks', 'workflowTemplates', 'workTasks', 'contacts', 'notes', 'mindmaps'];
        for (const key of keys) {
            const raw = await readDataFile(key + '.json');
            state.data[key] = Array.isArray(raw) ? raw : [];
        }
        if (state.data.workflowTemplates.length === 0) {
            state.data.workflowTemplates = JSON.parse(JSON.stringify(DEFAULT_WORKFLOW_TEMPLATES));
        }
        await updateIndex();
    } catch (e) {
        setStatus(__('status.loadFailed') + ': ' + e.message, 'error');
    }
}

async function updateIndex() {
    try {
        const idx = await ensureDataFile('index.json', { version: APP_VERSION, lastUpdated: '', stats: {} });
        idx.version = APP_VERSION;
        idx.lastUpdated = new Date().toISOString();
        idx.stats = {
            events: state.data.schedule.length,
            workTasks: state.data.workTasks.length,
            workflowTemplates: state.data.workflowTemplates.length,
            contacts: state.data.contacts.length,
            notes: state.data.notes.length,
            mindmaps: state.data.mindmaps.length
        };
        const handle = await state.dirHandle.getFileHandle('index.json', { create: true });
        await writeFileHandle(handle, JSON.stringify(idx, null, 2));
    } catch (e) {
        if (e.name === 'InvalidStateError' || e.name === 'AbortError') return;
    }
}

async function saveDataFile(key) {
    const filename = key + '.json';
    await writeDataFile(filename, state.data[key]);
}

// ============ 7. DEBOUNCED SAVE ============
let _saveTimer = null;
let _dirtyFiles = new Set();
let _flushing = false;

function scheduleSave(key) {
    _dirtyFiles.add(key);
    state.dirty = true;
    if (!state.settings.autoSave) return;
    if (_saveTimer) clearTimeout(_saveTimer);
    _saveTimer = setTimeout(flushSaves, 1500);
}

function cancelScheduledSave() {
    if (_saveTimer) { clearTimeout(_saveTimer); _saveTimer = null; }
    _dirtyFiles.clear();
}

async function flushSaves() {
    _saveTimer = null;
    if (_flushing) return;
    _flushing = true;
    const keys = [..._dirtyFiles];
    _dirtyFiles.clear();
    try {
        for (const key of keys) {
            await saveDataFile(key);
        }
        await updateIndex();
    } finally {
        _flushing = false;
    }
    if (_dirtyFiles.size > 0) {
        _saveTimer = setTimeout(flushSaves, 500);
    }
}

async function saveNow(key) {
    cancelScheduledSave();
    await saveDataFile(key);
    await updateIndex();
}

// ============ 8. CRUD ============
function createItem(type, data) {
    const key = type === 'event' ? 'schedule' : type + 's';
    const template = EMPTY_TEMPLATES[type];
    const item = JSON.parse(JSON.stringify(template));
    deepMerge(item, data);
    item.id = item.id || generateId();
    if (item.createdAt === '' && type !== 'event') item.createdAt = new Date().toISOString();
    state.data[key].push(item);
    scheduleSave(key);
    return item;
}

function updateItem(type, id, changes) {
    const key = type === 'event' ? 'schedule' : type + 's';
    const idx = state.data[key].findIndex(i => i.id === id);
    if (idx === -1) return null;
    deepMerge(state.data[key][idx], changes);
    scheduleSave(key);
    return state.data[key][idx];
}

function deleteItem(type, id) {
    const key = type === 'event' ? 'schedule' : type + 's';
    state.data[key] = state.data[key].filter(i => i.id !== id);
    scheduleSave(key);
}

function getItem(type, id) {
    const key = type === 'event' ? 'schedule' : type + 's';
    return state.data[key].find(i => i.id === id);
}

async function saveAllData() {
    showLoading(__('status.saving'));
    const keys = ['schedule', 'standardTasks', 'workflowTemplates', 'workTasks', 'contacts', 'notes', 'mindmaps'];
    try {
        cancelScheduledSave();
        for (const key of keys) {
            await saveDataFile(key);
        }
        await updateIndex();
        state.dirty = false;
        setStatus(__('status.saved'), 'success');
    } catch (e) {
        showToast(__('status.saveFailed'), e.message, 'error');
    }
    hideLoading();
}

// ============ 8. TIMER ============
function startTimer() {
    if (state.timer.running) return;
    state.timer.running = true;
    const btn = document.getElementById('timerStartBtn');
    if (btn) { btn.innerHTML = '<i class="fas fa-play"></i> ' + __('timer.continue'); btn.disabled = false; }
    document.getElementById('timerPauseBtn').disabled = false;
    state.timer.interval = setInterval(() => {
        state.timer.seconds++;
        updateTimerDisplay();
    }, 1000);
    setStatus(__('timer.running'), 'saving');
}

function pauseTimer() {
    if (!state.timer.running) return;
    state.timer.running = false;
    clearInterval(state.timer.interval);
    state.timer.interval = null;
    const btn = document.getElementById('timerStartBtn');
    if (btn) btn.innerHTML = '<i class="fas fa-play"></i> ' + __('timer.continue');
    setStatus(__('timer.paused'));
}

function resetTimer() {
    state.timer.running = false;
    if (state.timer.interval) { clearInterval(state.timer.interval); state.timer.interval = null; }
    state.timer.seconds = 0;
    state.timer.label = '';
    updateTimerDisplay();
    document.getElementById('timerLabel').textContent = __('timer.ready');
    const btn = document.getElementById('timerStartBtn');
    if (btn) { btn.innerHTML = '<i class="fas fa-play"></i> ' + __('timer.start'); btn.disabled = false; }
    document.getElementById('timerPauseBtn').disabled = true;
    setStatus(__('timer.resetDone'));
}

function updateTimerDisplay() {
    const el = document.getElementById('timerDisplay');
    if (el) el.textContent = formatTime(state.timer.seconds);
}

// ============ 9. NOTIFICATIONS ============
function showToast(title, message, type) {
    type = type || 'info';
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast toast-' + type;
    const icons = { info: 'fa-info-circle', success: 'fa-check-circle', warning: 'fa-exclamation-triangle', error: 'fa-times-circle' };
    toast.innerHTML = '<div class="toast-icon"><i class="fas ' + (icons[type] || icons.info) + '"></i></div>' +
        '<div class="toast-content"><div class="toast-title">' + escapeHtml(title) + '</div>' +
        '<div class="toast-message">' + escapeHtml(message) + '</div></div>' +
        '<button class="toast-close" onclick="this.parentElement.remove()"><i class="fas fa-times"></i></button>';
    container.appendChild(toast);
    if (type !== 'error') {
        setTimeout(() => { if (toast.parentElement) { toast.style.opacity = '0'; toast.style.transition = 'opacity 0.3s'; setTimeout(() => toast.remove(), 300); } }, 4000);
    }
    if (state.settings.soundEnabled && type !== 'info') playNotifSound();
}

function showLoading(text) {
    const overlay = document.getElementById('loadingOverlay');
    const label = document.getElementById('loadingText');
    if (label) label.textContent = text || __('common.loading');
    if (overlay) overlay.classList.add('active');
}

function hideLoading() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) overlay.classList.remove('active');
}

function playNotifSound() {
    try {
        const audio = document.getElementById('notifSound');
        if (!audio) return;
        if (state.settings.soundFileUrl) {
            audio.src = state.settings.soundFileUrl;
        } else {
            audio.src = 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACAf39/f4C';
        }
        audio.currentTime = 0;
        audio.play().catch(() => {});
    } catch (e) { /* silent */ }
}

function setStatus(message, type) {
    const el = document.getElementById('statusText');
    if (!el) return;
    if (el._statusTimer) { clearTimeout(el._statusTimer); el._statusTimer = null; }
    let iconHtml = '<i class="fas fa-circle" style="font-size:8px;color:var(--primary);margin-right:6px;"></i>';
    if (type === 'saving') iconHtml = '<i class="fas fa-spinner fa-spin" style="color:var(--info);margin-right:6px;"></i>';
    else if (type === 'success') iconHtml = '<i class="fas fa-check-circle" style="color:var(--success);margin-right:6px;"></i>';
    else if (type === 'error') iconHtml = '<i class="fas fa-times-circle" style="color:var(--danger);margin-right:6px;"></i>';
    el.innerHTML = iconHtml + escapeHtml(message);
    if (type === 'success') {
        el._statusTimer = setTimeout(() => {
            if (document.getElementById('statusText') === el) {
                el.innerHTML = '<i class="fas fa-circle" style="font-size:8px;color:var(--primary);margin-right:6px;"></i>' + __('common.ready');
            }
        }, 3000);
    }
}

function updateStatusBar() {
    const info = document.getElementById('statusDataInfo');
    if (!info) return;
    const s = state.data;
    const connected = state.dirHandle ? __('status.connected') + ': ' + state.dirHandle.name : __('status.notConnected');
    const ls = window.LicenseManager;
    const licStatus = ls && ls.status === 'authorized'
        ? '<span style="color:var(--success);">' + __('license.authorized') + '</span>'
        : '<span style="color:var(--danger);">' + __('license.unauthorized') + '</span>';
    info.innerHTML = __('status.events') + ':' + s.schedule.length + ' ' + __('status.standards') + ':' + (s.standardTasks ? s.standardTasks.length : 0) + ' ' + __('status.tasks') + ':' + (s.workTasks ? s.workTasks.length : 0) + ' ' + __('status.contacts') + ':' + (s.contacts ? s.contacts.length : 0) + ' | ' + connected + ' | ' + __('status.activationState') + ': ' + licStatus;
}

// ============ 10. UI RENDERING ============
let _lastDateKey = '';

// 10a. Timeline View
function renderTimelineView() {
    const dateEvents = getEventsForDate(state.selectedDate);
    const dateKey = state.selectedDate.getTime();

    document.getElementById('timelineDateLabel').textContent = isSameDay(state.selectedDate, new Date()) ? __('timeline.today') + ' · ' + formatDate(state.selectedDate) : formatDate(state.selectedDate);
    document.getElementById('dateDisplay').textContent = formatDate(state.selectedDate);

    renderTimeline(dateEvents);
    renderEnergyBar();
    renderStats();
    renderStandardTasks();
    // Only re-render week/month when the selected date changes
    if (dateKey !== _lastDateKey) {
        _lastDateKey = dateKey;
        renderWeekView();
        renderMonthView();
    }
}

function getEventDuration(evt) {
    if (evt.duration) return evt.duration;
    if (evt.endTime) return (new Date(evt.endTime) - new Date(evt.startTime)) / 60000;
    return 30;
}

function renderTimeline(events) {
    const container = document.getElementById('timelineContainer');
    let html = '';
    const now = new Date();
    const isToday = isSameDay(state.selectedDate, now);

    for (let h = 0; h < 24; h++) {
        const label = String(h).padStart(2, '0') + ':00';
        html += '<div class="timeline-hour" data-hour="' + h + '">';
        html += '<div class="timeline-hour-label">' + label + '</div>';
        html += '<div class="timeline-half first-half" onclick="createEventAt(' + h + ', 0)"></div>';
        html += '<div class="timeline-half second-half" onclick="createEventAt(' + h + ', 30)"></div>';
        html += '</div>';
    }

    // Group events by start minute for vertical stacking
    const barTop = 4;
    const bottomPad = 8;
    const containerHeight = container.clientHeight || 500;
    const availableHeight = containerHeight - barTop - bottomPad;

    const groups = {};
    for (const evt of events) {
        const start = new Date(evt.startTime);
        const key = start.getHours() * 60 + start.getMinutes();
        if (!groups[key]) groups[key] = [];
        groups[key].push(evt);
    }

    for (let i = 0; i < events.length; i++) {
        const evt = events[i];
        const start = new Date(evt.startTime);
        const key = start.getHours() * 60 + start.getMinutes();
        const group = groups[key];
        const idx = group.indexOf(evt);
        const total = group.length;
        const slotHeight = availableHeight / total;
        const evtTop = barTop + idx * slotHeight;
        const evtHeight = Math.max(slotHeight - 1, 12);

        const duration = getEventDuration(evt);
        const startMin = start.getHours() * 60 + start.getMinutes();
        const left = minutesToY(startMin);
        const width = Math.max(minutesToY(duration), 20);
        const typeClass = 'event-' + (evt.type || 'work');
        const isRecurring = evt.recurring && evt.recurring.type && evt.recurring.type !== 'none';
        html += '<div class="timeline-event ' + typeClass + (isRecurring ? ' event-recurring' : '') + '" data-id="' + evt.id + '" style="left:' + left + 'px;width:' + width + 'px;top:' + evtTop + 'px;height:' + evtHeight + 'px;" onclick="openEventModal(\'' + evt.id + '\')"></div>';
        const staggerOff = 18 + (i % 3) * 48;
        const evtIcon = evt.icon ? '<i class="fas ' + evt.icon + '" style="margin-right:4px;font-size:11px;"></i>' : '';
        html += '<div class="timeline-evdata evl-' + (evt.type || 'work') + '" style="left:' + left + 'px;top:' + (evtTop + staggerOff) + 'px;">' + formatTimeHM(start) + ' ' + evtIcon + escapeHtml(evt.title) + (isRecurring ? ' <i class="fas fa-repeat" style="font-size:10px;opacity:0.6"></i>' : '') + '</div>';
    }

    // Now line (vertical)
    if (isToday) {
        const nowMin = now.getHours() * 60 + now.getMinutes();
        const nowLeft = minutesToY(nowMin);
        html += '<div class="timeline-now-line" id="nowLine" style="left:' + nowLeft + 'px;">';
        html += '<span class="timeline-now-label">' + formatTimeHM(now) + '</span></div>';
    }

    container.innerHTML = html;

    // Scroll to current time or 8am
    if (isToday) {
        const scrollTo = minutesToY(now.getHours() * 60 + now.getMinutes()) - 100;
        document.getElementById('timelineScroll').scrollLeft = Math.max(0, scrollTo);
    } else {
        document.getElementById('timelineScroll').scrollLeft = minutesToY(8 * 60);
    }
}

function calcEnergy(date, now) {
    const ref = now || new Date();
    const isToday = isSameDay(date, ref);
    const dateStart = new Date(toLocalDateString(date) + 'T00:00:00');
    const isPast = dateStart < new Date(toLocalDateString(ref) + 'T00:00:00');

    if (!isToday && !isPast) return MAX_ENERGY;

    const events = getEventsForDate(date);
    const cutoff = isToday ? ref : new Date(toLocalDateString(date) + 'T23:59:59');

    let energy = MAX_ENERGY;
    for (const evt of events) {
        const start = new Date(evt.startTime);
        if (start > cutoff) continue;

        const duration = getEventDuration(evt);
        const end = new Date(start.getTime() + duration * 60000);
        const effectiveEnd = end < cutoff ? end : cutoff;
        const elapsedMin = (effectiveEnd - start) / 60000;
        if (elapsedMin <= 0) continue;

        const rate = ENERGY_RATES[evt.type];
        if (!rate) continue;
        energy += (rate / 60) * elapsedMin;
    }

    return Math.max(0, Math.min(MAX_ENERGY, Math.round(energy)));
}

function renderEnergyBar() {
    const panel = document.getElementById('timelinePanel');
    if (!panel) return;
    let bar = document.getElementById('energyBar');
    if (!bar) {
        bar = document.createElement('div');
        bar.id = 'energyBar';
        bar.className = 'energy-bar';
        bar.innerHTML = '<span class="energy-bar-min">0</span>' +
            '<div class="energy-bar-track"><div class="energy-bar-fill" id="energyFill"></div></div>' +
            '<span class="energy-bar-max">1000</span>' +
            '<span class="energy-bar-trend" id="energyTrend"></span>' +
            '<span class="energy-bar-value" id="energyValue"><i class="fas fa-bolt"></i> 1000</span>';
        panel.appendChild(bar);
    }

    const now = new Date();
    const energy = calcEnergy(state.selectedDate, now);
    const past = new Date(now.getTime() - 30 * 60000);
    const energyPast = calcEnergy(state.selectedDate, past);
    const diff = energy - energyPast;

    const pct = (energy / MAX_ENERGY) * 100;
    const fill = document.getElementById('energyFill');
    const val = document.getElementById('energyValue');
    const trend = document.getElementById('energyTrend');
    if (fill) fill.style.width = pct + '%';
    if (val) val.innerHTML = '<i class="fas fa-bolt"></i> ' + energy;
    if (trend) {
        if (diff > 0) {
            trend.className = 'energy-bar-trend trend-up';
            trend.innerHTML = '<i class="fas fa-arrow-up"></i>';
        } else if (diff < 0) {
            trend.className = 'energy-bar-trend trend-down';
            trend.innerHTML = '<i class="fas fa-arrow-down"></i>';
        } else {
            trend.className = 'energy-bar-trend';
            trend.innerHTML = '';
        }
    }
}

// ============ 11. STATS VIEW ============
function iconCategoryOf(iconClass) {
    for (const [cat, icons] of Object.entries(EVENT_ICONS)) {
        if (icons.icons.includes(iconClass)) return cat;
    }
    return null;
}
const ICON_CATEGORIES = Object.keys(EVENT_ICONS);
const ICON_LABELS = { work: __('iconcat.work'), travel: __('iconcat.travel'), fitness: __('iconcat.fitness'), food: __('iconcat.food'), study: __('iconcat.study'), coding: __('iconcat.coding') };
const ICON_COLORS = { work: '#4bcfa0', travel: '#4fbcff', fitness: '#ff6b6b', food: '#ffa94d', study: '#9775fa', coding: '#ffd43b' };

function getDailyStats(days) {
    const result = [];
    const now = new Date();
    for (let i = days - 1; i >= 0; i--) {
        const date = new Date(now);
        date.setDate(date.getDate() - i);
        const dateStr = toLocalDateString(date);
        const today = isSameDay(date, now);
        const ref = today ? now : new Date(dateStr + 'T23:59:59');

        const energy = calcEnergy(date, ref);
        const events = getEventsForDate(date);
        const byIcon = {};
        for (const cat of ICON_CATEGORIES) byIcon[cat] = 0;

        for (const evt of events) {
            const start = new Date(evt.startTime);
            if (start > ref) continue;
            const duration = getEventDuration(evt);
            const end = new Date(start.getTime() + duration * 60000);
            const effectiveEnd = end < ref ? end : ref;
            const elapsedMin = Math.max(0, (effectiveEnd - start) / 60000);
            if (elapsedMin > 0) {
                const cat = iconCategoryOf(evt.icon);
                if (cat) byIcon[cat] += Math.round(elapsedMin);
            }
        }

        result.push({
            label: (date.getMonth() + 1) + '/' + date.getDate(),
            energy: energy,
            byIcon: byIcon
        });
    }
    return result;
}

function setupCanvas(canvas, w, h) {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    return ctx;
}

function drawEnergyChart(canvas, data) {
    const parent = canvas.parentElement;
    const w = parent.clientWidth - 32;
    const h = 220;
    const ctx = setupCanvas(canvas, w, h);
    const pad = { top: 20, right: 16, bottom: 30, left: 44 };
    const cw = w - pad.left - pad.right;
    const ch = h - pad.top - pad.bottom;
    const maxVal = MAX_ENERGY;
    const steps = 5;
    const dim = getComputedStyle(document.documentElement).getPropertyValue('--text-dim').trim() || '#4a6a7a';

    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(128,128,128,0.12)';
    ctx.fillStyle = dim;
    ctx.font = '10px "Roboto Mono", monospace';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let i = 0; i <= steps; i++) {
        const y = pad.top + ch - (i / steps) * ch;
        const val = Math.round((i / steps) * maxVal);
        ctx.beginPath();
        ctx.moveTo(pad.left, y);
        ctx.lineTo(pad.left + cw, y);
        ctx.stroke();
        ctx.fillText(val.toString(), pad.left - 8, y);
    }

    const n = data.length;
    const barW = Math.min((cw / n) * 0.55, 20);
    const gap = (cw - barW * n) / (n + 1);
    ctx.textBaseline = 'top';
    ctx.textAlign = 'center';
    ctx.font = '9px "Roboto Mono", monospace';
    for (let i = 0; i < n; i++) {
        const x = pad.left + gap + i * (barW + gap) + (barW - barW) / 2;
        const val = data[i].energy;
        const barH = (val / maxVal) * ch;
        const y = pad.top + ch - barH;
        let color;
        if (val > 700) color = '#4bcfa0';
        else if (val > 400) color = '#ffcc00';
        else if (val > 200) color = '#ff9f1c';
        else color = '#ff6666';
        ctx.fillStyle = color;
        ctx.fillRect(x, y, barW, Math.max(barH, 1));
        ctx.fillStyle = dim;
        ctx.fillText(data[i].label, x + barW / 2, pad.top + ch + 6);
    }
}

function drawTypeChart(canvas, data) {
    const parent = canvas.parentElement;
    const w = parent.clientWidth - 32;
    const h = 220;
    const ctx = setupCanvas(canvas, w, h);
    const pad = { top: 20, right: 16, bottom: 30, left: 44 };
    const cw = w - pad.left - pad.right;
    const ch = h - pad.top - pad.bottom;
    const dim = getComputedStyle(document.documentElement).getPropertyValue('--text-dim').trim() || '#4a6a7a';

    const cats = ICON_CATEGORIES;
    const colors = cats.map(c => ICON_COLORS[c]);
    const labels = cats.map(c => ICON_LABELS[c]);

    let maxTotal = 0;
    for (const d of data) {
        const total = cats.reduce((s, t) => s + (d.byIcon[t] || 0), 0);
        if (total > maxTotal) maxTotal = total;
    }
    maxTotal = Math.ceil(maxTotal / 60) * 60 || 120;

    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(128,128,128,0.12)';
    ctx.fillStyle = dim;
    ctx.font = '10px "Roboto Mono", monospace';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    const steps = 4;
    for (let i = 0; i <= steps; i++) {
        const y = pad.top + ch - (i / steps) * ch;
        const val = Math.round((i / steps) * maxTotal);
        ctx.beginPath();
        ctx.moveTo(pad.left, y);
        ctx.lineTo(pad.left + cw, y);
        ctx.stroke();
        ctx.fillText(val + 'm', pad.left - 8, y);
    }

    const n = data.length;
    const barW = Math.min((cw / n) * 0.55, 20);
    const gap = (cw - barW * n) / (n + 1);
    for (let i = 0; i < n; i++) {
        const x = pad.left + gap + i * (barW + gap);
        let yBottom = pad.top + ch;
        for (let t = cats.length - 1; t >= 0; t--) {
            const val = data[i].byIcon[cats[t]] || 0;
            if (val === 0) continue;
            const barH = (val / maxTotal) * ch;
            const yTop = yBottom - barH;
            ctx.fillStyle = colors[t];
            ctx.fillRect(x, yTop, barW, barH);
            yBottom = yTop;
        }
    }

    ctx.fillStyle = dim;
    ctx.font = '9px "Roboto Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    const labelStep = Math.max(1, Math.floor(n / 14));
    for (let i = 0; i < n; i += labelStep) {
        const x = pad.left + gap + i * (barW + gap) + barW / 2;
        ctx.fillText(data[i].label, x, pad.top + ch + 6);
    }
    if (n > 0 && labelStep > 1) {
        const lastX = pad.left + gap + (n - 1) * (barW + gap) + barW / 2;
        ctx.fillText(data[n - 1].label, lastX, pad.top + ch + 6);
    }

    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.font = '10px Inter, sans-serif';
    const lx = pad.left;
    const ly = pad.top - 14;
    for (let t = 0; t < cats.length; t++) {
        ctx.fillStyle = colors[t];
        ctx.fillRect(lx + t * 52, ly, 10, 10);
        ctx.fillStyle = dim;
        ctx.fillText(labels[t], lx + t * 52 + 14, ly);
    }
}

function renderStatsView() {
    const data = getDailyStats(14);
    const ec = document.getElementById('energyChart');
    const tc = document.getElementById('typeChart');
    if (ec) drawEnergyChart(ec, data);
    if (tc) drawTypeChart(tc, data);
}

function updateNowLine() {
    const now = new Date();
    const isToday = isSameDay(state.selectedDate, now);
    const container = document.getElementById('timelineContainer');
    if (!container) return;
    let line = document.getElementById('nowLine');
    if (!isToday) {
        if (line) line.remove();
        return;
    }
    const nowMin = now.getHours() * 60 + now.getMinutes();
    const nowLeft = minutesToY(nowMin);
    if (line) {
        line.style.left = nowLeft + 'px';
        line.querySelector('.timeline-now-label').textContent = formatTimeHM(now);
    } else {
        const l = document.createElement('div');
        l.className = 'timeline-now-line';
        l.id = 'nowLine';
        l.style.left = nowLeft + 'px';
        l.innerHTML = '<span class="timeline-now-label">' + formatTimeHM(now) + '</span>';
        container.appendChild(l);
    }
}

// ============ 10b. RECURRING EVENTS & HELPERS ============
function isRecurringOnDate(event, date) {
    if (!event.recurring || !event.recurring.type || event.recurring.type === 'none') return false;
    if (event.recurring.endDate) {
        const end = new Date(event.recurring.endDate + 'T23:59:59');
        if (date > end) return false;
    }
    const eventDate = new Date(event.startTime);
    switch (event.recurring.type) {
        case 'daily': return true;
        case 'weekly':
            if (event.recurring.daysOfWeek && event.recurring.daysOfWeek.length > 0) {
                return event.recurring.daysOfWeek.includes(date.getDay());
            }
            return eventDate.getDay() === date.getDay();
        case 'monthly':
            if (event.recurring.monthlyType === 'weekday' && event.recurring.monthWeek && event.recurring.monthDay !== undefined) {
                return getNthWeekdayOfMonth(date) === event.recurring.monthWeek && date.getDay() === event.recurring.monthDay;
            }
            if (event.recurring.monthDate) return date.getDate() === event.recurring.monthDate;
            return eventDate.getDate() === date.getDate();
    }
    return false;
}

function getNthWeekdayOfMonth(date) {
    return Math.ceil(date.getDate() / 7);
}

function getDefaultEndDate() {
    const now = new Date();
    return now.getFullYear() + '-12-31';
}

function getEventsForDate(date) {
    const specific = state.data.schedule.filter(e => {
        if (!e.startTime) return false;
        return isSameDay(new Date(e.startTime), date);
    });
    const specificIds = new Set(specific.map(e => e.id));
    const recEvents = state.data.schedule.filter(e => {
        if (!e.startTime || !e.recurring || e.recurring.type === 'none') return false;
        if (specificIds.has(e.id)) return false;
        return isRecurringOnDate(e, date);
    });
    for (const re of recEvents) {
        const copy = JSON.parse(JSON.stringify(re));
        const origStart = new Date(re.startTime);
        const newStart = new Date(date);
        newStart.setHours(origStart.getHours(), origStart.getMinutes(), 0, 0);
        copy.startTime = newStart.toISOString();
        specific.push(copy);
    }
    return specific.sort((a, b) => new Date(a.startTime) - new Date(b.startTime));
}

function getWeekDays(date) {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    const monday = new Date(d.setDate(diff));
    const days = [];
    for (let i = 0; i < 7; i++) {
        const day = new Date(monday);
        day.setDate(monday.getDate() + i);
        days.push(day);
    }
    return days;
}

function getWeekRange(date) {
    const days = getWeekDays(date);
    const start = days[0];
    const end = days[6];
    return (start.getMonth() + 1) + '/' + start.getDate() + ' - ' + (end.getMonth() + 1) + '/' + end.getDate();
}

// ============ 10c. WEEK VIEW ============
function renderWeekView() {
    const grid = document.getElementById('weekGrid');
    const label = document.getElementById('weekRangeLabel');
    const today = new Date();
    const days = getWeekDays(state.selectedDate);

    label.textContent = getWeekRange(state.selectedDate);

    let html = '<div class="week-day-header-row">';
    for (let i = 0; i < 7; i++) {
        const d = days[i];
        const isToday = isSameDay(d, today);
        const isSelected = isSameDay(d, state.selectedDate);
        html += '<div class="week-day-cell' + (isToday ? ' wdc-today' : '') + (isSelected ? ' wdc-selected' : '') + '" onclick="navigateToDate(new Date(' + d.getFullYear() + ',' + d.getMonth() + ',' + d.getDate() + '))">';
        html += '<div class="wdc-weekday">' + (i < 6 ? __('weekday.' + (i + 1)) : __('weekday.0')) + '</div>';
        html += '<div class="wdc-date">' + d.getDate() + '</div>';
        const evts = getEventsForDate(d);
        if (evts.length > 0) {
            html += '<div class="wdc-event-list">';
            for (const evt of evts) {
                const start = new Date(evt.startTime);
                const timeStr = formatTimeHM(start);
                const typeClass = 'ev-' + (evt.type || 'work');
                html += '<div class="wdc-event-item ' + typeClass + '" title="' + escapeHtml(evt.title) + '">';
                html += '<span class="wdc-event-time">' + timeStr + '</span>';
                const evtIcon = evt.icon ? '<i class="fas ' + evt.icon + '" style="margin-right:3px;font-size:9px;"></i>' : '';
                html += '<span class="wdc-event-title">' + evtIcon + escapeHtml(evt.title) + '</span>';
                html += '</div>';
            }
            html += '</div>';
        }
        html += '</div>';
    }
    html += '</div>';
    grid.innerHTML = html;
}

// ============ 10d. MONTH VIEW ============
function renderMonthView() {
    const grid = document.getElementById('monthGrid');
    const label = document.getElementById('monthLabel');
    const now = new Date();
    const year = state.selectedDate.getFullYear();
    const month = state.selectedDate.getMonth();

    label.textContent = year + '年' + (month + 1) + '月';

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDayOfWeek = firstDay.getDay();

    let html = '<div class="month-weekday-row">';
    for (let i = 0; i < 7; i++) {
        html += '<div class="month-weekday-label">' + __('weekday.short.' + i) + '</div>';
    }
    html += '</div><div class="month-day-grid">';

    // Empty cells before first day
    for (let i = 0; i < startDayOfWeek; i++) {
        html += '<div class="month-day-cell mdc-empty"></div>';
    }

    for (let d = 1; d <= lastDay.getDate(); d++) {
        const date = new Date(year, month, d);
        const isToday = isSameDay(date, now);
        const isSelected = isSameDay(date, state.selectedDate);
        const evts = getEventsForDate(date);
        html += '<div class="month-day-cell' + (isToday ? ' mdc-today' : '') + (isSelected ? ' mdc-selected' : '') + '" onclick="navigateToDate(new Date(' + year + ',' + month + ',' + d + '))">';
        html += '<div class="mdc-date">' + d + '</div>';
        if (evts.length > 0) {
            html += '<div class="mdc-events"><span class="mdc-dot"></span></div>';
        }
        html += '</div>';
    }

    html += '</div>';
    grid.innerHTML = html;
}

// ============ 10e. STANDARD TASKS (sidebar) ============
function renderStandardTasks() {
    const el = document.getElementById('standardTasksList');
    const tasks = state.data.standardTasks || [];

    if (tasks.length === 0) {
        el.innerHTML = '<div style="padding:12px;text-align:center;color:var(--text-dim);font-size:11px;">' + __('stdtask.empty') + '<br><span style="font-size:10px;">' + __('stdtask.emptyHint') + '</span></div>';
        return;
    }

    let html = '';
    for (const st of tasks) {
        const recLabel = { none: '', daily: __('recurring.daily'), weekly: __('recurring.weekly'), monthly: __('recurring.monthly') };
        const label = recLabel[st.recurring && st.recurring.type] || '';
        const timeStr = st.startTime ? formatTimeHM(new Date(st.startTime)) : '';
        const dur = getEventDuration(st);
        const stIcon = st.icon ? '<i class="fas ' + st.icon + '" style="margin-right:4px;font-size:11px;"></i>' : '';
        html += '<div class="st-item" onclick="openStandardTaskModal(\'' + st.id + '\')">';
        html += '<div class="st-header"><span class="st-title">' + stIcon + escapeHtml(st.title) + '</span>';
        html += '<span class="st-badge">' + label + '</span></div>';
        html += '<div class="st-meta">' + (timeStr ? timeStr + ' · ' : '') + dur + __('recurring.minutes') + '</div>';
        html += '</div>';
    }
    el.innerHTML = html;
}

// ============ 10f. Task Quick List (side panel) ===========
function renderStats() {
    const days = getWeekDays(state.selectedDate);
    const typeMinutes = { work: 0, body: 0, growth: 0, free: 0 };
    const typeLabels = { work: __('type.work'), body: __('type.body'), growth: __('type.growth'), free: __('type.free') };
    const ec = state.settings.eventColors || defaultSettings.eventColors;
    const typeColors = { work: ec.work || '#4bcfa0', body: ec.body || '#ff9f1c', growth: ec.growth || '#4fbcff', free: ec.free || '#8b5cf6' };

    for (const day of days) {
        const events = getEventsForDate(day);
        for (const evt of events) {
            const t = evt.type || 'work';
            if (typeMinutes[t] !== undefined) typeMinutes[t] += getEventDuration(evt);
        }
    }

    const total = typeMinutes.work + typeMinutes.body + typeMinutes.growth + typeMinutes.free;
    const sortedTypes = ['work', 'body', 'growth', 'free'];

    let conicParts = [];
    let cumulative = 0;
    if (total > 0) {
        for (const t of sortedTypes) {
            const angle = typeMinutes[t] / total * 360;
            if (angle > 0) {
                conicParts.push(typeColors[t] + ' ' + cumulative + 'deg ' + (cumulative + angle) + 'deg');
                cumulative += angle;
            }
        }
    }

    let html = '<div class="week-ring-chart">';
    html += '<div class="week-ring-container">';
    html += '<div class="week-ring' + (total === 0 ? ' week-ring-empty' : '') + '"' + (conicParts.length > 0 ? ' style="background: conic-gradient(' + conicParts.join(', ') + ');"' : '') + '>';
    html += '<div class="week-ring-hole"><div class="week-ring-total">' + Math.round(total / 60) + 'h</div></div>';
    html += '</div></div>';
    html += '<div class="week-ring-legend">';
    for (const t of sortedTypes) {
        const pct = total > 0 ? Math.round(typeMinutes[t] / total * 100) : 0;
        const hrs = Math.floor(typeMinutes[t] / 60);
        const mins = Math.round(typeMinutes[t] % 60);
        html += '<div class="week-ring-legend-item">';
        html += '<span class="week-ring-dot" style="background:' + typeColors[t] + ';"></span>';
        html += '<span class="week-ring-label">' + typeLabels[t] + '</span>';
        html += '<span class="week-ring-pct">' + pct + '%</span>';
        html += '<span class="week-ring-time">' + hrs + 'h' + (mins > 0 ? mins + 'm' : '') + '</span>';
        html += '</div>';
    }
    html += '</div></div>';

    const el = document.getElementById('statsPanel');
    if (el) el.innerHTML = html;
}

// ============ 10f. DIGITAL CLOCK ============
function renderClock() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const s = String(now.getSeconds()).padStart(2, '0');
    const timeEl = document.getElementById('clockTime');
    const dateEl = document.getElementById('clockDate');
    if (timeEl) timeEl.textContent = h + ':' + m + ':' + s;
    if (dateEl) {
        dateEl.textContent = now.getFullYear() + '年' + (now.getMonth() + 1) + '月' + now.getDate() + '日 ' + __('weekday.' + now.getDay());
    }
}

// 10f. Settings Page
function getSettingsHTML() {
    const ec = state.settings.eventColors || defaultSettings.eventColors;
    function colorRow(type, label, color) {
        return '<div class="settings-row"><label>' + label + '</label><div class="settings-value">' +
            '<input type="color" value="' + color + '" onchange="setEventColor(\'' + type + '\', this.value)" style="width:32px;height:26px;padding:0;border:1px solid var(--border-color-dim);background:none;cursor:pointer;">' +
            '<span style="font-family:var(--font-mono);font-size:var(--font-xs);color:var(--text-dim);">' + color + '</span></div></div>';
    }
    return '<div class="settings-section">' +
        '<h3>' + __('settings.themeAppearance') + '</h3>' +
        '<div class="settings-row"><label>' + __('settings.systemName') + '</label><div class="settings-value">' +
        '<input class="form-input" style="width:160px;" type="text" value="' + escapeHtml(state.settings.systemName || APP_NAME) + '" onchange="setSystemName(this.value)" placeholder="' + APP_NAME + '"></div></div>' +
        '<div class="settings-row"><label>' + __('settings.themeMode') + '</label><div class="settings-value">' +
        '<button class="btn ' + (state.settings.theme === 'dark' ? 'btn-primary' : 'btn-ghost') + ' btn-sm" onclick="setTheme(\'dark\')">' + __('settings.themeDark') + '</button>' +
        '<button class="btn ' + (state.settings.theme === 'light' ? 'btn-primary' : 'btn-ghost') + ' btn-sm" onclick="setTheme(\'light\')">' + __('settings.themeLight') + '</button></div></div>' +
        '<div class="settings-row"><label>' + __('settings.language') + '</label><div class="settings-value">' +
        '<button class="btn ' + (I18N.getLang() === 'zh' ? 'btn-primary' : 'btn-ghost') + ' btn-sm" onclick="setLang(\'zh\')">中文</button>' +
        '<button class="btn ' + (I18N.getLang() === 'en' ? 'btn-primary' : 'btn-ghost') + ' btn-sm" onclick="setLang(\'en\')">English</button></div></div>' +
        '</div>' +
        '<div class="settings-section">' +
        '<h3>' + __('settings.eventColors') + '</h3>' +
        '<div class="settings-sub">' +
        colorRow('work', __('type.work'), ec.work || '#4bcfa0') +
        colorRow('body', __('type.body'), ec.body || '#ff9f1c') +
        colorRow('growth', __('type.growth'), ec.growth || '#4fbcff') +
        colorRow('free', __('type.free'), ec.free || '#8b5cf6') +
        '<div class="settings-row"><label>' + __('settings.opacity') + '</label><div class="settings-value">' +
        '<input class="form-input" style="width:72px;" type="number" value="' + (state.settings.eventOpacity || 20) + '" onchange="setEventOpacity(this.value)" min="5" max="80">' +
        '<span style="font-size:var(--font-xs);color:var(--text-dim);">%</span></div></div>' +
        '</div>' +
        '</div>' +
        '<div class="settings-section">' +
        '<h3>' + __('settings.dataManagement') + '</h3>' +
        '<div class="settings-row"><label>' + __('settings.dataFolder') + '</label><div class="settings-value"><span style="color:var(--text-dim);font-size:var(--font-xs);font-family:var(--font-mono);">' + escapeHtml(state.settings.dataDirName || __('settings.noFolder')) + '</span></div></div>' +

        '<div class="settings-row"><label>' + __('common.operation') + '</label><div class="settings-value"><button class="btn btn-sm" onclick="reconnectData()"><i class="fas fa-folder-open"></i> ' + __('settings.rechooseFolder') + '</button>' +
        '<button class="btn btn-sm btn-danger" onclick="saveAllData()"><i class="fas fa-save"></i> ' + __('settings.saveNow') + '</button></div></div>' +
        '</div>' +
        '<div class="settings-section">' +
        '<h3>' + __('settings.license') + '</h3>' +
        '<div class="settings-row"><label>' + __('settings.productId') + '</label><div class="settings-value"><span style="font-family:var(--font-mono);font-size:var(--font-sm);">P001</span></div></div>' +
        '<div class="settings-row"><label>' + __('settings.activationStatus') + '</label><div class="settings-value" id="settingsLicenseStatus">' +
        getLicenseStatusHTML() +
        '</div></div>' +
        '<div class="settings-row"><label>' + __('common.operation') + '</label><div class="settings-value">' +
        '<button class="btn btn-sm" onclick="openLicenseReactivation()"><i class="fas fa-key"></i> ' + __('settings.reactivate') + '</button>' +
        '</div></div>' +
        '</div>' +
        '<div class="settings-section">' +
        '<h3>' + __('settings.about') + '</h3>' +
        '<div class="settings-row"><label>' + __('settings.version') + '</label><div class="settings-value"><span style="font-family:var(--font-mono);">' + APP_VERSION + '</span></div></div>' +
        '<div class="settings-row"><label>' + __('settings.techArch') + '</label><div class="settings-value"><span style="font-size:var(--font-xs);color:var(--text-dim);">' + __('settings.techArchValue') + '</span></div></div>' +
        '</div>';
}

function renderSettingsPage() {
    const el = document.getElementById('settingsContainer');
    if (el) el.innerHTML = getSettingsHTML();
}

function getLicenseStatusHTML() {
    const ls = window.LicenseManager;
    if (!ls) return '<span style="color:var(--text-dim);">—</span>';
    if (ls.status === 'authorized') {
        const key = ls.licenseKey || '';
        const masked = key.length > 4 ? key.slice(0, 2) + '••••' + key.slice(-2) : '••••••';
        return '<span style="color:var(--success);"><i class="fas fa-check-circle"></i> ' + __('settings.activated') + '</span>' +
            '<span style="font-family:var(--font-mono);font-size:var(--font-xs);color:var(--text-dim);margin-left:8px;">' + escapeHtml(masked) + '</span>';
    }
    return '<span style="color:var(--danger);"><i class="fas fa-times-circle"></i> ' + __('settings.notActivated') + '</span>';
}

function openLicenseReactivation() {
    const overlay = document.getElementById('licenseOverlay');
    const loading = document.getElementById('licenseLoading');
    const activation = document.getElementById('licenseActivation');
    if (overlay && loading && activation) {
        loading.style.display = 'none';
        activation.style.display = 'block';
        document.getElementById('licenseError').style.display = 'none';
        document.getElementById('licenseKeyInput').value = '';
        overlay.style.display = 'flex';
    }
}

// ============ 12. MODALS ============
function openModal(title, bodyHtml, onSave) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').innerHTML = bodyHtml;
    document.getElementById('itemModal').style.display = 'flex';
    state.currentItemType = null;
    state.currentItemId = null;

    const saveBtn = document.getElementById('modalSaveBtn');
    const cancelBtn = document.getElementById('modalCancelBtn');
    saveBtn.style.display = '';
    cancelBtn.style.display = '';
    const newSave = saveBtn.cloneNode(true);
    saveBtn.parentNode.replaceChild(newSave, saveBtn);
    newSave.onclick = function(e) {
        e.preventDefault();
        if (onSave) onSave();
        closeModal();
    };
    document.getElementById('modalCancelBtn').onclick = closeModal;
    document.getElementById('modalCloseBtn').onclick = closeModal;
    document.getElementById('modalBackdrop').onclick = closeModal;
}

function closeModal() {
    document.getElementById('itemModal').style.display = 'none';
    state.currentItemType = null;
    state.currentItemId = null;
}

// ============ HELP MODAL ============
function openHelpModal() {
    const helpHtml =
        '<div class="help-content" style="max-height:60vh;overflow-y:auto;padding-right:8px;line-height:1.8;">' +
        '<h4 style="margin:0 0 8px;color:var(--primary);">📅 ' + __('help.timeline') + '</h4>' +
        '<p>' + __('help.timelineDesc') + '</p>' +
        '<ul style="padding-left:18px;margin:4px 0 12px;color:var(--text-secondary);font-size:var(--font-sm);">' +
        '<li><strong>' + __('help.timelineNav') + '</strong>：' + __('help.timelineNavDesc') + '</li>' +
        '<li><strong>' + __('help.timelineEvent') + '</strong>：' + __('help.timelineEventDesc') + '</li>' +
        '<li><strong>' + __('help.timelineDrag') + '</strong>：' + __('help.timelineDragDesc') + '</li>' +
        '</ul>' +
        '<h4 style="margin:12px 0 8px;color:var(--primary);">📊 ' + __('help.stats') + '</h4>' +
        '<p>' + __('help.statsDesc') + '</p>' +
        '<h4 style="margin:12px 0 8px;color:var(--primary);">⚙️ ' + __('help.workflow') + '</h4>' +
        '<p>' + __('help.workflowDesc') + '</p>' +
        '<ul style="padding-left:18px;margin:4px 0 12px;color:var(--text-secondary);font-size:var(--font-sm);">' +
        '<li><strong>' + __('help.workflowTask') + '</strong>：' + __('help.workflowTaskDesc') + '</li>' +
        '<li><strong>' + __('help.workflowTemplate') + '</strong>：' + __('help.workflowTemplateDesc') + '</li>' +
        '<li><strong>' + __('help.workflowContact') + '</strong>：' + __('help.workflowContactDesc') + '</li>' +
        '</ul>' +
        '<h4 style="margin:12px 0 8px;color:var(--primary);">📝 ' + __('help.notes') + '</h4>' +
        '<p>' + __('help.notesDesc') + '</p>' +
        '<h4 style="margin:12px 0 8px;color:var(--primary);">🧠 ' + __('help.mindmap') + '</h4>' +
        '<p>' + __('help.mindmapDesc') + '</p>' +
        '<ul style="padding-left:18px;margin:4px 0 12px;color:var(--text-secondary);font-size:var(--font-sm);">' +
        '<li><strong>' + __('help.mindmapCard') + '</strong>：' + __('help.mindmapCardDesc') + '</li>' +
        '<li><strong>' + __('help.mindmapLine') + '</strong>：' + __('help.mindmapLineDesc') + '</li>' +
        '<li><strong>' + __('help.mindmapExport') + '</strong>：' + __('help.mindmapExportDesc') + '</li>' +
        '</ul>' +
        '<h4 style="margin:12px 0 8px;color:var(--primary);">⚡ ' + __('help.energy') + '</h4>' +
        '<p>' + __('help.energyDesc') + '</p>' +
        '<h4 style="margin:12px 0 8px;color:var(--primary);">⏱️ ' + __('help.timer') + '</h4>' +
        '<p>' + __('help.timerDesc') + '</p>' +
        '<h4 style="margin:12px 0 8px;color:var(--primary);">💾 ' + __('help.data') + '</h4>' +
        '<p>' + __('help.dataDesc') + '</p>' +
        '</div>';
    openModal(__('help.title'), helpHtml, null);
    document.getElementById('modalSaveBtn').style.display = 'none';
    document.getElementById('modalCancelBtn').style.display = 'none';
    document.getElementById('modalTitle').style.fontSize = '18px';
}

// ============ CONFIRM DIALOG ============
function showConfirm(title, message, type) {
    return new Promise(resolve => {
        document.getElementById('confirmTitle').textContent = title;
        document.getElementById('confirmBody').textContent = message;
        const iconWrap = document.getElementById('confirmIconWrap');
        const icon = document.getElementById('confirmIcon');
        iconWrap.className = 'confirm-icon-wrap';
        if (type === 'danger') {
            iconWrap.classList.add('danger');
            icon.className = 'fas fa-trash';
        } else if (type === 'warning') {
            iconWrap.classList.add('warning');
            icon.className = 'fas fa-exclamation-triangle';
        } else {
            icon.className = 'fas fa-question-circle';
        }
        const okBtn = document.getElementById('confirmOkBtn');
        const cancelBtn = document.getElementById('confirmCancelBtn');
        if (type === 'danger') {
            okBtn.className = 'btn btn-danger';
            okBtn.innerHTML = '<i class="fas fa-trash"></i> ' + __('confirm.delete');
        } else {
            okBtn.className = 'btn btn-primary';
            okBtn.innerHTML = '<i class="fas fa-check"></i> ' + __('confirm.confirmText');
        }
        function cleanup() {
            document.getElementById('confirmModal').style.display = 'none';
            document.removeEventListener('keydown', onKey);
        }
        function onKey(e) {
            if (e.key === 'Escape') { cleanup(); resolve(false); }
        }
        document.addEventListener('keydown', onKey);
        document.getElementById('confirmModal').style.display = 'flex';
        okBtn.onclick = () => { cleanup(); resolve(true); };
        cancelBtn.onclick = () => { cleanup(); resolve(false); };
        document.getElementById('confirmBackdrop').onclick = () => { cleanup(); resolve(false); };
    });
}

// Event Modal — Edit existing event
function openEventModal(id) {
    const evt = getItem('event', id);
    if (!evt) return;
    state.currentItemType = 'event';
    state.currentItemId = id;
    const start = evt.startTime ? new Date(evt.startTime) : new Date();
    const startStr = toLocalDatetimeString(start);
    const dur = getEventDuration(evt);
    const rec = evt.recurring || {};
    const recType = rec.type || 'none';
    const endDate = rec.endDate ? rec.endDate.slice(0, 10) : getDefaultEndDate();
    const rc = (rec.daysOfWeek || []);

    const dayOpts = [
        ['weekMon', 1, __('weekday.1')], ['weekTue', 2, __('weekday.2')], ['weekWed', 3, __('weekday.3')],
        ['weekThu', 4, __('weekday.4')], ['weekFri', 5, __('weekday.5')], ['weekSat', 6, __('weekday.6')], ['weekSun', 0, __('weekday.0')]
    ];
    let weeklyHtml = '<div class="checkbox-group">';
    for (const [k, v, label] of dayOpts) {
        weeklyHtml += '<label class="checkbox-inline"><input type="checkbox" id="event.recurring.' + k + '"' + (rc.includes(v) ? ' checked' : '') + '> ' + label + '</label>';
    }
    weeklyHtml += '</div>';

    const monthlyType = rec.monthlyType || 'date';
    const monthDateVal = rec.monthDate || 1;
    const monthWeekVal = rec.monthWeek || 1;
    const monthDayVal = rec.monthDay !== undefined ? rec.monthDay : 0;

    let dateOpts = '';
    for (let i = 1; i <= 31; i++) dateOpts += '<option value="' + i + '"' + (i === monthDateVal ? ' selected' : '') + '>' + i + __('recurring.dayUnit') + '</option>';
    let weekOpts = '';
    for (let i = 1; i <= 5; i++) weekOpts += '<option value="' + i + '"' + (i === monthWeekVal ? ' selected' : '') + '>' + __('recurring.weekPrefix') + i + __('recurring.weekSuffix') + '</option>';
    const wdLabels = [__('weekday.0'), __('weekday.1'), __('weekday.2'), __('weekday.3'), __('weekday.4'), __('weekday.5'), __('weekday.6')];
    let dayOptsSel = '';
    for (let i = 0; i < 7; i++) dayOptsSel += '<option value="' + i + '"' + (i === monthDayVal ? ' selected' : '') + '>' + wdLabels[i] + '</option>';

    const body = '<div class="form-group"><label class="form-label">' + __('timeline.formTitle') + '</label><input class="form-input" id="event.title" value="' + escapeHtml(evt.title) + '"></div>' +
        '<div class="form-group"><label class="form-label">' + __('timeline.formIcon') + '</label>' + getIconPickerHTML('event', evt.icon || '') + '</div>' +
        '<div class="form-row"><div class="form-group"><label class="form-label">' + __('timeline.formStart') + '</label><input class="form-input" id="event.startTime" type="datetime-local" value="' + startStr + '"></div>' +
        '<div class="form-group"><label class="form-label">' + __('timeline.formDuration') + '</label><input class="form-input" id="event.duration" type="number" value="' + dur + '"></div></div>' +
        '<div class="form-row"><div class="form-group"><label class="form-label">' + __('timeline.formType') + '</label><select class="form-select" id="event.type"><option value="work"' + (evt.type === 'work' ? ' selected' : '') + '>' + __('type.work') + '</option><option value="body"' + (evt.type === 'body' ? ' selected' : '') + '>' + __('type.body') + '</option><option value="growth"' + (evt.type === 'growth' ? ' selected' : '') + '>' + __('type.growth') + '</option><option value="free"' + (evt.type === 'free' ? ' selected' : '') + '>' + __('type.free') + '</option></select></div>' +
        '<div class="form-group"><label class="form-label">' + __('timeline.formPriority') + '</label><select class="form-select" id="event.priority"><option value="low"' + (evt.priority === 'low' ? ' selected' : '') + '>' + __('priority.low') + '</option><option value="normal"' + (evt.priority === 'normal' ? ' selected' : '') + '>' + __('priority.normal') + '</option><option value="high"' + (evt.priority === 'high' ? ' selected' : '') + '>' + __('priority.high') + '</option><option value="urgent"' + (evt.priority === 'urgent' ? ' selected' : '') + '>' + __('priority.urgent') + '</option></select></div></div>' +
        // Recurring section
        '<div class="form-group"><label class="form-label">' + __('timeline.formRepeat') + '</label><select class="form-select" id="event.recurring.type" onchange="toggleRecurringFields(this.value)"><option value="none"' + (recType === 'none' ? ' selected' : '') + '>' + __('recurring.none') + '</option><option value="daily"' + (recType === 'daily' ? ' selected' : '') + '>' + __('recurring.daily') + '</option><option value="weekly"' + (recType === 'weekly' ? ' selected' : '') + '>' + __('recurring.weekly') + '</option><option value="monthly"' + (recType === 'monthly' ? ' selected' : '') + '>' + __('recurring.monthly') + '</option></select></div>' +
        '<div id="recurringWeeklyDays" style="display:' + (recType === 'weekly' ? '' : 'none') + ';"><label class="form-label">' + __('recurring.days') + '</label>' + weeklyHtml + '</div>' +
        '<div id="recurringMonthlyFields" style="display:' + (recType === 'monthly' ? '' : 'none') + ';">' +
        '<div class="form-row"><div class="form-group"><label class="form-label">' + __('recurring.mode') + '</label><select class="form-select" id="event.recurring.monthlyType" onchange="toggleMonthlyType(this.value)"><option value="date"' + (monthlyType === 'date' ? ' selected' : '') + '>' + __('recurring.byDate') + '</option><option value="weekday"' + (monthlyType === 'weekday' ? ' selected' : '') + '>' + __('recurring.byWeekday') + '</option></select></div></div>' +
        '<div id="monthlyDateField" style="display:' + (monthlyType === 'date' ? '' : 'none') + ';"><div class="form-row"><div class="form-group"><label class="form-label">' + __('recurring.monthDay') + '</label><select class="form-select" id="event.recurring.monthDate">' + dateOpts + '</select></div><div style="line-height:30px;color:var(--text-muted);font-size:12px;padding-left:4px;">' + __('recurring.dayUnit') + '</div></div></div>' +
        '<div id="monthlyWeekField" style="display:' + (monthlyType === 'weekday' ? '' : 'none') + ';"><div class="form-row"><div class="form-group"><label class="form-label">' + __('recurring.weekPrefix') + '</label><select class="form-select" id="event.recurring.monthWeek">' + weekOpts + '</select></div><div class="form-group"><label class="form-label">' + __('recurring.weekSuffix') + '</label><select class="form-select" id="event.recurring.monthDay">' + dayOptsSel + '</select></div></div></div></div>' +
        '<div id="recurringEndDateRow" style="display:' + (recType !== 'none' ? '' : 'none') + ';"><div class="form-group"><label class="form-label">' + __('recurring.endDate') + '</label><input class="form-input" id="event.recurring.endDate" type="date" value="' + endDate + '"></div></div>' +
        '<div class="form-group"><label class="form-label">' + __('timeline.formNotes') + '</label><textarea class="form-textarea" id="event.notes">' + escapeHtml(evt.notes) + '</textarea></div>' +
        '<div class="form-group"><label class="form-label">' + __('recurring.reminderLabel') + '</label>' +
        '<input class="form-input" id="event.reminder" type="number" value="' + (evt.reminder !== undefined && evt.reminder !== null ? evt.reminder : 0) + '" min="0" max="120">' +
        '<span style="font-size:10px;color:var(--text-dim);">' + __('recurring.reminderHint') + '</span></div>' +
        '<div style="display:flex;gap:8px;margin-top:8px;"><button class="btn btn-danger btn-sm" onclick="showConfirm(\'' + __('confirm.delete').replace(/'/g, "\\'") + '\',\'' + __('timeline.deleteEventConfirm').replace(/'/g, "\\'") + '\',\'danger\').then(r=>{if(r){deleteEvent(\'' + evt.id + '\');closeModal();}})"><i class="fas fa-trash"></i> ' + __('common.delete') + '</button></div>';
    openModal(__('timeline.editEvent'), body, () => { saveEventForm(evt.id); });
}

function saveEventForm(id) {
    const data = collectFormData('event');
    data.startTime = new Date(data.startTime).toISOString();
    data.duration = parseInt(data.duration) || 30;
    data.recurring = normalizeRecurring(data.recurring || {});
    updateItem('event', id, data);
    renderTimelineView();
}

function normalizeRecurring(rec) {
    const type = rec.type || 'none';
    if (type === 'none') return { type: 'none', endDate: '' };
    // collectFormData stores type="date" as UTC ISO; convert back to local YYYY-MM-DD
    const endDate = rec.endDate ? toLocalDateString(new Date(rec.endDate)) : getDefaultEndDate();
    if (type === 'daily') return { type: 'daily', endDate };
    if (type === 'weekly') {
        const days = [];
        if (rec.weekMon) days.push(1);
        if (rec.weekTue) days.push(2);
        if (rec.weekWed) days.push(3);
        if (rec.weekThu) days.push(4);
        if (rec.weekFri) days.push(5);
        if (rec.weekSat) days.push(6);
        if (rec.weekSun) days.push(0);
        if (days.length === 0) return { type: 'none', endDate: '' };
        return { type: 'weekly', daysOfWeek: days, endDate };
    }
    if (type === 'monthly') {
        if (rec.monthlyType === 'weekday') {
            return { type: 'monthly', monthlyType: 'weekday', monthWeek: parseInt(rec.monthWeek) || 1, monthDay: parseInt(rec.monthDay) || 0, endDate };
        }
        return { type: 'monthly', monthlyType: 'date', monthDate: parseInt(rec.monthDate) || 1, endDate };
    }
    return { type: 'none', endDate: '' };
}

function deleteEvent(id) {
    deleteItem('event', id);
    renderTimelineView();
    setStatus(__('timeline.eventDeleted'), 'success');
}

// ============ 11a. CREATE EVENT AT TIME (click blank timeline) ============
function createEventAt(hour, minute) {
    const start = new Date(state.selectedDate);
    start.setHours(hour, minute, 0, 0);
    openCreateEventModal(start);
}

function openCreateEventModal(startTime) {
    state.currentItemType = 'event';
    state.currentItemId = null;
    const startStr = toLocalDatetimeString(startTime);
    const endDate = getDefaultEndDate();

    let dateOpts = '';
    for (let i = 1; i <= 31; i++) dateOpts += '<option value="' + i + '">' + i + __('recurring.dayUnit') + '</option>';
    let weekOpts = '';
    for (let i = 1; i <= 5; i++) weekOpts += '<option value="' + i + '">' + __('recurring.weekPrefix') + i + __('recurring.weekSuffix') + '</option>';
    const wdLabels = [__('weekday.0'), __('weekday.1'), __('weekday.2'), __('weekday.3'), __('weekday.4'), __('weekday.5'), __('weekday.6')];
    let dayOptsSel = '';
    for (let i = 0; i < 7; i++) dayOptsSel += '<option value="' + i + '">' + wdLabels[i] + '</option>';

    const body = '<div class="form-group"><label class="form-label">' + __('timeline.formTitle') + '</label><input class="form-input" id="event.title" placeholder="' + __('timeline.eventTitlePlaceholder') + '"></div>' +
        '<div class="form-group"><label class="form-label">' + __('timeline.formIcon') + '</label>' + getIconPickerHTML('event', '') + '</div>' +
        '<div class="form-row"><div class="form-group"><label class="form-label">' + __('timeline.formStart') + '</label><input class="form-input" id="event.startTime" type="datetime-local" value="' + startStr + '"></div>' +
        '<div class="form-group"><label class="form-label">' + __('timeline.formDuration') + '</label><input class="form-input" id="event.duration" type="number" value="30"></div></div>' +
        '<div class="form-row"><div class="form-group"><label class="form-label">' + __('timeline.formType') + '</label><select class="form-select" id="event.type"><option value="work">' + __('type.work') + '</option><option value="body">' + __('type.body') + '</option><option value="growth">' + __('type.growth') + '</option><option value="free">' + __('type.free') + '</option></select></div>' +
        '<div class="form-group"><label class="form-label">' + __('timeline.formPriority') + '</label><select class="form-select" id="event.priority"><option value="low">' + __('priority.low') + '</option><option value="normal" selected>' + __('priority.normal') + '</option><option value="high">' + __('priority.high') + '</option><option value="urgent">' + __('priority.urgent') + '</option></select></div></div>' +
        // Recurring section
        '<div class="form-group"><label class="form-label">' + __('timeline.formRepeat') + '</label><select class="form-select" id="event.recurring.type" onchange="toggleRecurringFields(this.value)"><option value="none" selected>' + __('recurring.none') + '</option><option value="daily">' + __('recurring.daily') + '</option><option value="weekly">' + __('recurring.weekly') + '</option><option value="monthly">' + __('recurring.monthly') + '</option></select></div>' +
        '<div id="recurringWeeklyDays" style="display:none;"><label class="form-label">' + __('recurring.days') + '</label><div class="checkbox-group">' +
        '<label class="checkbox-inline"><input type="checkbox" id="event.recurring.weekMon"> ' + __('weekday.1') + '</label>' +
        '<label class="checkbox-inline"><input type="checkbox" id="event.recurring.weekTue"> ' + __('weekday.2') + '</label>' +
        '<label class="checkbox-inline"><input type="checkbox" id="event.recurring.weekWed"> ' + __('weekday.3') + '</label>' +
        '<label class="checkbox-inline"><input type="checkbox" id="event.recurring.weekThu"> ' + __('weekday.4') + '</label>' +
        '<label class="checkbox-inline"><input type="checkbox" id="event.recurring.weekFri"> ' + __('weekday.5') + '</label>' +
        '<label class="checkbox-inline"><input type="checkbox" id="event.recurring.weekSat"> ' + __('weekday.6') + '</label>' +
        '<label class="checkbox-inline"><input type="checkbox" id="event.recurring.weekSun"> ' + __('weekday.0') + '</label></div></div>' +
        '<div id="recurringMonthlyFields" style="display:none;">' +
        '<div class="form-row"><div class="form-group"><label class="form-label">' + __('recurring.mode') + '</label><select class="form-select" id="event.recurring.monthlyType" onchange="toggleMonthlyType(this.value)"><option value="date">' + __('recurring.byDate') + '</option><option value="weekday">' + __('recurring.byWeekday') + '</option></select></div></div>' +
        '<div id="monthlyDateField"><div class="form-row"><div class="form-group"><label class="form-label">' + __('recurring.monthDay') + '</label><select class="form-select" id="event.recurring.monthDate">' + dateOpts + '</select></div><div style="line-height:30px;color:var(--text-muted);font-size:12px;padding-left:4px;">' + __('recurring.dayUnit') + '</div></div></div>' +
        '<div id="monthlyWeekField" style="display:none;"><div class="form-row"><div class="form-group"><label class="form-label">' + __('recurring.weekPrefix') + '</label><select class="form-select" id="event.recurring.monthWeek">' + weekOpts + '</select></div><div class="form-group"><label class="form-label">' + __('recurring.weekSuffix') + '</label><select class="form-select" id="event.recurring.monthDay">' + dayOptsSel + '</select></div></div></div></div>' +
        '<div id="recurringEndDateRow" style="display:none;"><div class="form-group"><label class="form-label">' + __('recurring.endDate') + '</label><input class="form-input" id="event.recurring.endDate" type="date" value="' + endDate + '"></div></div>' +
        '<div class="form-group"><label class="form-label">' + __('timeline.formNotes') + '</label><textarea class="form-textarea" id="event.notes" placeholder="' + __('common.notes') + '"></textarea></div>' +
        '<div class="form-group"><label class="form-label">' + __('recurring.reminderLabel') + '</label>' +
        '<input class="form-input" id="event.reminder" type="number" value="' + (state.settings.defaultReminder || 5) + '" min="0" max="120">' +
        '<span style="font-size:10px;color:var(--text-dim);">' + __('recurring.reminderHint') + '</span></div>';
    openModal(__('timeline.newEvent'), body, () => { saveCreateEventForm(); });
}

function saveCreateEventForm() {
    const data = collectFormData('event');
    data.startTime = new Date(data.startTime).toISOString();
    data.duration = parseInt(data.duration) || 30;
    data.recurring = normalizeRecurring(data.recurring || {});
    createItem('event', data);
    renderTimelineView();
    setStatus(__('timeline.eventCreated'), 'success');
}

// ============ 11b. STANDARD TASK MODALS ============
function openStandardTaskModal(id) {
    const st = id ? state.data.standardTasks.find(s => s.id === id) : null;
    const endDate = getDefaultEndDate();
    let dateOpts = '';
    for (let i = 1; i <= 31; i++) dateOpts += '<option value="' + i + '">' + i + __('recurring.dayUnit') + '</option>';
    let weekOpts = '';
    for (let i = 1; i <= 5; i++) weekOpts += '<option value="' + i + '">' + __('recurring.weekPrefix') + i + __('recurring.weekSuffix') + '</option>';
    const wdLabels = [__('weekday.0'), __('weekday.1'), __('weekday.2'), __('weekday.3'), __('weekday.4'), __('weekday.5'), __('weekday.6')];
    let dayOptsSel = '';
    for (let i = 0; i < 7; i++) dayOptsSel += '<option value="' + i + '">' + wdLabels[i] + '</option>';

    const recHtml = (rec, prefix) => {
        const type = (rec && rec.type) || 'daily';
        const ed = (rec && rec.endDate) ? rec.endDate.slice(0, 10) : endDate;
        const rc = (rec && rec.daysOfWeek) || [];
        const dayOpts = [['weekMon',1,__('weekday.1')],['weekTue',2,__('weekday.2')],['weekWed',3,__('weekday.3')],['weekThu',4,__('weekday.4')],['weekFri',5,__('weekday.5')],['weekSat',6,__('weekday.6')],['weekSun',0,__('weekday.0')]];
        let wh = '<div class="checkbox-group">';
        for (const [k,v,l] of dayOpts) wh += '<label class="checkbox-inline"><input type="checkbox" id="' + prefix + '.recurring.' + k + '"' + (rc.includes(v)?' checked':'') + '> ' + l + '</label>';
        wh += '</div>';
        const mt = (rec && rec.monthlyType) || 'date';
        const md = (rec && rec.monthDate) || 1;
        const mw = (rec && rec.monthWeek) || 1;
        const mdy = (rec && rec.monthDay !== undefined) ? rec.monthDay : 0;
        return '<div class="form-group"><label class="form-label">' + __('timeline.formRepeat') + '</label><select class="form-select" id="' + prefix + '.recurring.type" onchange="toggleStdRecurringFields(this.value,\'' + prefix + '\')"><option value="daily"' + (type==='daily'?' selected':'') + '>' + __('recurring.daily') + '</option><option value="weekly"' + (type==='weekly'?' selected':'') + '>' + __('recurring.weekly') + '</option><option value="monthly"' + (type==='monthly'?' selected':'') + '>' + __('recurring.monthly') + '</option></select></div>' +
            '<div class="stdRecWeekly" style="display:' + (type==='weekly'?'':'none') + ';"><label class="form-label">' + __('recurring.days') + '</label>' + wh + '</div>' +
            '<div class="stdRecMonthly" style="display:' + (type==='monthly'?'':'none') + ';">' +
            '<div class="form-row"><div class="form-group"><label class="form-label">' + __('recurring.mode') + '</label><select class="form-select" id="' + prefix + '.recurring.monthlyType" onchange="toggleStdMonthlyType(this.value,\'' + prefix + '\')"><option value="date"' + (mt==='date'?' selected':'') + '>' + __('recurring.byDate') + '</option><option value="weekday"' + (mt==='weekday'?' selected':'') + '>' + __('recurring.byWeekday') + '</option></select></div></div>' +
            '<div class="stdMDate' + prefix + '" style="display:' + (mt==='date'?'':'none') + ';"><div class="form-row"><div class="form-group"><label class="form-label">' + __('recurring.monthDay') + '</label><select class="form-select" id="' + prefix + '.recurring.monthDate">' + dateOpts.replace('value="' + md + '"', 'value="' + md + '" selected') + '</select></div><div style="line-height:30px;color:var(--text-muted);font-size:12px;padding-left:4px;">' + __('recurring.dayUnit') + '</div></div></div>' +
            '<div class="stdMWeek' + prefix + '" style="display:' + (mt==='weekday'?'':'none') + ';"><div class="form-row"><div class="form-group"><label class="form-label">' + __('recurring.weekPrefix') + '</label><select class="form-select" id="' + prefix + '.recurring.monthWeek">' + weekOpts.replace('value="' + mw + '"', 'value="' + mw + '" selected') + '</select></div><div class="form-group"><label class="form-label">' + __('recurring.weekSuffix') + '</label><select class="form-select" id="' + prefix + '.recurring.monthDay">' + dayOptsSel.replace('value="' + mdy + '"', 'value="' + mdy + '" selected') + '</select></div></div></div></div>' +
            '<div class="stdRecEnd" style="display:' + (type!=='none'?'':'none') + ';"><div class="form-group"><label class="form-label">' + __('recurring.endDate') + '</label><input class="form-input" id="' + prefix + '.recurring.endDate" type="date" value="' + ed + '"></div></div>';
    };

    if (!id && !st) {
        state.currentItemType = 'standardTask';
        state.currentItemId = null;
        const body = '<div class="form-group"><label class="form-label">' + __('common.title') + '</label><input class="form-input" id="standardTask.title" placeholder="' + __('stdtask.namePlaceholder') + '"></div>' +
            '<div class="form-group"><label class="form-label">' + __('timeline.formIcon') + '</label>' + getIconPickerHTML('standardTask', '') + '</div>' +
            '<div class="form-row"><div class="form-group"><label class="form-label">' + __('stdtask.defaultTime') + '</label><input class="form-input" id="standardTask.startTime" type="time" value="09:00"></div>' +
            '<div class="form-group"><label class="form-label">' + __('timeline.formDuration') + '</label><input class="form-input" id="standardTask.duration" type="number" value="30"></div></div>' +
            recHtml(null, 'standardTask') +
            '<div class="form-row"><div class="form-group"><label class="form-label">' + __('timeline.formType') + '</label><select class="form-select" id="standardTask.type"><option value="work">' + __('type.work') + '</option><option value="body">' + __('type.body') + '</option><option value="growth">' + __('type.growth') + '</option><option value="free">' + __('type.free') + '</option></select></div>' +
            '<div class="form-group"><label class="form-label">' + __('timeline.formPriority') + '</label><select class="form-select" id="standardTask.priority"><option value="low">' + __('priority.low') + '</option><option value="normal" selected>' + __('priority.normal') + '</option><option value="high">' + __('priority.high') + '</option></select></div></div>' +
            '<div class="form-group"><label class="form-label">' + __('timeline.formNotes') + '</label><textarea class="form-textarea" id="standardTask.notes" placeholder="' + __('common.notes') + '"></textarea></div>';
        openModal(__('stdtask.new'), body, () => { saveStandardTaskForm(null); });
        return;
    }
    if (!st) return;
    state.currentItemType = 'standardTask';
    state.currentItemId = id;
    const timeStr = st.startTime ? new Date(st.startTime).toISOString().slice(11, 16) : '09:00';
    const dur = getEventDuration(st);
    const body = '<div class="form-group"><label class="form-label">' + __('common.title') + '</label><input class="form-input" id="standardTask.title" value="' + escapeHtml(st.title) + '"></div>' +
        '<div class="form-group"><label class="form-label">' + __('timeline.formIcon') + '</label>' + getIconPickerHTML('standardTask', st.icon || '') + '</div>' +
        '<div class="form-row"><div class="form-group"><label class="form-label">' + __('stdtask.defaultTime') + '</label><input class="form-input" id="standardTask.startTime" type="time" value="' + timeStr + '"></div>' +
        '<div class="form-group"><label class="form-label">' + __('timeline.formDuration') + '</label><input class="form-input" id="standardTask.duration" type="number" value="' + dur + '"></div></div>' +
        recHtml(st.recurring, 'standardTask') +
        '<div class="form-row"><div class="form-group"><label class="form-label">' + __('timeline.formType') + '</label><select class="form-select" id="standardTask.type"><option value="work"' + (st.type==='work'?' selected':'') + '>' + __('type.work') + '</option><option value="body"' + (st.type==='body'?' selected':'') + '>' + __('type.body') + '</option><option value="growth"' + (st.type==='growth'?' selected':'') + '>' + __('type.growth') + '</option><option value="free"' + (st.type==='free'?' selected':'') + '>' + __('type.free') + '</option></select></div>' +
        '<div class="form-group"><label class="form-label">' + __('timeline.formPriority') + '</label><select class="form-select" id="standardTask.priority"><option value="low"' + (st.priority==='low'?' selected':'') + '>' + __('priority.low') + '</option><option value="normal"' + (st.priority==='normal'?' selected':'') + '>' + __('priority.normal') + '</option><option value="high"' + (st.priority==='high'?' selected':'') + '>' + __('priority.high') + '</option></select></div></div>' +
        '<div class="form-group"><label class="form-label">' + __('timeline.formNotes') + '</label><textarea class="form-textarea" id="standardTask.notes">' + escapeHtml(st.notes||'') + '</textarea></div>' +
        '<div style="display:flex;gap:8px;margin-top:8px;"><button class="btn btn-danger btn-sm" onclick="showConfirm(\'' + __('confirm.delete').replace(/'/g, "\\'") + '\',\'' + __('stdtask.deleteConfirm').replace(/'/g, "\\'") + '\',\'danger\').then(r=>{if(r){deleteStandardTask(\'' + st.id + '\');closeModal();}})"><i class="fas fa-trash"></i> ' + __('common.delete') + '</button></div>';
    openModal(__('stdtask.edit'), body, () => { saveStandardTaskForm(st.id); });
}

function toggleStdRecurringFields(val, p) {
    const sel = document.querySelectorAll('.' + p.replace('standard', 'std'));
    document.querySelectorAll('.stdRecWeekly').forEach(el => el.style.display = val === 'weekly' ? '' : 'none');
    document.querySelectorAll('.stdRecMonthly').forEach(el => el.style.display = val === 'monthly' ? '' : 'none');
    document.querySelectorAll('.stdRecEnd').forEach(el => el.style.display = val !== 'none' ? '' : 'none');
}

function toggleStdMonthlyType(val, p) {
    document.querySelectorAll('.stdMDate' + p).forEach(el => el.style.display = val === 'date' ? '' : 'none');
    document.querySelectorAll('.stdMWeek' + p).forEach(el => el.style.display = val === 'weekday' ? '' : 'none');
}

function saveStandardTaskForm(id) {
    const data = collectFormData('standardTask');
    if (data.startTime) {
        const d = new Date();
        const parts = data.startTime.split(':');
        d.setHours(parseInt(parts[0]), parseInt(parts[1]), 0, 0);
        data.startTime = d.toISOString();
    }
    data.duration = parseInt(data.duration) || 30;
    data.recurring = normalizeRecurring(data.recurring || {});
    if (data.recurring.type === 'none') data.recurring = { type: 'daily', endDate: data.recurring.endDate || '' };
    let stId;
    if (id) {
        updateItem('standardTask', id, data);
        stId = id;
    } else {
        let maxNum = 0;
        for (const t of state.data.standardTasks) {
            const m = t.id.match(/^STD-(\d+)$/);
            if (m) maxNum = Math.max(maxNum, parseInt(m[1]));
        }
        data.id = 'STD-' + String(maxNum + 1).padStart(3, '0');
        const created = createItem('standardTask', data);
        stId = created.id;
    }
    // Generate events BEFORE refreshing view
    generateStandardTaskEvents(stId);
    renderTimelineView();
    setStatus(id ? __('stdtask.updated') : __('stdtask.created'), 'success');
}

function deleteStandardTask(id) {
    // Also remove generated schedule events
    state.data.schedule = state.data.schedule.filter(e => e.standardTaskId !== id);
    state.data.standardTasks = state.data.standardTasks.filter(s => s.id !== id);
    state.dirty = true;
    scheduleSave('standardTasks'); scheduleSave('schedule');
    renderTimelineView();
    setStatus(__('stdtask.deleted'), 'success');
}

function generateStandardTaskEvents(stId) {
    const st = state.data.standardTasks.find(s => s.id === stId);
    if (!st || !st.recurring || st.recurring.type === 'none') return;

    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    let endDate;
    if (st.recurring.endDate) {
        endDate = new Date(st.recurring.endDate + 'T23:59:59');
    } else {
        // Limit generation window to 6 months max
        endDate = new Date(today);
        endDate.setMonth(endDate.getMonth() + 6);
    }
    if (endDate < today) return;

    // Keep past events, remove future ones for re-generation
    state.data.schedule = state.data.schedule.filter(e => {
        if (e.standardTaskId !== stId) return true;
        return new Date(e.startTime) < today;
    });

    const newEvents = [];
    const current = new Date(today);
    // Pre-cache startTime components for performance
    const stHour = st.startTime ? new Date(st.startTime).getHours() : 9;
    const stMin = st.startTime ? new Date(st.startTime).getMinutes() : 0;
    while (current <= endDate) {
        if (isRecurringOnDate(st, current)) {
            const startTime = new Date(current);
            startTime.setHours(stHour, stMin, 0, 0);
            newEvents.push({
                id: generateId(),
                title: st.title,
                startTime: startTime.toISOString(),
                duration: st.duration || 30,
                type: st.type || 'work',
                priority: st.priority || 'normal',
                notes: st.notes || '',
                icon: st.icon || '',
                status: 'scheduled',
                reminder: 0,
                relatedContactId: '',
                recurring: { type: 'none', endDate: '' },
                standardTaskId: stId
            });
        }
        current.setDate(current.getDate() + 1);
    }

    state.data.schedule.push(...newEvents);
    scheduleSave('schedule');
}

// ============ 11c. WORKFLOW VIEW ============
function renderWorkflowView() {
    const container = document.getElementById('workflowContainer');
    if (!container) return;
    if (state.workflowSubView === 'detail' && state.currentWorkTaskId) {
        renderWorkTaskDetail(container, state.currentWorkTaskId);
    } else {
        renderWorkTaskList(container);
    }
}

function renderWorkTaskList(container) {
    const tasks = state.data.workTasks;
    let html = '<div class="wf-search"><input class="form-input" id="wfSearchInput" placeholder="' + __('workflow.searchPlaceholder') + '" style="max-width:300px;" oninput="renderWorkflowView()"></div>';
    const q = (document.getElementById('wfSearchInput') || { value: '' }).value.toLowerCase();
    let filtered = tasks;
    if (q) filtered = tasks.filter(t => t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q));
    if (filtered.length === 0) {
        html += '<div class="wf-empty"><i class="fas fa-diagram-project"></i><h3>' + __('workflow.empty') + '</h3><p>' + __('workflow.emptyHint') + '</p></div>';
        container.innerHTML = html;
        return;
    }
    html += '<div style="display:flex;flex-direction:column;gap:8px;">';
    for (const t of filtered) {
        const tp = t.type || 'work';
        const st = t.status || 'active';
        const totalWfs = t.workflows ? t.workflows.length : 0;
        const overall = calcWorkTaskProgress(t);
        html += '<div class="wf-task-card" onclick="openWorkTaskDetail(\'' + t.id + '\')">' +
            '<div class="wf-task-hdr">' +
            '<span class="wf-type-badge wf-type-' + tp + '">' + ({ work: __('type.work'), body: __('type.body'), growth: __('type.growth'), free: __('type.free') }[tp] || tp) + '</span>' +
            '<span class="wf-status-badge wf-status-' + st + '">' + ({ active: __('workflow.active'), completed: __('workflow.completed'), archived: __('workflow.archived') }[st] || st) + '</span>' +
            '<span class="wf-task-title">' + escapeHtml(t.title) + '</span>' +
            '</div>' +
            '<div class="wf-task-meta">' +
            '<span><i class="far fa-calendar"></i> ' + (t.date ? t.date.slice(0, 10) : '-') + '</span>' +
            '<span><i class="fas fa-diagram-project"></i> ' + totalWfs + ' workflows</span>' +
            '<span style="flex:1;"></span>';
        if (overall > 0) {
            html += '<span style="font-size:10px;color:var(--primary);font-family:var(--font-mono);">' + overall + '%</span>' +
                '<div style="width:80px;height:4px;background:var(--bg-input);"><div style="width:' + overall + '%;height:100%;background:var(--primary);transition:width 0.4s;"></div></div>';
        } else {
            html += '<span style="font-size:10px;color:var(--text-dim);">0%</span>' +
                '<div style="width:80px;height:4px;background:var(--bg-input);"></div>';
        }
        html += '</div>';
        if (t.description) html += '<div class="wf-task-desc">' + escapeHtml(t.description) + '</div>';
        html += '</div>';
    }
    html += '</div>';
    container.innerHTML = html;
}

function calcWorkTaskProgress(t) {
    if (!t.workflows || t.workflows.length === 0) return 0;
    let total = 0, count = 0;
    for (const wf of t.workflows) {
        if (wf.tasks && wf.tasks.length > 0) {
            for (const st of wf.tasks) {
                total += (st.progress || (st.status === 'completed' ? 100 : 0));
                count++;
            }
        }
    }
    return count > 0 ? Math.round(total / count) : 0;
}

function calcWfProgress(wf) {
    if (!wf.tasks || wf.tasks.length === 0) return 0;
    let total = 0;
    for (const st of wf.tasks) total += (st.progress || (st.status === 'completed' ? 100 : 0));
    return Math.round(total / wf.tasks.length);
}

function openWorkTaskDetail(id) {
    state.currentWorkTaskId = id;
    state.workflowSubView = 'detail';
    renderWorkflowView();
}

function renderWorkTaskDetail(container, id) {
    const t = state.data.workTasks.find(w => w.id === id);
    if (!t) { state.workflowSubView = 'list'; renderWorkflowView(); return; }
    const tp = t.type || 'work';
    const st = t.status || 'active';
    let html = '<div class="wf-detail">' +
        '<div class="wf-header-row"><a class="wf-back" onclick="closeWorkTaskDetail()"><i class="fas fa-arrow-left"></i> ' + __('workflow.backToList') + '</a></div>' +
        '<div class="wf-card-detail">' +
        '<div class="wf-detail-hdr"><h3>' + escapeHtml(t.title) + '</h3>' +
        '<span class="wf-type-badge wf-type-' + tp + '">' + ({ work: __('type.work'), body: __('type.body'), growth: __('type.growth'), free: __('type.free') }[tp] || tp) + '</span>' +
        '<span class="wf-status-badge wf-status-' + st + '">' + ({ active: __('workflow.active'), completed: __('workflow.completed'), archived: __('workflow.archived') }[st] || st) + '</span>' +
        '<span style="flex:1;"></span>' +
        '<button class="btn btn-sm btn-ghost" onclick="openWorkTaskModal(\'' + id + '\')"><i class="fas fa-edit"></i> ' + __('common.edit') + '</button>' +
        '<button class="btn btn-sm btn-primary" onclick="saveWorkTasks()"><i class="fas fa-save"></i> ' + __('workflow.save') + '</button>' +
        '<button class="btn btn-sm btn-danger" onclick="deleteWorkTask(\'' + id + '\')"><i class="fas fa-trash"></i> ' + __('common.delete') + '</button></div>';
    if (t.goal) html += '<div class="wf-goal-block"><span class="wf-goal-label">' + __('workflow.goal') + ': </span>' + escapeHtml(t.goal) + '</div>';
    if (t.description) html += '<div class="wf-desc-block">' + escapeHtml(t.description) + '</div>';
    if (t.date) html += '<div style="font-size:var(--font-xs);color:var(--text-dim);font-family:var(--font-mono);">Date: ' + t.date.slice(0, 10) + '</div>';
    html += '</div></div><div style="display:flex;flex-direction:column;gap:10px;margin-top:4px;">';

    if (!t.workflows || t.workflows.length === 0) {
        html += '<div class="wf-empty"><i class="fas fa-diagram-project"></i><h3>No workflows yet</h3><p>Edit this task and add workflow templates</p></div>';
    } else {
        for (const wf of t.workflows) {
            const pct = calcWfProgress(wf);
            html += '<div class="wf-progress-card">' +
                '<div class="wf-progress-hdr"><span class="wf-progress-title"><i class="fas fa-diagram-project" style="color:var(--primary);margin-right:6px;"></i>' + escapeHtml(wf.title) + '</span>' +
                '<span class="wf-progress-pct">' + pct + '%</span></div>' +
                '<div class="wf-progress-bar"><div class="wf-progress-fill" style="width:' + pct + '%"></div></div>';
            if (wf.tasks && wf.tasks.length > 0) {
                const cts = state.data.contacts || [];
                html += '<div class="wf-st-table">' +
                    '<div class="wf-st-thead"><span class="wf-sth-seq">' + __('workflow.seq') + '</span><span class="wf-sth-who">' + __('workflow.who') + '</span><span class="wf-sth-do">' + __('workflow.doWhat') + '</span><span class="wf-sth-start">Start</span><span class="wf-sth-due">Due</span><span class="wf-sth-status">Status</span><span class="wf-sth-cm">Notes</span><span class="wf-sth-es">Esc.</span><span class="wf-sth-ctrl">Ops</span></div>';
                for (const stk of wf.tasks) {
                    const sstat = stk.status || 'pending';
                    const sstatOpts = ['pending','in_progress','completed'].map(v => '<option value="' + v + '"' + (sstat===v?' selected':'') + '>' + ({pending:__('workflow.pending'),in_progress:__('workflow.inProgress'),completed:__('workflow.done')}[v]||v) + '</option>').join('');
                    const dlId = 'cl_' + wf.templateId.replace(/[^a-z0-9]/gi,'_') + '_' + stk.seq;
                    let contactOpts = '';
                    for (const ct of cts) contactOpts += '<option value="' + escapeHtml(ct.name) + '">' + escapeHtml(ct.name) + (ct.department ? ' (' + escapeHtml(ct.department) + ')' : '') + '</option>';
                    html += '<div class="wf-subtask" data-seq="' + stk.seq + '" data-wf="' + wf.templateId + '">' +
                        '<span class="wf-st-seq">' + stk.seq + '</span>' +
                        '<span class="wf-st-who">' +
                        '<input class="wf-cell" list="' + dlId + '" value="' + escapeHtml(stk.who||'') + '" data-field="who" onchange="saveCell(\'' + id + '\',\'' + wf.templateId + '\',' + stk.seq + ',\'who\')" placeholder="' + __('workflow.who') + '">' +
                        '<datalist id="' + dlId + '">' + contactOpts + '</datalist>' +
                        '<span class="wf-who-cta" onclick="event.stopPropagation();pickContact(this,\'' + id + '\',\'' + wf.templateId + '\',' + stk.seq + ')" title="Select contact"><i class="fas fa-address-book"></i></span></span>' +
                        '<span class="wf-st-do"><div class="wf-cell-ml" contenteditable="true" data-field="doWhat" onblur="saveCell(\'' + id + '\',\'' + wf.templateId + '\',' + stk.seq + ',\'doWhat\')" data-placeholder="' + __('workflow.taskContent') + '">' + escapeHtml(stk.doWhat||'') + '</div></span>' +
                        '<span class="wf-st-start"><input class="wf-cell-date" type="date" value="' + (stk.startDate?stk.startDate.slice(0,10):'') + '" data-field="startDate" onchange="saveCell(\'' + id + '\',\'' + wf.templateId + '\',' + stk.seq + ',\'startDate\')"></span>' +
                        '<span class="wf-st-due"><input class="wf-cell-date" type="date" value="' + (stk.byWhen?stk.byWhen.slice(0,10):'') + '" data-field="byWhen" onchange="saveCell(\'' + id + '\',\'' + wf.templateId + '\',' + stk.seq + ',\'byWhen\')"></span>' +
                        '<span class="wf-st-status"><select class="wf-cell-select" data-field="status" onchange="saveCell(\'' + id + '\',\'' + wf.templateId + '\',' + stk.seq + ',\'status\')">' + sstatOpts + '</select></span>' +
                        '<span class="wf-st-cm"><div class="wf-cell-text" contenteditable="true" data-field="comments" onblur="saveCell(\'' + id + '\',\'' + wf.templateId + '\',' + stk.seq + ',\'comments\')" data-placeholder="Notes">' + escapeHtml(stk.comments||'') + '</div></span>' +
                        '<span class="wf-st-es"><div class="wf-cell-text" contenteditable="true" data-field="helpNeeded" onblur="saveCell(\'' + id + '\',\'' + wf.templateId + '\',' + stk.seq + ',\'helpNeeded\')" data-placeholder="Escalate">' + escapeHtml(stk.helpNeeded||'') + '</div></span>' +
                        '<span class="wf-st-ctrl">' +
                        '<button class="btn btn-ghost btn-icon-sm" title="Move up" onclick="event.stopPropagation();moveSubtask(\'' + id + '\',\'' + wf.templateId + '\',' + stk.seq + ',-1)"><i class="fas fa-chevron-up"></i></button>' +
                        '<button class="btn btn-ghost btn-icon-sm" title="Move down" onclick="event.stopPropagation();moveSubtask(\'' + id + '\',\'' + wf.templateId + '\',' + stk.seq + ',1)"><i class="fas fa-chevron-down"></i></button>' +
                        '<button class="btn btn-ghost btn-icon-sm" title="Email" onclick="event.stopPropagation();genSubtaskEmail(\'' + id + '\',\'' + wf.templateId + '\',' + stk.seq + ')"><i class="fas fa-envelope"></i></button>' +
                        '<button class="btn btn-ghost btn-icon-sm" title="Delete" onclick="event.stopPropagation();deleteSubtask(\'' + id + '\',\'' + wf.templateId + '\',' + stk.seq + ')"><i class="fas fa-times"></i></button></span></div>';
                }
                html += '</div>';
            } else {
                html += '<div class="wf-progress-empty">No subtasks</div>';
            }
            html += '<button class="btn btn-ghost btn-sm wf-add-subtask" onclick="addSubtask(\'' + id + '\',\'' + wf.templateId + '\')"><i class="fas fa-plus"></i> ' + __('workflow.addSubtask') + '</button>';
            html += '</div>';
        }
    }
    html += '</div>';
    container.innerHTML = html;
}

function closeWorkTaskDetail() {
    state.currentWorkTaskId = null;
    state.workflowSubView = 'list';
    renderWorkflowView();
}

async function deleteWorkTask(id) {
    if (!await showConfirm(__('confirm.delete'), __('workflow.deleteWorkflowConfirm'), 'danger')) return;
    deleteItem('workTask', id);
    if (state.currentWorkTaskId === id) closeWorkTaskDetail();
    else renderWorkflowView();
    setStatus('Work task deleted', 'success');
}

function openWorkTaskModal(id) {
    const t = id ? state.data.workTasks.find(w => w.id === id) : null;
    const isEdit = !!t;
    const title = isEdit ? __('workflow.editTask') : __('workflow.newWorkTask');
    const templates = state.data.workflowTemplates;
    const td = t ? (t.date ? t.date.slice(0, 10) : '') : new Date().toISOString().slice(0, 10);
    const selWf = isEdit && t.workflows ? t.workflows.map(w => w.templateId) : [];

    let body = '<div class="form-group"><label class="form-label">' + __('common.title') + '</label><input class="form-input" id="workTask.title" value="' + (t ? escapeHtml(t.title) : '') + '"></div>' +
        '<div class="form-group"><label class="form-label">' + __('common.description') + '</label><textarea class="form-textarea" id="workTask.description">' + (t ? escapeHtml(t.description||'') : '') + '</textarea></div>' +
        '<div class="form-group"><label class="form-label">' + __('workflow.goal') + '</label><textarea class="form-textarea" id="workTask.goal" placeholder="Set a goal for this task">' + (t ? escapeHtml(t.goal||'') : '') + '</textarea></div>' +
        '<div class="form-row"><div class="form-group"><label class="form-label">' + __('workflow.dueDate') + '</label><input class="form-input" id="workTask.date" type="date" value="' + td + '"></div>' +
        '<div class="form-group"><label class="form-label">' + __('common.type') + '</label><select class="form-select" id="workTask.type">' +
        '<option value="work"' + ((t&&t.type==='work')?' selected':'') + '>' + __('type.work') + '</option>' +
        '<option value="body"' + ((t&&t.type==='body')?' selected':'') + '>' + __('type.body') + '</option>' +
        '<option value="growth"' + ((t&&t.type==='growth')?' selected':'') + '>' + __('type.growth') + '</option>' +
        '<option value="free"' + ((t&&t.type==='free')?' selected':'') + '>' + __('type.free') + '</option></select></div></div>' +
        '<div class="form-group"><label class="form-label">' + __('common.status') + '</label><select class="form-select" id="workTask.status">' +
        '<option value="active"' + ((t&&t.status==='active')?' selected':'') + '>' + __('workflow.active') + '</option>' +
        '<option value="completed"' + ((t&&t.status==='completed')?' selected':'') + '>' + __('workflow.completed') + '</option>' +
        '<option value="archived"' + ((t&&t.status==='archived')?' selected':'') + '>' + __('workflow.archived') + '</option></select></div>';

    if (!isEdit) {
        body += '<div class="form-group"><label class="form-label">Select Workflow Templates <span style="color:var(--text-dim);font-weight:400;">(multi-select, at least one)</span></label>' +
            '<div class="wf-tpl-grid">';
        for (const tmpl of templates) {
            body += '<div class="wf-tpl-item wf-tpl-selectable" data-tpl="' + tmpl.id + '" onclick="toggleTplSel(this,\'' + tmpl.id + '\')">' +
                '<div class="wf-tpl-name">' + escapeHtml(tmpl.title) + '</div>' +
                '<div class="wf-tpl-desc">' + escapeHtml(tmpl.description||'') + '</div>' +
                '<div class="wf-tpl-tasks">' + (tmpl.tasks ? tmpl.tasks.length : 0) + ' subtasks</div></div>';
        }
        body += '</div><input type="hidden" id="workTask.selectedTemplates" value="">' +
            '<div style="font-size:10px;color:var(--text-dim);margin-top:4px;">Click to select templates, at least one required</div>';
    }

    openModal(title, body, () => {
        if (isEdit) {
            saveWorkTaskForm(id);
        } else {
            const sel = document.getElementById('workTask.selectedTemplates');
            const tids = sel ? sel.value.split(',').filter(Boolean) : [];
            if (tids.length === 0) { showToast('Notice', 'Please select at least one workflow template', 'warning'); return; }
            saveWorkTaskForm(null);
        }
    });
}

function toggleTplSel(el, id) {
    el.classList.toggle('wf-tpl-selected');
    const input = document.getElementById('workTask.selectedTemplates');
    if (!input) return;
    const selected = input.value ? input.value.split(',').filter(Boolean) : [];
    const idx = selected.indexOf(id);
    if (idx > -1) selected.splice(idx, 1);
    else selected.push(id);
    input.value = selected.join(',');
}

function applyTemplatesToWorkTask(task, templateIds) {
    const templates = state.data.workflowTemplates;
    task.workflows = [];
    for (const tid of templateIds) {
        const tmpl = templates.find(t => t.id === tid);
        if (!tmpl) continue;
        const wf = { templateId: tmpl.id, title: tmpl.title, tasks: [] };
        if (tmpl.tasks) {
            for (const stk of tmpl.tasks) {
                wf.tasks.push({
                    seq: stk.seq,
                    who: stk.who || '',
                    doWhat: stk.doWhat || '',
                    startDate: '',
                    byWhen: '',
                    status: 'pending',
                    progress: 0,
                    comments: '',
                    helpNeeded: ''
                });
            }
        }
        task.workflows.push(wf);
    }
}

function saveWorkTaskForm(id) {
    const data = collectFormData('workTask');
    if (!data.title) { showToast('Notice', 'Please enter a task title', 'warning'); return; }
    if (id) {
        updateItem('workTask', id, data);
        setStatus('Work task updated', 'success');
    } else {
        const sel = data.selectedTemplates || '';
        const tids = sel.split(',').filter(Boolean);
        if (tids.length === 0) { showToast('Notice', 'Please select at least one workflow template', 'warning'); return; }
        let maxNum = 0;
        for (const w of state.data.workTasks) {
            const m = w.id.match(/^WT-(\d+)$/);
            if (m) maxNum = Math.max(maxNum, parseInt(m[1]));
        }
        data.id = 'WT-' + String(maxNum + 1).padStart(3, '0');
        data.createdAt = new Date().toISOString();
        applyTemplatesToWorkTask(data, tids);
        createItem('workTask', data);
        setStatus('Work task created', 'success');
    }
    state.workflowSubView = 'list';
    state.currentWorkTaskId = null;
    renderWorkflowView();
}

// Subtask operations
function editSubtask(taskId, wfTemplateId, seq) {
    const t = state.data.workTasks.find(w => w.id === taskId);
    if (!t) return;
    const wf = t.workflows.find(w => w.templateId === wfTemplateId);
    if (!wf) return;
    const stk = wf.tasks.find(s => s.seq == seq);
    if (!stk) return;
    const contacts = state.data.contacts || [];
    let contactOpts = '';
    for (const c of contacts) {
        contactOpts += '<option value="' + escapeHtml(c.name) + '">' + escapeHtml(c.name) + (c.department ? ' (' + escapeHtml(c.department) + ')' : '') + '</option>';
    }
    const body = '<div class="form-group"><label class="form-label">Owner <span style="color:var(--text-dim);font-weight:400;">(select from contacts or type)</span></label>' +
        '<div style="display:flex;gap:6px;">' +
        '<input class="form-input" id="subtask.who" list="subtaskContactList" value="' + escapeHtml(stk.who||'') + '" placeholder="Select or enter owner" style="flex:1;">' +
        '<datalist id="subtaskContactList">' + contactOpts + '</datalist>' +
        '<button class="btn btn-ghost btn-sm" onclick="event.preventDefault();closeModal();openContactManager()" title="Manage contacts" style="flex-shrink:0;"><i class="fas fa-address-book"></i></button></div></div>' +
        '<div class="form-group"><label class="form-label">Task</label><textarea class="form-textarea" id="subtask.doWhat">' + escapeHtml(stk.doWhat||'') + '</textarea></div>' +
        '<div class="form-row"><div class="form-group"><label class="form-label">Due Date</label><input class="form-input" id="subtask.byWhen" type="date" value="' + (stk.byWhen?stk.byWhen.slice(0,10):'') + '"></div>' +
        '<div class="form-group"><label class="form-label">Status</label><select class="form-select" id="subtask.status">' +
        '<option value="pending"' + (stk.status==='pending'?' selected':'') + '>Pending</option>' +
        '<option value="in_progress"' + (stk.status==='in_progress'?' selected':'') + '>In Progress</option>' +
        '<option value="completed"' + (stk.status==='completed'?' selected':'') + '>Done</option></select></div></div>' +
        '<div class="form-row"><div class="form-group"><label class="form-label">Progress %</label><input class="form-input" id="subtask.progress" type="number" min="0" max="100" value="' + (stk.progress||0) + '">' +
        '<div style="font-size:10px;color:var(--text-dim);">0-100</div></div></div>' +
        '<div class="form-group"><label class="form-label">Notes</label><textarea class="form-textarea" id="subtask.comments" placeholder="Notes">' + escapeHtml(stk.comments||'') + '</textarea></div>' +
        '<div class="form-group"><label class="form-label">Help Needed</label><textarea class="form-textarea" id="subtask.helpNeeded" placeholder="Describe what help is needed">' + escapeHtml(stk.helpNeeded||'') + '</textarea></div>';
    openModal(__('workflow.editSubtask') + ' #' + seq + ': ' + stk.doWhat, body, () => {
        const d = collectFormData('subtask');
        if (d.doWhat) stk.doWhat = d.doWhat;
        if (d.who !== undefined) stk.who = d.who;
        stk.byWhen = d.byWhen ? new Date(d.byWhen).toISOString() : '';
        stk.status = d.status || 'pending';
        stk.progress = parseInt(d.progress) || 0;
        if (stk.status === 'completed') stk.progress = 100;
        stk.comments = d.comments || '';
        stk.helpNeeded = d.helpNeeded || '';
        state.dirty = true;
        scheduleSave('workTasks');
        renderWorkTaskDetail(document.getElementById('workflowContainer'), taskId);
        setStatus('Subtask updated', 'success');
    });
}

function addSubtask(taskId, wfTemplateId) {
    const t = state.data.workTasks.find(w => w.id === taskId);
    if (!t) return;
    const wf = t.workflows.find(w => w.templateId === wfTemplateId);
    if (!wf) return;
    const maxSeq = wf.tasks.length > 0 ? Math.max(...wf.tasks.map(s => s.seq)) : 0;
    wf.tasks.push({
        seq: maxSeq + 1, who: '', doWhat: 'New task', startDate: '', byWhen: '',
        status: 'pending', progress: 0, comments: '', helpNeeded: ''
    });
    state.dirty = true;
    scheduleSave('workTasks');
    renderWorkTaskDetail(document.getElementById('workflowContainer'), taskId);
    setStatus('Subtask added', 'success');
}

async function deleteSubtask(taskId, wfTemplateId, seq) {
    if (!await showConfirm(__('confirm.delete'), __('workflow.deleteSubtaskConfirm'), 'danger')) return;
    const t = state.data.workTasks.find(w => w.id === taskId);
    if (!t) return;
    const wf = t.workflows.find(w => w.templateId === wfTemplateId);
    if (!wf) return;
    wf.tasks = wf.tasks.filter(s => s.seq != seq);
    wf.tasks.forEach((s, i) => s.seq = i + 1);
    state.dirty = true;
    scheduleSave('workTasks');
    renderWorkTaskDetail(document.getElementById('workflowContainer'), taskId);
    setStatus('Subtask deleted', 'success');
}

function moveSubtask(taskId, wfTemplateId, seq, direction) {
    const t = state.data.workTasks.find(w => w.id === taskId);
    if (!t) return;
    const wf = t.workflows.find(w => w.templateId === wfTemplateId);
    if (!wf) return;
    const idx = wf.tasks.findIndex(s => s.seq == seq);
    if (idx === -1) return;
    const newIdx = idx + direction;
    if (newIdx < 0 || newIdx >= wf.tasks.length) return;
    [wf.tasks[idx], wf.tasks[newIdx]] = [wf.tasks[newIdx], wf.tasks[idx]];
    wf.tasks.forEach((s, i) => s.seq = i + 1);
    state.dirty = true;
    scheduleSave('workTasks');
    renderWorkTaskDetail(document.getElementById('workflowContainer'), taskId);
}

function saveWorkTasks() {
    saveNow('workTasks').then(() => setStatus(__('workflow.dataSaved'), 'success')).catch(() => {});
}

// AI email generation helpers
const AI_API_KEY = 'sk-6b85f999209a4dfa86894701703cc4f6';
const AI_API_URL = 'https://api.deepseek.com/v1/chat/completions';
const AI_MODEL = 'deepseek-chat';
const EMAIL_TYPES = [
    { id: 'assign', label: 'Assign Task', icon: 'fa-play' },
    { id: 'followup', label: 'Follow Up', icon: 'fa-bell' },
    { id: 'escalate', label: 'Escalate', icon: 'fa-life-ring' },
    { id: 'thank', label: 'Thank & Close', icon: 'fa-check-circle' }
];

function getWorkflowMemoryKey(taskId, wfTemplateId) {
    return taskId + '::' + wfTemplateId;
}

function genSubtaskEmail(taskId, wfTemplateId, seq) {
    const t = state.data.workTasks.find(w => w.id === taskId);
    if (!t) return;
    const wf = t.workflows.find(w => w.templateId === wfTemplateId);
    if (!wf) return;
    const stk = wf.tasks.find(s => s.seq == seq);
    if (!stk) return;
    const memKey = getWorkflowMemoryKey(taskId, wfTemplateId);
    const subtype = state._aiEmailState[memKey] && state._aiEmailState[memKey].subtype ? state._aiEmailState[memKey].subtype : 'assign';

    let typeRadios = '';
    for (const et of EMAIL_TYPES) {
        const checked = et.id === subtype ? ' checked' : '';
        typeRadios += '<label class="wf-email-type"><input type="radio" name="emailType" value="' + et.id + '"' + checked + ' onchange="onEmailTypeChange(\'' + taskId + '\',\'' + wfTemplateId + '\',' + seq + ',\'' + et.id + '\')"> <i class="fas ' + et.icon + '"></i> ' + et.label + '</label>';
    }

    const saved = state._aiEmailState[memKey] || {};
    const subjectVal = saved.subject || '';
    const bodyVal = saved.body || '';
    const isLoading = saved.loading || false;

    let bodyHtml = '<div style="margin-bottom:12px;">' +
        '<label class="form-label" style="margin-bottom:6px;">Email Type</label>' +
        '<div class="wf-email-types">' + typeRadios + '</div></div>' +
        '<div style="margin-bottom:10px;display:flex;gap:8px;align-items:center;">' +
        '<button class="btn btn-sm btn-primary" id="aiGenerateBtn" onclick="aiGenerateEmail(\'' + taskId + '\',\'' + wfTemplateId + '\',' + seq + ')" ' + (isLoading ? 'disabled' : '') + '><i class="fas fa-wand-magic-sparkles"></i> ' + (isLoading ? 'Generating...' : 'AI Generate') + '</button>' +
        '<button class="btn btn-sm btn-ghost" id="aiTestBtn" onclick="aiTestConnection()"><i class="fas fa-plug"></i> Test Connection</button>' +
        (bodyVal ? '<button class="btn btn-sm btn-ghost" onclick="aiCopyEmail(\'' + taskId + '\',\'' + wfTemplateId + '\')"><i class="fas fa-copy"></i> Copy</button>' : '') +
        (subjectVal || bodyVal ? '<button class="btn btn-sm btn-ghost" onclick="aiOpenMailto(\'' + taskId + '\',\'' + wfTemplateId + '\',\'' + seq + '\')"><i class="fas fa-external-link-alt"></i> Open in Mail</button>' : '') +
        '</div>';

    if (isLoading) {
        bodyHtml += '<div class="wf-email-loading"><div class="wf-email-spinner"></div><span>AI is composing your email...</span></div>';
    } else {
        bodyHtml += '<div class="form-group"><label class="form-label">Subject</label><input class="form-input" id="aiSubject" value="' + escapeHtml(subjectVal) + '" placeholder="Email subject will appear here"></div>' +
            '<div class="form-group"><label class="form-label">Body</label><textarea class="wf-email-body" id="aiBody" readonly placeholder="Generated email will appear here">' + escapeHtml(bodyVal) + '</textarea></div>';
    }

    state._aiEmailState['_current'] = { taskId: taskId, wfTemplateId: wfTemplateId, seq: seq, memKey: memKey };
    openModal(__('workflow.aiAssistant'), bodyHtml, null);
    const saveBtn = document.getElementById('modalSaveBtn');
    if (saveBtn) saveBtn.style.display = 'none';
    const cancelBtn = document.getElementById('modalCancelBtn');
    if (cancelBtn) cancelBtn.style.display = 'none';
}

function onEmailTypeChange(taskId, wfTemplateId, seq, type) {
    const memKey = getWorkflowMemoryKey(taskId, wfTemplateId);
    if (!state._aiEmailState[memKey]) state._aiEmailState[memKey] = {};
    state._aiEmailState[memKey].subtype = type;
}

function buildAIPrompt(taskId, wfTemplateId, seq, type) {
    const t = state.data.workTasks.find(w => w.id === taskId);
    if (!t) return '';
    const wf = t.workflows.find(w => w.templateId === wfTemplateId);
    if (!wf) return '';
    const stk = wf.tasks.find(s => s.seq == seq);
    if (!stk) return '';

    const allSubtasks = wf.tasks.map(s => '  - #' + s.seq + ' ' + s.doWhat + (s.who ? ' (' + s.who + ')' : '') + (s.status === 'completed' ? ' [DONE]' : '')).join('\n');
    const stkWho = stk.who || '[unassigned]';
    const stkDue = stk.byWhen ? stk.byWhen.slice(0, 10) : '[not set]';
    const stkStart = stk.startDate ? stk.startDate.slice(0, 10) : '[not set]';
    const stkStatus = ({ pending: 'Pending', in_progress: 'In Progress', completed: 'Done' }[stk.status]) || 'Pending';
    const stkNotes = stk.comments || '(none)';
    const stkHelp = stk.helpNeeded || '(none)';
    const taskDate = t.date ? t.date.slice(0, 10) : '[not set]';

    const typeInstructions = {
        assign: 'Write an initial task assignment email. Tone: professional, clear, motivating. Include the task details, deadline, and expectations.',
        followup: 'Write a friendly progress follow-up email. Tone: polite, encouraging. Mention the current status and gently ask for an update.',
        escalate: 'Write an escalation email asking for help/resolution. Tone: urgent but respectful. Clearly state what help is needed and why.',
        thank: 'Write a thank-you and closure email. Tone: warm, appreciative. Congratulate on completion and mention next steps if any.'
    };

    const instruction = typeInstructions[type] || typeInstructions.assign;
    const wfTasksSummary = allSubtasks;

    const prompt = 'You are a professional business email writer. Generate a concise, clear email in English.\n\n' +
        '## Context\n' +
        '- Work Task: "' + t.title + '"\n' +
        '- Task Description: ' + (t.description || '(none)') + '\n' +
        '- Task Goal: ' + (t.goal || '(none)') + '\n' +
        '- Task Date: ' + taskDate + '\n\n' +
        '## Workflow: "' + wf.title + '"\n' +
        'All steps in this workflow:\n' + wfTasksSummary + '\n\n' +
        '## Target Subtask\n' +
        '- Step #' + stk.seq + ': ' + stk.doWhat + '\n' +
        '- Owner: ' + stkWho + '\n' +
        '- Start: ' + stkStart + '\n' +
        '- Due: ' + stkDue + '\n' +
        '- Status: ' + stkStatus + '\n' +
        '- Notes: ' + stkNotes + '\n' +
        '- Help Needed: ' + stkHelp + '\n\n' +
        '## Instruction\n' + instruction + '\n\n' +
        'Return ONLY a JSON object with two fields: "subject" (the email subject line) and "body" (the full email body as plain text, not markdown). Example:\n' +
        '{"subject": "Task Assignment: ...", "body": "Hi ...,\\n\\n..."}';

    return prompt;
}

async function aiGenerateEmail(taskId, wfTemplateId, seq) {
    const t = state.data.workTasks.find(w => w.id === taskId);
    if (!t) return;
    const wf = t.workflows.find(w => w.templateId === wfTemplateId);
    if (!wf) return;
    const stk = wf.tasks.find(s => s.seq == seq);
    if (!stk) return;
    const memKey = getWorkflowMemoryKey(taskId, wfTemplateId);
    if (!state._aiEmailState[memKey]) state._aiEmailState[memKey] = {};
    const subtype = state._aiEmailState[memKey].subtype || 'assign';

    state._aiEmailState[memKey].loading = true;
    genSubtaskEmail(taskId, wfTemplateId, seq);

    const prompt = buildAIPrompt(taskId, wfTemplateId, seq, subtype);
    const messages = [];
    const history = state.aiMemory[memKey] || [];
    messages.push({ role: 'system', content: 'You are a professional business email writer. Always return valid JSON with "subject" and "body" fields. Body must be plain text, not markdown.' });
    for (const msg of history) messages.push(msg);
    messages.push({ role: 'user', content: prompt });

    try {
        const resp = await fetch(AI_API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + AI_API_KEY },
            body: JSON.stringify({ model: AI_MODEL, messages: messages, temperature: 0.7, max_tokens: 800 })
        });
        const data = await resp.json();
        let reply = '';
        if (data.choices && data.choices[0] && data.choices[0].message) {
            reply = data.choices[0].message.content;
        }
        // Parse JSON from reply
        let subject = '', body = '';
        try {
            const parsed = JSON.parse(reply);
            subject = parsed.subject || '';
            body = parsed.body || reply;
        } catch (e) {
            body = reply;
        }
        state.aiMemory[memKey] = state.aiMemory[memKey] || [];
        state.aiMemory[memKey].push({ role: 'user', content: prompt });
        state.aiMemory[memKey].push({ role: 'assistant', content: reply });

        state._aiEmailState[memKey].subject = subject;
        state._aiEmailState[memKey].body = body;
        state._aiEmailState[memKey].loading = false;
        genSubtaskEmail(taskId, wfTemplateId, seq);
    } catch (err) {
        state._aiEmailState[memKey].loading = false;
        genSubtaskEmail(taskId, wfTemplateId, seq);
        showToast('Error', 'AI generation failed: ' + err.message, 'error');
    }
}

function aiCopyEmail(taskId, wfTemplateId) {
    const memKey = getWorkflowMemoryKey(taskId, wfTemplateId);
    const saved = state._aiEmailState[memKey] || {};
    const text = 'Subject: ' + (saved.subject || '') + '\n\n' + (saved.body || '');
    navigator.clipboard.writeText(text).then(() => {
        showToast('Copied', 'Email content copied to clipboard', 'success');
    }).catch(() => {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        showToast('Copied', 'Email content copied to clipboard', 'success');
    });
}

function aiOpenMailto(taskId, wfTemplateId, seq) {
    const t = state.data.workTasks.find(w => w.id === taskId);
    if (!t) return;
    const wf = t.workflows.find(w => w.templateId === wfTemplateId);
    if (!wf) return;
    const stk = wf.tasks.find(s => s.seq == seq);
    if (!stk) return;
    const memKey = getWorkflowMemoryKey(taskId, wfTemplateId);
    const saved = state._aiEmailState[memKey] || {};
    const to = stk.who ? stk.who + '@' : '';
    const subject = encodeURIComponent(saved.subject || '');
    const body = encodeURIComponent(saved.body || '');
    window.open('mailto:' + to + '?subject=' + subject + '&body=' + body, '_blank');
}

async function aiTestConnection() {
    const btn = document.getElementById('aiTestBtn');
    if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Testing...'; }
    try {
        const resp = await fetch(AI_API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + AI_API_KEY },
            body: JSON.stringify({ model: AI_MODEL, messages: [{ role: 'user', content: 'Reply with just the word "ok"' }], max_tokens: 10, temperature: 0 })
        });
        if (!resp.ok) { const e = await resp.json().catch(() => {}); throw new Error(e && e.error ? e.error.message : 'HTTP ' + resp.status); }
        const data = await resp.json();
        if (data.choices && data.choices[0] && data.choices[0].message) {
            showToast('Connection OK', 'AI service is reachable. Response: ' + data.choices[0].message.content, 'success');
        } else {
            showToast('Connection OK', 'AI service responded successfully', 'success');
        }
    } catch (err) {
        showToast('Connection Failed', err.message, 'error');
    }
    if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fas fa-plug"></i> Test Connection'; }
}

// Inline cell save
function saveCell(taskId, wfTemplateId, seq, field) {
    const t = state.data.workTasks.find(w => w.id === taskId);
    if (!t) return;
    const wf = t.workflows.find(w => w.templateId === wfTemplateId);
    if (!wf) return;
    const stk = wf.tasks.find(s => s.seq == seq);
    if (!stk) return;
    const container = document.getElementById('workflowContainer');
    const row = container ? container.querySelector('.wf-subtask[data-seq="' + seq + '"][data-wf="' + wfTemplateId + '"]') : null;
    if (!row) return;
    const el = row.querySelector('[data-field="' + field + '"]');
    if (!el) return;
    let val;
    if (el.tagName === 'INPUT' || el.tagName === 'SELECT') {
        val = el.value;
    } else {
        val = el.textContent;
    }
    if (field === 'status') {
        stk.status = val;
        if (val === 'completed') stk.progress = 100;
    } else if (field === 'startDate' || field === 'byWhen') {
        stk[field] = val ? new Date(val).toISOString() : '';
    } else {
        stk[field] = val;
    }
    state.dirty = true;
    scheduleSave('workTasks');
}

// Workflow template management
function openTemplateManager() {
    const templates = state.data.workflowTemplates;
    let body = '<div style="margin-bottom:12px;display:flex;gap:8px;"><button class="btn btn-sm btn-primary" onclick="closeModal();openTemplateEditor(null)"><i class="fas fa-plus"></i> New Template</button></div>' +
        '<div class="wf-tpl-mgr">';
    if (templates.length === 0) {
        body += '<div style="color:var(--text-dim);padding:20px;text-align:center;">No templates yet. Click above to create one.</div>';
    } else {
        for (const tmpl of templates) {
            const stepList = tmpl.tasks ? tmpl.tasks.map(s => s.doWhat).join(' → ') : '';
            const stepPreview = stepList ? '<div style="font-size:10px;color:var(--text-dim);margin-top:4px;font-family:var(--font-mono);">' + escapeHtml(stepList.slice(0, 80)) + (stepList.length > 80 ? '...' : '') + '</div>' : '';
            body += '<div class="wf-tpl-mgr-item" style="flex-wrap:wrap;">' +
                '<div style="display:flex;align-items:center;gap:8px;width:100%;">' +
                '<div class="wf-tpl-mgr-name">' + escapeHtml(tmpl.title) + '</div>' +
                '<div class="wf-tpl-mgr-count">' + (tmpl.tasks ? tmpl.tasks.length : 0) + ' steps</div>' +
                '<span style="flex:1;"></span>' +
                '<button class="btn btn-ghost btn-icon-sm" onclick="closeModal();openTemplateEditor(\'' + tmpl.id + '\')" title="Edit"><i class="fas fa-edit"></i></button>' +
                '<span class="wf-tpl-mgr-del" onclick="deleteTemplate(\'' + tmpl.id + '\')" title="Delete"><i class="fas fa-trash"></i></span></div>' +
                stepPreview + '</div>';
        }
    }
    body += '</div>';
    openModal(__('template.management'), body, null);
    const saveBtn = document.getElementById('modalSaveBtn');
    if (saveBtn) saveBtn.style.display = 'none';
    const cancelBtn = document.getElementById('modalCancelBtn');
    if (cancelBtn) cancelBtn.style.display = 'none';
}

function openTemplateEditor(id) {
    const tmpl = id ? state.data.workflowTemplates.find(t => t.id === id) : null;
    const isEdit = !!tmpl;
    let tasksHtml = '';
    const tasks = tmpl && tmpl.tasks.length ? tmpl.tasks : [{ seq: 1, who: '', doWhat: '' }];
    for (const stk of tasks) {
        tasksHtml += '<div class="wf-st-edit-row">' +
            '<div class="wf-st-edit-seq">#' + stk.seq + '</div>' +
            '<div class="wf-st-edit-input" style="display:flex;gap:6px;flex-wrap:wrap;">' +
            '<input class="form-input" style="height:26px;font-size:12px;flex:2;min-width:120px;" id="tplTask.' + stk.seq + '.doWhat" value="' + escapeHtml(stk.doWhat||'') + '" placeholder="' + __('workflow.taskContent') + '">' +
            '<input class="form-input" style="height:26px;font-size:12px;flex:1;min-width:80px;" id="tplTask.' + stk.seq + '.who" value="' + escapeHtml(stk.who||'') + '" placeholder="' + __('workflow.defaultAssignee') + '">' +
            '<input class="form-input" style="height:26px;font-size:12px;width:60px;" id="tplTask.' + stk.seq + '.duration" type="number" value="' + (stk.duration||'') + '" placeholder="' + __('workflow.daysUnit') + '" title="' + __('workflow.estDays') + '">' +
            '</div>' +
            '<span class="wf-st-edit-remove" onclick="this.parentElement.remove()"><i class="fas fa-times"></i></span></div>';
    }
    const body = '<div class="form-group"><label class="form-label">Template Name</label><input class="form-input" id="tplEditor.title" value="' + (tmpl ? escapeHtml(tmpl.title) : '') + '" placeholder="e.g. Sales Process"></div>' +
        '<div class="form-group"><label class="form-label">Description <span style="color:var(--text-dim);font-weight:400;">(optional)</span></label><textarea class="form-textarea" id="tplEditor.description" placeholder="Describe the template purpose">' + (tmpl ? escapeHtml(tmpl.description||'') : '') + '</textarea></div>' +
        '<div class="form-group"><label class="form-label">Step List <span style="color:var(--text-dim);font-weight:400;">(ordered, with default owner & duration)</span></label>' +
        '<div style="display:flex;gap:6px;padding:4px 8px;font-size:10px;color:var(--text-dim);border-bottom:1px solid var(--border-color-faint);margin-bottom:6px;">' +
        '<span style="width:28px;flex-shrink:0;text-align:center;">#</span>' +
        '<span style="flex:2;">Task</span>' +
        '<span style="flex:1;">Default Owner</span>' +
        '<span style="width:60px;text-align:center;">Days</span>' +
        '<span style="width:20px;"></span></div>' +
        '<div id="tplTasksContainer">' + tasksHtml + '</div></div>' +
        '<div style="margin-top:6px;"><button class="btn btn-ghost btn-sm" onclick="addTplTaskRow()"><i class="fas fa-plus"></i> Add Step</button></div>';
    state._editTplId = id || null;
    openModal(isEdit ? __('template.edit') : __('template.new'), body, () => saveTemplateEditor());
}

function addTplTaskRow() {
    const container = document.getElementById('tplTasksContainer');
    if (!container) return;
    const rows = container.querySelectorAll('.wf-st-edit-row');
    const newSeq = rows.length + 1;
    const div = document.createElement('div');
    div.className = 'wf-st-edit-row';
    div.innerHTML = '<div class="wf-st-edit-seq">#' + newSeq + '</div>' +
        '<div class="wf-st-edit-input" style="display:flex;gap:6px;flex-wrap:wrap;">' +
        '<input class="form-input" style="height:26px;font-size:12px;flex:2;min-width:120px;" id="tplTask.' + newSeq + '.doWhat" placeholder="' + __('workflow.taskContent') + '">' +
        '<input class="form-input" style="height:26px;font-size:12px;flex:1;min-width:80px;" id="tplTask.' + newSeq + '.who" placeholder="' + __('workflow.defaultAssignee') + '">' +
        '<input class="form-input" style="height:26px;font-size:12px;width:60px;" id="tplTask.' + newSeq + '.duration" type="number" placeholder="' + __('workflow.daysUnit') + '" title="' + __('workflow.estDays') + '">' +
        '</div>' +
        '<span class="wf-st-edit-remove" onclick="this.parentElement.remove()"><i class="fas fa-times"></i></span>';
    container.appendChild(div);
}

function saveTemplateEditor() {
    const title = document.getElementById('tplEditor.title');
    const desc = document.getElementById('tplEditor.description');
    if (!title || !title.value.trim()) { showToast('Notice', 'Please enter a template name', 'warning'); return; }
    const allInputs = document.querySelectorAll('#modalBody [id^="tplTask."]');
    const taskMap = {};
    allInputs.forEach(el => {
        const parts = el.id.split('.');
        if (parts.length < 3) return;
        const seq = parseInt(parts[1]);
        const field = parts[2];
        if (!taskMap[seq]) taskMap[seq] = { seq: seq, who: '', doWhat: '', duration: '' };
        if (field === 'doWhat') taskMap[seq].doWhat = el.value || '';
        else if (field === 'who') taskMap[seq].who = el.value || '';
        else if (field === 'duration') taskMap[seq].duration = el.value ? parseInt(el.value) : '';
    });
    const tasks = Object.values(taskMap).sort((a, b) => a.seq - b.seq);
    if (tasks.length === 0) { showToast('Notice', 'Please add at least one step', 'warning'); return; }
    if (state._editTplId) {
        const tmpl = state.data.workflowTemplates.find(t => t.id === state._editTplId);
        if (tmpl) {
            tmpl.title = title.value.trim();
            tmpl.description = desc ? desc.value.trim() : '';
            tmpl.tasks = tasks;
            state.dirty = true;
            scheduleSave('workflowTemplates');
        }
    } else {
        let maxNum = 0;
        for (const t of state.data.workflowTemplates) {
            const m = t.id.match(/^WFT-(\d+)$/);
            if (m) maxNum = Math.max(maxNum, parseInt(m[1]));
        }
        const newId = 'WFT-' + String(maxNum + 1).padStart(3, '0');
        createItem('workflowTemplate', { id: newId, title: title.value.trim(), description: desc ? desc.value.trim() : '', tasks: tasks });
    }
    setStatus('Template saved', 'success');
}

async function deleteTemplate(id) {
    if (!await showConfirm(__('confirm.delete'), __('template.deleteConfirm'), 'danger')) return;
    state.data.workflowTemplates = state.data.workflowTemplates.filter(t => t.id !== id);
    state.dirty = true;
    scheduleSave('workflowTemplates');
    openTemplateManager();
    setStatus('Template deleted', 'success');
}

// ============ 11d. CONTACTS ============
function openContactManager() {
    const contacts = state.data.contacts;
    let body = '<div style="margin-bottom:12px;display:flex;gap:8px;align-items:center;">' +
        '<button class="btn btn-sm btn-primary" onclick="closeModal();openContactEditor(null)"><i class="fas fa-plus"></i> New Contact</button>' +
        '<span style="flex:1;"></span><span style="font-size:10px;color:var(--text-dim);">Total: ' + contacts.length + '</span></div>';
    if (contacts.length === 0) {
        body += '<div style="color:var(--text-dim);padding:30px;text-align:center;">No contacts yet. Click above to add one.</div>';
    } else {
        for (const c of contacts) {
            body += '<div class="wf-tpl-mgr-item" style="flex-wrap:wrap;">' +
                '<div style="display:flex;align-items:center;gap:8px;width:100%;">' +
                '<i class="fas fa-user-circle" style="color:var(--primary);font-size:18px;"></i>' +
                '<div style="flex:1;min-width:0;">' +
                '<div style="font-size:var(--font-sm);font-weight:600;color:var(--text-primary);">' + escapeHtml(c.name) + '</div>' +
                '<div style="font-size:10px;color:var(--text-dim);">' +
                (c.department ? escapeHtml(c.department) + (c.title ? ' - ' : '') : '') +
                (c.title ? escapeHtml(c.title) : '') + '</div></div>' +
                '<button class="btn btn-ghost btn-icon-sm" onclick="closeModal();openContactEditor(\'' + c.id + '\')" title="' + __('common.edit') + '"><i class="fas fa-edit"></i></button>' +
                '<span class="wf-tpl-mgr-del" onclick="deleteContact(\'' + c.id + '\')" title="' + __('common.delete') + '"><i class="fas fa-trash"></i></span></div>' +
                (c.email ? '<div style="width:100%;font-size:10px;color:var(--text-muted);font-family:var(--font-mono);padding-left:26px;"><i class="fas fa-envelope" style="margin-right:4px;"></i>' + escapeHtml(c.email) + '</div>' : '') +
                '</div>';
        }
    }
    openModal(__('contact.management'), body, null);
    const saveBtn = document.getElementById('modalSaveBtn');
    if (saveBtn) saveBtn.style.display = 'none';
    const cancelBtn = document.getElementById('modalCancelBtn');
    if (cancelBtn) cancelBtn.style.display = 'none';
}

function openContactEditor(id) {
    const c = id ? state.data.contacts.find(x => x.id === id) : null;
    const body = '<div class="form-group"><label class="form-label">' + __('contact.name') + '</label><input class="form-input" id="contact.name" value="' + (c ? escapeHtml(c.name) : '') + '"></div>' +
        '<div class="form-row"><div class="form-group"><label class="form-label">' + __('contact.department') + '</label><input class="form-input" id="contact.department" value="' + (c ? escapeHtml(c.department||'') : '') + '"></div>' +
        '<div class="form-group"><label class="form-label">' + __('contact.title') + '</label><input class="form-input" id="contact.title" value="' + (c ? escapeHtml(c.title||'') : '') + '"></div></div>' +
        '<div class="form-group"><label class="form-label">' + __('contact.email') + '</label><input class="form-input" id="contact.email" type="email" value="' + (c ? escapeHtml(c.email||'') : '') + '"></div>';
    openModal(c ? __('contact.edit') : __('contact.new'), body, () => saveContactForm(id));
}

function saveContactForm(id) {
    const data = collectFormData('contact');
    if (!data.name || !data.name.trim()) { showToast('Notice', 'Please enter a contact name', 'warning'); return; }
    if (id) {
        updateItem('contact', id, data);
        setStatus('Contact updated', 'success');
    } else {
        createItem('contact', data);
        setStatus('Contact created', 'success');
    }
}

async function deleteContact(id) {
    if (!await showConfirm(__('confirm.delete'), __('contact.deleteConfirm'), 'danger')) return;
    deleteItem('contact', id);
    openContactManager();
    setStatus('Contact deleted', 'success');
}

function pickContact(btn, taskId, templateId, seq) {
    const contacts = state.data.contacts;
    if (!contacts || contacts.length === 0) {
        showToast('Notice', 'No contacts available. Add contacts first.', 'warning');
        return;
    }
    let body = '<div style="margin-bottom:10px;color:var(--text-dim);font-size:11px;">Select a contact:</div>';
    for (const c of contacts) {
        body += '<label class="wf-contact-opt" data-id="' + c.id + '">' +
            '<input type="radio" name="contactPick" value="' + escapeHtml(c.name) + '"' +
            (contacts.indexOf(c) === 0 ? ' checked' : '') + '>' +
            '<span class="wf-contact-opt-name">' + escapeHtml(c.name) + '</span>' +
            (c.department || c.title ? '<span class="wf-contact-opt-info">' +
                escapeHtml(c.department||'') + (c.department && c.title ? ' - ' : '') + escapeHtml(c.title||'') + '</span>' : '') +
            '</label>';
    }
    openModal(__('contact.select'), body, function() {
        const sel = document.querySelector('input[name="contactPick"]:checked');
        if (!sel) { showToast('Notice', 'Please select a contact', 'warning'); return; }
        const input = btn.closest('.wf-st-who').querySelector('.wf-cell');
        if (input) {
            input.value = sel.value;
            saveCell(taskId, templateId, seq, 'who');
        }
    });
}

function getContactListHtml(nameAttr, currentVal) {
    const contacts = state.data.contacts || [];
    let html = '<input class="form-input" list="contactDatalist" id="' + nameAttr + '" value="' + escapeHtml(currentVal||'') + '" placeholder="Select or type contact">' +
        '<datalist id="contactDatalist">';
    for (const c of contacts) {
        html += '<option value="' + escapeHtml(c.name) + '" data-email="' + escapeHtml(c.email||'') + '">';
        if (c.department) html += escapeHtml(c.department) + ' - ';
        if (c.title) html += escapeHtml(c.title);
        html += '</option>';
    }
    html += '</datalist>';
    return html;
}

// Form data collection helper
function collectFormData(prefix) {
    const data = {};
    const els = document.querySelectorAll('#modalBody [id^="' + prefix + '."]');
    els.forEach(el => {
        const path = el.id.split('.').slice(1);
        let obj = data;
        for (let i = 0; i < path.length - 1; i++) {
            if (!obj[path[i]] || typeof obj[path[i]] !== 'object') obj[path[i]] = {};
            obj = obj[path[i]];
        }
        const key = path[path.length - 1];
        if (el.type === 'number') {
            obj[key] = parseFloat(el.value) || 0;
        } else if (el.type === 'checkbox') {
            obj[key] = el.checked;
        } else if (el.type === 'datetime-local') {
            obj[key] = el.value ? new Date(el.value).toISOString() : '';
        } else if (el.type === 'date') {
            obj[key] = el.value ? new Date(el.value).toISOString() : '';
        } else {
            obj[key] = el.value;
        }
    });
    return data;
}

// ============ 11c. NOTES ============
const NOTE_COLORS = ['#fff9c4','#c8e6c9','#bbdefb','#f8bbd0','#ffe0b2','#e1bee7','#b2dfdb','#ffcc80'];

function renderNotesView() {
    const container = document.getElementById('notesContainer');
    if (!container) return;
    const notes = state.data.notes || [];
    let maxZ = 1;
        container.innerHTML = '<div class="notes-empty-hint">' + __('notes.emptyHint') + '</div>';
    for (const n of notes) {
        if (n.zIndex > maxZ) maxZ = n.zIndex;
        container.appendChild(createNoteElement(n));
    }
    state._notesMaxZ = maxZ;
    container.onclick = function(e) {
        if (e.target === container) addNote(e);
    };
    const addBtn = document.getElementById('addNoteBtn');
    if (addBtn) addBtn.onclick = () => addNote(null);
}

function createNoteElement(n) {
    const el = document.createElement('div');
    el.className = 'notes-note';
    el.dataset.id = n.id;
    el.style.left = n.x + 'px';
    el.style.top = n.y + 'px';
    el.style.width = (n.width || 220) + 'px';
    el.style.height = (n.height || 200) + 'px';
    el.style.zIndex = n.zIndex;
    el.style.background = n.color;
    el.style.color = luminance(n.color) > 0.5 ? '#1a1a2e' : '#fff';

    const colorsHtml = NOTE_COLORS.map(c =>
        '<option value="' + c + '"' + (c === n.color ? ' selected' : '') + ' style="background:' + c + ';color:' + (luminance(c) > 0.5 ? '#1a1a2e' : '#fff') + ';">' + colorLabel(c) + '</option>'
    ).join('');

    el.innerHTML =
        '<div class="notes-pin"><i class="fas fa-thumbtack"></i></div>' +
        '<div class="notes-toolbar">' +
            '<select class="notes-color-select">' + colorsHtml + '</select>' +
            '<span class="notes-date">' + (n.createdAt ? formatNoteDate(n.createdAt) : '') + '</span>' +
            '<span class="notes-toolbar-right">' +
                '<button class="notes-btn notes-save-btn" title="Save"><i class="fas fa-check"></i></button>' +
                '<button class="notes-btn notes-delete-btn" title="Delete"><i class="fas fa-trash"></i></button>' +
            '</span>' +
        '</div>' +
        '<div class="notes-body" contenteditable="true" data-placeholder="' + __('notes.placeholder') + '">' + escapeHtml(n.content) + '</div>' +
        '<div class="notes-resize-handle"><i class="fas fa-grip-lines"></i></div>';

    // Drag
    let dragging = false, startX, startY, origX, origY;
    const header = el.querySelector('.notes-toolbar');
    header.onmousedown = function(me) {
        if (me.target.closest('button') || me.target.closest('select')) return;
        dragging = true;
        startX = me.clientX;
        startY = me.clientY;
        origX = parseInt(el.style.left);
        origY = parseInt(el.style.top);
        el.style.zIndex = ++state._notesMaxZ;
        document.addEventListener('mousemove', onDrag);
        document.addEventListener('mouseup', onDragEnd);
        me.preventDefault();
    };

    function onDrag(me) {
        if (!dragging) return;
        const dx = me.clientX - startX;
        const dy = me.clientY - startY;
        el.style.left = (origX + dx) + 'px';
        el.style.top = (origY + dy) + 'px';
    }
    function onDragEnd() {
        if (!dragging) return;
        dragging = false;
        const note = state.data.notes.find(x => x.id === n.id);
        if (note) {
            note.x = parseInt(el.style.left);
            note.y = parseInt(el.style.top);
            note.zIndex = parseInt(el.style.zIndex);
            state.dirty = true;
            scheduleSave('notes');
        }
        document.removeEventListener('mousemove', onDrag);
        document.removeEventListener('mouseup', onDragEnd);
    }
    function onDragEnd() {
        if (!dragging) return;
        dragging = false;
        const note = state.data.notes.find(x => x.id === n.id);
        if (note) {
            note.x = parseInt(el.style.left);
            note.y = parseInt(el.style.top);
            note.zIndex = parseInt(el.style.zIndex);
            state.dirty = true;
            scheduleSave('notes');
        }
        document.removeEventListener('mousemove', onDrag);
        document.removeEventListener('mouseup', onDragEnd);
    }

    // Color select
    const colorSel = el.querySelector('.notes-color-select');
    colorSel.onchange = function(ce) {
        ce.stopPropagation();
        const color = colorSel.value;
        el.style.background = color;
        el.style.color = luminance(color) > 0.5 ? '#1a1a2e' : '#fff';
        const note = state.data.notes.find(x => x.id === n.id);
        if (note) {
            note.color = color;
            state.dirty = true;
            scheduleSave('notes');
        }
    };

    // Auto-save on content blur
    const body = el.querySelector('.notes-body');
    body.onblur = function() {
        const note = state.data.notes.find(x => x.id === n.id);
        if (note && note.content !== body.innerHTML) {
            note.content = body.innerHTML;
            state.dirty = true;
            scheduleSave('notes');
        }
    };

    // Delete
    el.querySelector('.notes-delete-btn').onclick = function(ce) {
        ce.stopPropagation();
        deleteNote(n.id);
    };

    // Save
    el.querySelector('.notes-save-btn').onclick = function(ce) {
        ce.stopPropagation();
        const note = state.data.notes.find(x => x.id === n.id);
        if (note) {
            const bodyEl = el.querySelector('.notes-body');
            note.content = bodyEl.innerHTML;
            state.dirty = true;
            saveNow('notes').then(() => showToast('Note saved', '', 'success')).catch(() => {});
        }
    };

    // Resize
    let resizing = false, startRX, startRY, origW, origH;
    const resizer = el.querySelector('.notes-resize-handle');
    resizer.onmousedown = function(me) {
        me.stopPropagation();
        me.preventDefault();
        resizing = true;
        startRX = me.clientX;
        startRY = me.clientY;
        origW = el.offsetWidth;
        origH = el.offsetHeight;
        document.addEventListener('mousemove', onResize);
        document.addEventListener('mouseup', onResizeEnd);
    };

    function onResize(me) {
        if (!resizing) return;
        const dw = me.clientX - startRX;
        const dh = me.clientY - startRY;
        const newW = Math.max(140, origW + dw);
        const newH = Math.max(100, origH + dh);
        el.style.width = newW + 'px';
        el.style.height = newH + 'px';
    }
    function onResizeEnd() {
        if (!resizing) return;
        resizing = false;
        const note = state.data.notes.find(x => x.id === n.id);
        if (note) {
            note.width = el.offsetWidth;
            note.height = el.offsetHeight;
            state.dirty = true;
            scheduleSave('notes');
        }
        document.removeEventListener('mousemove', onResize);
        document.removeEventListener('mouseup', onResizeEnd);
    }
    function onResizeEnd() {
        if (!resizing) return;
        resizing = false;
        const note = state.data.notes.find(x => x.id === n.id);
        if (note) {
            note.width = el.offsetWidth;
            note.height = el.offsetHeight;
            state.dirty = true;
            scheduleSave('notes');
        }
        document.removeEventListener('mousemove', onResize);
        document.removeEventListener('mouseup', onResizeEnd);
    }

    return el;
}

function luminance(hex) {
    const r = parseInt(hex.slice(1,3), 16) / 255;
    const g = parseInt(hex.slice(3,5), 16) / 255;
    const b = parseInt(hex.slice(5,7), 16) / 255;
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function addNote(e) {
    const container = document.getElementById('notesContainer');
    const rect = container.getBoundingClientRect();
    const x = e ? Math.max(0, e.clientX - rect.left - 75) : 40;
    const y = e ? Math.max(0, e.clientY - rect.top - 40) : 40;
    const note = createItem('note', {
        x: Math.round(x),
        y: Math.round(y),
        zIndex: ++state._notesMaxZ,
        color: NOTE_COLORS[Math.floor(Math.random() * NOTE_COLORS.length)]
    });
    const el = createNoteElement(note);
    container.appendChild(el);
    // Focus the content
    const body = el.querySelector('.notes-body');
    setTimeout(() => body.focus(), 100);
    const hint = container.querySelector('.notes-empty-hint');
    if (hint) hint.remove();
}

async function deleteNote(id) {
    if (!await showConfirm(__('confirm.delete'), __('notes.deleteConfirm'), 'danger')) return;
    const el = document.querySelector('.notes-note[data-id="' + id + '"]');
    if (el) el.remove();
    deleteItem('note', id);
    const container = document.getElementById('notesContainer');
    if (container && !container.querySelector('.notes-note')) {
    container.innerHTML = '<div class="notes-empty-hint">' + __('notes.emptyHint') + '</div>';
    }
}

function colorLabel(hex) {
    const map = { '#fff9c4':__('notes.colorYellow'),'#c8e6c9':__('notes.colorGreen'),'#bbdefb':__('notes.colorBlue'),'#f8bbd0':__('notes.colorPink'),'#ffe0b2':__('notes.colorPeach'),'#e1bee7':__('notes.colorPurple'),'#b2dfdb':__('notes.colorTeal'),'#ffcc80':__('notes.colorOrange') };
    return map[hex] || '';
}

function formatNoteDate(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
}

// ============ 13. VIEW SWITCHING ============
function switchView(viewName) {
    state.currentView = viewName;
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.view === viewName);
    });
    document.querySelectorAll('.view-content').forEach(el => {
        el.classList.toggle('active', el.id === 'view-' + viewName);
    });
    if (viewName === 'timeline') renderTimelineView();
    if (viewName === 'stats') renderStatsView();
    if (viewName === 'workflow') renderWorkflowView();
    if (viewName === 'notes') renderNotesView();
    if (viewName === 'mindmap') renderMindMapsView();
    if (viewName === 'settings') renderSettingsPage();
}

// ============ 13. MIND MAP ============
let mmCards = [];
let mmConnections = [];
let mmNextCardId = 1;
let mmNextConnId = 1;
let mmActiveId = null;
let mmDragState = null;
let mmLineState = null;
let mmActiveConnId = null;
const MM_CARD_W = 220;
const MM_MIN_H = 120;
const MM_CANVAS_W = 5000;
const MM_CANVAS_H = 5000;

function mmAnchorPos(cardId, dir) {
    const c = mmCards.find(x => x.id === cardId);
    if (!c) return { x: 0, y: 0 };
    const h = Math.max(MM_MIN_H, c._height || MM_MIN_H);
    switch (dir) {
        case 'top': return { x: c.x + MM_CARD_W / 2, y: c.y };
        case 'bottom': return { x: c.x + MM_CARD_W / 2, y: c.y + h };
        case 'left': return { x: c.x, y: c.y + h / 2 };
        case 'right': return { x: c.x + MM_CARD_W, y: c.y + h / 2 };
    }
}
function mmAnchorVec(dir) {
    switch (dir) {
        case 'top': return { x: 0, y: -1 };
        case 'bottom': return { x: 0, y: 1 };
        case 'left': return { x: -1, y: 0 };
        case 'right': return { x: 1, y: 0 };
    }
}
function mmGetMap(id) { return state.data.mindmaps.find(m => m.id === id); }

function mmLoadMap(id) {
    const m = mmGetMap(id);
    if (!m) return;
    mmActiveId = id;
    mmCards = m.cards || [];
    mmConnections = m.connections || [];
    mmNextCardId = m.nextCardId || 1;
    mmNextConnId = m.nextConnId || 1;
}

function mmSaveMap() {
    const m = mmGetMap(mmActiveId);
    if (!m) return;
    m.cards = mmCards;
    m.connections = mmConnections;
    m.nextCardId = mmNextCardId;
    m.nextConnId = mmNextConnId;
    m.updatedAt = new Date().toISOString();
    state.dirty = true;
    scheduleSave('mindmaps');
}

function mmGenCardId() { return mmNextCardId++; }
function mmGenConnId() { return mmNextConnId++; }

function renderMindMapsView() {
    if (mmActiveId && document.getElementById('mmEditorWrap')) {
        renderMindMapEditor();
        return;
    }
    if (mmActiveId) renderMindMapEditor();
    else renderMindMapList();
}

function renderMindMapList() {
    document.getElementById('mmViewTitle').textContent = __('mindmap.title');
    document.getElementById('mmBackBtn').style.display = 'none';
    document.getElementById('mmNewBtn').style.display = '';
    document.getElementById('mmSettingsBtn').style.display = 'none';
    document.getElementById('mmExportBtn').style.display = 'none';
    document.getElementById('mmSaveBtn').style.display = 'none';
    const container = document.getElementById('mmContainer');
    const maps = state.data.mindmaps || [];
    let html = '<div class="mm-list">';
    if (maps.length === 0) html += '<div class="mm-list-empty">' + __('mindmap.empty') + '</div>';
    for (const m of maps) {
        const cardCount = (m.cards || []).length;
        html += '<div class="mm-list-item" data-id="' + m.id + '">' +
            '<div class="mm-list-item-info" onclick="mmOpenEditor(\'' + m.id + '\')">' +
            '<div class="mm-list-item-name">' + escapeHtml(m.name) + '</div>' +
            '<div class="mm-list-item-meta">' + cardCount + ' ' + __('mindmap.cards') + ' · ' + (m.updatedAt ? new Date(m.updatedAt).toLocaleDateString() : '') + '</div></div>' +
            '<div class="mm-list-item-actions">' +
            '<button class="btn btn-ghost btn-icon-sm" onclick="mmRenameMap(\'' + m.id + '\')" title="' + __('common.rename') + '"><i class="fas fa-pen"></i></button>' +
            '<button class="btn btn-ghost btn-icon-sm" onclick="mmDeleteMap(\'' + m.id + '\')" title="' + __('common.delete') + '"><i class="fas fa-trash"></i></button></div></div>';
    }
    html += '</div>';
    container.innerHTML = html;
}

function mmOpenEditor(id) {
    mmLoadMap(id);
    renderMindMapEditor();
}

function mmCreateMap() {
    openModal(__('mindmap.new'), '<div class="form-group"><label class="form-label">' + __('mindmap.nameLabel') + '</label><input class="form-input" id="mmNewName" placeholder="' + __('mindmap.namePlaceholder') + '"></div>', function() {
        const name = document.getElementById('mmNewName').value.trim();
        if (!name) { showToast(__('common.hint'), __('mindmap.namePlaceholder'), 'warning'); return; }
        const item = JSON.parse(JSON.stringify(EMPTY_TEMPLATES.mindmap));
        item.id = generateId();
        item.name = name;
        item.createdAt = new Date().toISOString();
        item.updatedAt = item.createdAt;
        state.data.mindmaps.push(item);
        state.dirty = true;
        scheduleSave('mindmaps');
        renderMindMapList();
    });
}

function mmRenameMap(id) {
    const m = mmGetMap(id);
    if (!m) return;
    openModal(__('mindmap.renameTitle'), '<div class="form-group"><label class="form-label">' + __('mindmap.nameLabel') + '</label><input class="form-input" id="mmRenameInput" value="' + escapeHtml(m.name) + '"></div>', function() {
        const name = document.getElementById('mmRenameInput').value.trim();
        if (!name) { showToast(__('common.hint'), __('mindmap.namePlaceholder'), 'warning'); return; }
        m.name = name;
        m.updatedAt = new Date().toISOString();
        state.dirty = true;
        scheduleSave('mindmaps');
        renderMindMapList();
    });
}

async function mmDeleteMap(id) {
    if (!await showConfirm(__('confirm.delete'), __('mindmap.deleteConfirm'), 'danger')) return;
    state.data.mindmaps = state.data.mindmaps.filter(m => m.id !== id);
    if (mmActiveId === id) { mmActiveId = null; mmCards = []; mmConnections = []; }
    state.dirty = true;
    scheduleSave('mindmaps');
    renderMindMapList();
}

function renderMindMapEditor() {
    const m = mmGetMap(mmActiveId);
    if (!m) { renderMindMapList(); return; }
    document.getElementById('mmViewTitle').textContent = escapeHtml(m.name);
    document.getElementById('mmBackBtn').style.display = '';
    document.getElementById('mmNewBtn').style.display = 'none';
    document.getElementById('mmSettingsBtn').style.display = '';
    document.getElementById('mmExportBtn').style.display = '';
    document.getElementById('mmSaveBtn').style.display = '';
    const container = document.getElementById('mmContainer');
    container.innerHTML = '<div class="mm-editor-layout"><div class="mm-canvas-wrap" id="mmCanvasWrap">' +
        '<div class="mm-canvas-inner" id="mmCanvasInner" style="width:' + MM_CANVAS_W + 'px;height:' + MM_CANVAS_H + 'px;background:' + m.canvasBgColor + ';">' +
        '<svg class="mm-connections-svg" id="mmConnSvg"><defs>' +
        '<marker id="mmArrowHead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto" markerUnits="strokeWidth"><polygon points="0 0,10 3.5,0 7" fill="var(--primary)"/></marker>' +
        '<marker id="mmArrowHeadRev" markerWidth="10" markerHeight="7" refX="1" refY="3.5" orient="auto" markerUnits="strokeWidth"><polygon points="10 0,0 3.5,10 7" fill="var(--primary)"/></marker>' +
        '</defs></svg><div class="mm-cards-layer" id="mmCardsLayer"></div>' +
        '<div class="mm-preview-line" id="mmPreviewLine" style="display:none;"><svg width="100%" height="100%"><path id="mmPreviewPath" stroke="var(--primary)" stroke-width="2" fill="none" stroke-dasharray="6 4"/></svg></div></div></div>' +
        '<div class="mm-tool-panel"><div class="mm-tool-section"><div class="mm-tool-title">' + __('mindmap.tools') + '</div>' +
        '<button class="mm-tool-btn" onclick="mmAddCard()"><i class="fas fa-plus-circle"></i> ' + __('mindmap.addCard') + '</button>' +
        '<button class="mm-tool-btn" onclick="mmClearCanvas()"><i class="fas fa-eraser"></i> ' + __('mindmap.clearCanvas') + '</button></div>' +
        '<div class="mm-tool-section"><div class="mm-tool-title">' + __('mindmap.cardColor') + '</div><div class="mm-color-grid" id="mmCardColors"></div></div></div></div>';
    mmBuildCardColors();
    mmRenderCards();
    mmRenderConnections();
    mmBindCanvasEvents();
    document.getElementById('mmCanvasWrap').scrollLeft = MM_CANVAS_W / 2 - 300;
    document.getElementById('mmCanvasWrap').scrollTop = MM_CANVAS_H / 2 - 200;
}

function mmBuildCardColors() {
    const colors = [null, '#ff6b6b', '#ffa94d', '#ffd43b', '#69db7c', '#4bcfa0', '#4fbcff', '#9775fa', '#f783ac', '#ffffff'];
    const container = document.getElementById('mmCardColors');
    if (!container) return;
    container.innerHTML = colors.map(c => {
        const bg = c || 'var(--bg-card)';
        const label = c ? '' : __('mindmap.default');
        const cls = 'mm-color-swatch' + (c === null ? ' active' : '');
        return '<div class="' + cls + '" data-color="' + (c || '') + '" style="background:' + bg + ';' + (c === null ? 'border:2px dashed var(--primary);width:20px;height:20px;' : '') + '" title="' + (label || c) + '" onclick="mmSetCardColor(this.dataset.color)"></div>';
    }).join('');
}

function mmSetCardColor(color) {
    document.querySelectorAll('.mm-color-swatch').forEach(el => el.classList.remove('active'));
    const target = document.querySelector('.mm-color-swatch[data-color="' + (color || '') + '"]');
    if (target) target.classList.add('active');
    const sel = document.querySelector('.mm-card.selected');
    if (sel) {
        const id = parseInt(sel.dataset.id);
        const c = mmCards.find(x => x.id === id);
        if (c) { c.color = color || null; mmRenderCards(); mmSaveMap(); }
    }
}

function mmAddCard(x, y) {
    if (x == null) {
        const wrap = document.getElementById('mmCanvasWrap');
        x = (wrap ? wrap.scrollLeft : 0) + 300;
        y = (wrap ? wrap.scrollTop : 0) + 200;
    }
    const card = { id: mmGenCardId(), title: __('mindmap.newCard'), description: __('mindmap.cardDescPlaceholder'), x: Math.max(0, Math.min(x, MM_CANVAS_W - MM_CARD_W)), y: Math.max(0, Math.min(y, MM_CANVAS_H - MM_MIN_H)), color: null, _height: MM_MIN_H };
    mmCards.push(card);
    mmRenderCards();
    mmSaveMap();
    // Scroll to new card
    const el = document.querySelector('.mm-card[data-id="' + card.id + '"]');
    if (el) { el.scrollIntoView({ block: 'center', inline: 'center' }); }
}

async function mmClearCanvas() {
    if (!await showConfirm(__('mindmap.clearCanvas'), __('mindmap.clearConfirm'), 'warning')) return;
    mmCards = [];
    mmConnections = [];
    mmNextCardId = 1;
    mmNextConnId = 1;
    mmRenderCards();
    mmRenderConnections();
    mmSaveMap();
}

function mmRenderCards() {
    const layer = document.getElementById('mmCardsLayer');
    if (!layer) return;
    layer.innerHTML = mmCards.map(c => {
        const h = Math.max(MM_MIN_H, c._height || MM_MIN_H);
        const bg = c.color || 'var(--bg-card)';
        const tc = c.color ? (mmLuminance(c.color) > 0.5 ? '#1a1a2e' : '#fff') : '';
        return '<div class="mm-card' + (c.color ? '' : ' mm-card-default') + '" data-id="' + c.id + '" style="left:' + c.x + 'px;top:' + c.y + 'px;width:' + MM_CARD_W + 'px;min-height:' + h + 'px;background:' + bg + ';' + (tc ? 'color:' + tc + ';' : '') + '" onmousedown="mmSelectCard(event,' + c.id + ')">' +
            '<div class="mm-card-header" onmousedown="mmStartDrag(event,' + c.id + ')"><div class="mm-card-drag"><i class="fas fa-grip-vertical"></i></div><div class="mm-card-title" contenteditable="true" data-placeholder="' + __('mindmap.cardTitlePlaceholder') + '" onblur="mmSaveCardTitle(this,' + c.id + ')">' + escapeHtml(c.title) + '</div>' +
            '<button class="mm-card-del" onclick="mmDeleteCard(' + c.id + ')" title="' + __('mindmap.deleteCard') + '"><i class="fas fa-times"></i></button></div>' +
            '<div class="mm-card-body" contenteditable="true" data-placeholder="' + __('mindmap.cardDescPlaceholder') + '" onblur="mmSaveCardBody(this,' + c.id + ')">' + escapeHtml(c.description) + '</div>' +
            '<div class="mm-anchor mm-anchor-top" data-card="' + c.id + '" data-dir="top" onmousedown="mmStartLine(event,' + c.id + ',\'top\')"></div>' +
            '<div class="mm-anchor mm-anchor-bottom" data-card="' + c.id + '" data-dir="bottom" onmousedown="mmStartLine(event,' + c.id + ',\'bottom\')"></div>' +
            '<div class="mm-anchor mm-anchor-left" data-card="' + c.id + '" data-dir="left" onmousedown="mmStartLine(event,' + c.id + ',\'left\')"></div>' +
            '<div class="mm-anchor mm-anchor-right" data-card="' + c.id + '" data-dir="right" onmousedown="mmStartLine(event,' + c.id + ',\'right\')"></div></div>';
    }).join('');
}

function mmStartDrag(e, cardId) {
    if (e.target.closest('[contenteditable]') || e.target.closest('.mm-card-del')) return;
    e.stopPropagation();
    e.preventDefault();
    const el = document.querySelector('.mm-card[data-id="' + cardId + '"]');
    if (!el) return;
    document.querySelectorAll('.mm-card').forEach(x => x.classList.remove('selected'));
    el.classList.add('selected');
    mmRefreshColorPicker(cardId);
    const c = mmCards.find(x => x.id === cardId);
    if (!c) return;
    mmDragState = { id: cardId, sx: e.clientX, sy: e.clientY, cx: c.x, cy: c.y };
    document.addEventListener('mousemove', mmOnCardDrag);
    document.addEventListener('mouseup', mmOnCardDragEnd);
}

let _mmRafPending = false;

function mmOnCardDrag(e) {
    if (!mmDragState) return;
    const c = mmCards.find(x => x.id === mmDragState.id);
    if (!c) return;
    let nx = mmDragState.cx + (e.clientX - mmDragState.sx);
    let ny = mmDragState.cy + (e.clientY - mmDragState.sy);
    nx = Math.max(0, Math.min(nx, MM_CANVAS_W - MM_CARD_W));
    ny = Math.max(0, Math.min(ny, MM_CANVAS_H - MM_MIN_H));
    c.x = nx;
    c.y = ny;
    const el = document.querySelector('.mm-card[data-id="' + c.id + '"]');
    if (el) { el.style.left = nx + 'px'; el.style.top = ny + 'px'; }
    if (!_mmRafPending) {
        _mmRafPending = true;
        requestAnimationFrame(() => {
            _mmRafPending = false;
            mmRenderConnections();
        });
    }
}

function mmOnCardDragEnd() {
    document.removeEventListener('mousemove', mmOnCardDrag);
    document.removeEventListener('mouseup', mmOnCardDragEnd);
    if (mmDragState) {
        mmSaveMap();
        mmDragState = null;
    }
}

function mmSelectCard(e, cardId) {
    if (e.target.closest('.mm-anchor') || e.target.closest('.mm-card-del') || e.target.closest('[contenteditable]') || e.target.closest('.mm-card-header')) return;
    document.querySelectorAll('.mm-card').forEach(x => x.classList.remove('selected'));
    const el = document.querySelector('.mm-card[data-id="' + cardId + '"]');
    if (el) el.classList.add('selected');
    mmRefreshColorPicker(cardId);
}

function mmSaveCardTitle(el, id) { mmUpdateCardField(id, 'title', el.textContent); }
function mmSaveCardBody(el, id) { mmUpdateCardField(id, 'description', el.textContent); mmUpdateCardHeight(id); }

function mmUpdateCardField(id, field, value) {
    const c = mmCards.find(x => x.id === id);
    if (!c) return;
    c[field] = value;
    mmSaveMap();
}

function mmUpdateCardHeight(id) {
    const el = document.querySelector('.mm-card[data-id="' + id + '"]');
    if (!el) return;
    const c = mmCards.find(x => x.id === id);
    if (!c) return;
    const h = Math.max(MM_MIN_H, el.offsetHeight);
    if (h !== c._height) { c._height = h; mmRenderConnections(); }
}

function mmRefreshColorPicker(id) {
    const c = mmCards.find(x => x.id === id);
    const color = c ? (c.color || '') : '';
    document.querySelectorAll('.mm-color-swatch').forEach(el => el.classList.toggle('active', el.dataset.color === color));
}

function mmDeleteCard(id) {
    mmCards = mmCards.filter(x => x.id !== id);
    mmConnections = mmConnections.filter(x => x.fromCardId !== id && x.toCardId !== id);
    mmRenderCards();
    mmRenderConnections();
    mmSaveMap();
}

function mmLuminance(hex) {
    if (!hex) return 0;
    const r = parseInt(hex.slice(1, 3), 16) / 255;
    const g = parseInt(hex.slice(3, 5), 16) / 255;
    const b = parseInt(hex.slice(5, 7), 16) / 255;
    return 0.299 * r + 0.587 * g + 0.114 * b;
}

function mmBindCanvasEvents() {
    const wrap = document.getElementById('mmCanvasWrap');
    if (!wrap) return;
    wrap.addEventListener('click', function(e) {
        if (e.target === wrap || e.target.id === 'mmCanvasInner' || e.target.id === 'mmCardsLayer') {
            document.querySelectorAll('.mm-card').forEach(x => x.classList.remove('selected'));
            document.querySelectorAll('.mm-color-swatch').forEach(el => el.classList.remove('active'));
            const first = document.querySelector('.mm-color-swatch');
            if (first) first.classList.add('active');
        }
    });
}

function mmStartLine(e, cardId, dir) {
    e.stopPropagation();
    e.preventDefault();
    const pos = mmAnchorPos(cardId, dir);
    mmLineState = { fromCardId: cardId, fromAnchor: dir, fromPos: pos, currentPos: { x: pos.x, y: pos.y } };
    document.querySelectorAll('.mm-anchor').forEach(a => a.classList.remove('active-drag', 'highlight-drop'));
    e.target.classList.add('active-drag');
    const svg = document.getElementById('mmConnSvg'); if (svg) svg.style.pointerEvents = 'none';
    document.addEventListener('mousemove', mmOnLineMove);
    document.addEventListener('mouseup', mmOnLineUp);
}

function mmOnLineMove(e) {
    if (!mmLineState) return;
    const wrap = document.getElementById('mmCanvasWrap');
    const wrapRect = wrap.getBoundingClientRect();
    mmLineState.currentPos = { x: e.clientX - wrapRect.left + wrap.scrollLeft, y: e.clientY - wrapRect.top + wrap.scrollTop };
    document.querySelectorAll('.mm-anchor').forEach(a => a.classList.remove('highlight-drop'));
    const target = document.elementFromPoint(e.clientX, e.clientY);
    if (target && target.classList.contains('mm-anchor')) {
        const cid = parseInt(target.dataset.card);
        if (cid !== mmLineState.fromCardId) target.classList.add('highlight-drop');
    }
    mmRenderPreviewLine();
}

function mmOnLineUp(e) {
    document.removeEventListener('mousemove', mmOnLineMove);
    document.removeEventListener('mouseup', mmOnLineUp);
    const svg = document.getElementById('mmConnSvg'); if (svg) svg.style.pointerEvents = '';
    if (!mmLineState) return;
    const target = document.elementFromPoint(e.clientX, e.clientY);
    if (target && target.classList.contains('mm-anchor')) {
        const toCardId = parseInt(target.dataset.card);
        const toAnchor = target.dataset.dir;
        if (toCardId !== mmLineState.fromCardId) {
            const dup = mmConnections.find(x => x.fromCardId === mmLineState.fromCardId && x.fromAnchor === mmLineState.fromAnchor && x.toCardId === toCardId && x.toAnchor === toAnchor);
            if (!dup) {
                mmConnections.push({ id: mmGenConnId(), fromCardId: mmLineState.fromCardId, fromAnchor: mmLineState.fromAnchor, toCardId: toCardId, toAnchor: toAnchor, style: 'solid' });
                mmRenderConnections();
                mmSaveMap();
            }
        }
    }
    document.querySelectorAll('.mm-anchor').forEach(a => a.classList.remove('active-drag', 'highlight-drop'));
    document.getElementById('mmPreviewLine').style.display = 'none';
    mmLineState = null;
}

function mmRenderPreviewLine() {
    const preview = document.getElementById('mmPreviewLine');
    if (!preview || !mmLineState) return;
    preview.style.display = '';
    const from = mmLineState.fromPos;
    const to = mmLineState.currentPos;
    const fd = mmAnchorVec(mmLineState.fromAnchor);
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const ext = Math.max(80, dist * 0.4);
    const d = 'M ' + from.x + ',' + from.y + ' C ' + (from.x + fd.x * ext) + ',' + (from.y + fd.y * ext) + ' ' + (to.x) + ',' + (to.y) + ' ' + to.x + ',' + to.y;
    const path = document.getElementById('mmPreviewPath');
    if (path) path.setAttribute('d', d);
}

function mmRenderConnections() {
    const svg = document.getElementById('mmConnSvg');
    if (!svg) return;
    let pathHtml = '';
    let flowHtml = '';
    for (const conn of mmConnections) {
        const pathData = mmComputePath(conn);
        if (!pathData) continue;
        let cls = 'mm-conn-line';
        let markerStart = '';
        let markerEnd = '';
        if (conn.style === 'none' || conn.style === 'arrow-right' || conn.style === 'arrow-left' || conn.style === 'arrow-both') { markerStart = ''; markerEnd = ''; }
        const dash = conn.style === 'dashed' ? ' stroke-dasharray="8 6"' : conn.style === 'dotted' ? ' stroke-dasharray="3 5"' : '';
        if (conn.style === 'breathing') cls += ' mm-conn-breathing';
        const hitId = 'mm-conn-hit-' + conn.id;
        const lineId = 'mm-conn-line-' + conn.id;
        pathHtml += '<path id="' + lineId + '" class="' + cls + '" d="' + pathData + '" stroke="var(--primary)" stroke-width="2" fill="none"' + dash + (markerStart ? ' marker-start="' + markerStart + '"' : '') + (markerEnd ? ' marker-end="' + markerEnd + '"' : '') + ' data-conn-id="' + conn.id + '" style="cursor:pointer;" onmouseover="this.style.strokeWidth=\'3\';this.style.stroke=\'var(--primary-light)\'" onmouseout="if(mmActiveConnId!==' + conn.id + '){this.style.strokeWidth=\'2\';this.style.stroke=\'\'}" />';
        pathHtml += '<path id="' + hitId + '" class="mm-conn-hit" d="' + pathData + '" stroke="transparent" stroke-width="14" fill="none" data-conn-id="' + conn.id + '" style="cursor:pointer;" />';
        // Flow animation for arrow styles
        if (conn.style === 'arrow-right' || conn.style === 'arrow-left' || conn.style === 'arrow-both') {
            const flowCls = conn.style === 'arrow-left' ? 'mm-conn-flow mm-flow-reverse' : 'mm-conn-flow';
            flowHtml += '<path class="' + flowCls + '" d="' + pathData + '" stroke="var(--primary-light)" stroke-width="4" fill="none" stroke-dasharray="6 22" style="pointer-events:none;" />';
        }
    }
    svg.innerHTML = '<defs>' +
        '<marker id="mmArrowHead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto" markerUnits="strokeWidth"><polygon points="0 0,10 3.5,0 7" fill="var(--primary)"/></marker>' +
        '<marker id="mmArrowHeadRev" markerWidth="10" markerHeight="7" refX="1" refY="3.5" orient="auto" markerUnits="strokeWidth"><polygon points="10 0,0 3.5,10 7" fill="var(--primary)"/></marker>' +
        '</defs>' + pathHtml + flowHtml;
    // Direct event binding on each connection path (SVG innerHTML cannot reliably attach inline onclick handlers)
    svg.querySelectorAll('[data-conn-id]').forEach(function(p) {
        p.addEventListener('click', function(e) {
            e.stopPropagation();
            var cid = parseInt(this.dataset.connId);
            if (!isNaN(cid)) mmShowStylePopup(e, cid);
        });
    });
}

function mmComputePath(conn) {
    const from = mmAnchorPos(conn.fromCardId, conn.fromAnchor);
    const to = mmAnchorPos(conn.toCardId, conn.toAnchor);
    if (!from || !to) return null;
    const fd = mmAnchorVec(conn.fromAnchor);
    const td = mmAnchorVec(conn.toAnchor);
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 1) return null;
    const ext = Math.max(80, dist * 0.4);
    // Check obstacle
    const obs = mmFindObstacle(from.x, from.y, to.x, to.y, conn.fromCardId, conn.toCardId);
    if (!obs) {
        return 'M ' + from.x + ',' + from.y + ' C ' + (from.x + fd.x * ext) + ',' + (from.y + fd.y * ext) + ' ' + (to.x + td.x * ext) + ',' + (to.y + td.y * ext) + ' ' + to.x + ',' + to.y;
    }
    // Multi-segment with waypoints
    const perpX = -dy / dist;
    const perpY = dx / dist;
    const attempts = [60, 100, 140, 180, 250];
    for (const off of attempts) {
        for (const sign of [1, -1]) {
            const ox = perpX * off * sign;
            const oy = perpY * off * sign;
            const wp1x = (from.x + to.x) / 3 + ox;
            const wp1y = (from.y + to.y) / 3 + oy;
            const wp2x = (from.x + to.x) * 2 / 3 + ox;
            const wp2y = (from.y + to.y) * 2 / 3 + oy;
            const segs = [
                { x1: from.x, y1: from.y, x2: wp1x, y2: wp1y },
                { x1: wp1x, y1: wp1y, x2: wp2x, y2: wp2y },
                { x1: wp2x, y1: wp2y, x2: to.x, y2: to.y }
            ];
            let clear = true;
            for (const seg of segs) {
                if (mmLineHitsObstacle(seg.x1, seg.y1, seg.x2, seg.y2, conn.fromCardId, conn.toCardId)) {
                    clear = false; break;
                }
            }
            if (clear) {
                const ext2 = Math.max(60, dist * 0.3);
                return 'M ' + from.x + ',' + from.y + ' C ' + (from.x + fd.x * ext2) + ',' + (from.y + fd.y * ext2) + ' ' + (wp1x) + ',' + (wp1y) + ' ' + wp1x + ',' + wp1y +
                    ' S ' + (wp2x) + ',' + (wp2y) + ' ' + wp2x + ',' + wp2y +
                    ' C ' + (wp2x) + ',' + (wp2y) + ' ' + (to.x + td.x * ext2) + ',' + (to.y + td.y * ext2) + ' ' + to.x + ',' + to.y;
            }
        }
    }
    return 'M ' + from.x + ',' + from.y + ' C ' + (from.x + fd.x * ext) + ',' + (from.y + fd.y * ext) + ' ' + (to.x + td.x * ext) + ',' + (to.y + td.y * ext) + ' ' + to.x + ',' + to.y;
}

function mmFindObstacle(x1, y1, x2, y2, fromId, toId) {
    for (const c of mmCards) {
        if (c.id === fromId || c.id === toId) continue;
        const h = Math.max(MM_MIN_H, c._height || MM_MIN_H);
        const rect = { x: c.x - 15, y: c.y - 15, w: MM_CARD_W + 30, h: h + 30 };
        if (mmLineHitRect(x1, y1, x2, y2, rect)) return c;
    }
    return null;
}

function mmLineHitsObstacle(x1, y1, x2, y2, fromId, toId) {
    for (const c of mmCards) {
        if (c.id === fromId || c.id === toId) continue;
        const h = Math.max(MM_MIN_H, c._height || MM_MIN_H);
        const rect = { x: c.x - 15, y: c.y - 15, w: MM_CARD_W + 30, h: h + 30 };
        if (mmLineHitRect(x1, y1, x2, y2, rect)) return true;
    }
    return false;
}

function mmLineHitRect(x1, y1, x2, y2, rect) {
    for (let i = 0; i <= 20; i++) {
        const t = i / 20;
        const px = x1 + (x2 - x1) * t;
        const py = y1 + (y2 - y1) * t;
        if (px >= rect.x && px <= rect.x + rect.w && py >= rect.y && py <= rect.y + rect.h) return true;
    }
    return false;
}

function mmShowStylePopup(event, connId) {
    event.stopPropagation();
    mmActiveConnId = connId;
    document.querySelectorAll('.mm-conn-line').forEach(el => { el.style.strokeWidth = '2'; el.style.stroke = ''; el.classList.remove('mm-conn-selected'); });
    const line = document.getElementById('mm-conn-line-' + connId);
    if (line) { line.style.strokeWidth = '3'; line.style.stroke = 'var(--primary-light)'; line.classList.add('mm-conn-selected'); }
    const popup = document.getElementById('mmStylePopup');
    popup.style.display = '';
    const rect = event.target.getBoundingClientRect();
    let left = event.clientX;
    let top = event.clientY;
    if (left + 190 > window.innerWidth) left = window.innerWidth - 200;
    if (top + 380 > window.innerHeight) top = window.innerHeight - 390;
    popup.style.left = left + 'px';
    popup.style.top = top + 'px';
    popup._connId = connId;
    const conn = mmConnections.find(x => x.id === connId);
    document.querySelectorAll('.mm-style-btn[data-style]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.style === (conn ? conn.style : 'solid'));
    });
}

function mmSetLineStyle(style) {
    const popup = document.getElementById('mmStylePopup');
    const connId = popup._connId;
    if (!connId) return;
    const conn = mmConnections.find(x => x.id === connId);
    if (!conn) return;
    conn.style = style;
    mmRenderConnections();
    mmSaveMap();
    mmHideStylePopup();
}

function mmHideStylePopup() {
    document.getElementById('mmStylePopup').style.display = 'none';
    mmActiveConnId = null;
    document.querySelectorAll('.mm-conn-line').forEach(el => { el.style.strokeWidth = '2'; el.style.stroke = ''; el.classList.remove('mm-conn-selected'); });
}

async function mmDeleteConnection(connId) {
    if (!await showConfirm(__('confirm.delete'), __('mindmap.deleteConnConfirm'), 'danger')) return;
    mmConnections = mmConnections.filter(x => x.id !== connId);
    mmRenderConnections();
    mmSaveMap();
    mmHideStylePopup();
}

function mmOpenCanvasSettings() {
    const m = mmGetMap(mmActiveId);
    if (!m) return;
    openModal(__('mindmap.canvasSettings'), '<div class="form-group"><label class="form-label">' + __('mindmap.canvasBgColor') + '</label><input class="form-input" id="mmBgColor" type="color" value="' + (m.canvasBgColor || '#0a0e14') + '" style="width:60px;height:36px;padding:2px;cursor:pointer;"></div>',
    function() {
        const bg = document.getElementById('mmBgColor').value;
        m.canvasBgColor = bg;
        const inner = document.getElementById('mmCanvasInner');
        if (inner) inner.style.background = bg;
        mmSaveMap();
    });
}

function mmExportImage() {
    const wrap = document.getElementById('mmCanvasWrap');
    if (!wrap) return;
    if (typeof html2canvas === 'undefined') {
        showToast(__('common.hint'), __('mindmap.exportRequireLib'), 'error');
        return;
    }
    showLoading(__('mindmap.exporting'));
    html2canvas(wrap, {
        backgroundColor: null,
        scale: 2,
        useCORS: true,
        allowTaint: false,
        logging: false
    }).then(canvas => {
        const link = document.createElement('a');
        link.download = (mmGetMap(mmActiveId)?.name || 'mindmap') + '.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
        hideLoading();
        showToast(__('common.success'), __('mindmap.exportDone'), 'success');
    }).catch(err => {
        hideLoading();
        showToast(__('mindmap.exportFail'), err.message, 'error');
    });
}

// Init style popup events
document.addEventListener('DOMContentLoaded', function() {
    document.addEventListener('click', function(e) {
        const popup = document.getElementById('mmStylePopup');
        if (popup && popup.style.display !== 'none' && !popup.contains(e.target) && !e.target.closest('.mm-conn-line') && !e.target.closest('.mm-conn-hit')) {
            mmHideStylePopup();
        }
    });
    document.querySelectorAll('.mm-style-btn[data-style]').forEach(btn => {
        btn.addEventListener('click', function() { mmSetLineStyle(this.dataset.style); });
    });
    const delBtn = document.getElementById('mmDeleteConnBtn');
    if (delBtn) delBtn.addEventListener('click', function() {
        const popup = document.getElementById('mmStylePopup');
        const connId = popup._connId;
        if (connId) mmDeleteConnection(connId);
    });
    const newBtn = document.getElementById('mmNewBtn');
    if (newBtn) newBtn.addEventListener('click', mmCreateMap);
    const backBtn = document.getElementById('mmBackBtn');
    if (backBtn) backBtn.addEventListener('click', function() { mmActiveId = null; mmCards = []; mmConnections = []; renderMindMapList(); });
    const settingsBtn = document.getElementById('mmSettingsBtn');
    if (settingsBtn) settingsBtn.addEventListener('click', mmOpenCanvasSettings);
    const exportBtn = document.getElementById('mmExportBtn');
    if (exportBtn) exportBtn.addEventListener('click', mmExportImage);
    const saveBtn = document.getElementById('mmSaveBtn');
     if (saveBtn) saveBtn.addEventListener('click', function() { mmSaveMap(); showToast(__('common.success'), __('mindmap.saved'), 'success'); });
});

// ============ 15. SETTINGS ACTIONS ============
function setTheme(theme) {
    state.settings.theme = theme;
    saveSettings();
    renderSettingsPage();
    document.getElementById('versionBadge').textContent = 'v' + APP_VERSION;
}

function setLang(lang) {
    state.settings.lang = lang;
    saveSettings();
    I18N.setLang(lang);
    renderSettingsPage();
}

function toggleSound(enabled) {
    state.settings.soundEnabled = enabled;
    saveSettings();
}

function updateSystemName() {
    const name = state.settings.systemName || APP_NAME;
    const el = document.getElementById('systemName');
    if (el) el.textContent = name;
    document.title = name;
}

function setSystemName(name) {
    state.settings.systemName = name;
    saveSettings();
    updateSystemName();
    renderSettingsPage();
}

function selectSoundFile() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'audio/wav,audio/mp3,audio/ogg,audio/mpeg,audio/webm';
    input.onchange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        if (file.size > 1048576) { showToast(__('settings.soundFileTooBig'), __('settings.soundFileTooBigHint'), 'warning'); return; }
        const reader = new FileReader();
        reader.onload = (ev) => {
            state.settings.soundFileUrl = ev.target.result;
            state.settings.soundFileName = file.name;
            saveSettings();
            renderSettingsPage();
            showToast(__('settings.soundUpdated'), __('settings.soundUpdated') + ': ' + file.name, 'success');
        };
        reader.readAsDataURL(file);
    };
    input.click();
}

function resetSoundFile() {
    state.settings.soundFileUrl = '';
    state.settings.soundFileName = '';
    saveSettings();
    renderSettingsPage();
    showToast(__('settings.soundResetDone'), __('settings.soundResetHint'), 'info');
}

function setDefaultReminder(val) {
    state.settings.defaultReminder = Math.max(0, parseInt(val) || 5);
    saveSettings();
    showToast(__('settings.reminderUpdated'), '', 'info');
}

function setEventColor(type, hex) {
    if (!state.settings.eventColors) state.settings.eventColors = { ...defaultSettings.eventColors };
    state.settings.eventColors[type] = hex;
    saveSettings();
    renderSettingsPage();
}

function setEventOpacity(val) {
    state.settings.eventOpacity = Math.max(5, Math.min(80, parseInt(val) || 20));
    saveSettings();
    renderSettingsPage();
}

async function reconnectData() {
    const ok = await pickDataDirectory();
    if (ok) {
        renderTimelineView();
        document.getElementById('versionBadge').textContent = 'v' + APP_VERSION;
    }
}

// ============ 16. RECURRING FORM HELPERS ============
function toggleRecurringFields(type) {
    document.getElementById('recurringWeeklyDays').style.display = type === 'weekly' ? '' : 'none';
    document.getElementById('recurringMonthlyFields').style.display = type === 'monthly' ? '' : 'none';
    document.getElementById('recurringEndDateRow').style.display = type !== 'none' ? '' : 'none';
}

function toggleMonthlyType(val) {
    const d = document.getElementById('monthlyDateField');
    const w = document.getElementById('monthlyWeekField');
    if (d) d.style.display = val === 'date' ? '' : 'none';
    if (w) w.style.display = val === 'weekday' ? '' : 'none';
}

// ============ 17. REMINDER SYSTEM ============
function checkEventReminders() {
    const now = new Date();
    const todayEvents = getEventsForDate(now);
    for (const evt of todayEvents) {
        if (state.remindedEvents.has(evt.id)) continue;
        if (!evt.startTime) continue;
        const mins = (evt.reminder !== undefined && evt.reminder !== null) ? evt.reminder : state.settings.defaultReminder;
        if (mins <= 0) continue;
        const start = new Date(evt.startTime);
        const remindAt = new Date(start.getTime() - mins * 60000);
        const elapsed = now - remindAt;
        if (elapsed >= 0 && elapsed < 45000) {
            showReminderNotification(evt);
            state.remindedEvents.add(evt.id);
        }
    }
}

function showReminderNotification(evt) {
    const existing = document.querySelector('.reminder-overlay');
    if (existing) existing.remove();
    const overlay = document.createElement('div');
    overlay.className = 'reminder-overlay';
    overlay.innerHTML =
        '<div class="reminder-box">' +
        '<div class="reminder-circle"><div class="reminder-circle-inner"></div></div>' +
        '<div class="reminder-title"><i class="fas fa-bell"></i> ' + __('timer.timeUp') + '</div>' +
        '<div class="reminder-text">' + escapeHtml(evt.title) + '</div>' +
        '<div class="reminder-time">' + formatTimeHM(new Date(evt.startTime)) + '</div>' +
        '<button class="btn btn-primary reminder-btn" onclick="dismissReminder()"><i class="fas fa-check"></i> ' + __('timer.gotIt') + '</button>' +
        '</div>';
    document.body.appendChild(overlay);
    if (state.settings.soundEnabled) playNotifSound();
}

function dismissReminder() {
    const overlay = document.querySelector('.reminder-overlay');
    if (overlay) {
        overlay.style.opacity = '0';
        setTimeout(() => overlay.remove(), 300);
    }
}

function testReminder() {
    const now = new Date();
    const fakeEvt = {
        id: 'test',
        title: __('misc.testReminderEvent'),
        startTime: now.toISOString()
    };
    showReminderNotification(fakeEvt);
}

// ============ 18. DATE NAVIGATION ============
function changeDate(delta) {
    const d = new Date(state.selectedDate);
    d.setDate(d.getDate() + delta);
    state.selectedDate = d;
    renderTimelineView();
}

function goToToday() {
    state.selectedDate = new Date();
    renderTimelineView();
}

function navigateToDate(date) {
    state.selectedDate = date;
    renderTimelineView();
}

function changeWeek(delta) {
    const d = new Date(state.selectedDate);
    d.setDate(d.getDate() + delta * 7);
    state.selectedDate = d;
}

function changeMonth(delta) {
    const d = new Date(state.selectedDate);
    d.setMonth(d.getMonth() + delta);
    state.selectedDate = d;
}

function setWizardMode(mode) {
    const overlay = document.getElementById('wizardOverlay');
    const card = overlay.querySelector('.wizard-card');
    if (mode === 'welcome') {
        card.querySelector('.wizard-icon').innerHTML = '<i class="fas fa-battery-full"></i>';
        const sysName = state.settings.systemName || APP_NAME;
        card.querySelector('.wizard-title').textContent = __('wizard.welcomeTitle').replace('EnergyManagement', sysName);
        card.querySelector('.wizard-subtitle').textContent = __('wizard.welcomeSubtitle');
        card.querySelector('.wizard-desc').textContent = __('wizard.welcomeDesc');
        card.querySelector('button').innerHTML = '<i class="fas fa-folder-open"></i> ' + __('wizard.selectFolder');
        card.querySelector('button').onclick = pickDataDirectory;
        card.querySelector('.wizard-hint').textContent = __('wizard.browserHint');
    } else if (mode === 'reconnect') {
        card.querySelector('.wizard-icon').innerHTML = '<i class="fas fa-plug"></i>';
        card.querySelector('.wizard-title').textContent = __('wizard.reconnectTitle');
        card.querySelector('.wizard-subtitle').textContent = __('wizard.reconnectSubtitle') + ': ' + escapeHtml(state.settings.dataDirName);
        card.querySelector('.wizard-desc').textContent = __('wizard.reconnectDesc');
        card.querySelector('button').innerHTML = '<i class="fas fa-folder-open"></i> ' + __('wizard.reconnectBtn');
        card.querySelector('button').onclick = pickDataDirectory;
        card.querySelector('.wizard-hint').innerHTML = __('wizard.reconnectHint') + ' <strong>' + escapeHtml(state.settings.dataDirName) + '</strong>';
    }
    overlay.style.display = 'flex';
}

async function promptReconnect() {
    setWizardMode('reconnect');
}

// ============ 19. INIT ============
function initEventHandlers() {
    document.getElementById('prevDayBtn').onclick = () => changeDate(-1);
    document.getElementById('nextDayBtn').onclick = () => changeDate(1);
    document.getElementById('todayBtn').onclick = goToToday;
    document.getElementById('themeToggleBtn').onclick = () => setTheme(state.settings.theme === 'dark' ? 'light' : 'dark');
    document.getElementById('helpBtn').onclick = openHelpModal;
    document.getElementById('scrollToNowBtn').onclick = () => {
        const now = new Date();
        const nowMin = now.getHours() * 60 + now.getMinutes();
        document.getElementById('timelineScroll').scrollLeft = Math.max(0, minutesToY(nowMin) - 100);
    };

    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.onclick = () => {
            switchView(btn.dataset.view);
        };
    });

    document.getElementById('timerStartBtn').onclick = startTimer;
    document.getElementById('timerPauseBtn').onclick = pauseTimer;
    document.getElementById('timerResetBtn').onclick = resetTimer;
    document.getElementById('addStandardTaskBtn').onclick = () => openStandardTaskModal(null);
    const addWtBtn = document.getElementById('addWorkTaskBtn');
    if (addWtBtn) addWtBtn.onclick = () => openWorkTaskModal(null);
    const mgrTplBtn = document.getElementById('manageTemplatesBtn');
    if (mgrTplBtn) mgrTplBtn.onclick = openTemplateManager;
    const contactsBtn = document.getElementById('contactsBtn');
    if (contactsBtn) contactsBtn.onclick = openContactManager;
    document.getElementById('prevWeekBtn').onclick = () => { changeWeek(-1); renderTimelineView(); };
    document.getElementById('nextWeekBtn').onclick = () => { changeWeek(1); renderTimelineView(); };
    document.getElementById('prevMonthBtn').onclick = () => { changeMonth(-1); renderTimelineView(); };
    document.getElementById('nextMonthBtn').onclick = () => { changeMonth(1); renderTimelineView(); };
    document.getElementById('addEventBtn').onclick = () => createEventAt(new Date().getHours(), 0);
    document.getElementById('startSetupBtn').onclick = pickDataDirectory;
    document.querySelector('#wizardOverlay .wizard-card button').onclick = pickDataDirectory;
    document.getElementById('testReminderBtn').onclick = testReminder;

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (document.getElementById('confirmModal').style.display === 'flex') return;
            if (document.getElementById('itemModal').style.display === 'flex') closeModal();
            dismissReminder();
        }
    });

    window.addEventListener('beforeunload', (e) => {
        if (state.dirty) {
            e.preventDefault();
            e.returnValue = '';
        }
    });
}

function initApp() {
    document.getElementById('versionBadge').textContent = 'v' + APP_VERSION;
    renderTimelineView();
    updateStatusBar();
    renderClock();

    state.nowInterval = setInterval(updateNowLine, 30000);
    updateNowLine();

    state.clockInterval = setInterval(renderClock, 1000);

    state.reminderInterval = setInterval(checkEventReminders, 30000);
    checkEventReminders();

    state.energyInterval = setInterval(renderEnergyBar, 10000);
    renderEnergyBar();

    updateSystemName();

    setStatus('就绪', 'info');

    setTimeout(async () => {
        const ok = await LicenseManager.check();
        if (ok) {
            setStatus(__('license.verified'), 'success');
            updateStatusBar();
        }
    }, 10000);
}

async function init() {
    if (!(await checkFSApi())) return;

    loadSettings();
    I18N.init();

    if (state.settings.dataDirName) {
        promptReconnect();
    } else {
        setWizardMode('welcome');
    }

    initEventHandlers();
}

document.addEventListener('DOMContentLoaded', init);
