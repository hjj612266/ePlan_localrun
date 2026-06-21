# EnergyManagement (SIMstation) — Agent Guide

## Tech Stack
- **Zero build**: Pure ES6+ JS (`src/script.js`, ~3580 lines) + CSS (`src/styles.css`, ~1380 lines)
- **Entry**: double-click `index.html` in Chrome/Edge 86+
- **CDN deps**: Font Awesome 6, Google Fonts (Inter + Roboto Mono), html2canvas 1.4.1 — no npm/Node
- **Storage**: File System Access API (session-bound, refresh = re-auth) + `localStorage` key `myschedul_settings`
- **UI**: zh-CN (Chinese), no tests, no CI, no package.json
- **File load order**: `licensing.js` → `script.js` (`index.html:322-323`)

## Startup Flow
- `DOMContentLoaded` → `init()` at `script.js:3888` → `checkFSApi()` → `loadSettings()` → `applySettings()` (theme, CSS vars)
- If `dataDirName` exists: `promptReconnect()` (shows reconnect wizard). If not: welcome wizard.
- `initEventHandlers()` called at end of `init()` (line 3899)
- User clicks button → `pickDataDirectory()` (line 284) → `initDataDirectory()` → `loadAllData()` → `hideLoading()` → `initApp()` (line 3858)
- **License check**: `LicenseManager.check()` called 10s after `initApp()` via `setTimeout` at line 3879
- **6 views** in `#view-switcher`: timeline (default), stats, workflow, notes, mindmap (导图), settings
- **7 runtime data files** in user-chosen dir: `schedule.json`, `standardTasks.json`, `workflowTemplates.json`, `workTasks.json`, `contacts.json`, `notes.json`, `mindmaps.json` — defined in `DATA_FILES` at `script.js:26`
- `data/` contains stale sample files — **NOT used** by the app. Runtime data is in the user-chosen directory. Extra stale files: `communications.json`, `training.json`, `tasks.json` (not in `DATA_FILES`).
- `data/index.json` updated on every save via `updateIndex()` at `script.js:393`

## Key Gotchas
- **HTML badge**: `index.html:43` has `<span id="versionBadge">v0.7.0</span>` but `initApp()` at `script.js:3859` overrides it with `v` + `APP_VERSION`. Only the JS constant matters.
- **Version**: `APP_VERSION = '1.0.0'` at `script.js:7`. Track changes in `docs/VERSION.md`.
- **Debounced writes**: CRUD ops batch-write via 1.5s debounce (`scheduleSave`/`flushSaves`/`saveNow`). Never write directly to file handles.
- **Type→key mapping**: `event`→`schedule`, others: `type + 's'` (e.g. `standardTask`→`standardTasks`)
- **FS API**: Always `queryPermission`/`requestPermission` before writes; handle `AbortError` silently
- **Modal**: `openModal(title, bodyHtml, onSave)` — save button is cloned each time (avoids stale listeners)
- **XSS**: Always use `escapeHtml()` in template literals
- **Bezier obstacle avoidance** for mindmap connections: detailed spec in `GGlines-skill.md`

## Licensing System (`src/licensing.js`)
- **Online activation** at `LICENSE_SERVER = 'https://ny2237xr1297.vicp.fun/api'` (postMessage API at `/activate`, `/verify`)
- **Product**: `PRODUCT_ID = 'P001'`, stored to `localStorage` key `anki_license_P001`
- **Fingerprint**: browser fingerprint (CPU, GPU, screen, canvas, audio, WebGL, timezone) → SHA-256
- **Flow**: On load → `showOverlay()` blocks UI → user enters key → `/activate` → success → `location.reload()`
- **Re-verification**: On subsequent loads → `/verify` with cached key+fingerprint; fail = clear + re-block
- Custom SHA-256 polyfill (fallback when `crypto.subtle` unavailable)

