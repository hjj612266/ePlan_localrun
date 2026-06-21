const PRODUCT_ID = 'P001';
const LICENSE_SERVER = 'https://ny2237xr1297.vicp.fun/api';
const LICENSE_STORAGE_KEY = 'anki_license_P001';
const LICENSE_FP_CACHE = 'anki_fp_cache';

let _fingerprint = null;
let _licenseKey = null;
let _status = 'pending';

async function sha256(str) {
    if (typeof crypto !== 'undefined' && crypto.subtle && crypto.subtle.digest) {
        try {
            const buf = new TextEncoder().encode(str);
            const hash = await crypto.subtle.digest('SHA-256', buf);
            return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
        } catch {}
    }
    let h = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    const K = [0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2];
    function rrot(n, b) { return (n >>> b) | (n << (32 - b)); }
    function toBytes(s) { const b = []; for (let i = 0; i < s.length; i++) { let c = s.charCodeAt(i); if (c < 0x80) { b.push(c); } else if (c < 0x800) { b.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f)); } else if (c < 0xd800 || c >= 0xe000) { b.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f)); } else { i++; c = 0x10000 + (((c & 0x3ff) << 10) | (s.charCodeAt(i) & 0x3ff)); b.push(0xf0 | (c >> 18), 0x80 | ((c >> 12) & 0x3f), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f)); } } return b; }
    let m = toBytes(str);
    const bitLen = m.length * 8;
    m.push(0x80);
    while ((m.length * 8) % 512 !== 448) m.push(0);
    for (let i = 0; i < 8; i++) m.push((bitLen >>> (56 - i * 8)) & 0xff);
    for (let i = 0; i < m.length; i += 64) {
        const w = new Array(64);
        for (let t = 0; t < 16; t++) w[t] = (m[i + t * 4] << 24) | (m[i + t * 4 + 1] << 16) | (m[i + t * 4 + 2] << 8) | m[i + t * 4 + 3];
        for (let t = 16; t < 64; t++) {
            const s0 = rrot(w[t - 15], 7) ^ rrot(w[t - 15], 18) ^ (w[t - 15] >>> 3);
            const s1 = rrot(w[t - 2], 17) ^ rrot(w[t - 2], 19) ^ (w[t - 2] >>> 10);
            w[t] = (w[t - 16] + s0 + w[t - 7] + s1) >>> 0;
        }
        let a = h[0], b = h[1], c = h[2], d = h[3], e = h[4], f = h[5], g = h[6], hh = h[7];
        for (let t = 0; t < 64; t++) {
            const S1 = rrot(e, 6) ^ rrot(e, 11) ^ rrot(e, 25);
            const ch = (e & f) ^ ((~e) & g);
            const temp1 = (hh + S1 + ch + K[t] + w[t]) >>> 0;
            const S0 = rrot(a, 2) ^ rrot(a, 13) ^ rrot(a, 22);
            const maj = (a & b) ^ (a & c) ^ (b & c);
            const temp2 = (S0 + maj) >>> 0;
            hh = g; g = f; f = e; e = (d + temp1) >>> 0; d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
        }
        h[0] = (h[0] + a) >>> 0; h[1] = (h[1] + b) >>> 0; h[2] = (h[2] + c) >>> 0; h[3] = (h[3] + d) >>> 0;
        h[4] = (h[4] + e) >>> 0; h[5] = (h[5] + f) >>> 0; h[6] = (h[6] + g) >>> 0; h[7] = (h[7] + hh) >>> 0;
    }
    return h.map(v => (v >>> 0).toString(16).padStart(8, '0')).join('');
}

async function collectFingerprint() {
    const items = [];
    items.push({ label: 'CPU', raw: 'cpu:' + (navigator.hardwareConcurrency || '0') });
    try {
        const c = document.createElement('canvas');
        const gl = c.getContext('webgl') || c.getContext('experimental-webgl');
        if (gl) {
            items.push({ label: 'GPU', raw: 'gpu:' + gl.getParameter(gl.RENDERER) + '|' + gl.getParameter(gl.VENDOR) });
        } else { items.push({ label: 'GPU', raw: 'gpu:na' }); }
    } catch { items.push({ label: 'GPU', raw: 'gpu:na' }); }
    items.push({ label: '屏幕', raw: 'screen:' + screen.width + 'x' + screen.height + 'x' + (screen.colorDepth || 24) });
    let os = 'unknown'; const ua = navigator.userAgent;
    if (ua.includes('Windows NT 10')) os = 'win10+';
    else if (ua.includes('Windows NT 6')) os = 'win7_8';
    else if (ua.includes('Mac OS X')) os = 'macos';
    else if (ua.includes('Linux')) os = 'linux';
    items.push({ label: 'OS', raw: 'os:' + os });
    items.push({ label: '浏览器', raw: 'browser:' + ua + '|plat:' + (navigator.platform || '') + '|langs:' + ((navigator.languages || []).join(',')) });
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    items.push({ label: '时区', raw: 'tz:' + tz + '|off:' + (-new Date().getTimezoneOffset()) + '|lang:' + navigator.language });
    try {
        const cv = document.createElement('canvas'); cv.width = 256; cv.height = 128;
        const ctx = cv.getContext('2d'); ctx.textBaseline = 'top'; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 256, 128);
        ctx.fillStyle = '#000'; ctx.font = '14px Arial'; ctx.fillText('P001_Fingerprint@EnergyManagement', 2, 2);
        ctx.fillStyle = '#4bcfa0'; ctx.font = '16px Georgia'; ctx.fillText('ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', 10, 40);
        ctx.fillRect(130, 70, 60, 30); ctx.beginPath(); ctx.arc(80, 100, 20, 0, Math.PI * 2);
        ctx.fillStyle = '#ff6666'; ctx.fill();
        const d = cv.toDataURL(); items.push({ label: 'Canvas', raw: 'canvas:' + d.length + '|' + (d.length % 997).toString(16) });
    } catch { items.push({ label: 'Canvas', raw: 'canvas:na' }); }
    try {
        const actx = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, 44100, 44100);
        const osc = actx.createOscillator(); osc.type = 'sawtooth'; osc.frequency.value = 1000;
        const gain = actx.createGain(); gain.gain.value = 0.1; osc.connect(gain); gain.connect(actx.destination);
        osc.start(0); const buf = await actx.startRendering();
        const hash = Array.from(buf.getChannelData(0).slice(0, 100)).map(v => v > 0 ? '1' : '0').join('').slice(0, 32);
        items.push({ label: 'Audio', raw: 'audio:' + hash });
    } catch { items.push({ label: 'Audio', raw: 'audio:na' }); }
    const rawStr = items.map(i => i.raw).join('||');
    return await sha256(rawStr);
}

