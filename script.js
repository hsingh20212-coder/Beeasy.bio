// Beeasy.bio v18 — Zero-Permission Phone Quick-Add + 8-Source Streaming Auto-Detect + Instant Stop Scan Animation
const SUPABASE_URL = 'https://mewtjfwjrwahtxmvzyxg.supabase.co';
const SUPABASE_KEY = 'sb_publishable_vDtGKMf4y52Twng9Qqm_5Q_yc6orzd6';
const LIVE_PUBLIC_ORIGIN = 'https://be-easy-bio.deepnavsingh63.workers.dev';
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storage: window.localStorage }
});

// ============================================================
// 1. GLASS SHATTER ANIMATION
// ============================================================
function injectGlassShatterStyles() {
  if (document.getElementById('be-glass-shatter-styles')) return;
  const s = document.createElement('style');
  s.id = 'be-glass-shatter-styles';
  s.textContent = `
    #glassShatterOverlay{position:fixed;inset:0;z-index:99999;pointer-events:none;overflow:hidden;perspective:1100px}
    .gs-flash{position:absolute;inset:0;background:radial-gradient(circle at 50% 50%,rgba(255,255,255,.92) 0%,rgba(167,139,250,.45) 35%,rgba(5,7,18,0) 75%);opacity:0;animation:gsFlashAnim 500ms cubic-bezier(.22,1,.36,1) forwards}
    @keyframes gsFlashAnim{0%{opacity:0;transform:scale(.35)}22%{opacity:.95;transform:scale(1.08)}100%{opacity:0;transform:scale(1.45)}}
    .gs-cracks{position:absolute;inset:0;width:100%;height:100%;opacity:0;filter:drop-shadow(0 0 10px rgba(255,255,255,.9));animation:gsCracksAnim 460ms ease-out forwards}
    @keyframes gsCracksAnim{0%{opacity:0;transform:scale(.92)}18%{opacity:1;transform:scale(1)}65%{opacity:.85;transform:scale(1.02)}100%{opacity:0;transform:scale(1.06)}}
    .gs-shard{position:absolute;inset:0;background:linear-gradient(135deg,rgba(255,255,255,.42),rgba(139,92,246,.30) 48%,rgba(56,189,248,.24));box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.55);will-change:transform,opacity;transform-origin:center}
    .gs-label{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);padding:10px 20px;border-radius:999px;background:rgba(10,14,28,.75);border:1px solid rgba(255,255,255,.25);backdrop-filter:blur(14px);color:#F8FAFC;font-family:'Outfit',sans-serif;font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;box-shadow:0 16px 40px rgba(0,0,0,.45);animation:gsLabelAnim 720ms cubic-bezier(.22,1,.36,1) forwards}
    @keyframes gsLabelAnim{0%{opacity:0;transform:translate(-50%,-40%) scale(.85)}25%{opacity:1;transform:translate(-50%,-50%) scale(1)}78%{opacity:1;transform:translate(-50%,-50%) scale(1.02)}100%{opacity:0;transform:translate(-50%,-62%) scale(1.08)}}
  `;
  document.head.appendChild(s);
}

function playGlassShatterAnimation(options) {
  const opts = options || {};
  const duration = opts.duration || 520;
  return new Promise(function (resolve) {
    if (!document.body) return resolve();
    injectGlassShatterStyles();
    const old = document.getElementById('glassShatterOverlay');
    if (old) old.remove();

    const overlay = document.createElement('div');
    overlay.id = 'glassShatterOverlay';
    const flash = document.createElement('div');
    flash.className = 'gs-flash';
    overlay.appendChild(flash);

    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('class', 'gs-cracks');
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('preserveAspectRatio', 'none');
    [
      'M50,50 L12,0', 'M50,50 L48,0', 'M50,50 L86,0', 'M50,50 L100,26', 'M50,50 L100,64',
      'M50,50 L90,100', 'M50,50 L54,100', 'M50,50 L16,100', 'M50,50 L0,74', 'M50,50 L0,30',
      'M32,26 L48,18 L68,24 L76,42 L72,66 L52,78 L28,70 L22,46 Z'
    ].forEach(function (d) {
      const p = document.createElementNS(svgNS, 'path');
      p.setAttribute('d', d);
      p.setAttribute('fill', 'none');
      p.setAttribute('stroke', 'rgba(255,255,255,0.88)');
      p.setAttribute('stroke-width', '0.35');
      svg.appendChild(p);
    });
    overlay.appendChild(svg);

    [
      '0% 0%, 30% 0%, 34% 25%, 0% 30%', '30% 0%, 66% 0%, 60% 25%, 34% 25%', '66% 0%, 100% 0%, 100% 30%, 60% 25%',
      '0% 30%, 34% 25%, 50% 50%, 0% 58%', '34% 25%, 60% 25%, 50% 50%', '60% 25%, 100% 30%, 100% 58%, 50% 50%',
      '0% 58%, 50% 50%, 32% 76%, 0% 80%', '50% 50%, 68% 74%, 32% 76%', '50% 50%, 100% 58%, 100% 82%, 68% 74%',
      '0% 80%, 32% 76%, 24% 100%, 0% 100%', '32% 76%, 68% 74%, 74% 100%, 24% 100%', '68% 74%, 100% 82%, 100% 100%, 74% 100%'
    ].forEach(function (poly, idx) {
      const shard = document.createElement('div');
      shard.className = 'gs-shard';
      shard.style.clipPath = 'polygon(' + poly + ')';
      shard.style.webkitClipPath = 'polygon(' + poly + ')';
      const pts = poly.split(',').map(function (pair) {
        const n = pair.trim().split(/\s+/).map(function (v) { return parseFloat(v) || 0; });
        return { x: n[0], y: n[1] };
      });
      const cx = pts.reduce(function (a, p) { return a + p.x; }, 0) / pts.length;
      const cy = pts.reduce(function (a, p) { return a + p.y; }, 0) / pts.length;
      const dx = (cx - 50) * (10 + (idx % 4) * 2.5);
      const dy = (cy - 50) * (9 + (idx % 3) * 2.2) + 170;
      const rotZ = (cx - 50) * 0.9 + (idx % 2 === 0 ? 18 : -18);
      const delay = 60 + (idx % 5) * 18;
      shard.style.transition = 'transform ' + (duration - delay) + 'ms cubic-bezier(0.16,1,0.3,1) ' + delay + 'ms, opacity ' + Math.round((duration - delay) * 0.85) + 'ms ease-in ' + (delay + 80) + 'ms';
      overlay.appendChild(shard);
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          shard.style.transform = 'translate3d(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px,150px) rotateX(' + ((cy - 50) * 1.1).toFixed(1) + 'deg) rotateY(' + ((cx - 50) * -1.1).toFixed(1) + 'deg) rotateZ(' + rotZ.toFixed(1) + 'deg) scale(0.82)';
          shard.style.opacity = '0';
        });
      });
    });

    if (opts.label) {
      const label = document.createElement('div');
      label.className = 'gs-label';
      label.textContent = opts.label;
      overlay.appendChild(label);
    }
    document.body.appendChild(overlay);
    setTimeout(function () { overlay.remove(); resolve(); }, duration + 110);
  });
}

// ============================================================
// 2. AUTO-LOGIN REDIRECT & UTILITIES
// ============================================================
(function autoOpenDashboardIfLoggedIn() {
  const path = (window.location.pathname || '/').toLowerCase();
  const isLogin = path === '/' || path.endsWith('/index.html') || path.endsWith('/login.html');
  if (!isLogin || new URLSearchParams(window.location.search).get('home') === '1') return;
  sb.auth.getSession().then(function (res) {
    if (res && res.data && res.data.session && res.data.session.user) {
      const ov = document.getElementById('authCheckOverlay');
      if (ov) { ov.classList.remove('hidden'); ov.classList.add('flex'); }
      try { sessionStorage.setItem('be_easy_shatter_enter', '1'); } catch (e) {}
      window.location.replace('editor.html');
    }
  });
})();

let currentUser = null;
let currentProfile = null;
let currentLinks = [];
let currentProducts = [];
let draggedLinkId = null;

function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  const el = document.getElementById('toastMsg');
  if (el) el.textContent = msg;
  t.classList.remove('hidden');
  t.classList.add('flex');
  clearTimeout(window.__toastT);
  window.__toastT = setTimeout(function () { t.classList.add('hidden'); t.classList.remove('flex'); }, 2600);
}

function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(function () { showToast('Link copied!'); });
  } else {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast('Link copied!');
  }
}

function escapeHtml(str) {
  return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function sanitizeHandle(raw) {
  return String(raw || '').toLowerCase().trim().replace(/[^a-z0-9._-]/g, '').replace(/^[._-]+|[._-]+$/g, '').slice(0, 30);
}

function normalizeUrl(raw) {
  let u = String(raw || '').trim();
  if (!u) return '';
  if (u.startsWith('mailto:') || u.startsWith('tel:')) return u;
  const urlMatch = u.match(/https?:\/\/[^\s<>"']+|[a-z0-9-]+\.[a-z]{2,}(?:\/[^\s<>"']*)?/i);
  if (urlMatch && urlMatch[0]) {
    u = urlMatch[0].replace(/[),.;]+$/, '');
  }
  return /^https?:\/\//i.test(u) ? u : 'https://' + u;
}

function getPublicProfileUrl(handle) {
  const clean = sanitizeHandle(handle);
  return window.location.origin + window.location.pathname.replace(/[^/]*$/, '') + 'bio.html?u=' + encodeURIComponent(clean);
}

function getMobileScanUrl(handle) {
  const clean = sanitizeHandle(handle);
  const host = (window.location.hostname || '').toLowerCase();
  if (host === '127.0.0.1' || host === 'localhost' || host === '') {
    return LIVE_PUBLIC_ORIGIN + '/bio.html?u=' + encodeURIComponent(clean);
  }
  return getPublicProfileUrl(clean);
}

function getDefaultAvatar(name) {
  return 'https://ui-avatars.com/api/?name=' + encodeURIComponent(name || 'Creator') + '&background=8B5CF6&color=ffffff&size=256&bold=true';
}

function getSocialsObj(profile) {
  return profile && profile.socials && typeof profile.socials === 'object' ? profile.socials : {};
}

const NATURE_THEMES = ['forest', 'sakura', 'alpine', 'ocean', 'sunset', 'sage', 'lavender', 'autumn', 'desert', 'mist', 'beach', 'woodland'];
const PREMIUM_THEMES = ['clay-craft', 'anime-tokyo', 'kawaii-sky', 'kawaii-cat', 'rose-glam', 'celestial-butterfly', 'supercar-night', 'drift-neon', 'cyber-tech'];
const ALL_THEMES = NATURE_THEMES.concat(PREMIUM_THEMES);
const THEME_LABELS = {
  forest: 'Emerald Pine',
  sakura: 'Cherry Blossom',
  alpine: 'Starlit Alpine',
  ocean: 'Coastal Tide',
  sunset: 'Golden Dusk',
  sage: 'Sunlit Woods',
  lavender: 'Lavender Dusk',
  autumn: 'Autumn Maple',
  desert: 'Golden Valley',
  mist: 'Misty Peaks',
  beach: 'Tropical Shore',
  woodland: 'Deep Rainforest',
  'clay-craft': '3D Clay Craft',
  'anime-tokyo': 'Neon Anime Night',
  'kawaii-sky': 'Dreamy Anime Sky',
  'kawaii-cat': 'Kawaii Cozy Cat',
  'rose-glam': 'Rose Gold Glam',
  'celestial-butterfly': 'Cosmic Butterfly',
  'supercar-night': 'Midnight Supercar',
  'drift-neon': 'Tokyo Drift Neon',
  'cyber-tech': 'Cyber Tech Lab'
};
const ANIMATION_MODES = ['default', 'aurora-flow', 'floating-particles', 'sakura-fall', 'rain-glass', 'interactive-glow', 'gentle-gradient'];
const BTN_SURFACES = ['glass', 'solid', 'outline'];
const BG_EFFECTS = ['balanced', 'soft-blur', 'vivid', 'minimal'];
const DASH_AMBIENCES = ['clay3d', 'dusk', 'pine', 'alpine', 'ocean', 'sakura', 'lavender', 'autumn', 'mist', 'anime-tokyo', 'kawaii-sky', 'supercar-night', 'cyber-tech'];
let appearanceDraft = null;

function resolveNatureTheme(rawTheme) {
  return ALL_THEMES.includes(rawTheme) ? rawTheme : 'forest';
}

function getStyleConfig(profile) {
  const st = getSocialsObj(profile)._style || {};
  return {
    theme: resolveNatureTheme(profile && profile.theme),
    accent: st.accent || '#8B5CF6',
    btnStyle: st.btnStyle || 'pill',
    btnSurface: BTN_SURFACES.includes(st.btnSurface) ? st.btnSurface : 'glass',
    font: st.font || 'serif',
    animation: ANIMATION_MODES.includes(st.animation) ? st.animation : 'default',
    animationsEnabled: st.animationsEnabled !== false,
    bgEffect: BG_EFFECTS.includes(st.bgEffect) ? st.bgEffect : 'balanced'
  };
}

function getLinkImagesMap(profile) {
  const m = getSocialsObj(profile)._linkImages;
  return m && typeof m === 'object' ? m : {};
}

function getProductImagesMap(profile) {
  const m = getSocialsObj(profile)._productImages;
  return m && typeof m === 'object' ? m : {};
}

function getGalleryList(profile) {
  const g = getSocialsObj(profile)._gallery;
  return Array.isArray(g) ? g.filter(Boolean).slice(0, 4) : [];
}

function compressImageFile(file, maxSize, quality) {
  return new Promise(function (resolve, reject) {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = function (ev) {
      const img = new Image();
      img.onerror = reject;
      img.onload = function () {
        let w = img.width, h = img.height, lim = maxSize || 720;
        if (w > h && w > lim) { h = Math.round((h * lim) / w); w = lim; }
        else if (h >= w && h > lim) { w = Math.round((w * lim) / h); h = lim; }
        const c = document.createElement('canvas');
        c.width = w; c.height = h;
        c.getContext('2d').drawImage(img, 0, 0, w, h);
        resolve(c.toDataURL('image/jpeg', quality || 0.78));
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
}

// ============================================================
// 3. GOOGLE LOGIN
// ============================================================
async function signInWithGoogle() {
  try { sessionStorage.setItem('be_easy_shatter_enter', '1'); } catch (e) {}
  const btn = document.getElementById('googleLoginBtn');
  if (btn) { btn.disabled = true; btn.style.opacity = '0.75'; }
  await playGlassShatterAnimation({ label: 'Signing in...', duration: 480 });
  const redirectTo = window.location.origin + window.location.pathname.replace(/[^/]*$/, '') + 'editor.html';
  const { error } = await sb.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: redirectTo, queryParams: { access_type: 'offline', prompt: 'select_account' } }
  });
  if (error) showToast('Google login error: ' + error.message);
}
window.signInWithGoogle = signInWithGoogle;

function bindLoginButtons() {
  ['#googleLoginBtn', '#googleSignInBtn', '.google-login-btn', '[data-google-login]'].forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (btn) {
      if (btn.dataset.beBound === '1') return;
      btn.dataset.beBound = '1';
      btn.addEventListener('click', function (e) { e.preventDefault(); signInWithGoogle(); });
    });
  });
}