## Event Model
- **Types** (4): `work`/`body`/`growth`/`free` — CSS vars `--ev-color-{type}-rgb`
- **Duration in minutes** (no `endTime` in new events; legacy `endTime` handled by `getEventDuration()`)
- **Recurring**: `{ type: 'none'|'daily'|'weekly'|'monthly', endDate }` — weekly has `daysOfWeek[0-6]`; monthly supports `date` (monthDate 1-31) or `weekday` (monthWeek 1-5, monthDay 0-6) mode
- **Icons**: categories `work/travel/fitness/food/study/coding` via `getIconPickerHTML()` / `selectIcon()`
- `schedule.json` may have legacy `type` values like `"reminder"` — handle gracefully
- **Timeline height**: `HOUR_HEIGHT = 80` px per hour

## Energy Bar
- Starts at 1000. Rates per 60min: work=-100, growth=-80, body=+100, free=+20. Updates every 10s.

## Timings (setInterval)
| Interval | Purpose | Function |
|----------|---------|----------|
| 1s       | Clock + Timer | `renderClock()` + `updateTimerDisplay()` |
| 10s      | Energy bar | `renderEnergyBar()` |
| 30s      | Now-line + Reminders | `updateNowLine()` + `checkEventReminders()` (45s window) |

## Standard Tasks (Recurring Templates)
- IDs: `STD-001`, `STD-002`, ... saved to `standardTasks.json`
- On save: `generateStandardTaskEvents()` removes future generated events, recreates from today→endDate (max 6 months if no endDate)
- Generated events carry `standardTaskId` link, `reminder: 0`, `recurring: none`
- Deleting a standard task sync-removes linked schedule events

## Workflow Management
- **Hierarchy**: Work Task (WT-001...) → Workflow (from template) → Subtask (3 levels)
- **Inline editing**: table cells are direct `<input>`/`<select>`/`contenteditable` — no modal. `saveCell()` handles persistence.
- **5 seed templates** at `script.js:73`: Client Acquisition, Opportunity Development, Internal Approval, Contract Signing, Delivery & Payment — auto-loaded if `workflowTemplates.json` is empty
- **AI email button**: calls DeepSeek API with workflow-level memory (`state.aiMemory[key]`)
- **Contacts** (`contacts.json`): managed via 联系人 button in workflow view header; subtask `who` field uses `<datalist>` autocomplete

## MindMap
- **Data file**: `mindmaps.json` — array of maps: `{ id, name, canvasBgColor, cards, connections, nextCardId, nextConnId, createdAt, updatedAt }`
- **Card model**: fixed width 220px, dynamic height
- **Connection model**: `{ id, fromCardId, fromAnchor, toCardId, toAnchor, style }` — anchors: `top|bottom|left|right`
- **Line styles**: `solid|dashed|dotted|arrow-right|arrow-left|arrow-both|none` — flow animation on arrows. Also supports `breathing` (breathing glow).
- Card drag uses offset algorithm via `.mm-card-drag` grip handle; anchor detection uses `data-card`/`data-dir` attributes; SVG `pointer-events` disabled during line drawing.
- Cards render as SVG connections on an absolutely-positioned `<svg>` overlay.

## Notes (Sticky Notes)
- `notes.json` model: `{ id, x, y, width, height, zIndex, color, content, createdAt }` — draggable via toolbar, resizable via bottom-right handle, color-pickable, contenteditable
- Cartoon style: rounded corners, thumbtack pin icon, Comic Sans / Patrick Hand font family
- **Custom notification sounds**: Settings can load a custom `.wav`/`.mp3`/`.ogg` file (≤1MB) stored as `data:` URL in settings.

## Reference Docs
- `docs/corelogic.md` — LocalNexus architecture reference (FS API patterns, data schema, UI patterns, CRUD)
- `docs/VERSION.md` — full version history v0.1.0 → v1.0.0
- `docs/LAYOUT-SYSTEM.md` — page skeleton layout reference (top-bar, status-bar, view-switcher)
- `docs/DUAL-THEME-SYSTEM.md` — dark/light theme CSS variable reference (`.btn` variants, color tokens)
- `docs/SPACES-LAYOUT.md` — NexusGrid spaces panel layout (stretch goal, not yet wired in)
- `GGlines-skill.md` — mindmap bezier curve/connection system spec