async function getFingerprint() {
    if (_fingerprint) return _fingerprint;
    try {
        const cached = sessionStorage.getItem(LICENSE_FP_CACHE);
        if (cached) { _fingerprint = cached; return cached; }
    } catch {}
    _fingerprint = await collectFingerprint();
    try { sessionStorage.setItem(LICENSE_FP_CACHE, _fingerprint); } catch {}
    return _fingerprint;
}

function loadLicense() {
    try {
        const raw = localStorage.getItem(LICENSE_STORAGE_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch { return null; }
}

function saveLicense(key, fp) {
    localStorage.setItem(LICENSE_STORAGE_KEY, JSON.stringify({
        product_id: PRODUCT_ID, license_key: key, fingerprint: fp, activated_at: new Date().toISOString()
    }));
}

function clearLicense() {
    localStorage.removeItem(LICENSE_STORAGE_KEY);
}

async function apiCall(endpoint, body) {
    try {
        const r = await fetch(LICENSE_SERVER + endpoint, {
            method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
        });
        return await r.json();
    } catch (e) {
        return { success: false, error: __('license.cannotConnect') + ': ' + e.message };
    }
}

async function check() {
    if (_status === 'authorized') return true;
    const fp = await getFingerprint();
    const saved = loadLicense();
    if (saved) {
        const cleanKey = saved.license_key.replace(/-/g, '');
        const result = await apiCall('/verify', { license_key: cleanKey, fingerprint: fp });
        if (result.valid) {
            _status = 'authorized'; _licenseKey = saved.license_key;
            return true;
        }
        clearLicense();
    }
    _status = 'unauthorized';
    showOverlay();
    showActivationForm();
    return false;
}

function showOverlay() {
    const el = document.getElementById('licenseOverlay');
    if (el) el.style.display = 'flex';
}

function hideOverlay() {
    const el = document.getElementById('licenseOverlay');
    if (el) el.style.display = 'none';
}

function showActivationForm(errorMsg) {
    document.getElementById('licenseLoading').style.display = 'none';
    document.getElementById('licenseActivation').style.display = 'block';
    const err = document.getElementById('licenseError');
    if (errorMsg) {
        err.textContent = errorMsg; err.style.display = 'block';
    } else {
        err.style.display = 'none';
    }
    const trialBtn = document.getElementById('licenseTrialBtn');
    if (trialBtn) trialBtn.style.display = '';
}

function handleTrial() {
    hideOverlay();
    _status = 'trial';
}

async function handleActivate() {
    const input = document.getElementById('licenseKeyInput');
    const btn = document.getElementById('licenseActivateBtn');
    const err = document.getElementById('licenseError');
    const key = input.value.trim();
    if (!key) {
        err.textContent = __('license.placeholder'); err.style.display = 'block'; return;
    }
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ' + __('license.activating');
    err.style.display = 'none';
    try {
        const fp = await getFingerprint();
        const result = await apiCall('/activate', {
            license_key: key.replace(/-/g, ''), fingerprint: fp,
            machine_name: navigator.platform || '', os_info: navigator.userAgent.slice(0, 200)
        });
        if (result && result.success) {
            saveLicense(key.replace(/-/g, ''), fp);
            location.reload();
        } else {
            err.textContent = (result && result.error) || __('license.activateFail');
            err.style.display = 'block'; btn.disabled = false;
            btn.innerHTML = '<i class="fas fa-check-circle"></i> ' + __('license.activateBtn');
        }
    } catch (e) {
        err.textContent = __('license.activateError') + ': ' + e.message;
        err.style.display = 'block'; btn.disabled = false;
        btn.innerHTML = '<i class="fas fa-check-circle"></i> ' + __('license.activateBtn');
    }
}

window.LicenseManager = {
    get status() { return _status; },
    get licenseKey() { return _licenseKey; },
    check,
    activate: handleActivate,
    trial: handleTrial,
};

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('licenseActivateBtn').addEventListener('click', handleActivate);
    const trialBtn = document.getElementById('licenseTrialBtn');
    if (trialBtn) trialBtn.addEventListener('click', handleTrial);
    document.getElementById('licenseKeyInput').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleActivate();
    });
    document.getElementById('licenseKeyInput').addEventListener('input', (e) => {
        let val = e.target.value.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
        let formatted = '';
        for (let i = 0; i < val.length; i++) {
            if (i > 0 && i % 5 === 0) formatted += '-';
            formatted += val[i];
        }
        e.target.value = formatted;
    });
});