// ============================================================
// 4. SMART LINK AUTO-DETECTION
// ============================================================
function extractYouTubeId(urlStr) {
  try {
    const u = new URL(urlStr);
    const host = u.hostname.replace(/^www\./, '').toLowerCase();
    if (host === 'youtu.be') return u.pathname.replace(/^\//, '').split('/')[0] || '';
    if (host.includes('youtube.com')) {
      if (u.searchParams.get('v')) return u.searchParams.get('v');
      const m = u.pathname.match(/\/(shorts|embed|live)\/([a-zA-Z0-9_-]{6,})/);
      if (m) return m[2];
    }
  } catch (e) {}
  return '';
}

function getDomainSubtitle(rawUrl) {
  try { return new URL(normalizeUrl(rawUrl)).hostname.replace(/^www\./, ''); } catch (e) { return ''; }
}

function getSiteBrand(rawUrl) {
  const domain = getDomainSubtitle(rawUrl);
  if (!domain) return { name: 'Website', domain: '', favicon: '' };
  const map = {
    'youtu.be': 'YouTube', 'youtube.com': 'YouTube', 'm.youtube.com': 'YouTube',
    'instagram.com': 'Instagram', 'tiktok.com': 'TikTok', 'spotify.com': 'Spotify',
    'open.spotify.com': 'Spotify', 'twitter.com': 'X', 'x.com': 'X',
    'linkedin.com': 'LinkedIn', 'wa.me': 'WhatsApp', 'whatsapp.com': 'WhatsApp',
    'amazon.in': 'Amazon', 'amazon.com': 'Amazon', 'amzn.to': 'Amazon', 'amzn.in': 'Amazon', 'amzn.eu': 'Amazon',
    'flipkart.com': 'Flipkart', 'gumroad.com': 'Gumroad', 'github.com': 'GitHub',
    'notion.so': 'Notion', 'substack.com': 'Substack', 'medium.com': 'Medium',
    't.me': 'Telegram', 'pinterest.com': 'Pinterest', 'pin.it': 'Pinterest', 'behance.net': 'Behance'
  };
  let name = map[domain];
  if (!name) {
    const base = domain.split('.')[0] || 'Website';
    name = base.charAt(0).toUpperCase() + base.slice(1);
  }
  return { name: name, domain: domain, favicon: 'https://www.google.com/s2/favicons?domain=' + encodeURIComponent(domain) + '&sz=64' };
}

function detectPlatformMeta(rawUrl) {
  const urlStr = normalizeUrl(rawUrl);
  if (!urlStr) return null;
  let host = '', pathname = '';
  try {
    const u = new URL(urlStr);
    host = u.hostname.replace(/^www\./, '').toLowerCase();
    pathname = u.pathname || '';
  } catch (e) { return null; }

  const brand = getSiteBrand(urlStr);
  let icon = 'globe', suggestedTitle = brand.name, thumbnail = '';
  const ytId = extractYouTubeId(urlStr);
  if (host.includes('youtube.com') || host === 'youtu.be') {
    icon = 'youtube';
    suggestedTitle = ytId ? 'Watch on YouTube' : 'YouTube Channel';
    if (ytId) thumbnail = 'https://img.youtube.com/vi/' + ytId + '/hqdefault.jpg';
  } else if (host.includes('instagram.com')) {
    icon = 'instagram';
    const seg = pathname.split('/').filter(Boolean)[0];
    suggestedTitle = seg && !['p', 'reel', 'reels', 'stories'].includes(seg) ? 'Instagram (@' + seg + ')' : 'Watch on Instagram';
  } else if (host.includes('tiktok.com') || host.includes('spotify.com') || host.includes('soundcloud.com')) {
    icon = 'music';
    suggestedTitle = host.includes('tiktok') ? 'Follow on TikTok' : 'Listen on ' + brand.name;
  } else if (/amazon\.|amzn\.|flipkart\.|shopify\.|etsy\.|gumroad\./.test(host)) {
    icon = 'shopping-bag';
    suggestedTitle = 'Shop on ' + brand.name;
  } else if (/substack\.|beehiiv\.|notion\.|medium\./.test(host)) {
    icon = 'book-open';
    suggestedTitle = 'Read on ' + brand.name;
  } else if (/linkedin\.|cal\.com|calendly\.|upwork\.|fiverr\./.test(host)) {
    icon = 'briefcase';
    suggestedTitle = 'Work With Me on ' + brand.name;
  } else if (urlStr.startsWith('mailto:') || host.includes('wa.me') || host.includes('whatsapp.com')) {
    icon = 'mail';
    suggestedTitle = urlStr.startsWith('mailto:') ? 'Email Me' : 'Chat on WhatsApp';
  }
  return { url: urlStr, platform: brand.name, icon: icon, suggestedTitle: suggestedTitle, thumbnail: thumbnail };
}

let smartDetectSeq = 0;
async function runSmartLinkAutoDetect(rawUrl) {
  const meta = detectPlatformMeta(rawUrl);
  if (!meta) return;
  const titleEl = document.getElementById('newTitle');
  const iconEl = document.getElementById('newIcon');
  const imgEl = document.getElementById('newLinkImageUrl');
  if (!titleEl || !iconEl) return;

  const mySeq = ++smartDetectSeq;
  iconEl.value = meta.icon;
  if (!titleEl.value.trim()) titleEl.value = meta.suggestedTitle;
  if (meta.thumbnail && imgEl && !imgEl.value.trim()) imgEl.value = meta.thumbnail;
  showToast('Detected ' + meta.platform + ' — fetching details...');

  try {
    const resp = await fetch('https://api.microlink.io/?url=' + encodeURIComponent(meta.url));
    if (!resp.ok) return;
    const json = await resp.json();
    if (mySeq !== smartDetectSeq || !json || !json.data) return;
    const d = json.data;
    if (d.title && (!titleEl.value.trim() || titleEl.value.trim() === meta.suggestedTitle)) {
      const clean = String(d.title).replace(/\s*[-|•]\s*(YouTube|Instagram|TikTok)$/i, '').trim();
      if (clean) titleEl.value = clean.slice(0, 72);
    }
    const ogImg = (d.image && d.image.url) || (d.logo && d.logo.url) || '';
    if (ogImg && imgEl && !imgEl.value.trim()) imgEl.value = ogImg;
    showToast('Smart-detected ' + meta.platform + '!');
  } catch (e) {}
}

let smartProdSeq = 0;
let lastProdAutoUrl = '';

function setProdDetectStatus(msg, tone) {
  const el = document.getElementById('prodDetectStatus');
  if (!el) return;
  el.textContent = msg || '';
  el.className = 'text-[11px] mt-1.5 font-medium ' + (
    tone === 'ok' ? 'text-emerald-400' :
    tone === 'warn' ? 'text-amber-300' :
    'text-sky-300'
  );
}

function updateProdImagePreview(url) {
  const wrap = document.getElementById('prodImgPreviewWrap');
  const img = document.getElementById('prodImgPreviewEl');
  if (!wrap || !img) return;
  const clean = normalizeProductImageUrl(url);
  if (clean) {
    img.referrerPolicy = 'no-referrer';
    img.src = clean;
    wrap.classList.remove('hidden');
  } else {
    img.src = '';
    wrap.classList.add('hidden');
  }
}

function injectProductScanStyles() {
  if (document.getElementById('be-prod-scan-styles')) return;
  const st = document.createElement('style');
  st.id = 'be-prod-scan-styles';
  st.textContent = `
    @keyframes beScanBeam{0%{transform:translateX(-100%)}100%{transform:translateX(260%)}}
    @keyframes beScanSpin{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}
    @keyframes beFieldPulse{0%,100%{box-shadow:0 0 0 1px rgba(56,189,248,.28),0 0 16px rgba(139,92,246,.14)}50%{box-shadow:0 0 0 1.5px rgba(56,189,248,.75),0 0 22px rgba(139,92,246,.32)}}
    .be-scan-bar{position:relative;overflow:hidden;border-radius:12px;padding:9px 12px;margin-top:8px;background:linear-gradient(135deg,rgba(56,189,248,.13),rgba(139,92,246,.14));border:1px solid rgba(125,211,252,.32);display:flex;align-items:center;gap:10px}
    .be-scan-bar.hidden{display:none!important}
    .be-scan-track{position:absolute;left:0;right:0;bottom:0;height:2.5px;background:rgba(255,255,255,.08);overflow:hidden}
    .be-scan-beam{width:42%;height:100%;border-radius:999px;background:linear-gradient(90deg,transparent,#38BDF8,#A78BFA,#34D399,transparent);animation:beScanBeam 1.25s cubic-bezier(.4,0,.2,1) infinite}
    .be-scan-spinner{width:15px;height:15px;border-radius:999px;border:2px solid rgba(125,211,252,.25);border-top-color:#38BDF8;border-right-color:#A78BFA;animation:beScanSpin .75s linear infinite;flex-shrink:0}
    .be-field-scanning{animation:beFieldPulse 1.2s ease-in-out infinite!important}
  `;
  document.head.appendChild(st);
}

let prodScanStepTimer = null;
function setProdScanningState(active, storeName) {
  injectProductScanStyles();
  const bar = document.getElementById('prodScanAnimBar');
  const txt = document.getElementById('prodScanAnimText');
  const btn = document.getElementById('prodAutoDetectBtn');
  const fields = ['prodTitle', 'prodPriceInr', 'prodPriceUsd', 'prodImageUrl'];
  clearInterval(prodScanStepTimer);

  fields.forEach(function (id) {
    const el = document.getElementById(id);
    if (el) el.classList.toggle('be-field-scanning', !!active);
  });

  if (btn) {
    btn.disabled = !!active;
    btn.innerHTML = active
      ? '<span class="inline-flex items-center gap-1.5"><span class="be-scan-spinner" style="width:11px;height:11px;border-width:1.8px"></span>Scanning...</span>'
      : '✨ Auto-Fill';
  }

  if (!bar || !txt) return;
  if (!active) {
    bar.classList.add('hidden');
    bar.style.display = 'none';
    return;
  }

  const label = storeName && storeName !== 'Website' ? storeName : 'store';
  const steps = [
    'Scanning ' + label + ' product page...',
    'Detecting title, price & HD photo...',
    'Finalizing product details...'
  ];
  let idx = 0;
  txt.textContent = steps[0];
  bar.classList.remove('hidden');
  bar.style.display = 'flex';
  prodScanStepTimer = setInterval(function () {
    idx = (idx + 1) % steps.length;
    if (txt) txt.textContent = steps[idx];
  }, 1350);
}

function injectProductSmartUI() {
  injectProductScanStyles();
  const urlEl = document.getElementById('prodUrl');
  if (!urlEl || document.getElementById('prodAutoDetectBtn')) return;
  const row = document.createElement('div');
  row.className = 'flex items-center justify-between gap-2 mt-1.5';
  row.innerHTML =
    '<span id="prodDetectStatus" class="text-[11px] text-sky-300/80">Paste any product link to auto-fill title, photo & price</span>' +
    '<button id="prodAutoDetectBtn" type="button" class="px-2.5 py-1 rounded-lg bg-sky-400/20 hover:bg-sky-400/30 border border-sky-300/30 text-sky-200 text-[11px] font-semibold whitespace-nowrap transition shrink-0">✨ Auto-Fill</button>';
  urlEl.parentNode.appendChild(row);

  const scanBar = document.createElement('div');
  scanBar.id = 'prodScanAnimBar';
  scanBar.className = 'be-scan-bar hidden';
  scanBar.innerHTML =
    '<span class="be-scan-spinner"></span>' +
    '<span id="prodScanAnimText" class="text-[11.5px] font-semibold text-sky-100 truncate">Scanning product page...</span>' +
    '<div class="be-scan-track"><div class="be-scan-beam"></div></div>';
  urlEl.parentNode.appendChild(scanBar);

  const imgUrlEl = document.getElementById('prodImageUrl');
  if (imgUrlEl && !document.getElementById('prodImgPreviewWrap')) {
    const prev = document.createElement('div');
    prev.id = 'prodImgPreviewWrap';
    prev.className = 'hidden mt-2 flex items-center gap-2.5 p-2 rounded-xl bg-white/5 border border-white/10';
    prev.innerHTML = '<img id="prodImgPreviewEl" src="" alt="Preview" referrerpolicy="no-referrer" class="w-12 h-12 rounded-lg object-cover border border-white/15 shrink-0" /><span class="text-[11px] text-emerald-300 font-medium">Product photo ready!</span>';
    imgUrlEl.parentNode.appendChild(prev);
  }

  const btn = document.getElementById('prodAutoDetectBtn');
  if (btn) {
    btn.addEventListener('click', function () {
      const val = urlEl.value.trim();
      if (!val) return showToast('Paste a product link first');
      runSmartProductAutoDetect(val, true);
    });
  }
}

function extractTitleFromProductUrl(urlStr) {
  try {
    const u = new URL(urlStr);
    const segs = u.pathname.split('/').filter(Boolean);
    const skip = new Set(['dp', 'gp', 'aw', 'product', 'products', 'p', 'item', 'items', 'buy', 'shop', 'l', 's', 'b', 'ref', 'itm', 'd']);
    let best = '';
    for (let i = 0; i < segs.length; i++) {
      const s = decodeURIComponent(segs[i]).replace(/\.html?$/i, '');
      const low = s.toLowerCase();
      if (skip.has(low) || (/^[a-z0-9]{8,14}$/i.test(s) && !s.includes('-'))) continue;
      if (s.includes('-') && s.length > best.length) best = s;
    }
    if (!best) return '';
    return best
      .replace(/[-_]+/g, ' ')
      .replace(/\b\w/g, function (c) { return c.toUpperCase(); })
      .trim()
      .slice(0, 76);
  } catch (e) {
    return '';
  }
}

function fetchWithTimeout(url, opts, timeoutMs) {
  const ms = timeoutMs || 6500;
  const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (e) {} }, ms) : null;
  const cfg = Object.assign({}, opts || {});
  if (ctrl) cfg.signal = ctrl.signal;
  return fetch(url, cfg).finally(function () {
    if (timer) clearTimeout(timer);
  });
}

function parsePriceFromText(text) {
  const s = String(text || '');
  const out = { inr: '', usd: '' };
  const inrMatch = s.match(/(?:₹|Rs\.?|INR)\s*([0-9][0-9,]*(?:\.[0-9]{1,2})?)/i);
  if (inrMatch) {
    const num = Math.round(parseFloat(inrMatch[1].replace(/,/g, '')));
    if (!isNaN(num) && num > 0 && num < 10000000) out.inr = String(num);
  }
  const usdMatch = s.match(/(?:US\$|\$|USD|€|EUR|£|GBP)\s*([0-9][0-9,]*(?:\.[0-9]{1,2})?)/i);
  if (usdMatch) {
    const num = parseFloat(usdMatch[1].replace(/,/g, ''));
    if (!isNaN(num) && num > 0 && num < 100000) out.usd = String(num);
  }
  return out;
}

const BAD_PROD_TITLE_RE = /(server busy|robot check|are you a robot|sorry!?\s*something went wrong|something went wrong|access denied|just a moment|attention required|service unavailable|page not found|continue shopping|security check|verify you are human|captcha|too many requests|403 forbidden|404 not found|500 internal|502 bad gateway|503 service|please wait|checking your browser|enable javascript|blocked|pardon our interruption|request blocked)/i;
const BARE_PROD_SITE_RE = /^(amazon\.in|amazon\.com|amazon\.co\.uk|amazon\.eu|amazon\.de|amazon|amzn|flipkart\.com|flipkart|myntra|meesho|ajio|nykaa|gumroad|etsy|shopify|ebay|walmart|target|aliexpress|error|loading|home)$/i;

function normalizeProductImageUrl(url) {
  let u = String(url || '').trim();
  if (!u) return '';
  if (u.startsWith('//')) u = 'https:' + u;
  u = u
    .replace(/\{@width\}|%7B@width%7D/gi, '600')
    .replace(/\{@height\}|%7B@height%7D/gi, '600')
    .replace(/\{@quality\}|%7B@quality%7D/gi, '80')
    .replace(/\/image\/(?:128|180|200|312)\/(?:128|180|200|312)\//i, '/image/600/600/');
  return u;
}

function isValidProductImageUrl(url) {
  const u = normalizeProductImageUrl(url);
  if (!/^https?:\/\//i.test(u)) return false;
  if (/\.svg(\?|$)/i.test(u)) return false;
  if (/(sprite|icon|logo|favicon|badge|prime|rating|star|arrow|banner|pixel|1x1|blank|transparent|avatar|flag|captcha|sorry|dog|nav-logo|play-button|\/G\/01\/|\/G\/31\/|\/G\/02\/|grey-pixel|flipkart-logo|fk-p-linchpin|\/www\/linchpin|\/promos\/|flixcart\.com\/www\/)/i.test(u)) {
    return false;
  }
  return true;
}

function cleanProductTitle(rawTitle) {
  const cleaned = String(rawTitle || '')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\.?[a-z0-9_-]+\s*\{[^}]*\}/gi, ' ')
    .replace(/^\s*\.[a-z0-9_-]+\s*\{[^};]*;?\s*/i, ' ')
    .replace(/\s*[-|:•—]\s*(Amazon\.in|Amazon\.com|Amazon\.co\.uk|Amazon|Flipkart\.com|Flipkart|Myntra|Meesho|Ajio|Nykaa|Gumroad|Etsy|Shopify|eBay|Walmart|Target|AliExpress|Topmate|Cosmofeed|Buy Online.*|Online Shopping.*)$/gi, '')
    .replace(/^Buy\s+/i, '')
    .replace(/\s+Online at Best Price.*$/i, '')
    .replace(/\s+at Amazon\.(in|com|co\.uk).*$/i, '')
    .trim();
  if (!cleaned || cleaned.length < 3 || BAD_PROD_TITLE_RE.test(cleaned) || BARE_PROD_SITE_RE.test(cleaned)) {
    return '';
  }
  return cleaned.slice(0, 86);
}

function extractProductFromHtml(html, sourceUrl) {
  const res = { title: '', description: '', image: '', inr: '', usd: '' };
  if (!html || typeof html !== 'string') return res;
  try {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const getMeta = function (sel) {
      const m = doc.querySelector(sel);
      return m ? (m.getAttribute('content') || '').trim() : '';
    };
    const isIndiaSite = /\.in\b|flipkart|myntra|meesho|nykaa|ajio/i.test(String(sourceUrl || ''));

    const ldScripts = doc.querySelectorAll('script[type="application/ld+json"]');
    ldScripts.forEach(function (sc) {
      try {
        const parsed = JSON.parse(sc.textContent || '');
        const list = Array.isArray(parsed) ? parsed : (parsed['@graph'] ? parsed['@graph'] : [parsed]);
        list.forEach(function (item) {
          if (!item || typeof item !== 'object') return;
          const t = String(item['@type'] || '').toLowerCase();
          if (t.includes('product') || item.offers) {
            if (!res.title && item.name) res.title = String(item.name);
            if (!res.description && item.description) res.description = String(item.description);
            if (!res.image && item.image) {
              if (typeof item.image === 'string') res.image = item.image;
              else if (Array.isArray(item.image) && item.image[0]) res.image = typeof item.image[0] === 'string' ? item.image[0] : (item.image[0].url || '');
              else if (item.image.url) res.image = item.image.url;
            }
            const off = Array.isArray(item.offers) ? item.offers[0] : item.offers;
            if (off && typeof off === 'object') {
              const pVal = off.price || off.lowPrice;
              const cur = String(off.priceCurrency || '').toUpperCase();
              if (pVal != null && String(pVal).trim() !== '') {
                const n = parseFloat(String(pVal).replace(/,/g, ''));
                if (!isNaN(n) && n > 0) {
                  if (cur === 'INR' && !res.inr) res.inr = String(Math.round(n));
                  else if ((cur === 'USD' || cur === 'EUR' || cur === 'GBP') && !res.usd) res.usd = String(n);
                  else if (!cur) {
                    if (isIndiaSite && !res.inr) res.inr = String(Math.round(n));
                    else if (!isIndiaSite && !res.usd) res.usd = String(n);
                  }
                }
              }
            }
          }
        });
      } catch (e) {}
    });

    if (!res.title) res.title = getMeta('meta[property="og:title"]') || getMeta('meta[name="twitter:title"]') || (doc.title || '');
    if (!res.description) res.description = getMeta('meta[property="og:description"]') || getMeta('meta[name="description"]');
    if (!res.image) res.image = getMeta('meta[property="og:image:secure_url"]') || getMeta('meta[property="og:image"]') || getMeta('meta[name="twitter:image"]') || getMeta('meta[itemprop="image"]');

    const metaPrice = getMeta('meta[property="product:price:amount"]') || getMeta('meta[property="og:price:amount"]') || getMeta('meta[itemprop="price"]');
    const metaCur = (getMeta('meta[property="product:price:currency"]') || getMeta('meta[property="og:price:currency"]') || getMeta('meta[itemprop="priceCurrency"]')).toUpperCase();
    if (metaPrice) {
      const n = parseFloat(metaPrice.replace(/,/g, ''));
      if (!isNaN(n) && n > 0) {
        if (metaCur === 'INR' && !res.inr) res.inr = String(Math.round(n));
        else if (!res.usd && (metaCur === 'USD' || metaCur === 'EUR' || metaCur === 'GBP' || !isIndiaSite)) res.usd = String(n);
        else if (!res.inr) res.inr = String(Math.round(n));
      }
    }

    if (!res.image) {
      const mainImg = doc.querySelector('#landingImage, #imgBlkFront, img[itemprop="image"], .product-featured-img, .woocommerce-product-gallery__image img');
      if (mainImg) res.image = mainImg.getAttribute('data-old-hires') || mainImg.getAttribute('data-large_image') || mainImg.getAttribute('src') || '';
    }
    if (!res.image) {
      res.image = pickBestProductImageFromText(html);
    }
    if (!res.inr && !res.usd) {
      const pEl = doc.querySelector('.a-price-whole, ._30jeq3, .Nx9bqj, [itemprop="price"], .woocommerce-Price-amount, .price-item--sale, .price-item--regular, .product-price, [data-product-price]');
      if (pEl) {
        const rawP = (pEl.getAttribute('content') || pEl.textContent || '').trim();
        const pr = parsePriceFromText(rawP);
        if (pr.inr) res.inr = pr.inr;
        else if (pr.usd) res.usd = pr.usd;
        else {
          const n = parseFloat(rawP.replace(/[^0-9.]/g, ''));
          if (!isNaN(n) && n > 0 && n < 10000000) {
            if (isIndiaSite) res.inr = String(Math.round(n));
            else res.usd = String(n);
          }
        }
      }
    }
  } catch (e) {}
  return res;
}

function pickBestProductImageFromText(text) {
  const s = String(text || '');
  const urls = [];
  const mdRe = /!\[[^\]]*\]\((https?:\/\/[^)\s"']+)\)/gi;
  let m;
  while ((m = mdRe.exec(s)) !== null) urls.push(m[1]);
  const rawRe = /(https?:\/\/(?:m\.media-amazon\.com\/images\/I\/|images-[a-z]+\.ssl-images-amazon\.com\/images\/I\/|rukminim[0-9]*\.flixcart\.com\/image\/|assets\.myntassets\.com\/|images\.meesho\.com\/images\/products\/|assets\.ajio\.com\/|images-static\.nykaa\.com\/|cdn\.shopify\.com\/s\/files\/|public-files\.gumroad\.com\/|i\.etsystatic\.com\/|i\.ebayimg\.com\/|i5\.walmartimages\.com\/|ae01\.alicdn\.com\/|static\.nike\.com\/)[^\s"'()<>\\]+\.(?:jpg|jpeg|png|webp)[^\s"'()<>\\]*)/gi;
  while ((m = rawRe.exec(s)) !== null) urls.push(m[1].replace(/\\u002F/g, '/'));

  const priorityRe = /m\.media-amazon\.com\/images\/I\/|ssl-images-amazon\.com\/images\/I\/|rukminim[0-9]*\.flixcart\.com\/image\/|assets\.myntassets\.com\/|images\.meesho\.com\/images\/products\/|assets\.ajio\.com\/|images-static\.nykaa\.com\/|cdn\.shopify\.com|gumroad\.com|etsystatic\.com|ebayimg\.com|walmartimages\.com|alicdn\.com|static\.nike\.com/i;
  const cleanList = urls.filter(isValidProductImageUrl);
  const prio = cleanList.find(function (u) { return priorityRe.test(u); });
  return normalizeProductImageUrl(prio || cleanList[0] || '');
}

function parseJinaReaderText(text) {
  const out = { title: '', description: '', image: '', inr: '', usd: '', finalUrl: '' };
  if (!text || typeof text !== 'string') return out;
  const tMatch = text.match(/^Title:\s*(.+)$/m);
  if (tMatch && tMatch[1]) out.title = cleanProductTitle(tMatch[1].trim());
  const uMatch = text.match(/^URL Source:\s*(https?:\/\/\S+)$/m);
  if (uMatch && uMatch[1]) out.finalUrl = uMatch[1].trim();

  const bodyIdx = text.indexOf('Markdown Content:');
  const body = bodyIdx >= 0 ? text.slice(bodyIdx + 17) : text;
  out.image = pickBestProductImageFromText(body);

  const headSlice = body.slice(0, 4500);
  const pr = parsePriceFromText((tMatch ? tMatch[1] : '') + ' ' + headSlice);
  out.inr = pr.inr;
  out.usd = pr.usd;

  if (!out.title && out.finalUrl) {
    out.title = extractTitleFromProductUrl(out.finalUrl);
  }

  const lines = body.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(function (l) {
    return l.length >= 24 && l.length <= 180 &&
      !/^(?:!\[|\[|#|\*|http|Skip to|Sign in|Hello|Deliver|Returns|Cart|Search|Menu|Cookie|Privacy)/i.test(l);
  });
  if (lines[0] && !BAD_PROD_TITLE_RE.test(lines[0])) {
    out.description = lines[0].replace(/\*\*|__|`/g, '').trim().slice(0, 118);
  }
  return out;
}

async function runSmartProductAutoDetect(rawUrl, forceOverwrite) {
  const rawStr = String(rawUrl || '').trim();
  const sharePre = parseAppShareText(rawStr);
  const urlStr = sharePre.url || normalizeUrl(rawStr);
  if (!urlStr || !/^https?:\/\//i.test(urlStr)) return;

  const prodUrlInput = document.getElementById('prodUrl');
  if (prodUrlInput && prodUrlInput.value.trim() !== urlStr) {
    prodUrlInput.value = urlStr;
  }
  if (!forceOverwrite && urlStr === lastProdAutoUrl) return;
  lastProdAutoUrl = urlStr;

  const titleEl = document.getElementById('prodTitle');
  const descEl = document.getElementById('prodDesc');
  const inrEl = document.getElementById('prodPriceInr');
  const usdEl = document.getElementById('prodPriceUsd');
  const imgEl = document.getElementById('prodImageUrl');
  if (!titleEl) return;

  const mySeq = ++smartProdSeq;
  const brand = getSiteBrand(urlStr);
  const slugTitle = extractTitleFromProductUrl(urlStr);

  if (titleEl.value && BAD_PROD_TITLE_RE.test(titleEl.value)) {
    titleEl.value = '';
  }

  const existingTitle = (!forceOverwrite && titleEl.value.trim() && !BAD_PROD_TITLE_RE.test(titleEl.value)) ? titleEl.value.trim() : '';
  const existingInr = (!forceOverwrite && inrEl && inrEl.value.trim()) ? inrEl.value.trim() : '';
  const existingUsd = (!forceOverwrite && usdEl && usdEl.value.trim()) ? usdEl.value.trim() : '';
  const existingImg = (!forceOverwrite && imgEl && imgEl.value.trim() && isValidProductImageUrl(imgEl.value)) ? imgEl.value.trim() : '';

  const merged = {
    title: sharePre.title || existingTitle || '',
    description: '',
    image: existingImg || '',
    inr: sharePre.inr || existingInr || '',
    usd: sharePre.usd || existingUsd || '',
    finalUrl: urlStr
  };

  if (sharePre.title && (forceOverwrite || !titleEl.value.trim())) {
    titleEl.value = sharePre.title;
  } else if (slugTitle && (forceOverwrite || !titleEl.value.trim())) {
    titleEl.value = slugTitle;
  }
  if (sharePre.inr && inrEl && (forceOverwrite || !inrEl.value.trim())) {
    inrEl.value = sharePre.inr;
  }
  if (sharePre.usd && usdEl && (forceOverwrite || !usdEl.value.trim())) {
    usdEl.value = sharePre.usd;
  }

  setProdScanningState(true, brand.name);
  setProdDetectStatus('Scanning store for title, photo & price...', 'info');

  const apiBase = (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost' || window.location.hostname === '')
    ? LIVE_PUBLIC_ORIGIN
    : window.location.origin;

  let finished = false;
  let safetyTimer = null;

  function applyLiveFields() {
    if (mySeq !== smartProdSeq) return;
    const curTitleIsJunk = !titleEl.value.trim() || titleEl.value.trim() === slugTitle || BAD_PROD_TITLE_RE.test(titleEl.value);
    if (merged.title && (forceOverwrite || curTitleIsJunk)) {
      titleEl.value = merged.title;
      titleEl.classList.remove('be-field-scanning');
    }
    if (descEl && merged.description && (forceOverwrite || !descEl.value.trim())) {
      descEl.value = String(merged.description).replace(/\s+/g, ' ').trim().slice(0, 118);
    }
    if (imgEl && merged.image && (forceOverwrite || !imgEl.value.trim())) {
      imgEl.value = merged.image;
      imgEl.classList.remove('be-field-scanning');
      updateProdImagePreview(merged.image);
    }
    if (inrEl && merged.inr && (forceOverwrite || !inrEl.value.trim())) {
      inrEl.value = merged.inr;
      inrEl.classList.remove('be-field-scanning');
    }
    if (usdEl && merged.usd && (forceOverwrite || !usdEl.value.trim())) {
      usdEl.value = merged.usd;
      usdEl.classList.remove('be-field-scanning');
    }
  }

  function finishScan() {
    if (finished || mySeq !== smartProdSeq) return;
    finished = true;
    if (safetyTimer) clearTimeout(safetyTimer);

    if (!merged.title) merged.title = slugTitle || extractTitleFromProductUrl(merged.finalUrl) || '';
    applyLiveFields();

    // Immediately stop scanning animation as soon as fields are filled
    setProdScanningState(false);

    const found = [];
    if (merged.title) found.push('Title');
    if (merged.image) found.push('Photo');
    if (merged.inr || merged.usd) found.push('Price');

    if (found.length > 0) {
      const msg = 'Auto-filled ' + found.join(', ') + '!';
      setProdDetectStatus('✓ ' + msg + (!merged.image ? ' (Tap 📸 Pick Photo if needed)' : ''), 'ok');
      showToast(msg);
    } else {
      setProdDetectStatus('Store protected — add details manually or tap 📸 Pick Photo.', 'warn');
      showToast('Store protected — add details or pick photo');
    }
  }

  function ingestSource(r) {
    if (!r || finished || mySeq !== smartProdSeq) return;
    let changed = false;
    if (!merged.title && r.title) { merged.title = r.title; changed = true; }
    if (!merged.description && r.description) { merged.description = r.description; changed = true; }
    if (!merged.image && r.image && isValidProductImageUrl(r.image)) {
      merged.image = normalizeProductImageUrl(r.image);
      changed = true;
    }
    if (!merged.inr && r.inr) { merged.inr = r.inr; changed = true; }
    if (!merged.usd && r.usd) { merged.usd = r.usd; changed = true; }
    if (r.finalUrl && r.finalUrl.length > merged.finalUrl.length) {
      merged.finalUrl = r.finalUrl;
      const expSlug = extractTitleFromProductUrl(r.finalUrl);
      if (!merged.title && expSlug) { merged.title = expSlug; changed = true; }
    }
    if (changed) {
      applyLiveFields();
      const soFar = [];
      if (merged.title) soFar.push('Title');
      if (merged.image) soFar.push('Photo');
      if (merged.inr || merged.usd) soFar.push('Price');
      // As soon as Title + Photo + Price are all filled, stop animation IMMEDIATELY!
      if (merged.title && merged.image && (merged.inr || merged.usd)) {
        finishScan();
      } else if (soFar.length > 0) {
        setProdDetectStatus('✓ Found ' + soFar.join(', ') + ' — checking remaining...', 'info');
      }
    }
  }

  function buildSourcePromises(targetUrl) {
    const jobs = [];

    // 1. Beeasy Worker /api/scrape
    jobs.push(
      fetchWithTimeout(apiBase + '/api/scrape?url=' + encodeURIComponent(targetUrl), {}, 6500)
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) {
          if (!j || !j.data) return null;
          const d = j.data;
          return {
            title: cleanProductTitle(d.title || ''),
            description: (d.description && !BAD_PROD_TITLE_RE.test(d.description)) ? String(d.description).replace(/\s+/g, ' ').trim() : '',
            image: isValidProductImageUrl(d.image) ? normalizeProductImageUrl(d.image) : '',
            inr: d.inr || '',
            usd: d.usd || '',
            finalUrl: d.finalUrl || ''
          };
        })
        .catch(function () { return null; })
    );

    // 2. Dub.co Metatags (fast OG title + image)
    jobs.push(
      fetchWithTimeout('https://api.dub.co/metatags?url=' + encodeURIComponent(targetUrl), {}, 5500)
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) {
          if (!d) return null;
          const t = cleanProductTitle(d.title || '');
          const desc = (d.description && !BAD_PROD_TITLE_RE.test(d.description)) ? String(d.description).replace(/\s+/g, ' ').trim() : '';
          const img = isValidProductImageUrl(d.image) ? normalizeProductImageUrl(d.image) : '';
          const pr = parsePriceFromText((d.title || '') + ' ' + desc);
          return { title: t, description: desc, image: img, inr: pr.inr, usd: pr.usd, finalUrl: '' };
        })
        .catch(function () { return null; })
    );

    // 3. Microlink API
    jobs.push(
      fetchWithTimeout('https://api.microlink.io/?url=' + encodeURIComponent(targetUrl), {}, 6000)
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) {
          if (!j || !j.data) return null;
          const d = j.data;
          const t = cleanProductTitle(d.title || '');
          const desc = (d.description && !BAD_PROD_TITLE_RE.test(d.description)) ? String(d.description).replace(/\s+/g, ' ').trim() : '';
          const rawImg = (d.image && d.image.url) || '';
          const img = isValidProductImageUrl(rawImg) ? normalizeProductImageUrl(rawImg) : '';
          const pr = parsePriceFromText((d.title || '') + ' ' + desc);
          return { title: t, description: desc, image: img, inr: pr.inr, usd: pr.usd, finalUrl: d.url || '' };
        })
        .catch(function () { return null; })
    );

    // 4. JsonLink Extractor
    jobs.push(
      fetchWithTimeout('https://jsonlink.io/api/extract?url=' + encodeURIComponent(targetUrl), {}, 6000)
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) {
          if (!d) return null;
          const t = cleanProductTitle(d.title || '');
          const desc = (d.description && !BAD_PROD_TITLE_RE.test(d.description)) ? String(d.description).replace(/\s+/g, ' ').trim() : '';
          const rawImg = (Array.isArray(d.images) && d.images[0]) ? d.images[0] : '';
          const img = isValidProductImageUrl(rawImg) ? normalizeProductImageUrl(rawImg) : '';
          const pr = parsePriceFromText((d.title || '') + ' ' + desc);
          return { title: t, description: desc, image: img, inr: pr.inr, usd: pr.usd, finalUrl: d.url || '' };
        })
        .catch(function () { return null; })
    );

    // 5. Jina Reader (headless rendered markdown — catches JS prices & images)
    jobs.push(
      fetchWithTimeout('https://r.jina.ai/' + targetUrl, {}, 6500)
        .then(function (r) { return r.ok ? r.text() : ''; })
        .then(function (txt) {
          if (!txt || txt.length < 40) return null;
          const p = parseJinaReaderText(txt);
          p.title = cleanProductTitle(p.title);
          p.image = isValidProductImageUrl(p.image) ? normalizeProductImageUrl(p.image) : '';
          return p;
        })
        .catch(function () { return null; })
    );

    // 6. AllOrigins CORS HTML proxy
    jobs.push(
      fetchWithTimeout('https://api.allorigins.win/get?url=' + encodeURIComponent(targetUrl), {}, 6500)
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) {
          if (!j || !j.contents) return null;
          const ex = extractProductFromHtml(j.contents, targetUrl);
          ex.title = cleanProductTitle(ex.title);
          ex.image = isValidProductImageUrl(ex.image) ? normalizeProductImageUrl(ex.image) : '';
          if (!ex.inr && !ex.usd) {
            const pr = parsePriceFromText(ex.title + ' ' + ex.description);
            ex.inr = pr.inr;
            ex.usd = pr.usd;
          }
          return ex;
        })
        .catch(function () { return null; })
    );

    // 7. CorsProxy.io HTML proxy (separate IP pool)
    jobs.push(
      fetchWithTimeout('https://corsproxy.io/?url=' + encodeURIComponent(targetUrl), {}, 6000)
        .then(function (r) { return r.ok ? r.text() : ''; })
        .then(function (html) {
          if (!html || html.length < 100) return null;
          const ex = extractProductFromHtml(html, targetUrl);
          ex.title = cleanProductTitle(ex.title);
          ex.image = isValidProductImageUrl(ex.image) ? normalizeProductImageUrl(ex.image) : '';
          if (!ex.inr && !ex.usd) {
            const pr = parsePriceFromText(ex.title + ' ' + ex.description);
            ex.inr = pr.inr;
            ex.usd = pr.usd;
          }
          return ex;
        })
        .catch(function () { return null; })
    );

    // 8. CodeTabs CORS HTML proxy (3rd IP pool)
    jobs.push(
      fetchWithTimeout('https://api.codetabs.com/v1/proxy?quest=' + encodeURIComponent(targetUrl), {}, 6000)
        .then(function (r) { return r.ok ? r.text() : ''; })
        .then(function (html) {
          if (!html || html.length < 100) return null;
          const ex = extractProductFromHtml(html, targetUrl);
          ex.title = cleanProductTitle(ex.title);
          ex.image = isValidProductImageUrl(ex.image) ? normalizeProductImageUrl(ex.image) : '';
          if (!ex.inr && !ex.usd) {
            const pr = parsePriceFromText(ex.title + ' ' + ex.description);
            ex.inr = pr.inr;
            ex.usd = pr.usd;
          }
          return ex;
        })
        .catch(function () { return null; })
    );

    // 9. Shopify Public Product JSON API (works on tens of thousands of global stores!)
    try {
      const uObj = new URL(targetUrl);
      const shopifyM = uObj.pathname.match(/\/products\/([^/?#]+)/i);
      if (shopifyM && shopifyM[1]) {
        const jsonEndpoint = uObj.origin + '/products/' + shopifyM[1] + '.json';
        jobs.push(
          fetchWithTimeout('https://api.allorigins.win/raw?url=' + encodeURIComponent(jsonEndpoint), {}, 5500)
            .then(function (r) { return r.ok ? r.json() : null; })
            .then(function (j) {
              const p = j && j.product;
              if (!p) return null;
              const img = (p.image && p.image.src) || (Array.isArray(p.images) && p.images[0] && p.images[0].src) || '';
              const price = (Array.isArray(p.variants) && p.variants[0] && p.variants[0].price) || '';
              const isIn = /\.in$/i.test(uObj.hostname);
              return {
                title: cleanProductTitle(p.title || ''),
                description: String(p.body_html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 118),
                image: isValidProductImageUrl(img) ? normalizeProductImageUrl(img) : '',
                inr: isIn && price ? String(Math.round(parseFloat(price))) : '',
                usd: !isIn && price ? String(parseFloat(price)) : '',
                finalUrl: targetUrl
              };
            })
            .catch(function () { return null; })
        );
      }
    } catch (e) {}

    // 10. Amazon Mobile /gp/aw/d/ASIN lightweight endpoint (bypasses many desktop walls)
    try {
      const uObj = new URL(targetUrl);
      if (/amazon\./i.test(uObj.hostname)) {
        const am = uObj.pathname.match(/\/(?:dp|gp\/product|gp\/aw\/d)\/([A-Z0-9]{10})/i);
        if (am && am[1]) {
          const mobUrl = uObj.origin + '/gp/aw/d/' + am[1].toUpperCase();
          jobs.push(
            fetchWithTimeout('https://api.dub.co/metatags?url=' + encodeURIComponent(mobUrl), {}, 5500)
              .then(function (r) { return r.ok ? r.json() : null; })
              .then(function (d) {
                if (!d) return null;
                const t = cleanProductTitle(d.title || '');
                const desc = (d.description && !BAD_PROD_TITLE_RE.test(d.description)) ? String(d.description).replace(/\s+/g, ' ').trim() : '';
                const img = isValidProductImageUrl(d.image) ? normalizeProductImageUrl(d.image) : '';
                const pr = parsePriceFromText((d.title || '') + ' ' + desc);
                return { title: t, description: desc, image: img, inr: pr.inr, usd: pr.usd, finalUrl: '' };
              })
              .catch(function () { return null; })
          );
          jobs.push(
            fetchWithTimeout('https://r.jina.ai/' + mobUrl, {}, 6500)
              .then(function (r) { return r.ok ? r.text() : ''; })
              .then(function (txt) {
                if (!txt || txt.length < 40) return null;
                const p = parseJinaReaderText(txt);
                p.title = cleanProductTitle(p.title);
                p.image = isValidProductImageUrl(p.image) ? normalizeProductImageUrl(p.image) : '';
                return p;
              })
              .catch(function () { return null; })
          );
        }
      }
    } catch (e) {}

    // 11. NoEmbed universal oEmbed fallback (creator stores, media & digital products)
    jobs.push(
      fetchWithTimeout('https://noembed.com/embed?url=' + encodeURIComponent(targetUrl), {}, 4500)
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) {
          if (!d || d.error) return null;
          const t = cleanProductTitle(d.title || '');
          const img = isValidProductImageUrl(d.thumbnail_url) ? normalizeProductImageUrl(d.thumbnail_url) : '';
          const pr = parsePriceFromText(d.title || '');
          return { title: t, description: '', image: img, inr: pr.inr, usd: pr.usd, finalUrl: '' };
        })
        .catch(function () { return null; })
    );

    return jobs;
  }

  // Hard 7.5s cap so animation NEVER gets stuck spinning
  safetyTimer = setTimeout(function () {
    finishScan();
  }, 7500);

  const jobs = buildSourcePromises(urlStr);
  let remaining = jobs.length;
  jobs.forEach(function (p) {
    p.then(function (res) {
      ingestSource(res);
    }).finally(function () {
      remaining--;
      if (remaining <= 0) {
        // If a short link expanded and we still miss photo/price, run one quick pass on expanded URL
        if (!finished && merged.finalUrl && merged.finalUrl !== urlStr && (!merged.image || (!merged.inr && !merged.usd))) {
          const jobs2 = buildSourcePromises(merged.finalUrl);
          let rem2 = jobs2.length;
          jobs2.forEach(function (p2) {
            p2.then(function (r2) { ingestSource(r2); }).finally(function () {
              rem2--;
              if (rem2 <= 0) finishScan();
            });
          });
        } else {
          finishScan();
        }
      }
    });
  });
}

// ============================================================
// 4B. 1-CLICK CHROME "ADD TO BEEASY" BOOKMARKLET GRABBER
// ============================================================
function buildBeeasyBookmarkletHref() {
  const editorUrl = (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost' || window.location.hostname === '')
    ? (window.location.origin + window.location.pathname)
    : (LIVE_PUBLIC_ORIGIN + '/editor.html');

  const code = `(function(){try{
    var d=document,u=location.href,t='',img='',inr='',usd='',desc='';
    var q=function(s){var e=d.querySelector(s);return e?(e.textContent||'').replace(/\\s+/g,' ').trim():'';};
    var gm=function(s){var e=d.querySelector(s);return e?(e.getAttribute('content')||'').trim():'';};
    t=q('#productTitle')||q('.VU-ZEz')||q('.B_NuCI')||q('.pdp-title')+(q('.pdp-name')?' '+q('.pdp-name'):'')||q('h1')||gm('meta[property="og:title"]')||d.title||'';
    t=t.replace(/\\s*[-|:•—]\\s*(Amazon\\.in|Amazon\\.com|Amazon|Flipkart\\.com|Flipkart|Meesho|Myntra|Ajio|Nykaa|Online Shopping.*|Buy Online.*)$/i,'').trim().slice(0,86);
    desc=(gm('meta[property="og:description"]')||gm('meta[name="description"]')||'').replace(/\\s+/g,' ').trim().slice(0,118);
    var amz=d.querySelector('#landingImage,#imgBlkFront');
    if(amz)img=amz.getAttribute('data-old-hires')||amz.getAttribute('src')||'';
    if(!img){
      var imgs=Array.prototype.slice.call(d.querySelectorAll('img')).filter(function(i){
        var s=i.currentSrc||i.src||'';
        if(!/^https?:\\/\\//i.test(s)||/sprite|icon|logo|favicon|badge|prime|star|banner|avatar|svg|promos|linchpin/i.test(s))return false;
        var r=i.getBoundingClientRect();
        return (i.naturalWidth>=160||r.width>=160)&&(i.naturalHeight>=160||r.height>=160)&&r.top<1400;
      });
      imgs.sort(function(a,b){
        var ra=a.getBoundingClientRect(),rb=b.getBoundingClientRect();
        var sa=(ra.width*ra.height)+(a.src.indexOf('images/products')>-1||a.src.indexOf('media-amazon')>-1||a.src.indexOf('flixcart.com/image')>-1?999999:0);
        var sb=(rb.width*rb.height)+(b.src.indexOf('images/products')>-1||b.src.indexOf('media-amazon')>-1||b.src.indexOf('flixcart.com/image')>-1?999999:0);
        return sb-sa;
      });
      if(imgs[0])img=imgs[0].currentSrc||imgs[0].src||'';
    }
    if(!img)img=gm('meta[property="og:image"]')||gm('meta[name="twitter:image"]')||'';
    img=img.replace(/\\{@width\\}|%7B@width%7D/gi,'600').replace(/\\{@height\\}|%7B@height%7D/gi,'600').replace(/\\{@quality\\}|%7B@quality%7D/gi,'80');
    var pTxt=q('.a-price-whole')||q('.Nx9bqj')||q('._30jeq3')||q('.pdp-price strong')||q('[class*="price" i],[class*="Price"]')||'';
    var pm=pTxt.match(/[0-9][0-9,]*/);
    if(pm){var n=parseInt(pm[0].replace(/,/g,''),10);if(n>0&&n<10000000){if(/\\$|USD/i.test(pTxt))usd=String(n);else inr=String(n);}}
    if(!inr&&!usd){
      var bt=(d.body.innerText||'').slice(0,5000);
      var im=bt.match(/(?:₹|Rs\\.?)\\s*([0-9][0-9,]{1,7})/);
      if(im)inr=im[1].replace(/,/g,'');
      else{var um=bt.match(/(?:US\\$|\\$)\\s*([0-9][0-9,]*(?:\\.[0-9]{1,2})?)/);if(um)usd=um[1].replace(/,/g,'');}
    }
    var dest=${JSON.stringify(editorUrl)}+'?addprod=1&u='+encodeURIComponent(u)+'&t='+encodeURIComponent(t)+'&img='+encodeURIComponent(img)+'&inr='+encodeURIComponent(inr)+'&usd='+encodeURIComponent(usd)+'&d='+encodeURIComponent(desc);
    var w=window.open(dest,'_blank');if(!w)location.href=dest;
  }catch(e){alert('Beeasy Grabber error: '+e.message);}})();`;

  return 'javascript:' + encodeURIComponent(code.replace(/\s*\n\s*/g, ''));
}

function isMobilePhoneDevice() {
  try {
    if (navigator.userAgentData && typeof navigator.userAgentData.mobile === 'boolean') {
      if (navigator.userAgentData.mobile) return true;
    }
    const ua = navigator.userAgent || '';
    if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile/i.test(ua)) {
      return true;
    }
    // iPadOS / Tablet requesting Desktop Site
    if (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) {
      return true;
    }
    // Touch-only small/medium screen even if "Desktop Site" is toggled on
    const coarseNoHover = window.matchMedia && window.matchMedia('(pointer: coarse) and (hover: none)').matches;
    const minScreen = Math.min(window.screen.width || 9999, window.screen.height || 9999);
    if (coarseNoHover && minScreen <= 900) return true;
  } catch (e) {}
  return false;
}

function parseAppShareText(raw) {
  const txt = String(raw || '').trim();
  if (!txt) return { url: '', title: '', inr: '', usd: '' };

  const url = normalizeUrl(txt);
  let cleaned = txt;
  const urlMatches = txt.match(/https?:\/\/[^\s"'<>]+/gi);
  if (urlMatches) {
    urlMatches.forEach(function (m) { cleaned = cleaned.replace(m, ' '); });
  }

  let inr = '';
  let usd = '';
  const inrM = cleaned.match(/(?:₹|Rs\.?|INR)\s*([0-9][0-9,]{0,7})/i);
  if (inrM) {
    inr = inrM[1].replace(/,/g, '');
    cleaned = cleaned.replace(inrM[0], ' ');
  } else {
    const usdM = cleaned.match(/(?:US\$|\$|USD)\s*([0-9][0-9,]*(?:\.[0-9]{1,2})?)/i);
    if (usdM) {
      usd = usdM[1].replace(/,/g, '');
      cleaned = cleaned.replace(usdM[0], ' ');
    }
  }

  cleaned = cleaned
    .replace(/^(?:Shop now on Meesho!?|Check out this product on Meesho!?|Check this out!?|Take a look at this|Hey,? check out|Limited-time deal:?|Deal of the day:?|Look at this product I found on \w+!?)/i, '')
    .replace(/(?:on Flipkart|on Amazon\.in|on Amazon|on Meesho|on Myntra|on Ajio|on Nykaa|Download Meesho App.*|Use my referral code.*|Shop now!?)[.!]*/gi, '')
    .replace(/[\r\n]+/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .replace(/^[-:|•—,\s]+|[-:|•—,\s]+$/g, '')
    .trim();

  let title = '';
  if (cleaned.length >= 3 && !BAD_PROD_TITLE_RE.test(cleaned)) {
    title = cleaned.slice(0, 86);
  }
  return { url: url, title: title, inr: inr, usd: usd };
}

function applyMobileShareText(rawText) {
  const parsed = parseAppShareText(rawText);
  if (!parsed.url && !parsed.title) {
    showToast('Copy any product link or share text first!');
    return false;
  }

  resetProductForm();
  const card = document.getElementById('productFormCard');
  if (card) card.classList.remove('hidden');

  const urlEl = document.getElementById('prodUrl');
  const titleEl = document.getElementById('prodTitle');
  const inrEl = document.getElementById('prodPriceInr');
  const usdEl = document.getElementById('prodPriceUsd');

  const fallbackTitle = parsed.title || (parsed.url ? extractTitleFromProductUrl(parsed.url) : '');
  if (parsed.url && urlEl) urlEl.value = parsed.url;
  if (fallbackTitle && titleEl) titleEl.value = fallbackTitle;
  if (parsed.inr && inrEl) inrEl.value = parsed.inr;
  if (parsed.usd && usdEl) usdEl.value = parsed.usd;

  const filled = [];
  if (fallbackTitle) filled.push('Title');
  if (parsed.inr || parsed.usd) filled.push('Price');
  if (parsed.url) filled.push('Buy Link');

  if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });

  if (parsed.url) {
    setProdDetectStatus('✓ Pasted ' + filled.join(', ') + ' — scanning store...', 'info');
    lastProdAutoUrl = '';
    runSmartProductAutoDetect(parsed.url, false);
  } else {
    setProdDetectStatus('✓ Pasted ' + filled.join(', ') + '! Now paste Buy Link & pick photo.', 'ok');
  }
  return true;
}

function injectChromeGrabberBanner() {
  const shopSec = document.getElementById('sec-shop');
  if (!shopSec || document.getElementById('beeasyGrabberBanner')) return;
  const formCard = document.getElementById('productFormCard');
  const href = buildBeeasyBookmarkletHref();
  const isPhone = isMobilePhoneDevice();

  const wrap = document.createElement('div');
  wrap.id = 'beeasyGrabberBanner';
  wrap.className = 'mb-4';

  if (isPhone) {
    // STRICTLY PHONE-ONLY UI — 100% ZERO PERMISSION (no clipboard prompt ever!)
    wrap.innerHTML =
      '<div class="flex flex-col gap-2.5 glass-panel rounded-2xl p-4 border border-sky-300/25 bg-gradient-to-br from-sky-500/12 via-violet-500/10 to-emerald-500/10">' +
      '<div>' +
      '<div class="flex items-center gap-2"><span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-400/20 text-emerald-200 border border-emerald-300/30 uppercase tracking-wider">📱 Quick-Add</span><p class="text-xs font-bold text-white">Works With Any Online Store</p></div>' +
      '<p class="text-[11.5px] text-slate-300 mt-1 leading-relaxed">Paste any product link below — <strong class="text-sky-200">zero permissions needed</strong>. Auto-fills Title, Photo &amp; Price instantly!</p>' +
      '</div>' +
      '<input id="mobilePasteInput" type="text" autocomplete="off" placeholder="Tap here & paste any product link..." class="saas-input w-full px-3.5 py-2.5 rounded-xl text-xs" />' +
      '<div class="grid grid-cols-2 gap-2">' +
      '<button id="mobilePasteApplyBtn" type="button" class="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-gradient-to-r from-sky-400 to-violet-500 text-slate-950 font-bold text-xs shadow-lg active:scale-95 transition">✨ Auto-Fill</button>' +
      '<button id="mobilePickPhotoBtn" type="button" class="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-xs active:scale-95 transition">📸 Pick Photo</button>' +
      '</div>' +
      '<details class="group rounded-xl bg-black/20 border border-white/10 px-3 py-2">' +
      '<summary class="text-[11px] font-semibold text-sky-200 cursor-pointer list-none flex items-center justify-between"><span>⚡ Auto-grab HD Photo on Mobile Chrome (1-time setup)</span><span class="text-slate-400 group-open:rotate-180 transition">▾</span></summary>' +
      '<div class="mt-2 space-y-1.5 text-[11px] text-slate-300 leading-relaxed">' +
      '<p>1. Tap <button id="mobileCopyBmBtn" type="button" class="px-2 py-0.5 rounded-md bg-sky-400/20 border border-sky-300/30 text-sky-200 font-bold text-[10.5px]">Copy Grabber Code</button></p>' +
      '<p>2. Tap Chrome <strong>⋮ → ★ Bookmark</strong> → Edit → set Name to <code class="px-1 py-0.5 rounded bg-white/10 text-white">beeasy</code> &amp; paste code in <strong>URL</strong>.</p>' +
      '<p>3. Open any product in Chrome, tap address bar, type <code class="px-1 py-0.5 rounded bg-white/10 text-white">beeasy</code> &amp; tap the ★ suggestion!</p>' +
      '</div>' +
      '</details>' +
      '</div>';
  } else {
    // STRICTLY PC / LAPTOP-ONLY UI (Phone card is never rendered on PC/Laptop)
    wrap.innerHTML =
      '<div class="flex glass-panel rounded-2xl p-4 border border-sky-300/25 bg-gradient-to-r from-sky-500/10 via-violet-500/10 to-emerald-500/10 flex-col sm:flex-row sm:items-center justify-between gap-3">' +
      '<div class="min-w-0">' +
      '<div class="flex items-center gap-2"><span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-400/20 text-sky-200 border border-sky-300/30 uppercase tracking-wider">100% Unblockable</span><p class="text-xs sm:text-sm font-bold text-white">1-Click Product Grabber for Any Online Store</p></div>' +
      '<p class="text-[11.5px] text-slate-300 mt-1">Drag the <strong class="text-sky-200">⚡ Add to Beeasy</strong> button to your Chrome Bookmarks bar (<kbd class="px-1.5 py-0.5 rounded bg-white/10 text-[10px]">Ctrl+Shift+B</kbd>). Open any product on any store worldwide & click it — auto-fills Title, HD Photo & Price!</p>' +
      '</div>' +
      '<div class="flex items-center gap-2 shrink-0">' +
      '<a id="beeasyBookmarkletBtn" href="' + href + '" draggable="true" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-sky-400 to-violet-500 text-slate-950 font-bold text-xs shadow-lg hover:brightness-110 cursor-grab active:cursor-grabbing whitespace-nowrap select-none">⚡ Add to Beeasy</a>' +
      '<button id="copyBookmarkletBtn" type="button" class="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold text-white whitespace-nowrap transition" title="Copy code to paste as bookmark URL">Copy</button>' +
      '</div>' +
      '</div>';
  }

  if (formCard && formCard.parentNode === shopSec) {
    shopSec.insertBefore(wrap, formCard);
  } else {
    shopSec.prepend(wrap);
  }

  if (!isPhone) {
    const bmBtn = document.getElementById('beeasyBookmarkletBtn');
    if (bmBtn) {
      bmBtn.addEventListener('click', function (e) {
        e.preventDefault();
        showToast('Drag "⚡ Add to Beeasy" up to your Chrome Bookmarks Bar (Ctrl+Shift+B)!');
      });
    }
    const cpBtn = document.getElementById('copyBookmarkletBtn');
    if (cpBtn) {
      cpBtn.addEventListener('click', function () {
        copyText(href);
        showToast('Bookmarklet code copied! Add a bookmark & paste as URL.');
      });
    }
    return;
  }

  const mPasteInput = document.getElementById('mobilePasteInput');
  const mApplyBtn = document.getElementById('mobilePasteApplyBtn');

  if (mPasteInput) {
    let mPasteDebounce = null;
    const runMobilePaste = function () {
      const val = (mPasteInput.value || '').trim();
      if (!val) {
        mPasteInput.focus();
        showToast('Tap the box above & paste any product link!');
        return;
      }
      if (applyMobileShareText(val)) {
        mPasteInput.value = '';
      }
    };
    if (mApplyBtn) mApplyBtn.addEventListener('click', runMobilePaste);
    mPasteInput.addEventListener('paste', function () {
      setTimeout(runMobilePaste, 40);
    });
    mPasteInput.addEventListener('input', function () {
      clearTimeout(mPasteDebounce);
      const val = (mPasteInput.value || '').trim();
      if (/https?:\/\/[^\s]+/i.test(val)) {
        mPasteDebounce = setTimeout(runMobilePaste, 180);
      }
    });
  }

  const mPhotoBtn = document.getElementById('mobilePickPhotoBtn');
  if (mPhotoBtn) {
    mPhotoBtn.addEventListener('click', function () {
      const card = document.getElementById('productFormCard');
      if (card && card.classList.contains('hidden')) {
        resetProductForm();
        card.classList.remove('hidden');
      }
      const fileInput = document.getElementById('prodImageFile');
      if (fileInput) fileInput.click();
    });
  }

  const mCopyBmBtn = document.getElementById('mobileCopyBmBtn');
  if (mCopyBmBtn) {
    mCopyBmBtn.addEventListener('click', function () {
      copyText(href);
      showToast('Mobile Grabber code copied! Paste it in a bookmark named "beeasy".');
    });
  }
}

function handleIncomingGrabbedProduct() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('addprod') !== '1') return;

  const u = normalizeUrl(params.get('u') || '');
  const t = (params.get('t') || '').trim();
  const img = normalizeProductImageUrl(params.get('img') || '');
  const inr = (params.get('inr') || '').trim();
  const usd = (params.get('usd') || '').trim();
  const d = (params.get('d') || '').trim();

  switchSection('shop');
  resetProductForm();
  const card = document.getElementById('productFormCard');
  if (card) card.classList.remove('hidden');

  if (u) {
    const uEl = document.getElementById('prodUrl');
    if (uEl) uEl.value = u;
    lastProdAutoUrl = u;
  }
  if (t && document.getElementById('prodTitle')) document.getElementById('prodTitle').value = t;
  if (d && document.getElementById('prodDesc')) document.getElementById('prodDesc').value = d;
  if (inr && document.getElementById('prodPriceInr')) document.getElementById('prodPriceInr').value = inr;
  if (usd && document.getElementById('prodPriceUsd')) document.getElementById('prodPriceUsd').value = usd;
  if (img && document.getElementById('prodImageUrl')) {
    document.getElementById('prodImageUrl').value = img;
    updateProdImagePreview(img);
  }

  const found = [];
  if (t) found.push('Title');
  if (img) found.push('HD Photo');
  if (inr || usd) found.push('Price');
  setProdDetectStatus('✓ Grabbed ' + (found.length ? found.join(', ') : 'Product') + ' from Chrome! Click "Save Product" below.', 'ok');
  showToast('Product grabbed! Click Save Product to add.');

  try { window.history.replaceState({}, document.title, window.location.pathname); } catch (e) {}
}

// ============================================================
// 5. FULL-SCREEN LIVING NATURE BIO RENDERER (FAST & FLUID V13)
// ============================================================
function buildNatureSceneHTML(themeKey, styleCfg) {
  const clean = resolveNatureTheme(themeKey);
  const st = styleCfg || {};
  const animEnabled = st.animationsEnabled !== false;
  const animMode = ANIMATION_MODES.includes(st.animation) ? st.animation : 'default';
  const isSmallScreen = typeof window !== 'undefined' && window.innerWidth < 640;

  let particlesHtml = '';
  let fxHtml = '';

  if (animEnabled) {
    if (animMode === 'default' && ALL_THEMES.includes(clean)) {
      const isFalling = ['sakura', 'alpine', 'autumn', 'woodland', 'anime-tokyo', 'kawaii-sky', 'supercar-night'].includes(clean);
      const isRain = ['woodland', 'anime-tokyo', 'supercar-night'].includes(clean);
      const count = isRain ? (isSmallScreen ? 14 : 20) : (clean === 'mist' ? 8 : (isSmallScreen ? 10 : 14));
      let dots = '';
      for (let i = 0; i < count; i++) {
        const left = (3 + ((i * (94 / count)) % 94)).toFixed(1);
        const top = isFalling ? (-8 - (i % 5) * 6) : (16 + ((i * 19) % 76));
        const dur = isRain ? (1.2 + (i % 5) * 0.22).toFixed(2) : (6.8 + (i % 5) * 1.4).toFixed(1);
        const delay = isRain ? (-(i * 0.19)).toFixed(2) : (-(i * 0.85)).toFixed(2);
        dots += '<span style="left:' + left + '%;top:' + top + '%;animation-duration:' + dur + 's;animation-delay:' + delay + 's"></span>';
      }
      particlesHtml = '<div class="bio-nature-particles" aria-hidden="true">' + dots + '</div>';
    } else if (animMode === 'aurora-flow') {
      fxHtml = '<div class="bio-fx-layer bio-fx-aurora" aria-hidden="true"><div class="bio-aurora-band band-1"></div><div class="bio-aurora-band band-2"></div></div>';
    } else if (animMode === 'floating-particles') {
      const count = isSmallScreen ? 10 : 15;
      let spans = '';
      for (let i = 0; i < count; i++) {
        const left = (4 + ((i * (92 / count)) % 92)).toFixed(1);
        const top = (14 + ((i * 21) % 76)).toFixed(1);
        const dur = (7.2 + (i % 5) * 1.3).toFixed(1);
        const delay = (-(i * 0.8)).toFixed(2);
        spans += '<span style="left:' + left + '%;top:' + top + '%;animation-duration:' + dur + 's;animation-delay:' + delay + 's"></span>';
      }
      fxHtml = '<div class="bio-fx-layer bio-fx-floating-particles" aria-hidden="true">' + spans + '</div>';
    } else if (animMode === 'sakura-fall') {
      const count = isSmallScreen ? 10 : 14;
      let spans = '';
      for (let i = 0; i < count; i++) {
        const left = (3 + ((i * (94 / count)) % 94)).toFixed(1);
        const top = (-8 - (i % 5) * 6);
        const dur = (7.5 + (i % 5) * 1.2).toFixed(1);
        const delay = (-(i * 0.9)).toFixed(2);
        spans += '<span style="left:' + left + '%;top:' + top + '%;animation-duration:' + dur + 's;animation-delay:' + delay + 's"></span>';
      }
      fxHtml = '<div class="bio-fx-layer bio-fx-sakura-fall" aria-hidden="true">' + spans + '</div>';
    } else if (animMode === 'rain-glass') {
      const count = isSmallScreen ? 14 : 22;
      let spans = '';
      for (let i = 0; i < count; i++) {
        const left = (2 + ((i * (96 / count)) % 96)).toFixed(1);
        const top = (-10 - (i % 5) * 6);
        const dur = (1.15 + (i % 5) * 0.22).toFixed(2);
        const delay = (-(i * 0.18)).toFixed(2);
        spans += '<span style="left:' + left + '%;top:' + top + '%;animation-duration:' + dur + 's;animation-delay:' + delay + 's"></span>';
      }
      fxHtml = '<div class="bio-fx-layer bio-fx-rain-glass" aria-hidden="true">' + spans + '</div>';
    } else if (animMode === 'interactive-glow') {
      fxHtml = '<div class="bio-fx-layer bio-fx-interactive-glow" aria-hidden="true"></div>';
    }
  }

  return '<div class="bio-nature-bg"></div><div class="bio-nature-veil"></div>' + particlesHtml + fxHtml;
}

function getThemeClass(themeKey) {
  return 'bio-theme-' + resolveNatureTheme(themeKey);
}

function getFontClass(fontKey) {
  const valid = ['serif', 'manrope', 'jakarta', 'grotesk', 'inter'];
  return 'bio-font-' + (valid.includes(fontKey) ? fontKey : 'serif');
}

function getBtnClass(btnStyle) {
  const valid = ['pill', 'rounded', 'sharp'];
  return 'bio-btn-' + (valid.includes(btnStyle) ? btnStyle : 'pill');
}

function getBtnSurfaceClass(btnSurface) {
  return 'bio-btnstyle-' + (BTN_SURFACES.includes(btnSurface) ? btnSurface : 'glass');
}

function getBgEffectClass(bgEffect) {
  return 'bio-bgfx-' + (BG_EFFECTS.includes(bgEffect) ? bgEffect : 'balanced');
}

function bindInteractiveGlow(rootEl) {
  if (!rootEl) return;
  const surfaces = rootEl.querySelectorAll('.bio-surface[data-interactive-glow="1"]');
  surfaces.forEach(function (surface) {
    if (surface.dataset.glowBound === '1') return;
    surface.dataset.glowBound = '1';
    surface.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      const rect = surface.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = ((e.clientX - rect.left) / rect.width * 100).toFixed(1) + '%';
      const y = ((e.clientY - rect.top) / rect.height * 100).toFixed(1) + '%';
      surface.style.setProperty('--glow-x', x);
      surface.style.setProperty('--glow-y', y);
    }, { passive: true });
  });
}

function applyDashboardAmbience(mode) {
  const clean = DASH_AMBIENCES.includes(mode) ? mode : 'clay3d';
  DASH_AMBIENCES.forEach(function (m) { document.body.classList.remove('dash-nature-' + m); });
  document.body.classList.add('dash-nature-' + clean);
  try { localStorage.setItem('be_dash_ambience_v24', clean); } catch (e) {}
  document.querySelectorAll('.dash-amb-opt').forEach(function (btn) {
    btn.classList.toggle('active', btn.getAttribute('data-ambience') === clean);
  });
}

function ensureLuxuryFontsLoaded() {
  if (document.getElementById('beeasyLuxuryFonts')) return;
  const link = document.createElement('link');
  link.id = 'beeasyLuxuryFonts';
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Outfit:wght@500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap';
  document.head.appendChild(link);
}

function buildPublicBioHTML(profile, links, isPreview, products) {
  ensureLuxuryFontsLoaded();
  const style = getStyleConfig(profile);
  const socials = getSocialsObj(profile);
  const linkImages = getLinkImagesMap(profile);
  const gallery = getGalleryList(profile);
  const shopItems = Array.isArray(products) ? products : [];

  const displayName = (profile && profile.name) || 'Creator';
  const handle = sanitizeHandle((profile && profile.handle) || '');
  const bioText = (profile && profile.bio) || '';
  const avatarUrl = (profile && profile.avatar_url) || getDefaultAvatar(displayName);
  const isVerified = !!(profile && profile.verified);
  const isPro = profile && profile.plan && profile.plan !== 'free';
  const activeLinks = (links || []).filter(function (l) { return l.active !== false; });

  let socialsHtml = '';
  [
    { key: 'instagram', icon: 'instagram', label: 'Instagram', prefix: 'https://instagram.com/' },
    { key: 'tiktok', icon: 'music', label: 'TikTok', prefix: 'https://tiktok.com/@' },
    { key: 'youtube', icon: 'youtube', label: 'YouTube', prefix: 'https://youtube.com/' },
    { key: 'whatsapp', icon: 'message-circle', label: 'WhatsApp', prefix: 'https://wa.me/' },
    { key: 'email', icon: 'mail', label: 'Email', prefix: 'mailto:' }
  ].forEach(function (s) {
    const rawVal = socials[s.key];
    if (!rawVal || !String(rawVal).trim()) return;
    let href = String(rawVal).trim();
    if (s.key === 'email') href = href.startsWith('mailto:') ? href : 'mailto:' + href;
    else if (!/^https?:\/\//i.test(href)) href = s.prefix + href.replace(/^@/, '');
    socialsHtml += '<a href="' + escapeHtml(href) + '" target="_blank" rel="noopener noreferrer" aria-label="' + s.label + '" class="bio-social-btn"><i data-lucide="' + s.icon + '" class="w-4 h-4"></i></a>';
  });

  const featuredLinks = activeLinks.filter(function (l) { return Boolean(l.featured); });
  const regularLinks = activeLinks.filter(function (l) { return !l.featured; });
  const regularWithImg = regularLinks.filter(function (l) { return Boolean(linkImages[l.id]); });
  const useVisualGrid = regularLinks.length >= 2 && regularWithImg.length >= 2;

  let regularHtml = '';
  if (activeLinks.length === 0) {
    regularHtml = '<div class="bio-empty-box text-center py-8 px-4 rounded-2xl border border-dashed border-white/25 opacity-75 text-xs">No active links yet.</div>';
  } else if (useVisualGrid) {
    regularHtml = '<div class="bio-link-grid">' + regularLinks.map(function (link) {
      const href = normalizeUrl(link.url), imgUrl = linkImages[link.id] || '', brand = getSiteBrand(href);
      const clickAttr = isPreview ? '' : ' data-track-link="' + escapeHtml(link.id) + '"';
      return '<a href="' + escapeHtml(href) + '" target="_blank" rel="noopener noreferrer"' + clickAttr + ' class="bio-tile-card">' +
        '<div class="bio-tile-thumb">' + (imgUrl ? '<img src="' + escapeHtml(imgUrl) + '" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" />' : '<div class="w-full h-full flex items-center justify-center opacity-60"><i data-lucide="' + escapeHtml(link.icon || 'link') + '" class="w-6 h-6"></i></div>') + '</div>' +
        '<div class="px-2.5 py-2.5 flex items-center justify-between gap-1.5"><div class="min-w-0 text-left">' +
        '<p class="text-[12.5px] font-bold truncate leading-tight">' + escapeHtml(link.title) + '</p>' +
        '<span class="bio-site-badge">' + (brand.favicon ? '<img src="' + escapeHtml(brand.favicon) + '" alt="" loading="lazy" decoding="async" onerror="this.style.display=\'none\'" />' : '') + '<span class="truncate">' + escapeHtml(brand.name) + '</span></span>' +
        '</div><i data-lucide="chevron-right" class="w-3.5 h-3.5 shrink-0 opacity-60"></i></div></a>';
    }).join('') + '</div>';
  } else if (regularLinks.length > 0) {
    regularHtml = '<div class="space-y-2.5">' + regularLinks.map(function (link) {
      const href = normalizeUrl(link.url), imgUrl = linkImages[link.id] || '', brand = getSiteBrand(href);
      const clickAttr = isPreview ? '' : ' data-track-link="' + escapeHtml(link.id) + '"';
      const thumb = imgUrl
        ? '<img src="' + escapeHtml(imgUrl) + '" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" class="w-11 h-11 rounded-xl object-cover shrink-0" />'
        : (brand.favicon
          ? '<span class="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0 overflow-hidden"><img src="' + escapeHtml(brand.favicon) + '" alt="" loading="lazy" decoding="async" class="w-5 h-5 object-contain" onerror="this.style.display=\'none\'" /></span>'
          : '<span class="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0"><i data-lucide="' + escapeHtml(link.icon || 'link') + '" class="w-4 h-4"></i></span>');
      return '<a href="' + escapeHtml(href) + '" target="_blank" rel="noopener noreferrer"' + clickAttr + ' class="bio-card-link ' + getBtnClass(style.btnStyle) + '" style="--bio-accent:' + escapeHtml(style.accent) + '">' +
        thumb + '<div class="flex-1 min-w-0 text-left"><p class="font-semibold text-[13.5px] truncate leading-snug">' + escapeHtml(link.title) + '</p>' +
        '<span class="bio-site-badge">' + (brand.favicon ? '<img src="' + escapeHtml(brand.favicon) + '" alt="" loading="lazy" decoding="async" onerror="this.style.display=\'none\'" />' : '') + '<span class="truncate">' + escapeHtml(brand.name) + '</span></span>' +
        '</div><i data-lucide="chevron-right" class="w-4 h-4 shrink-0 opacity-60"></i></a>';
    }).join('') + '</div>';
  }

  let featuredHtml = '';
  if (featuredLinks.length > 0) {
    featuredHtml = '<div class="space-y-3 mt-4">' + featuredLinks.map(function (link) {
      const href = normalizeUrl(link.url), imgUrl = linkImages[link.id] || '', brand = getSiteBrand(href);
      const isVideo = brand.name === 'YouTube' || link.icon === 'youtube';
      const ctaLabel = isVideo ? 'Watch on YouTube' : 'Open on ' + brand.name;
      const clickAttr = isPreview ? '' : ' data-track-link="' + escapeHtml(link.id) + '"';
      return '<a href="' + escapeHtml(href) + '" target="_blank" rel="noopener noreferrer"' + clickAttr + ' class="bio-featured-banner">' +
        (imgUrl ? '<img src="' + escapeHtml(imgUrl) + '" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" class="bio-feat-bg" />' : '') +
        '<div class="bio-feat-content"><span class="bio-feat-pill">Featured</span>' +
        '<h3 class="bio-serif-heading text-[21px] font-bold leading-tight text-white mt-2 line-clamp-2">' + escapeHtml(link.title) + '</h3>' +
        '<span class="bio-feat-cta">' + (brand.favicon ? '<img src="' + escapeHtml(brand.favicon) + '" alt="" loading="lazy" decoding="async" onerror="this.style.display=\'none\'" />' : '') + '<span>' + escapeHtml(ctaLabel) + '</span><i data-lucide="chevron-right" class="w-3.5 h-3.5"></i></span></div>' +
        '<div class="bio-feat-play"><i data-lucide="' + (isVideo ? 'play' : 'arrow-up-right') + '" class="w-5 h-5"></i></div></a>';
    }).join('') + '</div>';
  }

  const productImages = getProductImagesMap(profile);
  let shopHtml = '';
  if (shopItems.length > 0) {
    let snowFlakes = '';
    const flakeCount = (typeof window !== 'undefined' && window.innerWidth < 640) ? 9 : 14;
    for (let s = 0; s < flakeCount; s++) {
      const sLeft = (4 + ((s * (92 / flakeCount)) % 92)).toFixed(1);
      const sDur = (4.6 + (s % 5) * 0.9).toFixed(1);
      const sDel = (-(s * 0.65)).toFixed(2);
      snowFlakes += '<span style="left:' + sLeft + '%;animation-duration:' + sDur + 's;animation-delay:' + sDel + 's"></span>';
    }
    shopHtml = '<div class="mt-6 winter-shop-wrap">' +
      '<div class="winter-snow-layer" aria-hidden="true">' + snowFlakes + '</div>' +
      '<div class="winter-shop-content">' +
      '<div class="flex items-center justify-between gap-2 mb-3.5">' +
      '<div><span class="winter-badge mb-1"><i data-lucide="snowflake" class="w-3 h-3 text-sky-300"></i> Winter Shop</span>' +
      '<h2 class="bio-serif-heading text-lg font-bold tracking-tight text-white">Shop My Favorites</h2></div>' +
      '<span class="px-3 py-1 rounded-full bg-sky-300/15 border border-sky-200/30 text-sky-100 text-[10px] font-bold shrink-0">' + shopItems.length + (shopItems.length === 1 ? ' Item' : ' Items') + '</span></div>' +
      '<div class="bio-shop-grid">' +
      shopItems.map(function (item) {
        const payUrl = normalizeUrl(item.payment_url || '#');
        const pImg = normalizeProductImageUrl(productImages[item.id] || '');
        const priceLabel = item.price_inr ? ('₹' + item.price_inr) : (item.price_usd ? ('$' + item.price_usd) : 'Get Now');
        const thumbHtml = pImg
          ? '<div class="h-28 rounded-xl overflow-hidden bg-sky-950/40 mb-2 border border-sky-200/20"><img src="' + escapeHtml(pImg) + '" alt="' + escapeHtml(item.title) + '" loading="lazy" decoding="async" referrerpolicy="no-referrer" class="w-full h-full object-cover" /></div>'
          : '<div class="h-24 rounded-xl bg-sky-300/10 border border-sky-200/20 mb-2 flex items-center justify-center"><i data-lucide="snowflake" class="w-6 h-6 text-sky-200/75"></i></div>';
        return '<a href="' + escapeHtml(payUrl) + '" target="_blank" rel="noopener noreferrer" class="bio-shop-card winter-card relative z-10 cursor-pointer p-2.5">' +
          thumbHtml +
          '<div class="flex items-end justify-between gap-2"><div class="min-w-0 text-left"><p class="text-xs font-bold text-white truncate">' + escapeHtml(item.title) + '</p>' +
          (item.description ? '<p class="text-[10.5px] text-sky-100/75 truncate mt-0.5">' + escapeHtml(item.description) + '</p>' : '') +
          '<p class="text-[11.5px] font-bold text-sky-300 mt-1">' + escapeHtml(priceLabel) + '</p></div>' +
          '<span class="bio-shop-bag winter-buy-bag"><i data-lucide="shopping-bag" class="w-3.5 h-3.5"></i></span></div></a>';
      }).join('') + '</div></div></div>';
  }

  let galleryHtml = '';
  if (gallery.length > 0) {
    const gridCls = gallery.length === 1 ? 'grid-cols-1' : 'grid-cols-2';
    galleryHtml = '<div class="grid ' + gridCls + ' gap-2.5 mt-5">' + gallery.map(function (src) {
      return '<div class="rounded-2xl overflow-hidden aspect-square border border-white/20 shadow-lg"><img src="' + escapeHtml(src) + '" alt="Showcase" loading="lazy" decoding="async" class="w-full h-full object-cover" /></div>';
    }).join('') + '</div>';
  }

  const verifiedHtml = isVerified ? '<span class="inline-flex items-center justify-center w-[18px] h-[18px] rounded-full bg-[#B59472] text-white ml-1.5 align-middle shadow-sm" title="Verified"><i data-lucide="check" class="w-2.5 h-2.5"></i></span>' : '';
  const shareBtnHtml = isPreview ? '' : '<div class="relative z-10 flex items-center gap-2"><button type="button" id="publicCopyLinkBtn" aria-label="Copy profile link" class="h-10 px-3.5 rounded-full bg-black/25 hover:bg-black/45 text-white backdrop-blur-md inline-flex items-center gap-1.5 text-xs font-bold transition"><i data-lucide="copy" class="w-3.5 h-3.5"></i><span>Copy Link</span></button><button type="button" id="publicShareBtn" aria-label="Share profile" class="w-10 h-10 rounded-full bg-black/25 hover:bg-black/45 text-white backdrop-blur-md flex items-center justify-center transition"><i data-lucide="share-2" class="w-4 h-4"></i></button></div>';
  const footerHtml = '<div class="pt-8 pb-6 flex flex-col items-center gap-3.5">' +
    '<div class="w-full flex items-center gap-3 opacity-65"><div class="flex-1 h-px bg-current"></div><span class="text-[11px] font-medium tracking-wide">' + escapeHtml(displayName) + ' ♥</span><div class="flex-1 h-px bg-current"></div></div>' +
    (isPro ? '' : '<a href="index.html?home=1" class="bio-cta-pill"><i data-lucide="sparkles" class="w-3.5 h-3.5 text-[#8B5CF6]"></i><span>Create your free Beeasy.bio</span></a>') + '</div>';

  const natureSceneHtml = buildNatureSceneHTML(style.theme, style);
  const surfaceHeight = isPreview ? 'min-h-[620px] rounded-2xl' : 'min-h-[100dvh]';
  const animOffCls = style.animationsEnabled === false ? 'bio-anim-off' : '';
  const gentleGradCls = (style.animationsEnabled !== false && style.animation === 'gentle-gradient') ? 'bio-anim-gentle-gradient' : '';
  const glowAttr = (style.animationsEnabled !== false && style.animation === 'interactive-glow') ? ' data-interactive-glow="1"' : '';
  return '<div class="bio-surface bio-is-nature ' + getThemeClass(style.theme) + ' ' + getFontClass(style.font) + ' ' + getBtnSurfaceClass(style.btnSurface) + ' ' + getBgEffectClass(style.bgEffect) + ' ' + animOffCls + ' ' + gentleGradCls + ' ' + surfaceHeight + ' w-full flex flex-col justify-between relative overflow-hidden"' + glowAttr + ' style="--bio-accent:' + escapeHtml(style.accent) + '">' +
    natureSceneHtml +
    '<div class="relative z-10 w-full max-w-[540px] mx-auto px-4 sm:px-6 pt-5 pb-4 flex-1 flex flex-col justify-between">' +
    '<div class="w-full">' +
    (shareBtnHtml ? '<div class="flex justify-end mb-2">' + shareBtnHtml + '</div>' : '<div class="h-4"></div>') +
    '<div class="flex flex-col items-center text-center mt-2">' +
    '<div class="bio-avatar-wrap mb-3.5"><div class="bio-avatar-inner"><img src="' + escapeHtml(avatarUrl) + '" alt="' + escapeHtml(displayName) + '" fetchpriority="high" decoding="async" class="w-full h-full object-cover rounded-full" /></div></div>' +
    '<h1 class="bio-display-name text-[28px] sm:text-[32px] font-bold tracking-tight leading-tight">' + escapeHtml(displayName) + verifiedHtml + '</h1>' +
    '<p class="text-[10.5px] font-semibold tracking-[0.2em] uppercase opacity-75 mt-1">' + (handle ? '@' + escapeHtml(handle) : 'CREATOR') + '</p>' +
    (bioText ? '<p class="text-[13px] opacity-90 mt-2.5 max-w-[360px] leading-relaxed">' + escapeHtml(bioText) + '</p>' : '') +
    (socialsHtml ? '<div class="flex items-center justify-center flex-wrap gap-2.5 mt-4">' + socialsHtml + '</div>' : '') +
    '</div><div class="mt-6">' + regularHtml + featuredHtml + shopHtml + galleryHtml + '</div></div>' +
    '<div>' + footerHtml + '</div></div></div>';
}

async function initPublicBioPage() {
  const card = document.getElementById('publicBioCard');
  const page = document.getElementById('publicBioPage');
  if (!card || !page) return;

  const params = new URLSearchParams(window.location.search);
  const handle = sanitizeHandle(params.get('u') || params.get('handle') || '');
  if (!handle) {
    card.innerHTML = '<div class="text-center py-20 px-6"><h1 class="text-2xl font-bold mb-2">Beeasy.bio</h1><p class="text-sm opacity-70 mb-6">No creator username specified.</p><a href="index.html?home=1" class="inline-flex px-5 py-2.5 rounded-full bg-[#8B5CF6] text-white text-sm font-semibold">Go to Login</a></div>';
    return;
  }

  const { data: profile, error } = await sb.from('profiles').select('*').eq('handle', handle).maybeSingle();
  if (error || !profile) {
    card.innerHTML = '<div class="text-center py-20 px-6"><h1 class="text-2xl font-bold mb-2">@' + escapeHtml(handle) + '</h1><p class="text-sm opacity-70 mb-6">This Beeasy.bio profile was not found.</p><a href="index.html?home=1" class="inline-flex px-5 py-2.5 rounded-full bg-[#8B5CF6] text-white text-sm font-semibold">Claim this username</a></div>';
    return;
  }

  document.title = (profile.name || '@' + profile.handle) + ' — Beeasy.bio';
  const [linksRes, productsRes] = await Promise.all([
    sb.from('links').select('*').eq('user_id', profile.id).eq('active', true).order('position', { ascending: true }),
    sb.from('products').select('*').eq('user_id', profile.id).order('created_at', { ascending: false })
  ]);
  const links = (linksRes && linksRes.data) || [];
  const products = (productsRes && productsRes.data) || [];

  const style = getStyleConfig(profile);
  page.className = 'bio-surface bio-is-nature ' + getThemeClass(style.theme) + ' ' + getFontClass(style.font) + ' ' + getBtnSurfaceClass(style.btnSurface) + ' ' + getBgEffectClass(style.bgEffect) + (style.animationsEnabled === false ? ' bio-anim-off' : '') + ' flex-1 min-h-[100dvh] w-full flex flex-col p-0 m-0';
  card.innerHTML = buildPublicBioHTML(profile, links, false, products);
  bindInteractiveGlow(card);
  if (window.lucide) window.lucide.createIcons();

  const viewKey = 'be_viewed_' + profile.id;
  if (!sessionStorage.getItem(viewKey)) {
    sessionStorage.setItem(viewKey, '1');
    sb.from('profiles').update({ views: (profile.views || 0) + 1 }).eq('id', profile.id).then(function () {});
  }

  card.querySelectorAll('[data-track-link]').forEach(function (a) {
    a.addEventListener('click', function () {
      const id = a.getAttribute('data-track-link');
      const found = links.find(function (l) { return String(l.id) === String(id); });
      if (found) sb.from('links').update({ clicks: (found.clicks || 0) + 1 }).eq('id', found.id).then(function () {});
    });
  });

  const copyBioBtn = document.getElementById('publicCopyLinkBtn');
  if (copyBioBtn) {
    copyBioBtn.addEventListener('click', function () {
      const shareUrl = window.location.href;
      const done = function () {
        const sp = copyBioBtn.querySelector('span');
        if (sp) sp.textContent = 'Copied!';
        setTimeout(function () { if (sp) sp.textContent = 'Copy Link'; }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(done).catch(function () {
          const ta = document.createElement('textarea');
          ta.value = shareUrl;
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand('copy'); } catch (e) {}
          ta.remove();
          done();
        });
      } else {
        const ta = document.createElement('textarea');
        ta.value = shareUrl;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        ta.remove();
        done();
      }
    });
  }
  const shareBtn = document.getElementById('publicShareBtn');
  if (shareBtn) {
    shareBtn.addEventListener('click', function () {
      if (navigator.share) navigator.share({ title: profile.name || 'Beeasy.bio', url: window.location.href }).catch(function () {});
      else copyText(window.location.href);
    });
  }
}

// ============================================================
// 6. PRIVATE CREATOR DASHBOARD (editor.html)
// ============================================================
const SECTION_META = {
  overview: { title: 'Overview', sub: 'Your live creator hub & real-time stats' },
  links: { title: 'My Links', sub: 'Paste any URL to auto-detect platform, title & cover' },
  shop: { title: 'My Mini-Shop', sub: 'Sell digital products, coaching & affiliate favorites — 0% fee' },
  profile: { title: 'My Profile', sub: 'Photo, bio, social icons & photo showcase' },
  appearance: { title: 'Appearance', sub: '12 Living Nature themes, dashboard scenes & fonts' },
  preview: { title: 'Live Preview', sub: 'Full-screen responsive view for every device' },
  settings: { title: 'Settings', sub: 'Account details, plan & verification' }
};

function switchSection(sectionKey) {
  const key = SECTION_META[sectionKey] ? sectionKey : 'overview';
  document.querySelectorAll('.dash-section').forEach(function (sec) { sec.classList.toggle('hidden', sec.id !== 'sec-' + key); });
  document.querySelectorAll('.sidebar-link, .mobile-nav-btn').forEach(function (btn) { btn.classList.toggle('active', btn.getAttribute('data-section') === key); });
  const t = document.getElementById('headerSectionTitle'), s = document.getElementById('headerWelcomeSub');
  if (t) t.textContent = SECTION_META[key].title;
  if (s) s.textContent = key === 'overview' && currentProfile && currentProfile.name ? 'Welcome back, ' + currentProfile.name : SECTION_META[key].sub;
  if (key === 'preview') renderLivePreview();
}

function renderOverview() {
  if (!currentProfile) return;
  const name = currentProfile.name || 'Creator', handle = currentProfile.handle || '';
  const pubUrl = getPublicProfileUrl(handle), socials = getSocialsObj(currentProfile);

  const setTxt = function (id, txt) { const el = document.getElementById(id); if (el) el.textContent = txt; };
  const setHref = function (id, href) { const el = document.getElementById(id); if (el) el.href = href; };
  setTxt('overviewWelcomeTitle', 'Welcome back, ' + name);
  setTxt('overviewPublicUrlText', pubUrl.replace(/^https?:\/\//, ''));
  setHref('overviewOpenLiveBtn', pubUrl);
  setHref('headerPublicProfileBtn', pubUrl);
  setHref('previewOpenLiveBtn', pubUrl);

  const qrImg = document.getElementById('overviewQrImg');
  if (qrImg) qrImg.src = 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=' + encodeURIComponent(getMobileScanUrl(handle));

  const views = Number(currentProfile.views || 0);
  const totalClicks = currentLinks.reduce(function (sum, l) { return sum + Number(l.clicks || 0); }, 0);
  const activeCount = currentLinks.filter(function (l) { return l.active !== false; }).length;
  setTxt('statViews', String(views));
  setTxt('statViewsSub', views > 0 ? 'Total public profile visits' : 'Share your link to start tracking views');
  setTxt('statClicks', String(totalClicks));
  setTxt('statClicksSub', totalClicks > 0 ? 'Across all active links' : 'No clicks recorded yet');
  setTxt('statActiveLinks', String(activeCount));
  setTxt('statLinksSub', activeCount > 0 ? 'Visible on your public profile' : 'Add your first link to go live');

  const items = [
    { label: 'Profile photo', done: Boolean(currentProfile.avatar_url && !currentProfile.avatar_url.includes('ui-avatars.com')), sec: 'profile' },
    { label: 'Display name', done: Boolean(currentProfile.name && currentProfile.name.trim().length >= 2), sec: 'profile' },
    { label: 'Short bio', done: Boolean(currentProfile.bio && currentProfile.bio.trim().length >= 4), sec: 'profile' },
    { label: 'At least 1 active link', done: activeCount > 0, sec: 'links' },
    { label: 'Social icon added', done: ['instagram', 'youtube', 'tiktok', 'whatsapp', 'email'].some(function (k) { return socials[k] && String(socials[k]).trim().length > 0; }), sec: 'profile' }
  ];
  const pct = Math.round((items.filter(function (i) { return i.done; }).length / items.length) * 100);
  setTxt('completionPercent', pct + '%');
  const bar = document.getElementById('completionBar');
  if (bar) bar.style.width = pct + '%';
  setTxt('completionHint', pct === 100 ? 'Your profile is 100% ready to share!' : 'Finish the remaining items to boost profile conversions.');

  const listEl = document.getElementById('completionChecklist');
  if (listEl) {
    listEl.innerHTML = items.map(function (it) {
      return '<button type="button" data-jump="' + it.sec + '" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition ' +
        (it.done ? 'bg-emerald-500/15 border-emerald-400/30 text-emerald-300' : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10') + '">' +
        '<i data-lucide="' + (it.done ? 'check-circle-2' : 'circle') + '" class="w-3.5 h-3.5"></i><span>' + it.label + '</span></button>';
    }).join('');
    listEl.querySelectorAll('[data-jump]').forEach(function (b) {
      b.addEventListener('click', function () { switchSection(b.getAttribute('data-jump')); });
    });
  }

  const headerAvatar = document.getElementById('headerAvatar');
  if (headerAvatar) headerAvatar.src = currentProfile.avatar_url || getDefaultAvatar(name);
  const clayAv = document.getElementById('sidebarClayAvatar');
  if (clayAv) clayAv.src = currentProfile.avatar_url || getDefaultAvatar(name);
  const clayFirst = String(name || 'Creator').trim().split(/\s+/)[0] || 'Creator';
  setTxt('sidebarClayGreeting', 'Hi, ' + clayFirst + '!');
  setTxt('dropdownName', name);
  setTxt('dropdownEmail', (currentUser && currentUser.email) || '');
  setTxt('sidebarHandleText', handle ? '@' + handle : '@username');
  setTxt('sidebarPlanBadge', currentProfile.plan === 'pro' ? 'Pro Plan' : 'Free Plan');
  if (window.lucide) window.lucide.createIcons();
}

function getLinkBrandAccent(icon, url) {
  const s = (String(icon || '') + ' ' + String(url || '')).toLowerCase();
  if (s.includes('youtube') || s.includes('youtu.be')) return 'bg-rose-500/20 text-rose-300 border-rose-400/35';
  if (s.includes('instagram')) return 'bg-pink-500/20 text-pink-300 border-pink-400/35';
  if (s.includes('twitter') || s.includes('x.com')) return 'bg-sky-500/20 text-sky-300 border-sky-400/35';
  if (s.includes('spotify') || s.includes('whatsapp')) return 'bg-emerald-500/20 text-emerald-300 border-emerald-400/35';
  if (s.includes('tiktok') || s.includes('telegram')) return 'bg-cyan-500/20 text-cyan-300 border-cyan-400/35';
  if (s.includes('linkedin') || s.includes('facebook')) return 'bg-blue-500/20 text-blue-300 border-blue-400/35';
  if (s.includes('github') || s.includes('discord')) return 'bg-indigo-500/20 text-indigo-300 border-indigo-400/35';
  if (s.includes('shop') || s.includes('amazon') || s.includes('flipkart')) return 'bg-amber-500/20 text-amber-300 border-amber-400/35';
  return 'bg-violet-500/20 text-violet-300 border-violet-400/35';
}

function formatCleanUrl(rawUrl) {
  try {
    const u = new URL(rawUrl);
    const path = u.pathname === '/' ? '' : u.pathname;
    return (u.hostname.replace(/^www\./, '') + path).slice(0, 48);
  } catch (e) {
    return String(rawUrl || '').replace(/^https?:\/\//i, '').slice(0, 48);
  }
}

function renderLinksList() {
  const listEl = document.getElementById('editorLinksList');
  const countEl = document.getElementById('linksCountLabel');
  if (!listEl) return;
  if (countEl) countEl.textContent = currentLinks.length + (currentLinks.length === 1 ? ' link' : ' links');

  if (currentLinks.length === 0) {
    listEl.innerHTML = '<div class="glass-panel rounded-2xl p-9 text-center flex flex-col items-center"><div class="w-12 h-12 rounded-2xl bg-violet-500/15 border border-violet-400/30 flex items-center justify-center text-violet-300 mb-3"><i data-lucide="link-2" class="w-5 h-5"></i></div><p class="text-sm font-bold text-white mb-1">No links added yet</p><p class="text-xs text-slate-400 max-w-xs">Click "Add New Link" and paste any URL — we auto-detect the platform icon, title &amp; thumbnail.</p></div>';
    if (window.lucide) lucide.createIcons();
    return;
  }

  const linkImages = getLinkImagesMap(currentProfile);
  listEl.innerHTML = currentLinks.map(function (link) {
    const imgUrl = linkImages[link.id] || '', isActive = link.active !== false;
    const brandCls = getLinkBrandAccent(link.icon, link.url);
    const cleanUrl = formatCleanUrl(link.url);
    const clicks = Number(link.clicks || 0);
    return '<div class="link-row link-row-pro ' + (isActive ? '' : 'is-paused') + '" draggable="true" data-link-id="' + escapeHtml(link.id) + '">' +
      '<div class="cursor-grab text-slate-500 hover:text-slate-200 shrink-0 pl-1" title="Drag to reorder"><i data-lucide="grip-vertical" class="w-4 h-4"></i></div>' +
      (imgUrl
        ? '<img src="' + escapeHtml(imgUrl) + '" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" class="w-11 h-11 rounded-xl object-cover shrink-0 border border-white/20 shadow-md" />'
        : '<div class="link-icon-badge ' + brandCls + '"><i data-lucide="' + escapeHtml(link.icon || 'link') + '" class="w-5 h-5"></i></div>') +
      '<div class="flex-1 min-w-0">' +
        '<div class="flex items-center gap-2 min-w-0">' +
          '<p class="text-sm font-bold text-white truncate leading-tight">' + escapeHtml(link.title) + '</p>' +
          (link.featured ? '<span class="px-2 py-0.5 rounded-full text-[9.5px] font-bold bg-amber-400/20 text-amber-300 border border-amber-400/35 shrink-0">FEATURED</span>' : '') +
          (!isActive ? '<span class="px-2 py-0.5 rounded-full text-[9.5px] font-semibold bg-slate-500/20 text-slate-300 border border-slate-400/25 shrink-0">PAUSED</span>' : '') +
        '</div>' +
        '<div class="flex items-center gap-2 mt-1.5 min-w-0">' +
          '<span class="text-xs text-slate-300/80 truncate">' + escapeHtml(cleanUrl) + '</span>' +
          '<span class="link-clicks-pill"><i data-lucide="mouse-pointer-click" class="w-3 h-3 text-violet-300"></i>' + clicks + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="flex items-center gap-2 shrink-0">' +
        '<button type="button" data-toggle-link="' + escapeHtml(link.id) + '" class="toggle-pill ' + (isActive ? 'active' : '') + '" aria-label="Toggle link"></button>' +
        '<button type="button" data-edit-link="' + escapeHtml(link.id) + '" class="link-action-btn" title="Edit link"><i data-lucide="pencil" class="w-3.5 h-3.5"></i></button>' +
        '<button type="button" data-delete-link="' + escapeHtml(link.id) + '" class="link-action-btn is-danger" title="Delete link"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>' +
      '</div>' +
    '</div>';
  }).join('');

  listEl.querySelectorAll('[data-toggle-link]').forEach(function (b) { b.addEventListener('click', function () { toggleLinkActive(b.getAttribute('data-toggle-link')); }); });
  listEl.querySelectorAll('[data-edit-link]').forEach(function (b) { b.addEventListener('click', function () { openEditLinkForm(b.getAttribute('data-edit-link')); }); });
  listEl.querySelectorAll('[data-delete-link]').forEach(function (b) { b.addEventListener('click', function () { deleteLink(b.getAttribute('data-delete-link')); }); });

  listEl.querySelectorAll('.link-row').forEach(function (row) {
    row.addEventListener('dragstart', function () { draggedLinkId = row.getAttribute('data-link-id'); row.classList.add('dragging'); });
    row.addEventListener('dragend', function () { row.classList.remove('dragging'); listEl.querySelectorAll('.link-row').forEach(function (r) { r.classList.remove('drag-over'); }); });
    row.addEventListener('dragover', function (e) { e.preventDefault(); row.classList.add('drag-over'); });
    row.addEventListener('dragleave', function () { row.classList.remove('drag-over'); });
    row.addEventListener('drop', function (e) {
      e.preventDefault();
      row.classList.remove('drag-over');
      const targetId = row.getAttribute('data-link-id');
      if (draggedLinkId && draggedLinkId !== targetId) reorderLinks(draggedLinkId, targetId);
    });
  });
  if (window.lucide) window.lucide.createIcons();
}

async function reorderLinks(fromId, toId) {
  const fromIdx = currentLinks.findIndex(function (l) { return String(l.id) === String(fromId); });
  const toIdx = currentLinks.findIndex(function (l) { return String(l.id) === String(toId); });
  if (fromIdx < 0 || toIdx < 0) return;
  currentLinks.splice(toIdx, 0, currentLinks.splice(fromIdx, 1)[0]);
  renderLinksList();
  renderLivePreview();
  for (let i = 0; i < currentLinks.length; i++) {
    currentLinks[i].position = i;
    await sb.from('links').update({ position: i }).eq('id', currentLinks[i].id);
  }
  showToast('Link order saved!');
}

async function toggleLinkActive(linkId) {
  const found = currentLinks.find(function (l) { return String(l.id) === String(linkId); });
  if (!found) return;
  found.active = found.active === false;
  renderLinksList(); renderOverview(); renderLivePreview();
  const { error } = await sb.from('links').update({ active: found.active }).eq('id', found.id);
  showToast(error ? 'Could not update link' : (found.active ? 'Link enabled' : 'Link hidden'));
}

function openEditLinkForm(linkId) {
  const found = currentLinks.find(function (l) { return String(l.id) === String(linkId); });
  if (!found) return;
  const card = document.getElementById('linkFormCard');
  if (card) card.classList.remove('hidden');
  document.getElementById('linkFormTitle').textContent = 'Edit Link';
  document.getElementById('saveLinkSubmitBtn').textContent = 'Update Link';
  document.getElementById('editLinkId').value = found.id;
  document.getElementById('newTitle').value = found.title || '';
  document.getElementById('newUrl').value = found.url || '';
  document.getElementById('newIcon').value = found.icon || 'link';
  document.getElementById('newFeatured').checked = Boolean(found.featured);
  const imgUrlEl = document.getElementById('newLinkImageUrl');
  if (imgUrlEl) imgUrlEl.value = getLinkImagesMap(currentProfile)[found.id] || '';
}

function resetLinkForm() {
  const form = document.getElementById('addLinkForm');
  if (form) form.reset();
  const idEl = document.getElementById('editLinkId');
  if (idEl) idEl.value = '';
  const ft = document.getElementById('linkFormTitle');
  if (ft) ft.textContent = 'Add New Link';
  const sbBtn = document.getElementById('saveLinkSubmitBtn');
  if (sbBtn) sbBtn.textContent = 'Save Link';
  const card = document.getElementById('linkFormCard');
  if (card) card.classList.add('hidden');
}

async function saveLinkImageMeta(linkId, imgDataUrl) {
  const socials = Object.assign({}, getSocialsObj(currentProfile));
  const map = Object.assign({}, getLinkImagesMap(currentProfile));
  if (imgDataUrl && imgDataUrl.trim()) map[linkId] = imgDataUrl.trim();
  else delete map[linkId];
  socials._linkImages = map;
  currentProfile.socials = socials;
  await sb.from('profiles').update({ socials: socials, updated_at: new Date().toISOString() }).eq('id', currentUser.id);
}

async function deleteLink(linkId) {
  const { error } = await sb.from('links').delete().eq('id', linkId);
  if (error) return showToast('Error deleting link');
  currentLinks = currentLinks.filter(function (l) { return String(l.id) !== String(linkId); });
  await saveLinkImageMeta(linkId, '');
  renderLinksList(); renderOverview(); renderLivePreview();
  showToast('Link deleted');
}

// ============================================================
// 6B. CREATOR MINI-SHOP CRUD (V14)
// ============================================================
function renderProductsList() {
  const listEl = document.getElementById('editorProductsList');
  const countEl = document.getElementById('productsCountLabel');
  if (!listEl) return;
  if (countEl) countEl.textContent = currentProducts.length + (currentProducts.length === 1 ? ' product' : ' products');

  if (currentProducts.length === 0) {
    listEl.innerHTML = '<div class="sm:col-span-2 glass-panel rounded-2xl p-8 text-center"><p class="text-sm font-semibold text-white mb-1">Your Mini-Shop is empty</p><p class="text-xs text-slate-400">Add your first digital product, coaching link, or affiliate pick to start monetizing your bio.</p></div>';
    return;
  }

  const pImgs = getProductImagesMap(currentProfile);
  listEl.innerHTML = currentProducts.map(function (prod) {
    const imgUrl = normalizeProductImageUrl(pImgs[prod.id] || '');
    const buyUrl = normalizeUrl(prod.payment_url || '#');
    const priceTxt = prod.price_inr ? ('₹' + prod.price_inr) : (prod.price_usd ? ('$' + prod.price_usd) : 'Free / Link');
    return '<div class="glass-panel winter-card rounded-2xl p-4 flex items-center gap-3.5">' +
      '<a href="' + escapeHtml(buyUrl) + '" target="_blank" rel="noopener noreferrer" class="flex items-center gap-3.5 flex-1 min-w-0 group">' +
      (imgUrl
        ? '<img src="' + escapeHtml(imgUrl) + '" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" class="w-14 h-14 rounded-xl object-cover shrink-0 border border-white/15" />'
        : '<div class="w-14 h-14 rounded-xl bg-emerald-500/15 text-emerald-300 flex items-center justify-center shrink-0"><i data-lucide="shopping-bag" class="w-6 h-6"></i></div>') +
      '<div class="flex-1 min-w-0">' +
      '<p class="text-sm font-semibold text-white group-hover:text-sky-300 transition truncate">' + escapeHtml(prod.title) + '</p>' +
      (prod.description ? '<p class="text-xs text-slate-400 truncate mt-0.5">' + escapeHtml(prod.description) + '</p>' : '') +
      '<p class="text-xs font-bold text-emerald-400 mt-1">' + escapeHtml(priceTxt) + '</p>' +
      '</div></a><div class="flex items-center gap-1.5 shrink-0">' +
      '<a href="' + escapeHtml(buyUrl) + '" target="_blank" rel="noopener noreferrer" class="p-2 rounded-xl bg-sky-400/15 hover:bg-sky-400/30 text-sky-200 transition" title="Open Buy Page"><i data-lucide="external-link" class="w-4 h-4"></i></a>' +
      '<button type="button" data-edit-prod="' + escapeHtml(prod.id) + '" class="p-2 rounded-xl bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white transition" title="Edit"><i data-lucide="pencil" class="w-4 h-4"></i></button>' +
      '<button type="button" data-delete-prod="' + escapeHtml(prod.id) + '" class="p-2 rounded-xl bg-white/5 hover:bg-rose-500/20 text-slate-300 hover:text-rose-300 transition" title="Delete"><i data-lucide="trash-2" class="w-4 h-4"></i></button></div></div>';
  }).join('');

  listEl.querySelectorAll('[data-edit-prod]').forEach(function (b) { b.addEventListener('click', function () { openEditProductForm(b.getAttribute('data-edit-prod')); }); });
  listEl.querySelectorAll('[data-delete-prod]').forEach(function (b) { b.addEventListener('click', function () { deleteProduct(b.getAttribute('data-delete-prod')); }); });
  if (window.lucide) window.lucide.createIcons();
}

function openEditProductForm(prodId) {
  const found = currentProducts.find(function (p) { return String(p.id) === String(prodId); });
  if (!found) return;
  const card = document.getElementById('productFormCard');
  if (card) card.classList.remove('hidden');
  document.getElementById('productFormTitle').textContent = 'Edit Product';
  document.getElementById('saveProductSubmitBtn').textContent = 'Update Product';
  document.getElementById('editProductId').value = found.id;
  document.getElementById('prodTitle').value = found.title || '';
  document.getElementById('prodDesc').value = found.description || '';
  document.getElementById('prodUrl').value = found.payment_url || '';
  document.getElementById('prodPriceInr').value = found.price_inr != null ? found.price_inr : '';
  document.getElementById('prodPriceUsd').value = found.price_usd != null ? found.price_usd : '';
  const pImg = normalizeProductImageUrl(getProductImagesMap(currentProfile)[found.id] || '');
  document.getElementById('prodImageUrl').value = pImg;
  updateProdImagePreview(pImg);
}

function resetProductForm() {
  lastProdAutoUrl = '';
  setProdScanningState(false);
  updateProdImagePreview('');
  setProdDetectStatus('Paste any product link to auto-fill title, photo & price', 'info');
  const form = document.getElementById('addProductForm');
  if (form) form.reset();
  const idEl = document.getElementById('editProductId');
  if (idEl) idEl.value = '';
  const ft = document.getElementById('productFormTitle');
  if (ft) ft.textContent = 'Add New Product';
  const sbBtn = document.getElementById('saveProductSubmitBtn');
  if (sbBtn) sbBtn.textContent = 'Save Product';
  const card = document.getElementById('productFormCard');
  if (card) card.classList.add('hidden');
}

async function saveProductImageMeta(prodId, imgDataUrl) {
  const socials = Object.assign({}, getSocialsObj(currentProfile));
  const map = Object.assign({}, getProductImagesMap(currentProfile));
  if (imgDataUrl && imgDataUrl.trim()) map[prodId] = normalizeProductImageUrl(imgDataUrl.trim());
  else delete map[prodId];
  socials._productImages = map;
  currentProfile.socials = socials;
  await sb.from('profiles').update({ socials: socials, updated_at: new Date().toISOString() }).eq('id', currentUser.id);
}

async function deleteProduct(prodId) {
  const { error } = await sb.from('products').delete().eq('id', prodId);
  if (error) return showToast('Error deleting product');
  currentProducts = currentProducts.filter(function (p) { return String(p.id) !== String(prodId); });
  await saveProductImageMeta(prodId, '');
  renderProductsList(); renderLivePreview();
  showToast('Product deleted');
}

function populateProfileForm() {
  if (!currentProfile) return;
  const socials = getSocialsObj(currentProfile);
  const prev = document.getElementById('editorAvatarPreview');
  if (prev) prev.src = currentProfile.avatar_url || getDefaultAvatar(currentProfile.name);
  const pubDisp = document.getElementById('profilePublicUrlDisplay');
  if (pubDisp) pubDisp.textContent = getPublicProfileUrl(currentProfile.handle).replace(/^https?:\/\//, '');
  const setVal = function (id, val) { const el = document.getElementById(id); if (el) el.value = val || ''; };
  setVal('inpName', currentProfile.name);
  setVal('inpHandle', currentProfile.handle);
  setVal('inpBio', currentProfile.bio);
  setVal('inpInsta', socials.instagram);
  setVal('inpYt', socials.youtube);
  setVal('inpTiktok', socials.tiktok);
  setVal('inpWa', socials.whatsapp);
  setVal('inpEmail', socials.email);
  renderGalleryEditor();
}

function renderGalleryEditor() {
  const grid = document.getElementById('editorGalleryGrid');
  if (!grid) return;
  const photos = getGalleryList(currentProfile);
  if (photos.length === 0) {
    grid.innerHTML = '<p class="col-span-2 text-xs text-slate-400">No showcase photos added yet.</p>';
    return;
  }
  grid.innerHTML = photos.map(function (src, idx) {
    return '<div class="relative rounded-xl overflow-hidden aspect-square border border-white/15 group">' +
      '<img src="' + escapeHtml(src) + '" alt="" loading="lazy" decoding="async" class="w-full h-full object-cover" />' +
      '<button type="button" data-del-gallery="' + idx + '" class="absolute top-1.5 right-1.5 w-7 h-7 rounded-full bg-black/70 text-white flex items-center justify-center opacity-90 hover:bg-rose-500 transition"><i data-lucide="x" class="w-3.5 h-3.5"></i></button></div>';
  }).join('');
  grid.querySelectorAll('[data-del-gallery]').forEach(function (btn) {
    btn.addEventListener('click', async function () {
      const idx = Number(btn.getAttribute('data-del-gallery'));
      const socials = Object.assign({}, getSocialsObj(currentProfile));
      socials._gallery = getGalleryList(currentProfile).filter(function (_, i) { return i !== idx; });
      currentProfile.socials = socials;
      await sb.from('profiles').update({ socials: socials, updated_at: new Date().toISOString() }).eq('id', currentUser.id);
      renderGalleryEditor(); renderLivePreview(); showToast('Photo removed');
    });
  });
  if (window.lucide) window.lucide.createIcons();
}

function getEffectiveAppearanceStyle() {
  return appearanceDraft ? Object.assign({}, getStyleConfig(currentProfile), appearanceDraft) : getStyleConfig(currentProfile);
}

function hasUnsavedAppearanceChanges() {
  if (!appearanceDraft || !currentProfile) return false;
  const saved = getStyleConfig(currentProfile);
  const draft = getEffectiveAppearanceStyle();
  return saved.theme !== draft.theme ||
    saved.accent !== draft.accent ||
    saved.btnStyle !== draft.btnStyle ||
    saved.btnSurface !== draft.btnSurface ||
    saved.font !== draft.font ||
    saved.animation !== draft.animation ||
    saved.animationsEnabled !== draft.animationsEnabled ||
    saved.bgEffect !== draft.bgEffect;
}

function renderAppearanceControls() {
  if (!currentProfile) return;
  const saved = getStyleConfig(currentProfile);
  const st = getEffectiveAppearanceStyle();
  const dirty = hasUnsavedAppearanceChanges();

  document.querySelectorAll('.theme-opt').forEach(function (b) {
    const key = b.getAttribute('data-theme');
    b.classList.toggle('active', key === saved.theme);
    b.classList.toggle('previewing', dirty && key === st.theme && key !== saved.theme);
  });
  document.querySelectorAll('.accent-opt').forEach(function (b) {
    b.classList.toggle('active', (b.getAttribute('data-accent') || '').toLowerCase() === (st.accent || '').toLowerCase());
  });
  const customAcc = document.getElementById('customAccentInput');
  if (customAcc && /^#[0-9a-f]{6}$/i.test(st.accent || '')) customAcc.value = st.accent;

  document.querySelectorAll('.btn-style-opt').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-btn-style') === st.btnStyle); });
  document.querySelectorAll('.btn-surface-opt').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-btn-surface') === st.btnSurface); });
  document.querySelectorAll('.anim-opt').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-animation') === st.animation); });
  document.querySelectorAll('.bgfx-opt').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-bgfx') === st.bgEffect); });

  const animToggle = document.getElementById('toggleAnimationsBtn');
  const animLbl = document.getElementById('animationsToggleLabel');
  if (animToggle) {
    animToggle.classList.toggle('is-on', st.animationsEnabled !== false);
    animToggle.setAttribute('aria-checked', st.animationsEnabled !== false ? 'true' : 'false');
  }
  if (animLbl) {
    animLbl.textContent = st.animationsEnabled !== false ? 'Animations On' : 'Animations Off';
    animLbl.className = 'text-[11px] font-semibold ' + (st.animationsEnabled !== false ? 'text-emerald-300' : 'text-[#94A3B8]');
  }

  const fontSel = document.getElementById('appearanceFontSelect');
  if (fontSel) fontSel.value = st.font;

  const prevName = document.getElementById('appearancePreviewThemeName');
  if (prevName) prevName.textContent = (THEME_LABELS[st.theme] || st.theme) + (dirty ? ' • Previewing' : ' • Active');

  const draftBadge = document.getElementById('appearanceDraftBadge');
  const resetBtn = document.getElementById('resetAppearanceBtn');
  if (draftBadge) draftBadge.classList.toggle('hidden', !dirty);
  if (resetBtn) resetBtn.classList.toggle('hidden', !dirty);

  try { applyDashboardAmbience(localStorage.getItem('be_dash_ambience_v24') || 'clay3d'); } catch (e) {}
}

function previewAppearance(patch) {
  if (!currentProfile) return;
  const base = getEffectiveAppearanceStyle();
  appearanceDraft = Object.assign({}, base, patch);
  if (patch.theme) appearanceDraft.theme = resolveNatureTheme(patch.theme);
  renderAppearanceControls();
  renderLivePreview();
}

function resetAppearanceDraft() {
  appearanceDraft = null;
  renderAppearanceControls();
  renderLivePreview();
  showToast('Restored saved design');
}

async function applyAppearanceChanges() {
  if (!currentProfile || !currentUser) return;
  const st = getEffectiveAppearanceStyle();
  await updateAppearance(st);
  appearanceDraft = null;
  renderAppearanceControls();
  renderLivePreview();
}

async function updateAppearance(patch) {
  const socials = Object.assign({}, getSocialsObj(currentProfile));
  const st = Object.assign({}, getStyleConfig(currentProfile), patch);
  const nextTheme = resolveNatureTheme(patch.theme || currentProfile.theme);
  socials._style = {
    accent: st.accent,
    btnStyle: st.btnStyle,
    btnSurface: st.btnSurface || 'glass',
    font: st.font,
    animation: st.animation || 'default',
    animationsEnabled: st.animationsEnabled !== false,
    bgEffect: st.bgEffect || 'balanced'
  };
  currentProfile.theme = nextTheme;
  currentProfile.socials = socials;
  appearanceDraft = null;
  renderAppearanceControls();
  renderLivePreview();
  const { error } = await sb.from('profiles').update({ theme: nextTheme, socials: socials, updated_at: new Date().toISOString() }).eq('id', currentUser.id);
  if (error) {
    showToast('Could not save theme. Please try again.');
  } else {
    showToast((THEME_LABELS[nextTheme] || 'Theme') + ' applied & saved!');
  }
}

function setPreviewViewportMode(mode) {
  const isMobile = mode === 'mobile';
  ['appearancePreviewWrap', 'fullPreviewViewportWrap'].forEach(function (id) {
    const wrap = document.getElementById(id);
    if (!wrap) return;
    wrap.classList.toggle('is-mobile-view', isMobile);
    wrap.classList.toggle('is-desktop-view', !isMobile);
  });
  document.querySelectorAll('.preview-device-btn').forEach(function (btn) {
    btn.classList.toggle('active', btn.getAttribute('data-preview-device') === (isMobile ? 'mobile' : 'desktop'));
  });
}

function renderLivePreview() {
  if (!currentProfile) return;
  const st = getEffectiveAppearanceStyle();
  const previewProfile = Object.assign({}, currentProfile, {
    theme: st.theme,
    socials: Object.assign({}, getSocialsObj(currentProfile), { _style: st })
  });
  const html = buildPublicBioHTML(previewProfile, currentLinks, true, currentProducts);

  const phone = document.getElementById('livePhonePreview');
  if (phone) {
    phone.innerHTML = html;
    bindInteractiveGlow(phone);
  }
  const inlinePrev = document.getElementById('appearanceInlinePreview');
  if (inlinePrev) {
    inlinePrev.innerHTML = html;
    bindInteractiveGlow(inlinePrev);
  }
  if (window.lucide) window.lucide.createIcons();
}

function renderSettings() {
  if (!currentProfile) return;
  const setTxt = function (id, txt) { const el = document.getElementById(id); if (el) el.textContent = txt; };
  setTxt('settingsHandle', '@' + (currentProfile.handle || ''));
  setTxt('settingsEmail', (currentUser && currentUser.email) || '');
  setTxt('settingsPlan', currentProfile.plan === 'pro' ? 'Pro' : 'Free');
  setTxt('settingsVerifiedStatus', currentProfile.verified ? 'Enabled' : 'Off');
  const verCb = document.getElementById('inpVerified');
  if (verCb) verCb.checked = Boolean(currentProfile.verified);
}

async function handleLogout() {
  await sb.auth.signOut();
  try { sessionStorage.removeItem('be_easy_shatter_enter'); } catch (e) {}
  window.location.replace('index.html?home=1');
}

async function ensureUserProfile(user) {
  const { data: existing } = await sb.from('profiles').select('*').eq('id', user.id).maybeSingle();
  if (existing) return existing;
  const meta = user.user_metadata || {};
  const defaultName = meta.full_name || meta.name || (user.email ? user.email.split('@')[0] : 'Creator');
  const defaultAvatar = meta.avatar_url || meta.picture || '';
  const baseHandle = sanitizeHandle(user.email ? user.email.split('@')[0] : defaultName) || ('creator' + Math.floor(1000 + Math.random() * 9000));
  const payload = {
    id: user.id, handle: baseHandle, name: defaultName, bio: '', avatar_url: defaultAvatar,
    theme: 'forest', verified: false, plan: 'free',
    socials: { _usernameClaimed: false, _style: { accent: '#8B5CF6', btnStyle: 'pill', font: 'serif' } }, views: 0
  };
  const { data: created, error } = await sb.from('profiles').insert(payload).select().single();
  if (error) {
    payload.handle = baseHandle + Math.floor(100 + Math.random() * 899);
    const retry = await sb.from('profiles').insert(payload).select().single();
    return retry.data;
  }
  return created;
}

function waitForAuthSession() {
  return new Promise(async function (resolve) {
    try {
      const { data } = await sb.auth.getSession();
      if (data && data.session && data.session.user) return resolve(data.session);
    } catch (e) {}
    const hasOAuth = window.location.hash.includes('access_token') || window.location.search.includes('code=');
    let settled = false;
    const finish = function (sess) {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (sub && sub.data && sub.data.subscription) sub.data.subscription.unsubscribe();
      resolve(sess || null);
    };
    const sub = sb.auth.onAuthStateChange(function (_, sess) { if (sess && sess.user) finish(sess); });
    const timer = setTimeout(async function () {
      try { const { data } = await sb.auth.getSession(); finish(data && data.session ? data.session : null); }
      catch (e) { finish(null); }
    }, hasOAuth ? 4500 : 900);
  });
}

async function initDashboard() {
  if (!document.getElementById('sec-overview')) return;
  try { applyDashboardAmbience(localStorage.getItem('be_dash_ambience_v24') || 'clay3d'); } catch (e) {}
  const session = await waitForAuthSession();
  if (!session || !session.user) return window.location.replace('index.html');
  if (window.location.hash.includes('access_token') || window.location.search.includes('code=')) {
    try { window.history.replaceState({}, document.title, window.location.pathname); } catch (e) {}
  }

  currentUser = session.user;
  currentProfile = await ensureUserProfile(currentUser);
  const [linksRes, prodsRes] = await Promise.all([
    sb.from('links').select('*').eq('user_id', currentUser.id).order('position', { ascending: true }),
    sb.from('products').select('*').eq('user_id', currentUser.id).order('created_at', { ascending: false })
  ]);
  currentLinks = (linksRes && linksRes.data) || [];
  currentProducts = (prodsRes && prodsRes.data) || [];

  const loader = document.getElementById('dashboardLoader');
  if (loader) loader.classList.add('hidden');

  renderOverview(); renderLinksList(); renderProductsList(); populateProfileForm(); renderAppearanceControls(); renderSettings(); renderLivePreview(); bindDashboardEvents(); handleIncomingGrabbedProduct();

  const socials = getSocialsObj(currentProfile);
  if (!currentProfile.handle || socials._usernameClaimed === false) {
    const modal = document.getElementById('setupUsernameModal');
    const nameInp = document.getElementById('setupNameInput');
    const inp = document.getElementById('setupHandleInput');
    if (nameInp && currentProfile.name) nameInp.value = currentProfile.name;
    if (inp && currentProfile.handle) inp.value = currentProfile.handle;
    if (modal) { modal.classList.remove('hidden'); modal.classList.add('flex'); }
    if (inp) setTimeout(function () { inp.focus(); }, 120);
    return;
  }

  let shouldShatter = false;
  try {
    if (sessionStorage.getItem('be_easy_shatter_enter') === '1') {
      sessionStorage.removeItem('be_easy_shatter_enter');
      shouldShatter = true;
    }
  } catch (e) {}
  if (shouldShatter) playGlassShatterAnimation({ label: 'Welcome Back', duration: 540 });
}

function bindDashboardEvents() {
  document.querySelectorAll('.sidebar-link, .mobile-nav-btn, .jump-section-btn').forEach(function (b) {
    b.addEventListener('click', function () { const sec = b.getAttribute('data-section'); if (sec) switchSection(sec); });
  });
  const toggleBtn = document.getElementById('toggleSidebarBtn'), sidebar = document.getElementById('dashboardSidebar');
  if (toggleBtn && sidebar) toggleBtn.addEventListener('click', function () { sidebar.classList.toggle('collapsed'); });

  const accBtn = document.getElementById('accountMenuBtn'), accDrop = document.getElementById('accountDropdown');
  if (accBtn && accDrop) {
    accBtn.addEventListener('click', function (e) { e.stopPropagation(); accDrop.classList.toggle('hidden'); });
    document.addEventListener('click', function () { accDrop.classList.add('hidden'); });
  }
  const notifBtn = document.getElementById('notifBtn');
  if (notifBtn) notifBtn.addEventListener('click', function () { showToast('All synced & live with Supabase!'); });

  ['copyUrlTopBtn', 'previewCopyBtn'].forEach(function (id) {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', function () { copyText(getPublicProfileUrl(currentProfile.handle)); });
  });

  const shareWaBtn = document.getElementById('shareWaBtn');
  if (shareWaBtn) {
    shareWaBtn.addEventListener('click', function () {
      const url = getMobileScanUrl(currentProfile.handle);
      const text = 'Check out my Beeasy.bio links & shop: ' + url;
      if (navigator.share) navigator.share({ title: currentProfile.name || 'Beeasy.bio', text: text, url: url }).catch(function () {});
      else window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });
  }

  const downloadQrBtn = document.getElementById('downloadQrBtn');
  if (downloadQrBtn) {
    downloadQrBtn.addEventListener('click', async function () {
      const qrUrl = 'https://api.qrserver.com/v1/create-qr-code/?size=600x600&data=' + encodeURIComponent(getMobileScanUrl(currentProfile.handle));
      try {
        const res = await fetch(qrUrl);
        const blob = await res.blob();
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = (currentProfile.handle || 'beeasy') + '-qr.png';
        a.click();
        showToast('QR Code downloaded!');
      } catch (e) { window.open(qrUrl, '_blank'); }
    });
  }

  const openAddProdBtn = document.getElementById('openAddProductBtn');
  if (openAddProdBtn) {
    openAddProdBtn.addEventListener('click', function () {
      resetProductForm();
      const card = document.getElementById('productFormCard');
      if (card) card.classList.remove('hidden');
      const uInp = document.getElementById('prodUrl');
      if (uInp) uInp.focus();
    });
  }

  injectProductSmartUI();
  injectChromeGrabberBanner();
  const prodUrlEl = document.getElementById('prodUrl');
  if (prodUrlEl) {
    let prodDebounceT = null;
    const triggerDetect = function (force) {
      const val = prodUrlEl.value.trim();
      if (val && (val.includes('.') || val.startsWith('http'))) {
        runSmartProductAutoDetect(val, force);
      }
    };
    prodUrlEl.addEventListener('paste', function () {
      setTimeout(function () { triggerDetect(true); }, 60);
    });
    prodUrlEl.addEventListener('input', function () {
      clearTimeout(prodDebounceT);
      prodDebounceT = setTimeout(function () { triggerDetect(false); }, 450);
    });
    prodUrlEl.addEventListener('blur', function () { triggerDetect(false); });
  }
  const cancelProdBtn = document.getElementById('cancelProductFormBtn');
  if (cancelProdBtn) cancelProdBtn.addEventListener('click', resetProductForm);

  document.addEventListener('paste', async function (ev) {
    const formCard = document.getElementById('productFormCard');
    if (!formCard || formCard.classList.contains('hidden')) return;
    const items = ev.clipboardData && ev.clipboardData.items;
    if (!items) return;
    for (let i = 0; i < items.length; i++) {
      if (items[i].type && items[i].type.indexOf('image') === 0) {
        const f = items[i].getAsFile();
        if (f) {
          const dataUrl = await compressImageFile(f, 720, 0.8);
          const el = document.getElementById('prodImageUrl');
          if (el) el.value = dataUrl;
          updateProdImagePreview(dataUrl);
          showToast('Product photo pasted!');
          break;
        }
      }
    }
  });

  const prodImgFile = document.getElementById('prodImageFile');
  if (prodImgFile) {
    prodImgFile.addEventListener('change', async function () {
      const f = prodImgFile.files && prodImgFile.files[0];
      if (!f) return;
      const dataUrl = await compressImageFile(f, 720, 0.8);
      const el = document.getElementById('prodImageUrl');
      if (el) el.value = dataUrl;
      updateProdImagePreview(dataUrl);
      showToast('Product photo ready!');
    });
  }

  const addProdForm = document.getElementById('addProductForm');
  if (addProdForm) {
    addProdForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      const editId = document.getElementById('editProductId').value;
      const title = document.getElementById('prodTitle').value.trim();
      const description = document.getElementById('prodDesc').value.trim();
      const payment_url = normalizeUrl(document.getElementById('prodUrl').value);
      const rawInr = document.getElementById('prodPriceInr').value.trim();
      const rawUsd = document.getElementById('prodPriceUsd').value.trim();
      const price_inr = rawInr !== '' ? Number(rawInr) : null;
      const price_usd = rawUsd !== '' ? Number(rawUsd) : null;
      const imgUrl = (document.getElementById('prodImageUrl') && document.getElementById('prodImageUrl').value.trim()) || '';
      if (!title || !payment_url) return showToast('Please enter product title and buy link');

      if (editId) {
        const { data, error } = await sb.from('products').update({ title: title, description: description, payment_url: payment_url, price_inr: price_inr, price_usd: price_usd }).eq('id', editId).select().single();
        if (error) return showToast('Error updating product: ' + error.message);
        const idx = currentProducts.findIndex(function (p) { return String(p.id) === String(editId); });
        if (idx >= 0) currentProducts[idx] = data;
        await saveProductImageMeta(editId, imgUrl);
        showToast('Product updated!');
      } else {
        const { data, error } = await sb.from('products').insert({
          user_id: currentUser.id, title: title, description: description, payment_url: payment_url, price_inr: price_inr, price_usd: price_usd
        }).select().single();
        if (error) return showToast('Error adding product: ' + error.message);
        currentProducts.unshift(data);
        if (imgUrl) await saveProductImageMeta(data.id, imgUrl);
        showToast('Product added to Mini-Shop!');
      }
      resetProductForm(); renderProductsList(); renderLivePreview();
    });
  }

  ['logoutBtn', 'settingsLogoutBtn'].forEach(function (id) {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', handleLogout);
  });

  const openAddBtn = document.getElementById('openAddLinkBtn');
  if (openAddBtn) {
    openAddBtn.addEventListener('click', function () {
      resetLinkForm();
      const card = document.getElementById('linkFormCard');
      if (card) card.classList.remove('hidden');
      const urlInp = document.getElementById('newUrl');
      if (urlInp) urlInp.focus();
    });
  }
  const cancelBtn = document.getElementById('cancelLinkFormBtn');
  if (cancelBtn) cancelBtn.addEventListener('click', resetLinkForm);

  const newUrlEl = document.getElementById('newUrl');
  if (newUrlEl) {
    newUrlEl.addEventListener('paste', function () { setTimeout(function () { if (newUrlEl.value.trim()) runSmartLinkAutoDetect(newUrlEl.value.trim()); }, 40); });
    newUrlEl.addEventListener('blur', function () { if (newUrlEl.value.trim()) runSmartLinkAutoDetect(newUrlEl.value.trim()); });
  }

  const linkImgFile = document.getElementById('newLinkImageFile');
  if (linkImgFile) {
    linkImgFile.addEventListener('change', async function () {
      const f = linkImgFile.files && linkImgFile.files[0];
      if (!f) return;
      const dataUrl = await compressImageFile(f, 800, 0.8);
      const imgUrlEl = document.getElementById('newLinkImageUrl');
      if (imgUrlEl) imgUrlEl.value = dataUrl;
      showToast('Cover photo ready!');
    });
  }

  const addLinkForm = document.getElementById('addLinkForm');
  if (addLinkForm) {
    addLinkForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      const editId = document.getElementById('editLinkId').value;
      const title = document.getElementById('newTitle').value.trim();
      const url = normalizeUrl(document.getElementById('newUrl').value);
      const icon = document.getElementById('newIcon').value || 'link';
      const featured = document.getElementById('newFeatured').checked;
      const imgUrl = (document.getElementById('newLinkImageUrl') && document.getElementById('newLinkImageUrl').value.trim()) || '';
      if (!title || !url) return showToast('Please enter both title and URL');

      if (editId) {
        const { data, error } = await sb.from('links').update({ title: title, url: url, icon: icon, featured: featured }).eq('id', editId).select().single();
        if (error) return showToast('Error updating link: ' + error.message);
        const idx = currentLinks.findIndex(function (l) { return String(l.id) === String(editId); });
        if (idx >= 0) currentLinks[idx] = data;
        await saveLinkImageMeta(editId, imgUrl);
        showToast('Link updated!');
      } else {
        const { data, error } = await sb.from('links').insert({
          user_id: currentUser.id, title: title, url: url, icon: icon, featured: featured, active: true, clicks: 0, position: currentLinks.length
        }).select().single();
        if (error) return showToast('Error adding link: ' + error.message);
        currentLinks.push(data);
        if (imgUrl) await saveLinkImageMeta(data.id, imgUrl);
        showToast('Link added!');
      }
      resetLinkForm(); renderLinksList(); renderOverview(); renderLivePreview();
    });
  }

  const avatarFile = document.getElementById('avatarFileInput');
  if (avatarFile) {
    avatarFile.addEventListener('change', async function () {
      const f = avatarFile.files && avatarFile.files[0];
      if (!f) return;
      const dataUrl = await compressImageFile(f, 360, 0.82);
      currentProfile.avatar_url = dataUrl;
      const prev = document.getElementById('editorAvatarPreview');
      if (prev) prev.src = dataUrl;
      await sb.from('profiles').update({ avatar_url: dataUrl, updated_at: new Date().toISOString() }).eq('id', currentUser.id);
      renderOverview(); renderLivePreview(); showToast('Profile photo updated!');
    });
  }

  const galleryFile = document.getElementById('galleryFileInput');
  if (galleryFile) {
    galleryFile.addEventListener('change', async function () {
      const files = Array.from(galleryFile.files || []);
      if (!files.length) return;
      const existing = getGalleryList(currentProfile), slots = Math.max(0, 4 - existing.length);
      if (slots === 0) return showToast('Maximum 4 showcase photos allowed');
      const next = existing.slice();
      for (let i = 0; i < Math.min(slots, files.length); i++) next.push(await compressImageFile(files[i], 720, 0.78));
      const socials = Object.assign({}, getSocialsObj(currentProfile), { _gallery: next });
      currentProfile.socials = socials;
      await sb.from('profiles').update({ socials: socials, updated_at: new Date().toISOString() }).eq('id', currentUser.id);
      galleryFile.value = '';
      renderGalleryEditor(); renderLivePreview(); showToast('Photo added!');
    });
  }

  const profileForm = document.getElementById('profileForm');
  if (profileForm) {
    profileForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      const name = document.getElementById('inpName').value.trim();
      const handle = sanitizeHandle(document.getElementById('inpHandle').value);
      const bio = document.getElementById('inpBio').value.trim();
      if (!handle) return showToast('Please enter a valid username');
      const socials = Object.assign({}, getSocialsObj(currentProfile), {
        instagram: document.getElementById('inpInsta').value.trim(),
        youtube: document.getElementById('inpYt').value.trim(),
        tiktok: document.getElementById('inpTiktok').value.trim(),
        whatsapp: document.getElementById('inpWa').value.trim(),
        email: document.getElementById('inpEmail').value.trim()
      });
      const { data, error } = await sb.from('profiles').update({ name: name, handle: handle, bio: bio, socials: socials, updated_at: new Date().toISOString() }).eq('id', currentUser.id).select().single();
      if (error) return showToast(error.code === '23505' ? 'Username already taken!' : 'Error saving profile');
      currentProfile = data;
      renderOverview(); renderSettings(); renderLivePreview();
      const pubDisp = document.getElementById('profilePublicUrlDisplay');
      if (pubDisp) pubDisp.textContent = getPublicProfileUrl(currentProfile.handle).replace(/^https?:\/\//, '');
      showToast('Profile saved!');
    });
  }

  document.querySelectorAll('.theme-opt').forEach(function (b) { b.addEventListener('click', function () { previewAppearance({ theme: b.getAttribute('data-theme') }); }); });
  document.querySelectorAll('.accent-opt').forEach(function (b) { b.addEventListener('click', function () { previewAppearance({ accent: b.getAttribute('data-accent') }); }); });
  document.querySelectorAll('.btn-style-opt').forEach(function (b) { b.addEventListener('click', function () { previewAppearance({ btnStyle: b.getAttribute('data-btn-style') }); }); });
  document.querySelectorAll('.btn-surface-opt').forEach(function (b) { b.addEventListener('click', function () { previewAppearance({ btnSurface: b.getAttribute('data-btn-surface') }); }); });
  document.querySelectorAll('.anim-opt').forEach(function (b) { b.addEventListener('click', function () { previewAppearance({ animation: b.getAttribute('data-animation'), animationsEnabled: true }); }); });
  document.querySelectorAll('.bgfx-opt').forEach(function (b) { b.addEventListener('click', function () { previewAppearance({ bgEffect: b.getAttribute('data-bgfx') }); }); });
  document.querySelectorAll('.dash-amb-opt').forEach(function (b) { b.addEventListener('click', function () { applyDashboardAmbience(b.getAttribute('data-ambience')); showToast('Dashboard scene updated!'); }); });

  const customAcc = document.getElementById('customAccentInput');
  if (customAcc) customAcc.addEventListener('input', function () { previewAppearance({ accent: customAcc.value }); });

  const toggleAnimBtn = document.getElementById('toggleAnimationsBtn');
  if (toggleAnimBtn) toggleAnimBtn.addEventListener('click', function () {
    const cur = getEffectiveAppearanceStyle();
    previewAppearance({ animationsEnabled: cur.animationsEnabled === false });
  });

  const fontSel = document.getElementById('appearanceFontSelect');
  if (fontSel) fontSel.addEventListener('change', function () { previewAppearance({ font: fontSel.value }); });

  ['applyAppearanceBtn', 'applyAppearanceBtnBottom'].forEach(function (id) {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', function () { applyAppearanceChanges(); });
  });
  const resetAppBtn = document.getElementById('resetAppearanceBtn');
  if (resetAppBtn) resetAppBtn.addEventListener('click', function () { resetAppearanceDraft(); });

  document.querySelectorAll('.preview-device-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setPreviewViewportMode(btn.getAttribute('data-preview-device') || 'mobile');
    });
  });

  const inpVerified = document.getElementById('inpVerified');
  if (inpVerified) {
    inpVerified.addEventListener('change', async function () {
      currentProfile.verified = inpVerified.checked;
      await sb.from('profiles').update({ verified: currentProfile.verified, updated_at: new Date().toISOString() }).eq('id', currentUser.id);
      renderSettings(); renderLivePreview(); showToast(currentProfile.verified ? 'Verified badge enabled' : 'Verified badge hidden');
    });
  }

  const setupForm = document.getElementById('setupUsernameForm');
  if (setupForm) {
    setupForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      const nameInp = document.getElementById('setupNameInput'), inp = document.getElementById('setupHandleInput'), errEl = document.getElementById('setupUsernameError');
      const displayName = (nameInp && nameInp.value.trim()) || currentProfile.name || 'Creator';
      const handle = sanitizeHandle(inp && inp.value);
      if (!handle || handle.length < 3) {
        if (errEl) { errEl.textContent = 'Username must be at least 3 characters.'; errEl.classList.remove('hidden'); }
        return;
      }
      const btn = document.getElementById('setupUsernameBtn');
      if (btn) { btn.disabled = true; btn.textContent = 'Saving...'; }
      const nextSocials = Object.assign({}, getSocialsObj(currentProfile), { _usernameClaimed: true });
      const { data, error } = await sb.from('profiles').update({ name: displayName, handle: handle, socials: nextSocials, updated_at: new Date().toISOString() }).eq('id', currentUser.id).select().single();
      if (error) {
        if (btn) { btn.disabled = false; btn.textContent = 'Open My Dashboard →'; }
        if (errEl) { errEl.textContent = error.code === '23505' ? 'That username is already taken.' : error.message; errEl.classList.remove('hidden'); }
        return;
      }
      currentProfile = data;
      const modal = document.getElementById('setupUsernameModal');
      if (modal) { modal.classList.add('hidden'); modal.classList.remove('flex'); }
      renderOverview(); populateProfileForm(); renderSettings(); renderLivePreview();
      playGlassShatterAnimation({ label: '@' + handle + ' Live!', duration: 540 });
      showToast('Username claimed! Welcome to your dashboard.');
    });
  }
}

document.addEventListener('DOMContentLoaded', function () {
  if (window.lucide) window.lucide.createIcons();
  bindLoginButtons();
  if (document.getElementById('sec-overview')) initDashboard();
  else if (document.getElementById('publicBioCard')) initPublicBioPage();
});