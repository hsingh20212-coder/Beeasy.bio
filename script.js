const CUTE_BOT_SVG = '<svg class="cute-bot-svg" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g class="bot-antenna"><rect x="30" y="6" width="4" height="11" rx="2" fill="#D57C60"/><circle cx="32" cy="6.5" r="4.5" fill="#F6C453" stroke="#FFFDF9" stroke-width="1.5"/></g><rect x="6" y="27" width="8" height="16" rx="4" fill="#C96F53" stroke="#FFF7EE" stroke-width="1.5"/><rect x="50" y="27" width="8" height="16" rx="4" fill="#C96F53" stroke="#FFF7EE" stroke-width="1.5"/><rect x="11" y="16" width="42" height="36" rx="16" fill="#FFFBF4" stroke="#E4D2BC" stroke-width="2"/><ellipse cx="22" cy="20" rx="6" ry="2.2" fill="#FFFFFF" opacity="0.9"/><rect x="17" y="24" width="30" height="19" rx="9.5" fill="#2D2118"/><g class="bot-eyes"><circle cx="25.5" cy="33" r="3.4" fill="#7BE7C4"/><circle cx="26.5" cy="31.8" r="1.1" fill="#FFFFFF"/><circle cx="38.5" cy="33" r="3.4" fill="#7BE7C4"/><circle cx="39.5" cy="31.8" r="1.1" fill="#FFFFFF"/></g><path d="M28.5 38.2C30.2 39.8 33.8 39.8 35.5 38.2" stroke="#7BE7C4" stroke-width="2" stroke-linecap="round"/><ellipse cx="19" cy="45" rx="3.8" ry="2.1" fill="#F3A791" opacity="0.65"/><ellipse cx="45" cy="45" rx="3.8" ry="2.1" fill="#F3A791" opacity="0.65"/></svg>';
const MINI_BOT_SVG = '<svg class="cute-bot-mini" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="30" y="6" width="4" height="10" rx="2" fill="currentColor" opacity="0.9"/><circle cx="32" cy="6.5" r="4.5" fill="#F6C453"/><rect x="11" y="16" width="42" height="36" rx="16" fill="#FFFBF4" stroke="#E4D2BC" stroke-width="2.5"/><rect x="17" y="24" width="30" height="19" rx="9.5" fill="#2D2118"/><circle cx="25.5" cy="33" r="3.6" fill="#7BE7C4"/><circle cx="38.5" cy="33" r="3.6" fill="#7BE7C4"/><path d="M28.5 38.2C30.2 39.8 33.8 39.8 35.5 38.2" stroke="#7BE7C4" stroke-width="2.2" stroke-linecap="round"/></svg>';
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
  const host = (window.location.hostname || '').toLowerCase();
  if (host === '127.0.0.1' || host === 'localhost' || host === '' || window.location.protocol === 'file:') {
    return window.location.origin + window.location.pathname.replace(/[^/]*$/, '') + 'bio.html?u=' + encodeURIComponent(clean);
  }
  return window.location.origin + '/@' + encodeURIComponent(clean);
}

function getMobileScanUrl(handle) {
  const clean = sanitizeHandle(handle);
  const host = (window.location.hostname || '').toLowerCase();
  if (host === '127.0.0.1' || host === 'localhost' || host === '' || window.location.protocol === 'file:') {
    return LIVE_PUBLIC_ORIGIN + '/@' + encodeURIComponent(clean);
  }
  return getPublicProfileUrl(clean);
}

function getDefaultAvatar(name) {
  return 'https://ui-avatars.com/api/?name=' + encodeURIComponent(name || 'Creator') + '&background=8B5CF6&color=ffffff&size=256&bold=true';
}

function getSocialsObj(profile) {
  return profile && profile.socials && typeof profile.socials === 'object' ? profile.socials : {};
}

const NATURE_THEMES = [];
const PREMIUM_THEMES = ['clay-castle', 'clay-peach', 'clay-sakura', 'clay-ocean', 'clay-lavender', 'clay-mint', 'clay-midnight', 'clay-strawberry'];
const ALL_THEMES = PREMIUM_THEMES.slice();
const THEME_LABELS = {
  'clay-castle': 'Starry Clay Castle',
  'clay-peach': 'Peach Cloud Café',
  'clay-sakura': 'Sakura Clay Garden',
  'clay-ocean': 'Bubblegum Clay Cove',
  'clay-lavender': 'Lavender Moon Dream',
  'clay-mint': 'Mint Matcha Studio',
  'clay-midnight': 'Midnight Clay Galaxy',
  'clay-strawberry': 'Strawberry Cream Clay'
};
const ANIMATION_MODES = ['default', 'aurora-flow', 'floating-particles', 'sakura-fall', 'rain-glass', 'interactive-glow', 'gentle-gradient'];
const BTN_SURFACES = ['glass', 'solid', 'outline'];
const BG_EFFECTS = ['balanced', 'soft-blur', 'vivid', 'minimal'];
const DASH_AMBIENCES = ['clay3d'];
let appearanceDraft = null;

function resolveNatureTheme(rawTheme) {
  return ALL_THEMES.includes(rawTheme) ? rawTheme : 'clay-castle';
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

function getLinkMetaMap(profile) {
  const m = getSocialsObj(profile)._linkMeta;
  return m && typeof m === 'object' ? m : {};
}

function buildLinkBadgeHtml(badge) {
  const b = String(badge || '').trim().toUpperCase();
  if (!b) return '';
  let cls = '';
  if (b === 'FREE') cls = ' is-free';
  else if (b === 'HOT' || b === 'SALE') cls = ' is-hot';
  else if (b === 'WATCH') cls = ' is-watch';
  else if (b === 'LIMITED') cls = ' is-limited';
  else if (b === 'POPULAR') cls = ' is-popular';
  else if (b === 'EXCLUSIVE') cls = ' is-exclusive';
  return '<span class="bio-link-badge-pill' + cls + '">' + escapeHtml(b) + '</span>';
}

function getLinkScheduleState(link, lm, nowMs) {
  const now = typeof nowMs === 'number' ? nowMs : Date.now();
  if (link && link.active === false) return 'paused';
  const meta = lm && typeof lm === 'object' ? lm : {};
  const startMs = meta.startAt ? Date.parse(meta.startAt) : NaN;
  const endMs = meta.endAt ? Date.parse(meta.endAt) : NaN;
  if (!isNaN(startMs) && now < startMs) return 'scheduled';
  if (!isNaN(endMs) && now > endMs) {
    return (meta.fallbackUrl && String(meta.fallbackUrl).trim()) ? 'fallback' : 'expired';
  }
  return 'live';
}

function formatShortScheduleTime(dtStr) {
  if (!dtStr) return '';
  const d = new Date(dtStr);
  if (isNaN(d.getTime())) return '';
  try {
    return d.toLocaleString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  } catch (e) {
    return String(dtStr).replace('T', ' ').slice(0, 16);
  }
}

function buildTrackedLinkUrl(rawUrl, lm) {
  const meta = lm && typeof lm === 'object' ? lm : {};
  const state = getLinkScheduleState({ active: true }, meta);
  const baseRaw = (state === 'fallback' && meta.fallbackUrl) ? meta.fallbackUrl : rawUrl;
  const normalized = normalizeUrl(baseRaw);
  const src = String(meta.utmSource || '').trim();
  const med = String(meta.utmMedium || '').trim();
  const cmp = String(meta.utmCampaign || '').trim();
  if (!src && !med && !cmp) return normalized;
  try {
    const u = new URL(normalized);
    if (src && !u.searchParams.has('utm_source')) u.searchParams.set('utm_source', src);
    if (med && !u.searchParams.has('utm_medium')) u.searchParams.set('utm_medium', med);
    if (cmp && !u.searchParams.has('utm_campaign')) u.searchParams.set('utm_campaign', cmp);
    return u.toString();
  } catch (e) {
    return normalized;
  }
}

function computeAutoDiscount(priceInr, mrpInr, priceUsd, mrpUsd, manualDiscount) {
  const man = String(manualDiscount || '').trim();
  if (man) return man;
  if (priceInr > 0 && mrpInr > priceInr) {
    const pct = Math.round(((mrpInr - priceInr) / mrpInr) * 100);
    if (pct >= 5 && pct <= 95) return pct + '% OFF';
  }
  if (priceUsd > 0 && mrpUsd > priceUsd) {
    const pct = Math.round(((mrpUsd - priceUsd) / mrpUsd) * 100);
    if (pct >= 5 && pct <= 95) return pct + '% OFF';
  }
  return '';
}

function getProductImagesMap(profile) {
  const m = getSocialsObj(profile)._productImages;
  return m && typeof m === 'object' ? m : {};
}

function getProductMetaMap(profile) {
  const m = getSocialsObj(profile)._productMeta;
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
  const subEl = document.getElementById('newLinkSubtitle');
  if (!titleEl || !iconEl) return;

  const mySeq = ++smartDetectSeq;
  iconEl.value = meta.icon;
  if (!titleEl.value.trim()) titleEl.value = meta.suggestedTitle;
  if (meta.thumbnail && imgEl && !imgEl.value.trim()) imgEl.value = meta.thumbnail;
  if (typeof updateLinkLivePreview === 'function') updateLinkLivePreview();
  showToast('Detected ' + meta.platform + ' — scanning via Edge Cache...');

  const applyDetectedData = function (t, img, desc) {
    if (mySeq !== smartDetectSeq) return;
    if (t && (!titleEl.value.trim() || titleEl.value.trim() === meta.suggestedTitle)) {
      const clean = String(t).replace(/\s*[-|•]\s*(YouTube|Instagram|TikTok)$/i, '').trim();
      if (clean) titleEl.value = clean.slice(0, 72);
    }
    if (img && imgEl && !imgEl.value.trim()) imgEl.value = img;
    if (desc && subEl && !subEl.value.trim()) {
      const cleanDesc = String(desc).replace(/\s+/g, ' ').trim();
      if (cleanDesc.length >= 8) subEl.value = cleanDesc.slice(0, 78);
    }
    if (typeof updateLinkLivePreview === 'function') updateLinkLivePreview();
  };

  // 1. Primary: Beeasy Cloudflare Worker /api/scrape Edge Cache (<30ms cached, zero external rate-limit)
  try {
    const apiBase = (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost' || window.location.hostname === '')
      ? LIVE_PUBLIC_ORIGIN : window.location.origin;
    const wRes = await fetchWithTimeout(apiBase + '/api/scrape?url=' + encodeURIComponent(meta.url), {}, 7500);
    if (wRes && wRes.ok) {
      const wJson = await wRes.json();
      const wd = wJson && wJson.data;
      if (wd && (wd.title || wd.image)) {
        applyDetectedData(wd.title || '', wd.image || '', wd.description || '');
        showToast('Smart-detected ' + meta.platform + '!');
        return;
      }
    }
  } catch (e) {}

  // 2. Fallback: Microlink API
  try {
    const resp = await fetch('https://api.microlink.io/?url=' + encodeURIComponent(meta.url));
    if (!resp.ok) return;
    const json = await resp.json();
    if (mySeq !== smartDetectSeq || !json || !json.data) return;
    const d = json.data;
    const ogImg = (d.image && d.image.url) || (d.logo && d.logo.url) || '';
    applyDetectedData(d.title || '', ogImg, d.description || '');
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

  const prodTitleEl = document.getElementById('prodTitle');
  if (prodTitleEl && !prodTitleEl.dataset.catBound) {
    prodTitleEl.dataset.catBound = '1';
    prodTitleEl.addEventListener('input', function () {
      const cEl = document.getElementById('prodCategory');
      const uEl = document.getElementById('prodUrl');
      if (cEl && (!cEl.value || cEl.value === 'General')) {
        const dc = autoDetectProductCategory(prodTitleEl.value, '', uEl ? uEl.value : '');
        if (dc && dc !== 'General') cEl.value = dc;
      }
    });
  }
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

function stripPromoPricePhrases(text) {
  return String(text || '')
    .replace(/(?:free delivery|free shipping|orders?\s+(?:over|above)|cashback|emi|per month|\/mo|save|flat|extra|off|discount|coupon|voucher|bank offer|exchange|up\s+to|starting|under|below|delivery\s+charge|shipping\s+fee)(?:\s+(?:on|orders?|over|above|starts?|at|from|of|up|to|with|for)){0,4}\s*[:\-]?\s*(?:₹|Rs\.?|INR|US\$|\$|USD|€|£)?\s*[0-9][0-9,]*(?:\.[0-9]{1,2})?(?:\s*\/\s*mo(?:nth)?)?/gi, ' ');
}

function parsePriceFromText(text) {
  const s = stripPromoPricePhrases(text);
  const out = { inr: '', usd: '' };
  const inrMatch = s.match(/(?:₹|Rs\.?|INR)\s*([0-9][0-9,]*(?:\.[0-9]{1,2})?)/i);
  if (inrMatch) {
    const num = Math.round(parseFloat(inrMatch[1].replace(/,/g, '')));
    if (!isNaN(num) && num >= 10 && num < 10000000) out.inr = String(num);
  }
  const usdMatch = s.match(/(?:US\$|\$|USD|€|EUR|£|GBP)\s*([0-9][0-9,]*(?:\.[0-9]{1,2})?)/i);
  if (usdMatch) {
    const num = parseFloat(usdMatch[1].replace(/,/g, ''));
    if (!isNaN(num) && num >= 0.5 && num < 100000) out.usd = String(num);
  }
  return out;
}

const BAD_PROD_TITLE_RE = /(server busy|robot check|are you a robot|sorry!?\s*something went wrong|something went wrong|access denied|just a moment|attention required|service unavailable|page not found|continue shopping|security check|verify you are human|captcha|too many requests|403 forbidden|404 not found|500 internal|502 bad gateway|503 service|please wait|checking your browser|enable javascript|blocked|pardon our interruption|request blocked|unusual traffic|online shopping site|shop online in india|lowest prices|sign in|log in|login|my account|shopping cart|welcome to|redirecting|open in app|bot detection|human verification)/i;
const BARE_PROD_SITE_RE = /^(amazon\.in|amazon\.com|amazon\.co\.uk|amazon\.eu|amazon\.de|amazon|amzn|flipkart\.com|flipkart|myntra|meesho|ajio|nykaa|gumroad|etsy|shopify|ebay|walmart|target|aliexpress|error|loading|home|shop|store|product)$/i;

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
  if (/(sprite|icon|logo|favicon|badge|prime|rating|star|arrow|banner|pixel|1x1|blank|transparent|avatar|flag|captcha|sorry|dog|nav-logo|play-button|\/G\/01\/|\/G\/31\/|\/G\/02\/|grey-pixel|flipkart-logo|fk-p-linchpin|\/www\/linchpin|\/promos\/|flixcart\.com\/www\/|static-assets-web\.flixcart\.com|images-eu\.ssl-images-amazon\.com\/images\/G\/|m\.media-amazon\.com\/images\/G\/|bing\.com|microsoft\.com|placeholder|no-image|default-og)/i.test(u)) {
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
  return cleaned.slice(0, 96);
}

function extractProductFromHtml(html, sourceUrl) {
  const res = { title: '', description: '', image: '', inr: '', usd: '', quality: 0 };
  if (!html || typeof html !== 'string' || html.length < 200) return res;
  try {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const rawDocTitle = doc.title || '';
    if (BAD_PROD_TITLE_RE.test(rawDocTitle) && !html.includes('application/ld+json') && !html.includes('productTitle')) {
      return res;
    }
    const getMeta = function (sel) {
      const m = doc.querySelector(sel);
      return m ? (m.getAttribute('content') || '').trim() : '';
    };
    const isIndiaSite = /\.in\b|flipkart|myntra|meesho|nykaa|ajio/i.test(String(sourceUrl || ''));
    let hasStructured = false;

    const ldScripts = doc.querySelectorAll('script[type="application/ld+json"]');
    ldScripts.forEach(function (sc) {
      try {
        const parsed = JSON.parse(sc.textContent || '');
        const list = Array.isArray(parsed) ? parsed : (parsed['@graph'] ? parsed['@graph'] : [parsed]);
        list.forEach(function (item) {
          if (!item || typeof item !== 'object') return;
          const t = String(item['@type'] || '').toLowerCase();
          if (t.includes('product') || item.offers) {
            hasStructured = true;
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

    if (!res.title) res.title = getMeta('meta[property="og:title"]') || getMeta('meta[name="twitter:title"]') || rawDocTitle;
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
    if (!res.image && hasStructured) {
      res.image = pickBestProductImageFromText(html);
    }
    if (!res.inr && !res.usd) {
      const pEl = doc.querySelector('#corePriceDisplay_desktop_feature_div .a-price-whole, .priceToPay .a-price-whole, .a-price-whole, ._30jeq3, .Nx9bqj, [itemprop="price"], .woocommerce-Price-amount, .price-item--sale, .price-item--regular, .product-price, [data-product-price]');
      if (pEl) {
        const rawP = (pEl.getAttribute('content') || pEl.textContent || '').trim();
        const pr = parsePriceFromText(rawP);
        if (pr.inr) res.inr = pr.inr;
        else if (pr.usd) res.usd = pr.usd;
        else {
          const n = parseFloat(rawP.replace(/[^0-9.]/g, ''));
          if (!isNaN(n) && n >= 10 && n < 10000000) {
            if (isIndiaSite) res.inr = String(Math.round(n));
            else res.usd = String(n);
          }
        }
      }
    }
    res.quality = hasStructured ? 90 : ((res.title || res.image || res.inr || res.usd) ? 72 : 0);
  } catch (e) {}
  return res;
}

function pickBestProductImageFromText(text) {
  const s = String(text || '');
  const urls = [];
  const rawRe = /(https?:\/\/(?:m\.media-amazon\.com\/images\/I\/|images-[a-z]+\.ssl-images-amazon\.com\/images\/I\/|rukminim[0-9]*\.flixcart\.com\/image\/|assets\.myntassets\.com\/|images\.meesho\.com\/images\/products\/|assets\.ajio\.com\/|images-static\.nykaa\.com\/|cdn\.shopify\.com\/s\/files\/|public-files\.gumroad\.com\/|i\.etsystatic\.com\/|i\.ebayimg\.com\/|i5\.walmartimages\.com\/|ae01\.alicdn\.com\/|static\.nike\.com\/)[^\s"'()<>\\]+\.(?:jpg|jpeg|png|webp)[^\s"'()<>\\]*)/gi;
  let m;
  while ((m = rawRe.exec(s)) !== null) urls.push(m[1].replace(/\\u002F/g, '/'));
  const cleanList = urls.filter(isValidProductImageUrl);
  return normalizeProductImageUrl(cleanList[0] || '');
}

function parseJinaReaderText(text) {
  const out = { title: '', description: '', image: '', inr: '', usd: '', finalUrl: '', quality: 0 };
  if (!text || typeof text !== 'string' || text.length < 60) return out;
  const tMatch = text.match(/^Title:\s*(.+)$/m);
  const rawTitle = (tMatch && tMatch[1]) ? tMatch[1].trim() : '';
  const uMatch = text.match(/^URL Source:\s*(https?:\/\/\S+)$/m);
  const finalUrl = (uMatch && uMatch[1]) ? uMatch[1].trim() : '';

  if (BAD_PROD_TITLE_RE.test(rawTitle) || /\/login|\/signin|\/ap\/signin|captcha|robot/i.test(finalUrl)) {
    return out;
  }

  const bodyIdx = text.indexOf('Markdown Content:');
  const body = bodyIdx >= 0 ? text.slice(bodyIdx + 17) : text;
  if (BAD_PROD_TITLE_RE.test(body.slice(0, 600)) && body.length < 1500) {
    return out;
  }

  out.title = cleanProductTitle(rawTitle);
  out.finalUrl = finalUrl;
  out.image = pickBestProductImageFromText(body);

  const headSlice = body.slice(0, 3500);
  const pr = parsePriceFromText((out.title || '') + ' ' + headSlice);
  out.inr = pr.inr;
  out.usd = pr.usd;
  out.discount = autoDetectDiscountTag((out.title || '') + ' ' + headSlice);
  out.category = autoDetectProductCategory(out.title, '', out.finalUrl || '');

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
  out.quality = (out.title || out.image || out.inr || out.usd) ? 55 : 0;
  return out;
}

function autoDetectProductCategory(title, desc, urlStr) {
  const text = (String(title || '') + ' ' + String(desc || '') + ' ' + String(urlStr || '')).toLowerCase();
  if (!text.trim()) return 'General';
  if (/nykaa|purplle|sephora|serum|sunscreen|moisturizer|face\s?wash|lipstick|makeup|perfume|deo\b|deodorant|cologne|attar|shampoo|conditioner|skincare|cleanser|toner|cream|lotion|hair\s?oil|cosmetic|kajal|mascara|foundation|concealer|lip\s?balm|soap|body\s?wash|grooming|trimmer|razor|epilator|hair\s?dryer|straightener/.test(text)) {
    return 'Beauty & Care';
  }
  if (/gumroad|topmate|cosmofeed|preset|lut\b|notion\s?template|ebook|e-book|pdf\s?guide|figma|canva|digital\s?download|wallpaper|template|software|plugin|saas/.test(text)) {
    return 'Digital & Presets';
  }
  if (/course|masterclass|bootcamp|workshop|book\b|books\b|novel|paperback|hardcover|kindle|study\s?guide|exam|ncert|udemy|coursera|diary|notebook|stationery/.test(text)) {
    return 'Books & Courses';
  }
  if (/whey|protein|creatine|dumbbell|yoga|gym\b|fitness|resistance\s?band|treadmill|supplement|pre-?workout|shaker|kettlebell|skipping\s?rope|cycle|bicycle|cricket|badminton|football|sport/.test(text)) {
    return 'Fitness & Health';
  }
  if (/iphone|samsung|oneplus|redmi|realme|xiaomi|vivo|oppo|pixel|mobile|smartphone|phone|laptop|macbook|ipad|tablet|earbud|airdope|airpod|earphone|headphone|headset|neckband|tws\b|speaker|bluetooth|charger|adapter|power\s?bank|powerbank|cable|tripod|gimbal|microphone|mic\b|camera|lens|keyboard|mouse|monitor|ssd|pendrive|hard\s?disk|router|smart\s?watch|smartwatch|gadget|ring\s?light|drone|usb|led\s?strip|webcam|ps5|xbox|gaming|cover|case|tempered|electronics|tech/.test(text)) {
    return 'Tech & Gadgets';
  }
  if (/trolley|luggage|suitcase|backpack|duffel|travel|bottle|flask|thermos|mug|cup|tiffin|lunch\s?box|pillow|bedsheet|curtain|lamp|decor|kitchen|mixer|blender|grinder|juicer|cookware|cooker|pan\b|kadhai|tawa|kettle|toaster|iron|vacuum|heater|cooler|fan\b|fridge|ac\b|tv\b|organizer|chair|desk|table|sofa|mat\b|rug|carpet|towel|clock|mirror|frame|umbrella|home/.test(text)) {
    return 'Home & Travel';
  }
  if (/myntra|ajio|zara|h&m|snitch|kurti|kurta|saree|sari|lehenga|shirt|t-?shirt|tshirt|hoodie|sweatshirt|sweater|cardigan|jacket|blazer|coat|jeans|denim|cargo|trouser|pant|jogger|trackpant|short|skirt|dress|gown|top\b|blouse|suit|sherwani|sneaker|shoe|heel|sandal|slipper|chappal|loafer|boot|clog|crocs|watch|sunglass|handbag|sling|tote|purse|clutch|wallet|bag\b|jewel|ring\b|necklace|bracelet|chain|earring|bangle|belt|cap\b|hat\b|scarf|dupatta|socks|fashion|apparel|clothing|wear/.test(text)) {
    return 'Fashion & Style';
  }
  return 'General';
}

function autoDetectDiscountTag(rawText) {
  const s = String(rawText || '');
  const m =
    s.match(/-\s*([1-8]\d|9[0-2]|[5-9])\s*%/i) ||
    s.match(/\b([1-8]\d|9[0-2]|[5-9])\s*%\s*(?:off|discount|save)\b/i) ||
    s.match(/(?:save|flat|extra|upto|up\s*to)\s*([1-8]\d|9[0-2]|[5-9])\s*%/i);
  if (m && m[1]) return m[1] + '% OFF';
  return '';
}

async function runSmartProductAutoDetect(rawUrl, forceOverwrite) {
  const rawStr = String(rawUrl || '').trim();
  const sharePre = parseAppShareText(rawStr);
  const urlStr = sharePre.url || normalizeUrl(rawStr);
  if (!urlStr || !/^https?:\/\//i.test(urlStr)) return;

  const prodUrlInput = document.getElementById('prodUrl');
  const deliveryInpCheck = document.getElementById('prodDeliveryUrl');
  const fromDeliveryField = Boolean(deliveryInpCheck && deliveryInpCheck.value.trim() === urlStr);
  if (!fromDeliveryField && prodUrlInput && prodUrlInput.value.trim() !== urlStr) {
    prodUrlInput.value = urlStr;
  }
  const isNewUrl = urlStr !== lastProdAutoUrl;
  if (!forceOverwrite && !isNewUrl) return;
  lastProdAutoUrl = urlStr;

  const titleEl = document.getElementById('prodTitle');
  const descEl = document.getElementById('prodDesc');
  const inrEl = document.getElementById('prodPriceInr');
  const usdEl = document.getElementById('prodPriceUsd');
  const imgEl = document.getElementById('prodImageUrl');
  const catEl = document.getElementById('prodCategory');
  const discEl = document.getElementById('prodDiscount');
  if (!titleEl) return;

  // When a brand-new link is pasted (or re-detect clicked), clear stale fields from any previous product!
  const shouldClearOld = forceOverwrite || isNewUrl;
  if (shouldClearOld) {
    titleEl.value = '';
    if (descEl) descEl.value = '';
    if (inrEl) inrEl.value = '';
    if (usdEl) usdEl.value = '';
    if (imgEl) imgEl.value = '';
    if (catEl) catEl.value = 'General';
    if (discEl) discEl.value = '';
    updateProdImagePreview('');
  }

  const mySeq = ++smartProdSeq;
  const brand = getSiteBrand(urlStr);
  const slugTitle = extractTitleFromProductUrl(urlStr);

  const merged = {
    title: sharePre.title || '',
    description: '',
    image: '',
    inr: sharePre.inr || '',
    usd: sharePre.usd || '',
    discount: autoDetectDiscountTag(rawStr),
    category: '',
    finalUrl: urlStr
  };
  const scores = {
    title: sharePre.title ? 85 : 0,
    description: 0,
    image: 0,
    inr: sharePre.inr ? 85 : 0,
    usd: sharePre.usd ? 85 : 0,
    discount: merged.discount ? 75 : 0,
    category: 0
  };

  if (sharePre.title) titleEl.value = sharePre.title;
  else if (slugTitle) titleEl.value = slugTitle;
  if (sharePre.inr && inrEl) inrEl.value = sharePre.inr;
  if (sharePre.usd && usdEl) usdEl.value = sharePre.usd;

  setProdScanningState(true, brand.name);
  setProdDetectStatus('Scanning store for verified title, photo & price...', 'info');

  const apiBase = (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost' || window.location.hostname === '')
    ? LIVE_PUBLIC_ORIGIN
    : window.location.origin;

  let finished = false;
  let safetyTimer = null;
  let workerDone = false;

  function applyLiveFields() {
    if (mySeq !== smartProdSeq) return;
    if (merged.title) {
      titleEl.value = merged.title;
      titleEl.classList.remove('be-field-scanning');
    }
    if (descEl && merged.description) {
      descEl.value = String(merged.description).replace(/\s+/g, ' ').trim().slice(0, 118);
    }
    if (imgEl && merged.image) {
      imgEl.value = merged.image;
      imgEl.classList.remove('be-field-scanning');
      updateProdImagePreview(merged.image);
    }
    const dropsSlotEl = document.getElementById('dropsFormSlot');
    const prodCardEl = document.getElementById('productFormCard');
    const isDropsAutoMode = Boolean(dropsSlotEl && prodCardEl && dropsSlotEl.contains(prodCardEl));
    if (!isDropsAutoMode && inrEl && merged.inr) {
      inrEl.value = merged.inr;
      inrEl.classList.remove('be-field-scanning');
    } else if (isDropsAutoMode && inrEl) {
      inrEl.classList.remove('be-field-scanning');
    }
    if (!isDropsAutoMode && usdEl && merged.usd) {
      usdEl.value = merged.usd;
      usdEl.classList.remove('be-field-scanning');
    } else if (isDropsAutoMode && usdEl) {
      usdEl.classList.remove('be-field-scanning');
    }
    if (catEl && (!catEl.value || catEl.value === 'General')) {
      const detectedCat = (merged.category && merged.category !== 'General')
        ? merged.category
        : autoDetectProductCategory(merged.title, merged.description, merged.finalUrl || urlStr);
      if (detectedCat && detectedCat !== 'General') catEl.value = detectedCat;
    }
    if (discEl && !discEl.value.trim()) {
      const detectedDisc = merged.discount || autoDetectDiscountTag(rawStr + ' ' + merged.title + ' ' + merged.description);
      if (detectedDisc) discEl.value = detectedDisc;
    }
  }

  function finishScan() {
    if (finished || mySeq !== smartProdSeq) return;
    finished = true;
    if (safetyTimer) clearTimeout(safetyTimer);

    if (!merged.title) merged.title = slugTitle || extractTitleFromProductUrl(merged.finalUrl) || '';
    applyLiveFields();
    setProdScanningState(false);

    const found = [];
    if (merged.title) found.push('Title');
    if (merged.image) found.push('Photo');
    if (merged.inr || merged.usd) found.push('Price');
    if (catEl && catEl.value && catEl.value !== 'General') found.push('Category');
    if (discEl && discEl.value.trim()) found.push('Discount');

    const dropsSlotFin = document.getElementById('dropsFormSlot');
    const prodCardFin = document.getElementById('productFormCard');
    const isDropsFin = Boolean(dropsSlotFin && prodCardFin && dropsSlotFin.contains(prodCardFin));
    if (isDropsFin && (merged.title || merged.image)) {
      const dropFound = found.filter(function (x) { return x !== 'Price'; });
      const dMsg = 'Auto-filled ' + (dropFound.length ? dropFound.join(', ') : 'Details') + ' — now set your own Price!';
      setProdDetectStatus('✓ ' + dMsg, 'ok');
      showToast(dMsg);
    } else if (merged.title && merged.image && (merged.inr || merged.usd)) {
      const msg = 'Auto-filled ' + found.join(', ') + '!';
      setProdDetectStatus('✓ ' + msg, 'ok');
      showToast(msg);
    } else if (found.length > 0) {
      const missing = [];
      if (!merged.image) missing.push('Photo');
      if (!merged.inr && !merged.usd) missing.push('Price');
      const hint = missing.length ? ' (Store blocked ' + missing.join(' & ') + ' — add manually or use 1-Click Grabber)' : '';
      setProdDetectStatus('✓ Found ' + found.join(', ') + hint, 'ok');
      showToast('Auto-filled ' + found.join(', '));
    } else {
      setProdDetectStatus('Store blocked auto-fetch — use 1-Click Grabber on laptop or enter details / Pick Photo.', 'warn');
      showToast('Store blocked auto-fetch — enter details or use Grabber');
    }
  }

  function ingestSource(r) {
    if (!r || finished || mySeq !== smartProdSeq) return;
    const q = r.quality || 50;
    let changed = false;

    if (r.title && q > scores.title) { merged.title = r.title; scores.title = q; changed = true; }
    if (r.description && q > scores.description) { merged.description = r.description; scores.description = q; changed = true; }
    if (r.image && isValidProductImageUrl(r.image) && q > scores.image) {
      merged.image = normalizeProductImageUrl(r.image);
      scores.image = q;
      changed = true;
    }
    if (r.inr && q > scores.inr) { merged.inr = r.inr; scores.inr = q; changed = true; }
    if (r.usd && q > scores.usd) { merged.usd = r.usd; scores.usd = q; changed = true; }
    if (r.discount && q > scores.discount) { merged.discount = r.discount; scores.discount = q; changed = true; }
    if (r.category && r.category !== 'General' && q > scores.category) { merged.category = r.category; scores.category = q; changed = true; }
    if (r.finalUrl && r.finalUrl.length > merged.finalUrl.length) {
      merged.finalUrl = r.finalUrl;
      const expSlug = extractTitleFromProductUrl(r.finalUrl);
      if (!merged.title && expSlug && 20 > scores.title) {
        merged.title = expSlug;
        scores.title = 20;
        changed = true;
      }
    }

    if (changed) {
      applyLiveFields();
      const soFar = [];
      if (merged.title) soFar.push('Title');
      if (merged.image) soFar.push('Photo');
      if (merged.inr || merged.usd) soFar.push('Price');

      const highConfidenceComplete =
        merged.title && scores.title >= 75 &&
        merged.image && scores.image >= 75 &&
        ((merged.inr && scores.inr >= 75) || (merged.usd && scores.usd >= 75));

      if (highConfidenceComplete && workerDone) {
        finishScan();
      } else if (soFar.length > 0) {
        setProdDetectStatus('✓ Found ' + soFar.join(', ') + ' — verifying...', 'info');
      }
    }
  }

  function buildSourcePromises(targetUrl) {
    const jobs = [];

    // 1. Beeasy Worker /api/scrape v11 (Primary, highest trust)
    jobs.push(
      fetchWithTimeout(apiBase + '/api/scrape?url=' + encodeURIComponent(targetUrl), {}, 9000)
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) {
          workerDone = true;
          if (!j || !j.data) return null;
          const d = j.data;
          return {
            title: cleanProductTitle(d.title || ''),
            description: (d.description && !BAD_PROD_TITLE_RE.test(d.description)) ? String(d.description).replace(/\s+/g, ' ').trim() : '',
            image: isValidProductImageUrl(d.image) ? normalizeProductImageUrl(d.image) : '',
            inr: d.inr || '',
            usd: d.usd || '',
            finalUrl: d.finalUrl || '',
            quality: 95
          };
        })
        .catch(function () { workerDone = true; return null; })
    );

    // 2. Shopify Public Product JSON API (100% exact on Shopify stores)
    try {
      const uObj = new URL(targetUrl);
      const shopifyM = uObj.pathname.match(/\/products\/([^/?#]+)/i);
      if (shopifyM && shopifyM[1]) {
        const jsonEndpoint = uObj.origin + '/products/' + shopifyM[1] + '.json';
        jobs.push(
          fetchWithTimeout('https://api.allorigins.win/raw?url=' + encodeURIComponent(jsonEndpoint), {}, 6000)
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
                finalUrl: targetUrl,
                quality: 100
              };
            })
            .catch(function () { return null; })
        );
      }
    } catch (e) {}

    // 3. Dub.co Metatags (OG title + image)
    jobs.push(
      fetchWithTimeout('https://api.dub.co/metatags?url=' + encodeURIComponent(targetUrl), {}, 6000)
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) {
          if (!d) return null;
          const t = cleanProductTitle(d.title || '');
          const desc = (d.description && !BAD_PROD_TITLE_RE.test(d.description)) ? String(d.description).replace(/\s+/g, ' ').trim() : '';
          const img = isValidProductImageUrl(d.image) ? normalizeProductImageUrl(d.image) : '';
          const pr = parsePriceFromText((t || '') + ' ' + desc);
          return { title: t, description: desc, image: img, inr: pr.inr, usd: pr.usd, finalUrl: '', quality: 75 };
        })
        .catch(function () { return null; })
    );

    // 4. Microlink API
    jobs.push(
      fetchWithTimeout('https://api.microlink.io/?url=' + encodeURIComponent(targetUrl), {}, 6500)
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) {
          if (!j || !j.data) return null;
          const d = j.data;
          const t = cleanProductTitle(d.title || '');
          const desc = (d.description && !BAD_PROD_TITLE_RE.test(d.description)) ? String(d.description).replace(/\s+/g, ' ').trim() : '';
          const rawImg = (d.image && d.image.url) || '';
          const img = isValidProductImageUrl(rawImg) ? normalizeProductImageUrl(rawImg) : '';
          const pr = parsePriceFromText((t || '') + ' ' + desc);
          return { title: t, description: desc, image: img, inr: pr.inr, usd: pr.usd, finalUrl: d.url || '', quality: 75 };
        })
        .catch(function () { return null; })
    );

    // 5. JsonLink Extractor
    jobs.push(
      fetchWithTimeout('https://jsonlink.io/api/extract?url=' + encodeURIComponent(targetUrl), {}, 6500)
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) {
          if (!d) return null;
          const t = cleanProductTitle(d.title || '');
          const desc = (d.description && !BAD_PROD_TITLE_RE.test(d.description)) ? String(d.description).replace(/\s+/g, ' ').trim() : '';
          const rawImg = (Array.isArray(d.images) && d.images[0]) ? d.images[0] : '';
          const img = isValidProductImageUrl(rawImg) ? normalizeProductImageUrl(rawImg) : '';
          const pr = parsePriceFromText((t || '') + ' ' + desc);
          return { title: t, description: desc, image: img, inr: pr.inr, usd: pr.usd, finalUrl: d.url || '', quality: 72 };
        })
        .catch(function () { return null; })
    );

    // 6. Jina Reader (strictly filtered — only store CDN images & non-promo prices)
    jobs.push(
      fetchWithTimeout('https://r.jina.ai/' + targetUrl, {}, 7500)
        .then(function (r) { return r.ok ? r.text() : ''; })
        .then(function (txt) {
          if (!txt || txt.length < 60) return null;
          const p = parseJinaReaderText(txt);
          if (!p.quality) return null;
          return p;
        })
        .catch(function () { return null; })
    );

    // 7. AllOrigins HTML parser (strictly rejects captcha/login walls)
    jobs.push(
      fetchWithTimeout('https://api.allorigins.win/get?url=' + encodeURIComponent(targetUrl), {}, 7000)
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) {
          if (!j || !j.contents) return null;
          const ex = extractProductFromHtml(j.contents, targetUrl);
          if (!ex.quality) return null;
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

    // 8. NoEmbed oEmbed fallback (creator stores & media)
    jobs.push(
      fetchWithTimeout('https://noembed.com/embed?url=' + encodeURIComponent(targetUrl), {}, 4500)
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) {
          if (!d || d.error) return null;
          const t = cleanProductTitle(d.title || '');
          const img = isValidProductImageUrl(d.thumbnail_url) ? normalizeProductImageUrl(d.thumbnail_url) : '';
          const pr = parsePriceFromText(t || '');
          return { title: t, description: '', image: img, inr: pr.inr, usd: pr.usd, finalUrl: '', quality: 70 };
        })
        .catch(function () { return null; })
    );

    return jobs;
  }

  // Hard 10s cap so animation NEVER gets stuck spinning
  safetyTimer = setTimeout(function () {
    finishScan();
  }, 10000);

  const jobs = buildSourcePromises(urlStr);
  let remaining = jobs.length;
  jobs.forEach(function (p) {
    p.then(function (res) {
      ingestSource(res);
    }).finally(function () {
      remaining--;
      if (remaining <= 0) {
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
  try { localStorage.setItem('be_dash_ambience_v30', clean); } catch (e) {}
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

const DEFAULT_PROFILE_SECTION_ORDER = ['links', 'video', 'gallery', 'growth'];

function getProfileExt(profile) {
  const socials = getSocialsObj(profile);
  const raw = (socials && socials._profileExt && typeof socials._profileExt === 'object') ? socials._profileExt : {};
  const validKeys = DEFAULT_PROFILE_SECTION_ORDER;
  let order = Array.isArray(raw.sectionOrder) ? raw.sectionOrder.filter(function (k) { return validKeys.includes(k); }) : [];
  validKeys.forEach(function (k) { if (!order.includes(k)) order.push(k); });
  const hidden = Array.isArray(raw.hiddenSections) ? raw.hiddenSections.filter(function (k) { return validKeys.includes(k); }) : [];
  return {
    coverUrl: typeof raw.coverUrl === 'string' ? raw.coverUrl.trim() : '',
    videoUrl: typeof raw.videoUrl === 'string' ? raw.videoUrl.trim() : '',
    videoTitle: typeof raw.videoTitle === 'string' ? raw.videoTitle.trim() : '',
    sectionOrder: order,
    hiddenSections: hidden,
    nicheTemplate: typeof raw.nicheTemplate === 'string' ? raw.nicheTemplate : ''
  };
}

function parseVideoEmbedUrl(rawUrl) {
  const s = String(rawUrl || '').trim();
  if (!s) return '';
  let ytMatch = s.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  if (ytMatch && ytMatch[1]) {
    return 'https://www.youtube-nocookie.com/embed/' + ytMatch[1] + '?rel=0';
  }
  let vimeoMatch = s.match(/vimeo\.com\/(?:video\/)?(\d{5,12})/);
  if (vimeoMatch && vimeoMatch[1]) {
    return 'https://player.vimeo.com/video/' + vimeoMatch[1];
  }
  return '';
}

const CREATOR_NICHE_TEMPLATES = {
  influencer: {
    label: 'Influencer',
    theme: 'clay-peach',
    accent: '#C96F53',
    font: 'fredoka',
    btnStyle: 'pill',
    sectionOrder: ['links', 'video', 'gallery', 'growth'],
    defaultBio: 'LIFESTYLE • DAILY VLOGS • BRAND COLLABS'
  },
  beauty: {
    label: 'Beauty Creator',
    theme: 'clay-sakura',
    accent: '#D95D87',
    font: 'playfair',
    btnStyle: 'soft',
    sectionOrder: ['links', 'gallery', 'video', 'growth'],
    defaultBio: 'SKINCARE • MAKEUP TUTORIALS • FAVORITES'
  },
  fitness: {
    label: 'Fitness Coach',
    theme: 'clay-mint',
    accent: '#4E7559',
    font: 'outfit',
    btnStyle: 'sharp',
    sectionOrder: ['video', 'links', 'growth', 'gallery'],
    defaultBio: 'ONLINE COACHING • WORKOUT PLANS • NUTRITION'
  },
  travel: {
    label: 'Travel Blogger',
    theme: 'clay-ocean',
    accent: '#2B8A9C',
    font: 'jakarta',
    btnStyle: 'pill',
    sectionOrder: ['gallery', 'links', 'video', 'growth'],
    defaultBio: 'TRAVEL GUIDES • ITINERARIES • GEAR PICKS'
  },
  photographer: {
    label: 'Photographer',
    theme: 'clay-midnight',
    accent: '#7C6CE0',
    font: 'space',
    btnStyle: 'soft',
    sectionOrder: ['gallery', 'links', 'growth', 'video'],
    defaultBio: 'VISUAL STORYTELLER • PRESETS • BOOKINGS'
  },
  artist: {
    label: 'Artist',
    theme: 'clay-strawberry',
    accent: '#D45769',
    font: 'fredoka',
    btnStyle: 'pill',
    sectionOrder: ['gallery', 'links', 'video', 'growth'],
    defaultBio: 'ORIGINAL ART • PRINTS • COMMISSIONS OPEN'
  },
  coach: {
    label: 'Coach / Mentor',
    theme: 'clay-castle',
    accent: '#C96F53',
    font: 'jakarta',
    btnStyle: 'soft',
    sectionOrder: ['video', 'links', 'growth', 'gallery'],
    defaultBio: '1:1 COACHING • RESOURCES • FREE GUIDE'
  },
  business: {
    label: 'Business Owner',
    theme: 'clay-lavender',
    accent: '#6D5BD0',
    font: 'inter',
    btnStyle: 'sharp',
    sectionOrder: ['links', 'growth', 'video', 'gallery'],
    defaultBio: 'FOUNDER • PRODUCTS & SERVICES • WORK WITH US'
  }
};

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
  const linkMetaMap = getLinkMetaMap(profile);
  const nowLinkMs = Date.now();
  const activeLinks = (links || []).filter(function (l) {
    const st = getLinkScheduleState(l, linkMetaMap[l.id], nowLinkMs);
    return st === 'live' || st === 'fallback';
  }).slice().sort(function (a, b) {
    const ap = linkMetaMap[a.id] && linkMetaMap[a.id].pinned ? 1 : 0;
    const bp = linkMetaMap[b.id] && linkMetaMap[b.id].pinned ? 1 : 0;
    return bp - ap;
  });

  let socialsHtml = '';
  [
    { key: 'instagram', icon: 'instagram', label: 'Instagram', prefix: 'https://instagram.com/' },
    { key: 'tiktok', icon: 'music', label: 'TikTok', prefix: 'https://tiktok.com/@' },
    { key: 'youtube', icon: 'youtube', label: 'YouTube', prefix: 'https://youtube.com/' },
    { key: 'snapchat', icon: 'ghost', label: 'Snapchat', prefix: 'https://snapchat.com/add/' },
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

  // v97: Smart Function-Based Grouping for Public Profile Links
  function resolvePublicLinkGroup(link, lm, href) {
    const rawCat = (lm && lm.category && String(lm.category).trim()) || '';
    if (rawCat) {
      const lc = rawCat.toLowerCase();
      let icon = '✨', tone = 'peach';
      if (/video|youtube|watch|reel|vlog|film/.test(lc)) { icon = '🎬'; tone = 'rose'; }
      else if (/shop|deal|store|buy|affiliate|gear|fav|pick/.test(lc)) { icon = '🛍️'; tone = 'mint'; }
      else if (/social|connect|follow|community|chat/.test(lc)) { icon = '📱'; tone = 'sky'; }
      else if (/music|podcast|audio|listen|song/.test(lc)) { icon = '🎧'; tone = 'lavender'; }
      else if (/work|collab|brand|book|service|portfolio|business/.test(lc)) { icon = '💼'; tone = 'honey'; }
      else if (/free|guide|resource|learn|course|blog|read/.test(lc)) { icon = '📚'; tone = 'lavender'; }
      return { key: rawCat, label: rawCat, icon: icon, tone: tone };
    }
    const u = String(href || link.url || '').toLowerCase();
    const ic = String(link.icon || '').toLowerCase();
    if (/youtube\.com|youtu\.be|vimeo\.com|twitch\.tv|tiktok\.com|instagram\.com\/reel/.test(u) || ic === 'youtube' || ic === 'video') {
      return { key: 'Watch & Videos', label: 'Watch & Videos', icon: '🎬', tone: 'rose' };
    }
    if (/amazon\.|amzn\.|flipkart\.|myntra\.|meesho\.|nykaa\.|ajio\.|shopify\.|etsy\.|gumroad\./.test(u) || ic === 'shopping-bag') {
      return { key: 'Shopping & Deals', label: 'Shopping & Deals', icon: '🛍️', tone: 'mint' };
    }
    if (/instagram\.com|twitter\.com|x\.com|facebook\.com|snapchat\.com|linkedin\.com|threads\.net|discord\.|t\.me|telegram\.|wa\.me|whatsapp\./.test(u) || /instagram|twitter|message|send/.test(ic)) {
      return { key: 'Socials & Community', label: 'Socials & Community', icon: '📱', tone: 'sky' };
    }
    if (/spotify\.com|music\.apple\.com|soundcloud\.com|podcasts\.apple\.com/.test(u) || ic === 'music' || ic === 'headphones') {
      return { key: 'Music & Podcasts', label: 'Music & Podcasts', icon: '🎧', tone: 'lavender' };
    }
    return { key: 'Quick Links', label: 'Quick Links', icon: '🔗', tone: 'peach' };
  }

  const linkGroupsMap = {};
  const linkGroupsOrder = [];
  regularLinks.forEach(function (link) {
    const lm = linkMetaMap[link.id] || {};
    const href = buildTrackedLinkUrl(link.url, lm);
    const grp = resolvePublicLinkGroup(link, lm, href);
    if (!linkGroupsMap[grp.key]) {
      linkGroupsMap[grp.key] = { key: grp.key, label: grp.label, icon: grp.icon, tone: grp.tone, items: [] };
      linkGroupsOrder.push(linkGroupsMap[grp.key]);
    }
    linkGroupsMap[grp.key].items.push({ link: link, lm: lm, href: href });
  });

  const linkCatBarHtml = (!isPreview && linkGroupsOrder.length >= 2)
    ? '<div class="bio-link-cat-bar" data-bio-link-cats>' +
      '<button type="button" class="bio-link-cat-pill is-active" data-bio-link-cat="">✨ All (' + regularLinks.length + ')</button>' +
      linkGroupsOrder.map(function (g) {
        return '<button type="button" class="bio-link-cat-pill" data-bio-link-cat="' + escapeHtml(g.key) + '">' + g.icon + ' ' + escapeHtml(g.label) + '</button>';
      }).join('') +
      '</div>'
    : '';

  function renderPublicLinkRow(entry) {
    const link = entry.link, lm = entry.lm, href = entry.href;
    const imgUrl = linkImages[link.id] || '', brand = getSiteBrand(href);
    const subText = (lm.subtitle && String(lm.subtitle).trim()) || brand.name;
    const clickAttr = isPreview ? '' : ' data-track-link="' + escapeHtml(link.id) + '"';
    const thumb = imgUrl
      ? '<img src="' + escapeHtml(imgUrl) + '" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" class="w-11 h-11 rounded-2xl object-cover shrink-0 shadow-sm" />'
      : (brand.favicon
        ? '<span class="bio-bento-icon-pod"><img src="' + escapeHtml(brand.favicon) + '" alt="" loading="lazy" decoding="async" class="w-5 h-5 object-contain" onerror="this.style.display=\'none\'" /></span>'
        : '<span class="bio-bento-icon-pod"><i data-lucide="' + escapeHtml(link.icon || 'link') + '" class="w-4 h-4"></i></span>');
    return '<a href="' + escapeHtml(href) + '" target="_blank" rel="noopener noreferrer"' + clickAttr + ' class="bio-bento-link">' +
      thumb + '<div class="flex-1 min-w-0 text-left"><div class="flex items-center gap-1.5 min-w-0"><p class="bio-bento-title truncate" style="color:#231D19 !important;text-shadow:none !important;">' + escapeHtml(link.title) + '</p>' + buildLinkBadgeHtml(lm.badge) + '</div>' +
      '<span class="bio-bento-sub" style="color:#6B5D52 !important;text-shadow:none !important;">' + (!lm.subtitle && brand.favicon ? '<img src="' + escapeHtml(brand.favicon) + '" alt="" loading="lazy" decoding="async" onerror="this.style.display=\'none\'" />' : '') + '<span class="truncate">' + escapeHtml(subText) + '</span></span>' +
      '</div><span class="bio-bento-arrow"><i data-lucide="arrow-up-right" class="w-4 h-4"></i></span></a>';
  }

  function renderPublicLinkTile(entry) {
    const link = entry.link, lm = entry.lm, href = entry.href;
    const imgUrl = linkImages[link.id] || '', brand = getSiteBrand(href);
    const subText = (lm.subtitle && String(lm.subtitle).trim()) || brand.name;
    const clickAttr = isPreview ? '' : ' data-track-link="' + escapeHtml(link.id) + '"';
    return '<a href="' + escapeHtml(href) + '" target="_blank" rel="noopener noreferrer"' + clickAttr + ' class="bio-bento-tile">' +
      '<div class="bio-bento-tile-thumb">' + (imgUrl ? '<img src="' + escapeHtml(imgUrl) + '" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" />' : '<div class="w-full h-full flex items-center justify-center opacity-50"><i data-lucide="' + escapeHtml(link.icon || 'link') + '" class="w-6 h-6"></i></div>') + '</div>' +
      '<div class="px-3 py-2.5 flex items-center justify-between gap-1.5"><div class="min-w-0 text-left">' +
      '<div class="flex items-center gap-1.5 min-w-0"><p class="bio-bento-title truncate" style="color:#231D19 !important;text-shadow:none !important;">' + escapeHtml(link.title) + '</p>' + buildLinkBadgeHtml(lm.badge) + '</div>' +
      '<span class="bio-bento-sub" style="color:#6B5D52 !important;text-shadow:none !important;">' + (!lm.subtitle && brand.favicon ? '<img src="' + escapeHtml(brand.favicon) + '" alt="" loading="lazy" decoding="async" onerror="this.style.display=\'none\'" />' : '') + '<span class="truncate">' + escapeHtml(subText) + '</span></span>' +
      '</div><span class="bio-bento-arrow"><i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i></span></div></a>';
  }

  let regularHtml = '';
  if (activeLinks.length === 0 && shopItems.length === 0) {
    regularHtml = '<div class="bio-bento-empty" style="color:#5C4F44 !important;text-shadow:none !important;">No active links yet. Add links or products from your dashboard!</div>';
  } else if (linkGroupsOrder.length > 0) {
    regularHtml = linkCatBarHtml + '<div class="space-y-3.5">' + linkGroupsOrder.map(function (grp) {
      const imgCount = grp.items.filter(function (e) { return Boolean(linkImages[e.link.id]); }).length;
      const useGrid = grp.items.length >= 2 && imgCount >= 2;
      const bodyHtml = useGrid
        ? '<div class="bio-link-grid">' + grp.items.map(renderPublicLinkTile).join('') + '</div>'
        : '<div class="space-y-2.5">' + grp.items.map(renderPublicLinkRow).join('') + '</div>';
      return '<section class="bio-v97-section is-' + grp.tone + '" data-link-cat="' + escapeHtml(grp.key) + '">' +
        '<div class="bio-v97-sec-head">' +
          '<div class="bio-v97-sec-title"><span class="bio-v97-sec-ico">' + grp.icon + '</span><span>' + escapeHtml(grp.label) + '</span></div>' +
          '<span class="bio-v97-sec-cnt">' + grp.items.length + (grp.items.length === 1 ? ' link' : ' links') + '</span>' +
        '</div>' +
        bodyHtml +
      '</section>';
    }).join('') + '</div>';
  }

  let featuredHtml = '';
  if (featuredLinks.length > 0) {
    featuredHtml = '<section class="bio-v97-section is-honey mb-3.5">' +
      '<div class="bio-v97-sec-head">' +
        '<div class="bio-v97-sec-title"><span class="bio-v97-sec-ico">🌟</span><span>Featured Highlights</span></div>' +
        '<span class="bio-v97-sec-cnt">' + featuredLinks.length + '</span>' +
      '</div>' +
      '<div class="space-y-2.5">' + featuredLinks.map(function (link) {
      const lm = linkMetaMap[link.id] || {};
      const href = buildTrackedLinkUrl(link.url, lm), imgUrl = linkImages[link.id] || '', brand = getSiteBrand(href);
      const isVideo = brand.name === 'YouTube' || link.icon === 'youtube';
      const ctaLabel = (lm.subtitle && String(lm.subtitle).trim()) || (isVideo ? 'Watch on YouTube' : 'Open on ' + brand.name);
      const clickAttr = isPreview ? '' : ' data-track-link="' + escapeHtml(link.id) + '"';
      return '<a href="' + escapeHtml(href) + '" target="_blank" rel="noopener noreferrer"' + clickAttr + ' class="bio-featured-banner">' +
        (imgUrl ? '<img src="' + escapeHtml(imgUrl) + '" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" class="bio-feat-bg" />' : '') +
        '<div class="bio-feat-content"><div class="flex items-center gap-1.5"><span class="bio-feat-pill">Featured</span>' + buildLinkBadgeHtml(lm.badge) + '</div>' +
        '<h3 class="bio-serif-heading text-[20px] font-bold leading-tight text-white mt-2 line-clamp-2">' + escapeHtml(link.title) + '</h3>' +
        '<span class="bio-feat-cta">' + (brand.favicon ? '<img src="' + escapeHtml(brand.favicon) + '" alt="" loading="lazy" decoding="async" onerror="this.style.display=\'none\'" />' : '') + '<span>' + escapeHtml(ctaLabel) + '</span><i data-lucide="chevron-right" class="w-3.5 h-3.5"></i></span></div>' +
        '<div class="bio-feat-play"><i data-lucide="' + (isVideo ? 'play' : 'arrow-up-right') + '" class="w-5 h-5"></i></div></a>';
    }).join('') + '</div></section>';
  }

  const productImages = getProductImagesMap(profile);
  const productMeta = getProductMetaMap(profile);
  let shopHtml = '';
  if (shopItems.length > 0) {
    const catSet = [];
    const visibleShopItems = shopItems.filter(function (item) {
      const m = (productMeta[item.id] && typeof productMeta[item.id] === 'object') ? productMeta[item.id] : {};
      return !m.paused;
    });
    const enriched = visibleShopItems.map(function (item) {
      const m = (productMeta[item.id] && typeof productMeta[item.id] === 'object') ? productMeta[item.id] : {};
      const category = (m.category && String(m.category).trim()) || 'General';
      if (category !== 'General' && catSet.indexOf(category) === -1) catSet.push(category);
      const mrpInr = m.mrpInr ? Number(m.mrpInr) : 0;
      const mrpUsd = m.mrpUsd ? Number(m.mrpUsd) : 0;
      const highlights = String(m.highlights || '').split(/[,\n]+/).map(function (x) { return x.trim(); }).filter(Boolean).slice(0, 4);
      return {
        item: item,
        category: category,
        discount: computeAutoDiscount(Number(item.price_inr || 0), mrpInr, Number(item.price_usd || 0), mrpUsd, m.discount),
        mrpInr: mrpInr,
        mrpUsd: mrpUsd,
        couponCode: (m.couponCode && String(m.couponCode).trim().toUpperCase()) || '',
        previewUrl: (m.previewUrl && String(m.previewUrl).trim()) || '',
        highlights: highlights,
        brand: (m.brand && String(m.brand).trim()) || '',
        badge: (m.badge && String(m.badge).trim()) || '',
        ctaText: (m.ctaText && String(m.ctaText).trim()) || '',
        featured: Boolean(m.featured),
        productType: m.productType || 'affiliate',
        locked: isMetaLocked(m)
      };
    });
    const featuredProds = enriched.filter(function (e) { return e.featured; });
    const regularProds = enriched.filter(function (e) { return !e.featured; });
    const orderedProds = featuredProds.concat(regularProds);

    const renderSingleCard = function (entry, isHeroFeatured) {
      const item = entry.item;
      const payUrl = normalizeUrl(item.payment_url || '#');
      const pImg = normalizeProductImageUrl(productImages[item.id] || '');
      const mrpHtml = (item.price_inr && entry.mrpInr > Number(item.price_inr))
        ? '<span class="bio-mrp-cut">₹' + escapeHtml(entry.mrpInr) + '</span>'
        : ((item.price_usd && entry.mrpUsd > Number(item.price_usd)) ? '<span class="bio-mrp-cut">$' + escapeHtml(entry.mrpUsd) + '</span>' : '');
      const baseCta = entry.ctaText || 'Buy';
      const priceLabel = item.price_inr ? (baseCta + ' · ₹' + item.price_inr) : (item.price_usd ? (baseCta + ' · $' + item.price_usd) : (entry.ctaText || 'View Deal'));
      const couponHtml = (!entry.locked && entry.couponCode)
        ? '<button type="button" data-copy-coupon="' + escapeHtml(entry.couponCode) + '" class="bio-coupon-pill">🎟️ Copy ' + escapeHtml(entry.couponCode) + '</button>'
        : '';
      const highlightsHtml = (entry.locked && entry.highlights && entry.highlights.length)
        ? '<div class="bio-drop-bullets">' + entry.highlights.map(function (h) { return '<span>✓ ' + escapeHtml(h) + '</span>'; }).join('') + '</div>'
        : '';
      const previewBtnHtml = (entry.locked && entry.previewUrl)
        ? '<span data-open-preview="' + escapeHtml(normalizeUrl(entry.previewUrl)) + '" class="bio-drop-preview-link" role="button" tabindex="0">👀 Free Preview</span>'
        : '';
      const searchData = escapeHtml((item.title + ' ' + (item.description || '') + ' ' + entry.category + ' ' + entry.discount).toLowerCase());
      const catAttr = escapeHtml(entry.category);
      const discBadge = entry.discount ? '<span class="bio-shop-discount-tag">' + escapeHtml(entry.discount) + '</span>' : '';
      const typeInfo = PRODUCT_TYPE_META[entry.productType] || PRODUCT_TYPE_META.affiliate;
      const typePill = entry.productType !== 'affiliate'
        ? '<span class="bio-store-type-badge">' + typeInfo.icon + ' ' + escapeHtml(typeInfo.label) + '</span>'
        : '';
      const customBadgePill = entry.badge ? ' <span class="bio-v97-shop-badge">' + escapeHtml(entry.badge) + '</span>' : '';
      const brandLabel = entry.brand ? (entry.brand + (entry.category !== 'General' ? ' · ' + entry.category : '')) : entry.category;
      const featBadge = (isHeroFeatured
        ? '<span class="bio-shop-featured-pill">★ Featured Deal</span>'
        : '<span class="bio-bento-kicker" style="color:#2F5E4E !important;text-shadow:none !important;">' + escapeHtml(brandLabel) + '</span>') + customBadgePill + (typePill ? ' ' + typePill : '');
      const thumb = pImg
        ? '<div class="bio-bento-shop-single-img relative">' + discBadge + '<img src="' + escapeHtml(pImg) + '" alt="' + escapeHtml(item.title) + '" loading="lazy" decoding="async" referrerpolicy="no-referrer" /></div>'
        : '<div class="bio-bento-shop-single-img relative flex items-center justify-center">' + discBadge + '<i data-lucide="shopping-bag" class="w-8 h-8 opacity-40"></i></div>';
      const prodTrack = isPreview ? '' : (' data-track-prod="' + escapeHtml(item.id) + '" data-track-title="' + escapeHtml(item.title) + '"');
      return '<a href="' + escapeHtml(payUrl) + '" target="_blank" rel="noopener noreferrer"' + prodTrack + ' data-shop-item="' + searchData + '" data-shop-cat="' + catAttr + '" class="bio-bento-shop-single' + (isHeroFeatured ? ' is-featured' : '') + '">' +
        thumb +
        '<div class="bio-bento-shop-single-body">' +
        featBadge +
        '<h3 class="bio-bento-shop-name" style="color:#231D19 !important;text-shadow:none !important;">' + escapeHtml(item.title) + '</h3>' +
        (item.description ? '<p class="bio-bento-shop-desc" style="color:#6B5D52 !important;text-shadow:none !important;">' + escapeHtml(item.description) + '</p>' : '') +
        highlightsHtml + couponHtml + previewBtnHtml + '<span class="bio-bento-buy-pill" style="color:#FFFDF8 !important;text-shadow:none !important;">' + mrpHtml + escapeHtml(priceLabel) + ' <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i></span>' +
        '</div></a>';
    };

    const renderGridCard = function (entry) {
      const item = entry.item;
      const payUrl = normalizeUrl(item.payment_url || '#');
      const pImg = normalizeProductImageUrl(productImages[item.id] || '');
      const mrpHtml = (item.price_inr && entry.mrpInr > Number(item.price_inr))
        ? '<span class="bio-mrp-cut">₹' + escapeHtml(entry.mrpInr) + '</span>'
        : ((item.price_usd && entry.mrpUsd > Number(item.price_usd)) ? '<span class="bio-mrp-cut">$' + escapeHtml(entry.mrpUsd) + '</span>' : '');
      const baseCta = entry.ctaText || 'Buy';
      const priceLabel = item.price_inr ? (baseCta + ' · ₹' + item.price_inr) : (item.price_usd ? (baseCta + ' · $' + item.price_usd) : (entry.ctaText || 'View Deal'));
      const couponHtml = (!entry.locked && entry.couponCode)
        ? '<button type="button" data-copy-coupon="' + escapeHtml(entry.couponCode) + '" class="bio-coupon-pill">🎟️ Copy ' + escapeHtml(entry.couponCode) + '</button>'
        : '';
      const highlightsHtml = (entry.locked && entry.highlights && entry.highlights.length)
        ? '<div class="bio-drop-bullets">' + entry.highlights.map(function (h) { return '<span>✓ ' + escapeHtml(h) + '</span>'; }).join('') + '</div>'
        : '';
      const previewBtnHtml = (entry.locked && entry.previewUrl)
        ? '<span data-open-preview="' + escapeHtml(normalizeUrl(entry.previewUrl)) + '" class="bio-drop-preview-link" role="button" tabindex="0">👀 Free Preview</span>'
        : '';
      const searchData = escapeHtml((item.title + ' ' + (item.description || '') + ' ' + entry.category + ' ' + entry.discount).toLowerCase());
      const catAttr = escapeHtml(entry.category);
      const discBadge = entry.discount ? '<span class="bio-shop-discount-tag">' + escapeHtml(entry.discount) + '</span>' : '';
      const thumbHtml = pImg
        ? '<div class="bio-bento-shop-thumb relative">' + discBadge + '<img src="' + escapeHtml(pImg) + '" alt="' + escapeHtml(item.title) + '" loading="lazy" decoding="async" referrerpolicy="no-referrer" /></div>'
        : '<div class="bio-bento-shop-thumb relative flex items-center justify-center">' + discBadge + '<i data-lucide="shopping-bag" class="w-6 h-6 opacity-40"></i></div>';
      const prodTrack = isPreview ? '' : (' data-track-prod="' + escapeHtml(item.id) + '" data-track-title="' + escapeHtml(item.title) + '"');
      return '<a href="' + escapeHtml(payUrl) + '" target="_blank" rel="noopener noreferrer"' + prodTrack + ' data-shop-item="' + searchData + '" data-shop-cat="' + catAttr + '" class="bio-bento-shop-card">' +
        thumbHtml +
        '<div class="p-2.5 flex-1 flex flex-col justify-between text-left">' +
        '<div>' +
        ((entry.productType && entry.productType !== 'affiliate' && PRODUCT_TYPE_META[entry.productType]) ? '<span class="bio-store-type-badge mb-1">' + PRODUCT_TYPE_META[entry.productType].icon + ' ' + escapeHtml(PRODUCT_TYPE_META[entry.productType].label) + '</span> ' : (entry.category !== 'General' ? '<span class="bio-shop-cat-mini">' + escapeHtml(entry.category) + '</span>' : '')) +
        '<p class="bio-bento-shop-name-sm" style="color:#231D19 !important;text-shadow:none !important;">' + escapeHtml(item.title) + '</p>' +
        (item.description ? '<p class="bio-bento-shop-desc-sm" style="color:#6B5D52 !important;text-shadow:none !important;">' + escapeHtml(item.description) + '</p>' : '') + '</div>' +
        highlightsHtml + couponHtml + previewBtnHtml + '<span class="bio-bento-buy-pill-sm mt-2" style="color:#FFFDF8 !important;text-shadow:none !important;">' + mrpHtml + escapeHtml(priceLabel) + '</span>' +
        '</div></a>';
    };

    const catsHtml = catSet.length > 0
      ? '<div class="bio-shop-cats">' +
        '<button type="button" data-bio-cat="ALL" class="bio-shop-cat-pill active">All</button>' +
        catSet.map(function (c) {
          return '<button type="button" data-bio-cat="' + escapeHtml(c) + '" class="bio-shop-cat-pill">' + escapeHtml(c) + '</button>';
        }).join('') +
        '</div>'
      : '';

    const shopSearchHtml = shopItems.length >= 3
      ? '<div class="bio-shop-search-wrap"><i data-lucide="search" class="w-3.5 h-3.5 opacity-55"></i><input type="search" data-bio-shop-search="1" placeholder="Search ' + shopItems.length + ' products..." class="bio-shop-search-inp" /></div>'
      : '';

    const pubPlanStatus = (typeof getCreatorPlanStatus === 'function') ? getCreatorPlanStatus(profile) : { hasProAccess: true };
    const affiliateProdsAll = orderedProds.filter(function (e) { return !e.locked && e.productType === 'affiliate'; });
    const affiliateProds = pubPlanStatus.hasProAccess ? affiliateProdsAll : affiliateProdsAll.slice(0, 3);
    const digitalProds = pubPlanStatus.hasProAccess ? orderedProds.filter(function (e) { return e.locked || e.productType !== 'affiliate'; }) : [];

    const renderGroupLayout = function (groupArr) {
      if (!groupArr.length) return '';
      if (groupArr.length === 1) return renderSingleCard(groupArr[0], groupArr[0].featured);
      const gf = groupArr.filter(function (e) { return e.featured; });
      const gr = groupArr.filter(function (e) { return !e.featured; });
      return (gf.length ? '<div class="space-y-2.5 mb-3">' + gf.map(function (e) { return renderSingleCard(e, true); }).join('') + '</div>' : '') +
        (gr.length ? '<div class="bio-bento-shop-grid">' + gr.map(renderGridCard).join('') + '</div>' : '');
    };

    // Affiliate Shop HTML (Amazon, Flipkart, External Picks)
    let affiliateShopHtml = '';
    if (affiliateProds.length > 0) {
      const shopCfg = typeof getShopSettingsObj === 'function' ? getShopSettingsObj(profile) : { layout: 'grid', disclosureEnabled: false, disclosureText: '' };
      const layoutCls = shopCfg.layout === 'list' ? ' bio-shop-layout-list' : (shopCfg.layout === 'editorial' ? ' bio-shop-layout-editorial' : '');
      const disclosureHtml = (shopCfg.disclosureEnabled && shopCfg.disclosureText)
        ? '<div class="bio-shop-disclosure">ℹ️ ' + escapeHtml(shopCfg.disclosureText) + '</div>'
        : '';
      affiliateShopHtml = '<div class="bio-bento-shop-wrap' + layoutCls + '">' +
        '<div class="bio-bento-section-head">' +
        '<span class="bio-bento-section-label" style="color:#231D19 !important;text-shadow:none !important;"><i data-lucide="shopping-bag" class="w-3.5 h-3.5"></i> Picks &amp; Shop</span>' +
        '<span class="bio-bento-count-pill" style="color:#4A3F37 !important;text-shadow:none !important;">' + affiliateProds.length + (affiliateProds.length === 1 ? ' Pick' : ' Picks') + '</span>' +
        '</div>' +
        disclosureHtml +
        (affiliateProds.length >= 3 ? shopSearchHtml : '') +
        catsHtml +
        renderGroupLayout(affiliateProds) +
        '<div data-bio-shop-empty="1" class="hidden text-center py-6 text-xs font-semibold" style="color:#6B5D52 !important;text-shadow:none !important;">No matching picks found.</div>' +
        '</div>';
    }

    // Dedicated Sculpted 3D Clay Digital Drops Showcase (v77 — Well-Managed & Distinct!)
    const renderDigitalDropCard = function (entry) {
      const item = entry.item;
      const payUrl = normalizeUrl(item.payment_url || '#');
      const pImg = normalizeProductImageUrl(productImages[item.id] || '');
      const mrpHtml = (item.price_inr && entry.mrpInr > Number(item.price_inr))
        ? '<span class="bio-mrp-cut">₹' + escapeHtml(entry.mrpInr) + '</span>'
        : ((item.price_usd && entry.mrpUsd > Number(item.price_usd)) ? '<span class="bio-mrp-cut">$' + escapeHtml(entry.mrpUsd) + '</span>' : '');
      const priceLabel = item.price_inr ? ('Unlock · ₹' + item.price_inr) : (item.price_usd ? ('Unlock · $' + item.price_usd) : 'Get Drop');
      const typeInfo = PRODUCT_TYPE_META[entry.productType] || { icon: '💎', label: 'Digital Drop' };
      const discBadge = entry.discount ? '<span class="bio-shop-discount-tag">' + escapeHtml(entry.discount) + '</span>' : '';
      const highlightsHtml = (entry.highlights && entry.highlights.length)
        ? '<div class="bio-drop-bullets">' + entry.highlights.map(function (h) { return '<span>✓ ' + escapeHtml(h) + '</span>'; }).join('') + '</div>'
        : '';
      const previewBtnHtml = entry.previewUrl
        ? '<span data-open-preview="' + escapeHtml(normalizeUrl(entry.previewUrl)) + '" class="bio-drop-preview-link" role="button" tabindex="0">👀 Free Preview</span>'
        : '';
      const dropSearch = escapeHtml((item.title + ' ' + (item.description || '') + ' ' + typeInfo.label + ' ' + entry.category).toLowerCase());
      const dropTypeAttr = escapeHtml(entry.productType || 'digital');
      const prodTrack = isPreview ? '' : (' data-track-prod="' + escapeHtml(item.id) + '" data-track-title="' + escapeHtml(item.title) + '"');
      const thumbHtml = pImg
        ? '<div class="bio-drop-thumb relative">' + discBadge + '<img src="' + escapeHtml(pImg) + '" alt="' + escapeHtml(item.title) + '" loading="lazy" decoding="async" referrerpolicy="no-referrer" /></div>'
        : '<div class="bio-drop-thumb is-placeholder relative">' + discBadge + '<span>' + typeInfo.icon + '</span></div>';

      return '<a href="' + escapeHtml(payUrl) + '" target="_blank" rel="noopener noreferrer"' + prodTrack + ' data-drop-item="' + dropSearch + '" data-drop-type="' + dropTypeAttr + '" class="bio-drop-card' + (entry.featured ? ' is-featured' : '') + '">' +
        thumbHtml +
        '<div class="bio-drop-card-body">' +
          '<div class="bio-drop-badges">' +
            '<span class="bio-drop-type-pill">' + typeInfo.icon + ' ' + escapeHtml(typeInfo.label) + '</span>' +
            (entry.locked ? '<span class="bio-drop-lock-pill">🔒 Instant Unlock</span>' : '') +
            (entry.featured ? '<span class="bio-drop-star-pill">★ Top Drop</span>' : '') +
          '</div>' +
          '<h3 class="bio-drop-title">' + escapeHtml(item.title) + '</h3>' +
          (item.description ? '<p class="bio-drop-desc">' + escapeHtml(item.description) + '</p>' : '') +
          highlightsHtml +
          '<div class="bio-drop-foot">' +
            '<span class="bio-drop-cta-pill">' + mrpHtml + escapeHtml(priceLabel) + ' <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i></span>' +
            (isPreview ? '' : '<button type="button" data-open-drop-detail="' + escapeHtml(item.id) + '" class="bio-drop-detail-btn">✨ Details &amp; Coupon</button>') +
            previewBtnHtml +
          '</div>' +
        '</div></a>';
    };

    let digitalStoreHtml = '';
    if (digitalProds.length > 0) {
      const dropTypeSet = [];
      digitalProds.forEach(function (e) {
        const k = e.productType || 'digital';
        if (dropTypeSet.indexOf(k) === -1) dropTypeSet.push(k);
      });
      const dropFilterHtml = dropTypeSet.length >= 2
        ? '<div class="bio-drop-filters">' +
            '<button type="button" data-bio-drop-filter="ALL" class="bio-drop-filter-pill active">All (' + digitalProds.length + ')</button>' +
            dropTypeSet.map(function (k) {
              const ti = PRODUCT_TYPE_META[k] || { icon: '💎', label: k };
              return '<button type="button" data-bio-drop-filter="' + escapeHtml(k) + '" class="bio-drop-filter-pill">' + ti.icon + ' ' + escapeHtml(ti.label) + '</button>';
            }).join('') +
          '</div>'
        : '';
      const dropSearchHtml = digitalProds.length >= 3
        ? '<div class="bio-shop-search-wrap bio-drop-search-wrap"><i data-lucide="search" class="w-3.5 h-3.5 opacity-55"></i><input type="search" data-bio-drop-search="1" placeholder="Search ' + digitalProds.length + ' digital drops..." class="bio-shop-search-inp" /></div>'
        : '';

      digitalStoreHtml = '<div class="bio-bento-shop-wrap bio-drops-showcase">' +
        '<div class="bio-drops-banner-head">' +
          '<div class="flex items-center justify-between gap-2">' +
            '<span class="bio-drops-banner-title">💎 Digital Drops</span>' +
            '<span class="bio-drops-banner-cnt">' + digitalProds.length + (digitalProds.length === 1 ? ' Drop' : ' Drops') + '</span>' +
          '</div>' +
          '<div class="bio-drops-trust-row">' +
            '<span>🔒 Auto-Locked Until Paid</span>' +
            '<span>⚡ Instant Private Unlock</span>' +
          '</div>' +
        '</div>' +
        (typeof buildPublicDropsBundlesHtml === 'function' ? buildPublicDropsBundlesHtml(profile, digitalProds) : '') +
        dropSearchHtml +
        dropFilterHtml +
        '<div class="bio-drops-list">' + digitalProds.map(renderDigitalDropCard).join('') + '</div>' +
        '<div data-bio-drop-empty="1" class="hidden text-center py-6 text-xs font-semibold" style="color:#6B5D52 !important;text-shadow:none !important;">No matching digital drops found.</div>' +
        ((isPreview || !digitalProds.some(function (e) { return e.locked; })) ? '' : '<button type="button" data-open-unlock-modal="1" class="bio-store-unlock-bar bio-drops-unlock-bar">🔑 Already Paid? Check &amp; Unlock Your Order</button>') +
        '</div>';
    }

    shopHtml = affiliateShopHtml;
    var __digitalStoreHtml = digitalStoreHtml;
    var __affCount = affiliateProds.length;
    var __digCount = digitalProds.length;
  }

  let galleryHtml = '';
  if (gallery.length > 0) {
    const gridCls = gallery.length === 1 ? 'grid-cols-1' : 'grid-cols-2';
    galleryHtml = '<section class="bio-v97-section is-lavender mt-3.5">' +
      '<div class="bio-v97-sec-head">' +
        '<div class="bio-v97-sec-title"><span class="bio-v97-sec-ico">🖼️</span><span>Photo Gallery</span></div>' +
        '<span class="bio-v97-sec-cnt">' + gallery.length + (gallery.length === 1 ? ' photo' : ' photos') + '</span>' +
      '</div>' +
      '<div class="grid ' + gridCls + ' gap-2.5">' + gallery.map(function (src) {
        return '<div class="bio-v97-gal-tile"><img src="' + escapeHtml(src) + '" alt="Showcase" loading="lazy" decoding="async" class="w-full h-full object-cover" /></div>';
      }).join('') + '</div></section>';
  }

  const verifiedHtml = isVerified ? '<span class="inline-flex items-center justify-center w-[19px] h-[19px] rounded-full bg-[#2F5E4E] text-white ml-1.5 align-middle shadow-sm" title="Verified"><i data-lucide="check" class="w-3 h-3"></i></span>' : '';
  const footerHtml = '<div class="pt-5 pb-6 flex flex-col items-center gap-3">' +
    (socialsHtml ? '<div class="bio-bento-dock">' + socialsHtml + '</div>' : '') +
        (isPro ? '' : '<a href="index.html?home=1" class="bio-cta-pill is-v80-brand"><span class="bio-brand-bee">🐝</span><span class="bio-brand-text">Made with <strong>Beeasy.bio</strong> <span class="opacity-70">· by DeepNav</span></span><span class="bio-brand-cta">Create free →</span></a>') +
    '</div>';

  const natureSceneHtml = buildNatureSceneHTML(style.theme, style);
  const surfaceHeight = isPreview ? 'min-h-[620px] rounded-2xl' : 'min-h-[100dvh]';
  const animOffCls = style.animationsEnabled === false ? 'bio-anim-off' : '';
  const gentleGradCls = (style.animationsEnabled !== false && style.animation === 'gentle-gradient') ? 'bio-anim-gentle-gradient' : '';
  const growth = (socials && socials._growth && typeof socials._growth === 'object') ? socials._growth : {};

  let announceHtml = '';
  if (growth.bannerEnabled && growth.bannerText && String(growth.bannerText).trim()) {
    const bEmoji = escapeHtml(growth.bannerEmoji || '🔥');
    const bText = escapeHtml(String(growth.bannerText).trim());
    const bUrl = growth.bannerUrl ? normalizeUrl(growth.bannerUrl) : '';
    if (bUrl) {
      announceHtml = '<a href="' + escapeHtml(bUrl) + '" target="_blank" rel="noopener noreferrer" class="bio-announce-pill" style="color:#231D19 !important;text-shadow:none !important;"><span>' + bEmoji + '</span><span style="color:#231D19 !important;">' + bText + '</span><span style="opacity:0.65;color:#231D19 !important;">→</span></a>';
    } else {
      announceHtml = '<div class="bio-announce-pill" style="color:#231D19 !important;text-shadow:none !important;"><span>' + bEmoji + '</span><span style="color:#231D19 !important;">' + bText + '</span></div>';
    }
  }

  const waDigits = (growth.whatsappEnabled && growth.whatsappNumber) ? String(growth.whatsappNumber).replace(/[^0-9]/g, '') : '';
  const hasWaBtn = waDigits.length >= 7;
  const waHref = hasWaBtn ? ('https://wa.me/' + waDigits + '?text=' + encodeURIComponent(growth.whatsappMessage || 'Hi! I found you on Beeasy.bio')) : '';

  let heroActionsHtml = '';
  const itsBeeHeroBtn = isPreview
    ? '<span class="bio-v79-pill-btn is-ai">' + MINI_BOT_SVG + '<span>Ask AI</span></span>'
    : '<button type="button" data-open-shop-ai="1" class="bio-v79-pill-btn is-ai">' + MINI_BOT_SVG + '<span>Ask AI</span></button>';

  if (hasWaBtn) {
    heroActionsHtml = '<div class="bio-v79-action-row">' +
      '<a href="' + escapeHtml(waHref) + '" target="_blank" rel="noopener noreferrer" class="bio-v79-pill-btn is-primary"><i data-lucide="message-circle" class="w-4 h-4"></i><span>WhatsApp</span></a>' +
      itsBeeHeroBtn +
      '</div>';
  } else {
    heroActionsHtml = '<div class="bio-v79-action-row">' +
      (isPreview
        ? '<span class="bio-v79-pill-btn is-primary"><i data-lucide="copy" class="w-3.5 h-3.5"></i><span>Copy Link</span></span>'
        : '<button type="button" id="publicCopyLinkBtn" class="bio-v79-pill-btn is-primary"><i data-lucide="copy" class="w-3.5 h-3.5"></i><span>Copy Link</span></button>') +
      itsBeeHeroBtn +
      '</div>';
  }

  // v80: Public-Safe Counts (NEVER show private Views to visitors!) + Digital Drops ONLY Spotlight
  const visibleProdsAll = shopItems.filter(function (item) {
    const m = (productMeta[item.id] && typeof productMeta[item.id] === 'object') ? productMeta[item.id] : {};
    return !m.paused;
  });
  const dropSpotItems = visibleProdsAll.filter(function (item) {
    const m = (productMeta[item.id] && typeof productMeta[item.id] === 'object') ? productMeta[item.id] : {};
    return isMetaLocked(m) || (m.productType && m.productType !== 'affiliate');
  }).map(function (item) {
    const m = (productMeta[item.id] && typeof productMeta[item.id] === 'object') ? productMeta[item.id] : {};
    const pImg = normalizeProductImageUrl(productImages[item.id] || '');
    const priceTxt = item.price_inr ? ('₹' + item.price_inr) : (item.price_usd ? ('$' + item.price_usd) : 'Free');
    const typeInfo = PRODUCT_TYPE_META[m.productType] || { icon: '💎', label: 'Digital Drop' };
    return {
      id: item.id,
      title: item.title || 'Digital Drop',
      desc: item.description || 'Instant private unlock after payment',
      img: pImg,
      url: normalizeUrl(item.payment_url || '#'),
      cta: item.price_inr ? ('Unlock · ₹' + item.price_inr) : (item.price_usd ? ('Unlock · $' + item.price_usd) : 'Unlock Drop'),
      pill: priceTxt,
      badge: typeInfo.icon + ' ' + typeInfo.label,
      track: isPreview ? '' : (' data-track-prod="' + escapeHtml(item.id) + '" data-track-title="' + escapeHtml(item.title) + '"')
    };
  });

  let bentoSpotlightHtml = '';
  if (dropSpotItems.length >= 1) {
    const d1 = dropSpotItems[0];
    const d2 = dropSpotItems.length >= 2 ? dropSpotItems[1] : d1;
    const isSingleDrop = dropSpotItems.length === 1;

    const leftTile =
      '<a href="' + escapeHtml(d1.url) + '" target="_blank" rel="noopener noreferrer"' + d1.track + ' class="bio-v79-tile bio-v79-tile-light bio-v80-drop-tile">' +
        '<div class="bio-v79-tile-top">' +
          '<img src="' + escapeHtml(avatarUrl) + '" alt="" class="bio-v79-mini-ava" />' +
          '<span class="bio-v80-drop-kicker truncate" style="color:#5B3DC4 !important;text-shadow:none !important;">' + escapeHtml(d1.badge) + '</span>' +
        '</div>' +
        '<h3 class="bio-v79-tile-title" style="color:#1E1713 !important;text-shadow:none !important;">' + escapeHtml(d1.title) + '</h3>' +
        '<p class="bio-v79-tile-desc" style="color:#5A4D43 !important;text-shadow:none !important;">' + escapeHtml(d1.desc) + '</p>' +
        '<span class="bio-v80-drop-cta" style="color:#FFFFFF !important;text-shadow:none !important;">🔓 ' + escapeHtml(d1.cta) + '</span>' +
      '</a>';

    const rightVisualInner = d2.img
      ? '<img src="' + escapeHtml(d2.img) + '" alt="' + escapeHtml(d2.title) + '" loading="lazy" decoding="async" referrerpolicy="no-referrer" class="bio-v79-media-img" loading="lazy" decoding="async" />'
      : '<div class="bio-v79-media-icon">💎</div>';

    const rightTile =
      '<button type="button" data-bio-jump-tab="digital" class="bio-v79-tile bio-v79-tile-media bio-v80-drop-media">' +
        '<div class="bio-v79-media-frame">' + rightVisualInner + '</div>' +
        '<span class="bio-v79-media-pill" style="color:#FFFDF8 !important;text-shadow:none !important;">🔒 ' + escapeHtml(isSingleDrop ? d1.pill : d2.pill) + '</span>' +
        '<span class="bio-v79-media-cap truncate" style="color:#2B1F4E !important;text-shadow:none !important;">' + escapeHtml(isSingleDrop ? ('Explore ' + dropSpotItems.length + ' Drop →') : d2.title) + '</span>' +
      '</button>';

    bentoSpotlightHtml = '<div class="bio-v79-bento-row">' + leftTile + rightTile + '</div>';
  }
  const exclusiveDropsBannerHtml = '';

  let growthCardsHtml = '';
  if (growth.newsletterEnabled) {
    const nTitle = escapeHtml(growth.newsletterTitle || 'Join my VIP list');
    const nSub = escapeHtml(growth.newsletterSubtitle || 'Get exclusive drops, updates & freebies.');
    growthCardsHtml += '<div class="bio-growth-card">' +
      '<h3 style="color:#231D19 !important;text-shadow:none !important;">' + nTitle + '</h3><p style="color:#6B5D52 !important;text-shadow:none !important;">' + nSub + '</p>' +
      '<form id="bioNewsletterForm" class="flex gap-2">' +
      '<input id="bioNewsEmail" type="email" required placeholder="Enter your email..." class="bio-growth-input flex-1" style="color:#231D19 !important;" />' +
      '<button type="submit" class="bio-growth-btn shrink-0">Subscribe</button>' +
      '</form>' +
      '<p id="bioNewsStatus" class="text-[11px] font-bold mt-2 hidden" style="color:#059669 !important;text-shadow:none !important;"></p>' +
      '</div>';
  }
  if (growth.contactEnabled) {
    const cTitle = escapeHtml(growth.contactTitle || 'Work with me / Say Hi');
    growthCardsHtml += '<div class="bio-growth-card">' +
      '<h3 style="color:#231D19 !important;text-shadow:none !important;">' + cTitle + '</h3><p style="color:#6B5D52 !important;text-shadow:none !important;">Send a message directly to ' + escapeHtml(displayName) + '.</p>' +
      '<form id="bioContactForm" class="space-y-2">' +
      '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">' +
      '<input id="bioContactName" type="text" required maxlength="60" placeholder="Your name" class="bio-growth-input" style="color:#231D19 !important;" />' +
      '<input id="bioContactEmail" type="email" required maxlength="80" placeholder="Your email" class="bio-growth-input" style="color:#231D19 !important;" />' +
      '</div>' +
      '<textarea id="bioContactMsg" rows="2" required maxlength="400" placeholder="Write your message or collab idea..." class="bio-growth-input" style="color:#231D19 !important;"></textarea>' +
      '<button type="submit" class="bio-growth-btn w-full">Send Message</button>' +
      '</form>' +
      '<p id="bioContactStatus" class="text-[11px] font-bold mt-2 hidden" style="color:#059669 !important;text-shadow:none !important;"></p>' +
      '</div>';
  }

  const profExt = getProfileExt(profile);
  const coverUrl = profExt.coverUrl;
  const coverBannerHtml = coverUrl
    ? '<div class="bio-bento-cover"><img src="' + escapeHtml(coverUrl) + '" alt="Profile cover" loading="eager" decoding="async" referrerpolicy="no-referrer" /></div>'
    : '';
  const videoEmbedUrl = parseVideoEmbedUrl(profExt.videoUrl);
  let videoHtml = '';
  if (videoEmbedUrl) {
    const vTitle = escapeHtml(profExt.videoTitle || 'Featured Video');
    videoHtml = '<div class="bio-video-card">' +
      '<div class="bio-video-head"><i data-lucide="play-circle" class="w-4 h-4 text-[#C96F53]"></i><span>' + vTitle + '</span></div>' +
      '<div class="bio-video-frame"><iframe src="' + escapeHtml(videoEmbedUrl) + '" title="' + vTitle + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>' +
      '</div>';
  }

  const sectionHtmlMap = {
    links: featuredHtml + regularHtml,
    video: videoHtml,
    gallery: galleryHtml,
    growth: growthCardsHtml
  };
  const orderedMainHtml = profExt.sectionOrder
    .filter(function (k) { return !profExt.hiddenSections.includes(k); })
    .map(function (k) { return sectionHtmlMap[k] || ''; })
    .join('');

  // Clean Separate Public Tabs: Links | Shop (Affiliate) | Digital (Creator's Own) — v67
  const hasAffShop = Boolean(shopHtml);
  const hasDigStore = typeof __digitalStoreHtml === 'string' && Boolean(__digitalStoreHtml);
  const hasLinksContent = activeLinks.length > 0 || gallery.length > 0 || Boolean(growthCardsHtml) || Boolean(videoHtml);

  const tabItems = [];
  if (hasLinksContent) tabItems.push({ key: 'links', icon: 'link-2', label: 'Links', cnt: activeLinks.length, html: orderedMainHtml });
  if (hasAffShop) tabItems.push({ key: 'shop', icon: 'shopping-bag', label: 'Shop', cnt: (typeof __affCount === 'number' ? __affCount : shopItems.length), html: shopHtml });
  if (hasDigStore) tabItems.push({ key: 'digital', icon: 'gem', label: 'Drops', cnt: (typeof __digCount === 'number' ? __digCount : 0), html: __digitalStoreHtml });
  // v86: Futuristic 1:1 Bookings Tab on Public Profile (only when creator has active services)
  const __bkCfg = (socials && socials._bookingsConfig && Array.isArray(socials._bookingsConfig.services)) ? socials._bookingsConfig.services : [];
  const __activeBookings = __bkCfg.filter(function (s) { return s && s.active !== false; });
  if (__activeBookings.length > 0) {
    const __bkHtml = '<section class="bio-v97-section is-sky">' +
      '<div class="bio-v97-sec-head">' +
        '<div class="bio-v97-sec-title"><span class="bio-v97-sec-ico">📅</span><span>1:1 Calls &amp; Sessions</span></div>' +
        '<span class="bio-v97-sec-cnt">0% Fee</span>' +
      '</div>' +
      '<div class="bio-bk-grid">' + __activeBookings.map(function (srv) {
      const priceLabel = (srv.price && String(srv.price).trim()) ? String(srv.price).trim() : 'Free';
      const isPaid = priceLabel.toLowerCase() !== 'free';
      return (
        '<div class="bio-bk-card">' +
          '<div class="bio-bk-top">' +
            '<span class="bio-bk-meta-pill">⏱ ' + escapeHtml(srv.duration || '30 min') + ' · ' + escapeHtml(srv.mode || 'Google Meet') + '</span>' +
            '<span class="bio-bk-price-pill' + (isPaid ? ' is-paid' : '') + '">' + escapeHtml(priceLabel) + '</span>' +
          '</div>' +
          '<h4 class="bio-bk-title">' + escapeHtml(srv.title || '1:1 Session') + '</h4>' +
          (srv.desc ? '<p class="bio-bk-desc">' + escapeHtml(srv.desc) + '</p>' : '') +
          '<button type="button" class="bio-bk-cta" data-open-booking="' + escapeHtml(srv.id) + '">' +
            '<span>📅 Book 1:1 Slot</span><span>→</span>' +
          '</button>' +
        '</div>'
      );
    }).join('') + '</div></section>';
    tabItems.push({ key: 'book', icon: 'calendar-clock', label: 'Book', cnt: __activeBookings.length, html: __bkHtml });
  }

  let bodyTabsHtml = '';
  if (tabItems.length >= 2) {
    bodyTabsHtml = '<div class="bio-bento-tabs" role="tablist">' +
      tabItems.map(function (t, i) {
        return '<button type="button" data-bio-tab="' + t.key + '" class="bio-bento-tab-btn' + (i === 0 ? ' active' : '') + '" style="text-shadow:none !important;"><i data-lucide="' + t.icon + '" class="w-3.5 h-3.5"></i><span>' + t.label + '</span><span class="bio-tab-cnt">' + t.cnt + '</span></button>';
      }).join('') +
      '</div>' +
      tabItems.map(function (t, i) {
        return '<div data-bio-panel="' + t.key + '" class="mt-3' + (i === 0 ? '' : ' hidden') + '">' + t.html + '</div>';
      }).join('');
  } else if (tabItems.length === 1) {
    bodyTabsHtml = '<div class="mt-3.5">' + tabItems[0].html + '</div>';
  } else {
    bodyTabsHtml = '<div class="mt-3.5">' + orderedMainHtml + '</div>';
  }

    const glowAttr = (style.animationsEnabled !== false && style.animation === 'interactive-glow') ? ' data-interactive-glow="1"' : '';
  return '<div class="bio-surface bio-is-nature ' + getThemeClass(style.theme) + ' ' + getFontClass(style.font) + ' ' + getBtnSurfaceClass(style.btnSurface) + ' ' + getBgEffectClass(style.bgEffect) + ' ' + animOffCls + ' ' + gentleGradCls + ' ' + surfaceHeight + ' w-full flex flex-col justify-between relative overflow-hidden"' + glowAttr + ' style="--bio-accent:' + escapeHtml(style.accent) + '">' +
    natureSceneHtml +
    '<div class="relative z-10 w-full max-w-[460px] mx-auto px-4 pt-5 pb-4 flex-1 flex flex-col justify-between">' +
    '<div class="w-full">' +
    announceHtml +
    '<div class="bio-bento-hero is-v79">' +
    coverBannerHtml +
    (isPreview ? '' : '<button type="button" id="publicShareBtn" class="bio-v79-corner-share" aria-label="Share profile" title="Share profile"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#2D2118" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg></button>') +
    '<div class="bio-v79-hero-top">' +
      '<button type="button" data-bio-jump-tab="links" class="bio-v79-stat bio-v97-stat-btn">' +
        '<span class="bio-v79-stat-num" style="color:#231D19 !important;text-shadow:none !important;">' + escapeHtml(String(activeLinks.length)) + '</span>' +
        '<span class="bio-v79-stat-lbl" style="color:#6E5F52 !important;text-shadow:none !important;">' + (activeLinks.length === 1 ? 'Link' : 'Links') + '</span>' +
      '</button>' +
      '<div class="bio-bento-avatar-ring ' + (coverUrl ? 'has-cover ' : '') + '"><img src="' + escapeHtml(avatarUrl) + '" alt="' + escapeHtml(displayName) + '" fetchpriority="high" decoding="async" /></div>' +
      '<button type="button" data-bio-jump-tab="' + (hasAffShop ? 'shop' : (hasDigStore ? 'digital' : (__activeBookings.length > 0 ? 'book' : 'links'))) + '" class="bio-v79-stat bio-v97-stat-btn">' +
        '<span class="bio-v79-stat-num" style="color:#231D19 !important;text-shadow:none !important;">' + escapeHtml(String(visibleProdsAll.length > 0 ? visibleProdsAll.length : __activeBookings.length)) + '</span>' +
        '<span class="bio-v79-stat-lbl" style="color:#6E5F52 !important;text-shadow:none !important;">' + (visibleProdsAll.length > 0 ? (visibleProdsAll.length === 1 ? 'Item' : 'Items') : (__activeBookings.length > 0 ? '1:1 Book' : 'Items')) + '</span>' +
      '</button>' +
    '</div>' +
    '<div class="flex flex-col items-center text-center mt-2.5">' +
    '<h1 class="bio-bento-name" style="color:#231D19 !important;text-shadow:none !important;">' + escapeHtml(displayName) + verifiedHtml + '</h1>' +
    '<p class="bio-bento-handle" style="color:#6B5D52 !important;text-shadow:none !important;">' + (handle ? '@' + escapeHtml(handle) : '@creator') + '</p>' +
    (bioText ? '<p class="bio-bento-bio" style="color:#4A3F37 !important;text-shadow:none !important;">' + escapeHtml(bioText) + '</p>' : '') +
    '</div>' +
    heroActionsHtml +
    '</div>' +
    bentoSpotlightHtml +
    exclusiveDropsBannerHtml +
    bodyTabsHtml +
    '</div>' +
    '<div>' + footerHtml + '</div></div></div>';
}

function bindBioTabs(rootEl) {
  if (!rootEl) return;
  const btns = rootEl.querySelectorAll('[data-bio-tab]');
  btns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const target = btn.getAttribute('data-bio-tab');
      btns.forEach(function (b) { b.classList.toggle('active', b === btn); });
      rootEl.querySelectorAll('[data-bio-panel]').forEach(function (p) {
        p.classList.toggle('hidden', p.getAttribute('data-bio-panel') !== target);
      });
    });
  });
  const searchInp = rootEl.querySelector('[data-bio-shop-search]');
  const catBtns = rootEl.querySelectorAll('[data-bio-cat]');
  let activeCat = 'ALL';
  function applyShopFilters() {
    const q = searchInp ? searchInp.value.trim().toLowerCase() : '';
    let visibleCount = 0;
    rootEl.querySelectorAll('[data-shop-item]').forEach(function (card) {
      const hay = card.getAttribute('data-shop-item') || '';
      const cat = card.getAttribute('data-shop-cat') || 'General';
      const matchQ = !q || hay.includes(q);
      const matchCat = activeCat === 'ALL' || cat === activeCat;
      const show = matchQ && matchCat;
      card.classList.toggle('hidden', !show);
      if (show) visibleCount++;
    });
    const emptyEl = rootEl.querySelector('[data-bio-shop-empty]');
    if (emptyEl) emptyEl.classList.toggle('hidden', visibleCount > 0);
  }
  const unlockBtn = rootEl.querySelector('[data-open-unlock-modal]');
  if (unlockBtn && currentPublicProfile) {
    unlockBtn.addEventListener('click', function () {
      openPublicOrderUnlockModal(currentPublicProfile);
    });
  }
  if (searchInp) searchInp.addEventListener('input', applyShopFilters);
  catBtns.forEach(function (cb) {
    cb.addEventListener('click', function () {
      activeCat = cb.getAttribute('data-bio-cat') || 'ALL';
      catBtns.forEach(function (b) { b.classList.toggle('active', b === cb); });
      applyShopFilters();
    });
  });

  // v77: Digital Drops scoped search & type filter pills
  const dropSearchInp = rootEl.querySelector('[data-bio-drop-search]');
  const dropFilterBtns = rootEl.querySelectorAll('[data-bio-drop-filter]');
  let activeDropType = 'ALL';
  function applyDropFilters() {
    const q = dropSearchInp ? dropSearchInp.value.trim().toLowerCase() : '';
    let vis = 0;
    rootEl.querySelectorAll('[data-drop-item]').forEach(function (card) {
      const hay = card.getAttribute('data-drop-item') || '';
      const dt = card.getAttribute('data-drop-type') || 'digital';
      const show = (!q || hay.includes(q)) && (activeDropType === 'ALL' || dt === activeDropType);
      card.classList.toggle('hidden', !show);
      if (show) vis++;
    });
    const emptyEl = rootEl.querySelector('[data-bio-drop-empty]');
    if (emptyEl) emptyEl.classList.toggle('hidden', vis > 0);
  }
  if (dropSearchInp) dropSearchInp.addEventListener('input', applyDropFilters);
  dropFilterBtns.forEach(function (fb) {
    fb.addEventListener('click', function () {
      activeDropType = fb.getAttribute('data-bio-drop-filter') || 'ALL';
      dropFilterBtns.forEach(function (b) { b.classList.toggle('active', b === fb); });
      applyDropFilters();
    });
  });

  // v77: Hero Quick-Jump pills smoothly switch tabs & scroll to content
  rootEl.querySelectorAll('[data-bio-jump-tab]').forEach(function (jp) {
    jp.addEventListener('click', function () {
      const target = jp.getAttribute('data-bio-jump-tab');
      const tabBtn = rootEl.querySelector('[data-bio-tab="' + target + '"]');
      if (tabBtn) {
        tabBtn.click();
        tabBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });

  // Support URL ?tab=digital or ?tab=shop deep links
  try {
    const urlTab = new URLSearchParams(window.location.search).get('tab');
    if (urlTab) {
      const deepBtn = rootEl.querySelector('[data-bio-tab="' + urlTab + '"]');
      if (deepBtn) deepBtn.click();
    }
  } catch (e) {}
}



const CHAT_IDLE_PROMPT_MS = 5 * 60 * 1000; // 5 minutes

function getChatClearCopy(langCode) {
  const map = {
    en: {
      ask: '🐝 5 minutes passed — would you like to delete this chat so you get a fresh start?',
      yes: '🗑️ Yes, Delete',
      no: '✋ No, Keep'
    },
    pa: {
      ask: '🐝 5 minute ho gaye — ki main eh purani chat delete kar devaan taan jo fresh start hove?',
      yes: '🗑️ Haan, Delete karo',
      no: '✋ Nahi, Rakh lao'
    },
    hi: {
      ask: '🐝 5 मिनट हो गए — क्या मैं यह पुरानी चैट डिलीट कर दूँ ताकि फ्रेश स्टार्ट हो?',
      yes: '🗑️ हाँ, डिलीट करें',
      no: '✋ नहीं, रहने दें'
    },
    fr: {
      ask: '🐝 5 minutes se sont écoulées — voulez-vous effacer cette discussion ?',
      yes: '🗑️ Oui, effacer',
      no: '✋ Non, garder'
    },
    es: {
      ask: '🐝 Pasaron 5 minutos — ¿quieres borrar este chat para empezar de nuevo?',
      yes: '🗑️ Sí, borrar',
      no: '✋ No, mantener'
    },
    pt: {
      ask: '🐝 Passaram 5 minutos — deseja apagar este chat para recomeçar?',
      yes: '🗑️ Sim, apagar',
      no: '✋ Não, manter'
    },
    ru: {
      ask: '🐝 Прошло 5 минут — очистить этот чат для нового начала?',
      yes: '🗑️ Да, очистить',
      no: '✋ Нет, оставить'
    },
    th: {
      ask: '🐝 ผ่านไป 5 นาทีแล้ว — ต้องการลบแชทนี้เพื่อเริ่มใหม่ไหม?',
      yes: '🗑️ ใช่ ลบเลย',
      no: '✋ ไม่ เก็บไว้'
    },
    zh: {
      ask: '🐝 已过去 5 分钟 — 要清空当前聊天记录重新开始吗？',
      yes: '🗑️ 是的，清空',
      no: '✋ 不，保留'
    },
    ur: {
      ask: '🐝 5 منٹ گزر گئے — کیا میں یہ پرانی چیٹ ڈیلیٹ کر دوں؟',
      yes: '🗑️ جی ہاں، ڈیلیٹ کریں',
      no: '✋ نہیں، رکھیں'
    }
  };
  return map[langCode] || map.en;
}


function buildSearchingBubbleHtml(labelText) {
  return '<span class="bio-ai-search-bee">' + MINI_BOT_SVG + '</span><span>' + escapeHtml(labelText || 'Searching...') + '</span>' +
    '<span class="bio-ai-search-dots"><span></span><span></span><span></span></span>';
}

function createChatAutoClearController(opts) {
  let timerId = null;
  let hasMessages = false;
  let lastActivityAt = 0;
  let promptEl = null;
  let declinedForCurrentChat = false;

  function removePrompt() {
    if (promptEl && promptEl.parentNode) promptEl.parentNode.removeChild(promptEl);
    promptEl = null;
  }

  function showPrompt() {
    if (!hasMessages || declinedForCurrentChat || promptEl) return;
    const container = opts.getContainer && opts.getContainer();
    if (!container) return;
    const lang = (opts.getLang && opts.getLang()) || 'en';
    const copy = getChatClearCopy(lang);
    const card = document.createElement('div');
    card.className = 'bio-ai-clear-card';
    card.innerHTML =
      '<div>' + escapeHtml(copy.ask) + '</div>' +
      '<div class="bio-ai-clear-actions">' +
      '<button type="button" class="bio-ai-clear-yes">' + escapeHtml(copy.yes) + '</button>' +
      '<button type="button" class="bio-ai-clear-no">' + escapeHtml(copy.no) + '</button>' +
      '</div>';
    const yesBtn = card.querySelector('.bio-ai-clear-yes');
    const noBtn = card.querySelector('.bio-ai-clear-no');
    if (yesBtn) {
      yesBtn.onclick = function () {
        reset();
        if (opts.onClear) opts.onClear();
      };
    }
    if (noBtn) {
      noBtn.onclick = function () {
        declinedForCurrentChat = true;
        removePrompt();
        if (timerId) { clearTimeout(timerId); timerId = null; }
      };
    }
    promptEl = card;
    container.appendChild(card);
    container.scrollTop = container.scrollHeight;
  }

  function schedule() {
    if (timerId) clearTimeout(timerId);
    if (!hasMessages || declinedForCurrentChat) return;
    timerId = setTimeout(function () {
      showPrompt();
    }, CHAT_IDLE_PROMPT_MS);
  }

  function recordMessage() {
    hasMessages = true;
    lastActivityAt = Date.now();
    declinedForCurrentChat = false;
    removePrompt();
    schedule();
  }

  function checkIdleNow() {
    if (!hasMessages || declinedForCurrentChat || promptEl) return;
    if (lastActivityAt && (Date.now() - lastActivityAt) >= CHAT_IDLE_PROMPT_MS) {
      showPrompt();
    }
  }

  function reset() {
    hasMessages = false;
    lastActivityAt = 0;
    declinedForCurrentChat = false;
    removePrompt();
    if (timerId) { clearTimeout(timerId); timerId = null; }
  }

  return { recordMessage, checkIdleNow, reset };
}

function bindPublicShopAi(rootEl, profile, links, products) {
  if (!rootEl || !profile) return;
  const openBtns = rootEl.querySelectorAll('[data-open-shop-ai]');
  if (!openBtns.length) return;

  const creatorName = profile.name || ('@' + (profile.handle || 'creator'));
  const socials = getSocialsObj(profile);
  const productImages = getProductImagesMap(profile);
  const productMeta = getProductMetaMap(profile);

  const liveProducts = (products || []).map(function (item) {
    const m = productMeta[item.id] || {};
    return {
      id: item.id,
      title: item.title || 'Product',
      description: item.description || '',
      price_inr: item.price_inr || '',
      price_usd: item.price_usd || '',
      payment_url: normalizeUrl(item.payment_url || '#'),
      image: normalizeProductImageUrl(productImages[item.id] || ''),
      category: (m.category && String(m.category).trim()) || 'General',
      discount: (m.discount && String(m.discount).trim()) || '',
      featured: Boolean(m.featured)
    };
  });

  const liveLinks = (links || []).filter(function (l) { return l.active !== false && !/^mailto:/i.test(String(l.url || '')); }).map(function (l) {
    return { id: l.id, title: l.title || 'Link', url: normalizeUrl(l.url || '#') };
  });

  const publicSocials = {
    instagram: socials.instagram || '',
    snapchat: socials.snapchat || '',
    youtube: socials.youtube || '',
    tiktok: socials.tiktok || '',
    whatsapp: socials.whatsapp || ''
  };
  const publicAnnouncement = (socials._growth && socials._growth.announcement) ? String(socials._growth.announcement) : '';

  let detectedGeoLang = 'en';
  let detectedCountryLabel = '';
  const apiBase = (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost' || window.location.hostname === '')
    ? LIVE_PUBLIC_ORIGIN : window.location.origin;

  // Auto-detect visitor location & native language fast in background
  (function prefetchVisitorGeo() {
    fetch(apiBase + '/api/geo').then(function (r) { return r.ok ? r.json() : null; }).then(function (g) {
      if (g && g.autoLang) detectedGeoLang = g.autoLang;
      if (g && g.countryName && g.countryName !== 'Direct / Unknown') detectedCountryLabel = g.countryName;
    }).catch(function () {});
  })();

  function getGreetingHtml(langCode) {
    const c = escapeHtml(creatorName);
    const greetings = {
      en: 'Hi! I’m <b>its bee</b> 🐝 — ' + c + '’s smart assistant. Tap any <b>Category</b> or <b>Links</b> chip below, or ask me anything about ' + c + '!',
      pa: 'Sat Sri Akal! Main <b>its bee</b> 🐝 haan — ' + c + ' da smart assistant. Thalle <b>Category</b> ya <b>Links</b> te tap karo, ya ' + c + ' baare kujh vi puchho!',
      hi: 'नमस्ते! मैं <b>its bee</b> 🐝 हूँ — ' + c + ' का स्मार्ट असिस्टेंट। नीचे किसी <b>Category</b> या <b>Links</b> पर टैप करें, या कुछ भी पूछें!',
      fr: 'Bonjour ! Je suis <b>its bee</b> 🐝 — l’assistant de ' + c + '. Choisissez une <b>catégorie</b> ou demandez-moi ses liens et produits !',
      es: '¡Hola! Soy <b>its bee</b> 🐝 — el asistente de ' + c + '. Toca una <b>categoría</b> o pregúntame sobre sus enlaces y productos.',
      pt: 'Olá! Sou o <b>its bee</b> 🐝 — assistente de ' + c + '. Escolha uma <b>categoria</b> abaixo ou pergunte sobre links e produtos!',
      ru: 'Привет! Я <b>its bee</b> 🐝 — помощник ' + c + '. Выберите <b>категорию</b> ниже или спросите о ссылках и товарах!',
      th: 'สวัสดี! ฉันคือ <b>its bee</b> 🐝 ผู้ช่วยของ ' + c + ' แตะเลือก<b>หมวดหมู่</b>ด้านล่าง หรือถามเรื่องลิงก์และสินค้าได้เลย!',
      zh: '你好！我是 <b>its bee</b> 🐝 — ' + c + ' 的智能助手。点击下方<b>分类</b>查看商品，或随时询问链接和产品！',
      ur: 'السلام علیکم! میں <b>its bee</b> 🐝 ہوں — ' + c + ' کا اسمارٹ اسسٹنٹ۔ نیچے کوئی <b>کیٹیگری</b> منتخب کریں یا لنکس اور پروڈکٹس کے بارے میں پوچھیں!',
      de: 'Hallo! Ich bin <b>its bee</b> 🐝 — der Assistent von ' + c + '. Wähle eine <b>Kategorie</b> oder frag mich nach Links & Produkten!',
      it: 'Ciao! Sono <b>its bee</b> 🐝 — l’assistente di ' + c + '. Scegli una <b>categoria</b> o chiedimi di link e prodotti!',
      ar: 'مرحباً! أنا <b>its bee</b> 🐝 — مساعد ' + c + ' الذكي. اختر <b>فئة</b> أدناه أو اسألني عن الروابط والمنتجات!',
      ja: 'こんにちは！<b>its bee</b> 🐝 です — ' + c + ' のAIアシスタント。下の<b>カテゴリー</b>を選ぶか、何でも聞いてください！',
      ko: '안녕하세요! <b>its bee</b> 🐝 입니다 — ' + c + '님의 스마트 어시스턴트예요. 아래 <b>카테고리</b>를 눌러 보세요!',
      tr: 'Merhaba! Ben <b>its bee</b> 🐝 — ' + c + ' akıllı asistanıyım. Aşağıdan bir <b>kategori</b> seçin veya soru sorun!',
      id: 'Halo! Saya <b>its bee</b> 🐝 — asisten pintar ' + c + '. Pilih <b>kategori</b> di bawah atau tanya tentang tautan & produk!',
      bn: 'নমস্কার! আমি <b>its bee</b> 🐝 — ' + c + '-এর স্মার্ট অ্যাসিস্ট্যান্ট। নিচে যেকোনো <b>ক্যাটাগরি</b> বেছে নিন!',
      vi: 'Xin chào! Tôi là <b>its bee</b> 🐝 — trợ lý thông minh của ' + c + '. Chọn <b>danh mục</b> bên dưới hoặc hỏi tôi nhé!'
    };
    return greetings[langCode] || greetings.en;
  }

  let backdrop = document.getElementById('bioAiBackdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.id = 'bioAiBackdrop';
    backdrop.className = 'bio-ai-backdrop hidden';
    backdrop.innerHTML =
      '<div class="bio-ai-drawer" role="dialog" aria-label="its bee AI Assistant">' +
      '<div class="bio-ai-head">' +
      '<div class="flex items-center gap-2 min-w-0">' +
      '<span class="bio-ai-avatar bot-avatar-sm">' + CUTE_BOT_SVG + '</span>' +
      '<div class="min-w-0"><p class="text-sm font-extrabold truncate" style="color:#2D2118;text-shadow:none;">its bee · ' + escapeHtml(creatorName) + '</p>' +
      '<p id="bioAiSubLabel" class="text-[10.5px] font-semibold truncate" style="color:#6B5D52;text-shadow:none;">Auto-language · Links, Bio &amp; Shop</p></div>' +
      '</div>' +
      '<div class="flex items-center gap-1.5 shrink-0">' +
      '<select id="bioAiLangSelect" class="ai-lang-select" aria-label="Language">' +
      '<option value="auto">🌍 Auto</option><option value="pa">PA</option><option value="hi">HI</option><option value="en">EN</option><option value="es">ES</option><option value="fr">FR</option><option value="de">DE</option><option value="pt">PT</option><option value="it">IT</option><option value="ar">العربية</option><option value="ja">日本語</option><option value="ko">한국어</option><option value="zh">中文</option><option value="ru">RU</option><option value="tr">TR</option><option value="id">ID</option><option value="ur">اردو</option><option value="bn">বাংলা</option><option value="th">TH</option><option value="vi">VI</option>' +
      '</select>' +
      '<button type="button" id="bioAiCloseBtn" class="w-8 h-8 rounded-full bg-[#E5D5BF] text-[#2D2118] flex items-center justify-center font-bold border-0 cursor-pointer">✕</button>' +
      '</div>' +
      '</div>' +
      '<div id="bioAiMessages" class="bio-ai-messages">' +
      '<div id="bioAiWelcomeMsg" class="bio-ai-bubble is-bot">' + getGreetingHtml('en') + '</div>' +
      '</div>' +
      '<div id="bioAiChips" class="bio-ai-chips"></div>' +
      '<form id="bioAiForm" class="bio-ai-foot">' +
      '<input id="bioAiInput" type="text" maxlength="240" placeholder="Ask about links, products, prices or bio..." class="bio-ai-inp" />' +
      '<button type="submit" class="bio-ai-send">Ask</button>' +
      '</form></div>';
    document.body.appendChild(backdrop);
    if (window.lucide) window.lucide.createIcons();
  }

  const msgsEl = document.getElementById('bioAiMessages');
  const formEl = document.getElementById('bioAiForm');
  const inpEl = document.getElementById('bioAiInput');
  const closeBtn = document.getElementById('bioAiCloseBtn');

  function renderLiveCategoryChips() {
    const chipsWrap = document.getElementById('bioAiChips');
    if (!chipsWrap) return;
    const catCounts = {};
    liveProducts.forEach(function (p) {
      const c = (p.category && String(p.category).trim()) || 'General';
      if (c !== 'General') catCounts[c] = (catCounts[c] || 0) + 1;
    });
    const chips = [];
    if (liveLinks.length > 0) chips.push({ label: '🔗 All Links (' + liveLinks.length + ')', q: 'Show all creator links' });
    Object.keys(catCounts).forEach(function (c) {
      chips.push({ label: c + ' (' + catCounts[c] + ')', q: 'Category: ' + c });
    });
    if (liveProducts.length > 0) {
      chips.push({ label: '🛍️ All Products (' + liveProducts.length + ')', q: 'Show all products' });
      if (liveProducts.some(function (p) { return p.discount; })) {
        chips.push({ label: '🔥 Discount Deals', q: 'Show discount deals' });
      }
    }
    chips.push({ label: '✨ About ' + creatorName.split(' ')[0], q: 'About ' + creatorName });

    chipsWrap.innerHTML = chips.map(function (ch) {
      return '<button type="button" class="bio-ai-chip" data-ai-chip="' + escapeHtml(ch.q) + '">' + escapeHtml(ch.label) + '</button>';
    }).join('');
    chipsWrap.querySelectorAll('[data-ai-chip]').forEach(function (chip) {
      chip.onclick = function () { askAi(chip.getAttribute('data-ai-chip')); };
    });
  }

  function getActivePublicLang() {
    const selEl = document.getElementById('bioAiLangSelect');
    return (selEl && selEl.value && selEl.value !== 'auto') ? selEl.value : detectedGeoLang;
  }

  const publicChatAutoClear = createChatAutoClearController({
    getContainer: function () { return msgsEl; },
    getLang: getActivePublicLang,
    onClear: function () {
      if (msgsEl) {
        msgsEl.innerHTML = '<div id="bioAiWelcomeMsg" class="bio-ai-bubble is-bot">' + getGreetingHtml(getActivePublicLang()) + '</div>';
      }
    }
  });

  function openDrawer() {
    renderLiveCategoryChips();
    const welEl = document.getElementById('bioAiWelcomeMsg');
    const subEl = document.getElementById('bioAiSubLabel');
    const activeLang = getActivePublicLang();
    if (welEl && msgsEl && msgsEl.children.length === 1) {
      welEl.innerHTML = getGreetingHtml(activeLang);
    }
    if (subEl && detectedCountryLabel) {
      subEl.textContent = 'Auto-detected: ' + detectedCountryLabel + ' · Links & Shop';
    }
    backdrop.classList.remove('hidden');
    publicChatAutoClear.checkIdleNow();
    if (inpEl) setTimeout(function () { inpEl.focus(); }, 60);
  }
  function closeDrawer() { backdrop.classList.add('hidden'); }

  openBtns.forEach(function (b) {
    if (b.dataset.aiBound === '1') return;
    b.dataset.aiBound = '1';
    b.addEventListener('click', openDrawer);
  });
  if (closeBtn) closeBtn.onclick = closeDrawer;
  backdrop.onclick = function (e) { if (e.target === backdrop) closeDrawer(); };

  function appendBotCards(data) {
    if (Array.isArray(data.links) && data.links.length > 0) {
      const wrap = document.createElement('div');
      wrap.className = 'flex flex-col gap-1.5 w-full';
      wrap.innerHTML = data.links.map(function (l) {
        return '<a href="' + escapeHtml(l.url || '#') + '" target="_blank" rel="noopener noreferrer" data-track-link="' + escapeHtml(l.id) + '" class="bio-bento-link" style="padding:9px 12px;">' +
          '<span class="flex-1 text-xs font-bold truncate" style="color:#2D2118;text-shadow:none;">' + escapeHtml(l.title) + '</span>' +
          '<span class="bio-bento-arrow" style="width:24px;height:24px;"><i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i></span></a>';
      }).join('');
      msgsEl.appendChild(wrap);
    }
    if (Array.isArray(data.products) && data.products.length > 0) {
      const grid = document.createElement('div');
      grid.className = 'bio-ai-prod-grid';
      grid.innerHTML = data.products.map(function (p) {
        const priceLabel = p.price_inr ? ('Buy ₹' + p.price_inr) : (p.price_usd ? ('Buy $' + p.price_usd) : 'View Deal');
        const disc = p.discount ? '<span class="bio-shop-discount-tag">' + escapeHtml(p.discount) + '</span>' : '';
        const img = p.image
          ? '<img src="' + escapeHtml(p.image) + '" alt="' + escapeHtml(p.title) + '" loading="lazy" referrerpolicy="no-referrer" />'
          : '<i data-lucide="shopping-bag" class="w-6 h-6 opacity-40"></i>';
        return '<a href="' + escapeHtml(p.payment_url || '#') + '" target="_blank" rel="noopener noreferrer" data-track-prod="' + escapeHtml(p.id) + '" data-track-title="' + escapeHtml(p.title) + '" class="bio-ai-prod-card">' +
          '<div class="bio-ai-prod-img">' + disc + img + '</div>' +
          '<div class="p-2 flex flex-col justify-between flex-1">' +
          '<p class="text-[11.5px] font-extrabold line-clamp-2" style="color:#2D2118;text-shadow:none;margin:0 0 6px;">' + escapeHtml(p.title) + '</p>' +
          '<span class="bio-bento-buy-pill-sm" style="color:#FFFDF8 !important;text-shadow:none !important;">' + escapeHtml(priceLabel) + '</span>' +
          '</div></a>';
      }).join('');
      msgsEl.appendChild(grid);
    }
    if (window.lucide) window.lucide.createIcons();
    msgsEl.scrollTop = msgsEl.scrollHeight;
  }

  async function askAi(q) {
    const cleanQ = String(q || '').trim();
    if (!cleanQ || !msgsEl) return;
    publicChatAutoClear.recordMessage();
    const uDiv = document.createElement('div');
    uDiv.className = 'bio-ai-bubble is-user';
    uDiv.textContent = cleanQ;
    msgsEl.appendChild(uDiv);

    const tDiv = document.createElement('div');
    tDiv.className = 'bio-ai-searching';
    tDiv.innerHTML = buildSearchingBubbleHtml('Searching...');
    msgsEl.appendChild(tDiv);
    msgsEl.scrollTop = msgsEl.scrollHeight;
    const pubSendBtn = formEl ? formEl.querySelector('.bio-ai-send') : null;
    if (pubSendBtn) pubSendBtn.classList.add('is-busy');

    try {
      const selLang = (document.getElementById('bioAiLangSelect') || {}).value || 'auto';
      const ctrl = new AbortController();
      const timer = setTimeout(function () { ctrl.abort(); }, 16000);
      const res = await fetch(apiBase + '/api/shop-ai', {
        method: 'POST',
        signal: ctrl.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: cleanQ,
          lang: selLang,
          geoLang: detectedGeoLang,
          creator: { name: creatorName, handle: profile.handle || '', bio: profile.bio || '', announcement: publicAnnouncement },
          socials: publicSocials,
          links: liveLinks,
          products: liveProducts
        })
      });
      clearTimeout(timer);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      if (!data || !data.reply) throw new Error('Empty reply');
      tDiv.className = 'bio-ai-bubble is-bot';
      renderStructuredAiReply(tDiv, data.reply, msgsEl);
      appendBotCards(data);
    } catch (e) {
      tDiv.className = 'bio-ai-bubble is-bot';
      const ql = cleanQ.toLowerCase().replace(/[!?.।,]+/g, '').trim();
      const isGreet = /^(hi+|hii+|hey+|hello+|hlo|yo|hola|bonjour|namaste|sat sri akal|ssa|salam|thanks|thank you|ok|bye)$/.test(ql);
      const isAbout = /(\babout\b|who is|tell me about|\bbio\b|\bintro\b|\bprofile\b|baare|bare|kon aa|kaun hai|dasso|batao)/.test(ql);
      const wantsLinks = /link|channel|youtube|insta|snap|tiktok|whatsapp|email|social|contact/.test(ql);
      const catHits = liveProducts.filter(function (p) {
        const c = (p.category || '').toLowerCase();
        return c && c !== 'general' && (ql === c || ql === ('category: ' + c) || ql.includes(c));
      });
      if (isGreet) {
        tDiv.textContent = 'Hi! 👋 I\'m its bee 🐝 — ' + creatorName + '\'s assistant. Tap any chip below or ask about ' + creatorName + ', their links, or shop!';
      } else if (isAbout) {
        const plats = [];
        if (publicSocials.instagram) plats.push('Instagram');
        if (publicSocials.snapchat) plats.push('Snapchat');
        if (publicSocials.youtube) plats.push('YouTube');
        if (publicSocials.tiktok) plats.push('TikTok');
        liveLinks.forEach(function (l) {
          const u = (l.url || '').toLowerCase();
          if (u.includes('instagram.com') && !plats.includes('Instagram')) plats.push('Instagram');
          if (u.includes('snapchat.com') && !plats.includes('Snapchat')) plats.push('Snapchat');
          if ((u.includes('youtube.com') || u.includes('youtu.be')) && !plats.includes('YouTube')) plats.push('YouTube');
          if (u.includes('tiktok.com') && !plats.includes('TikTok')) plats.push('TikTok');
        });
        const cats = Array.from(new Set(liveProducts.map(function (p) { return p.category; }).filter(function (c) { return c && c !== 'General'; })));
        tDiv.textContent = '✨ ' + creatorName + ' (@' + (profile.handle || 'creator') + '): ' + (profile.bio || 'Beeasy.bio Creator') +
          (plats.length ? '\n📱 Active on: ' + plats.join(', ') : '') +
          (cats.length ? '\n🛍️ Shop focus: ' + cats.join(', ') : '');
      } else if (wantsLinks && liveLinks.length) {
        tDiv.textContent = 'Here are ' + creatorName + '’s ' + liveLinks.length + ' live link(s) — tap any below to open:';
        appendBotCards({ products: [], links: liveLinks.slice(0, 8) });
      } else if (catHits.length || liveProducts.length) {
        const list = catHits.length ? catHits : liveProducts.slice(0, 8);
        tDiv.textContent = 'Here are ' + list.length + ' live item(s) from ' + creatorName + '’s shop — tap any card to buy directly!';
        appendBotCards({ products: list, links: [] });
      } else {
        tDiv.textContent = creatorName + ' (@' + (profile.handle || 'creator') + '): ' + (profile.bio || 'Explore the links above!');
      }
    } finally {
      if (pubSendBtn) pubSendBtn.classList.remove('is-busy');
    }
    msgsEl.scrollTop = msgsEl.scrollHeight;
  }

  if (formEl) {
    formEl.onsubmit = function (e) {
      e.preventDefault();
      const val = inpEl ? inpEl.value.trim() : '';
      if (!val) return;
      if (inpEl) inpEl.value = '';
      askAi(val);
    };
  }
}

async function initPublicBioPage() {
  const card = document.getElementById('publicBioCard');
  const page = document.getElementById('publicBioPage');
  if (!card || !page) return;

  const params = new URLSearchParams(window.location.search);
  const pathMatch = (window.location.pathname || '').replace(/\/+$/, '').match(/^\/@?([a-zA-Z0-9._-]{2,32})$/);
  const pathHandle = (pathMatch && !/\.(html|css|js|svg|png|jpg)$/i.test(pathMatch[1])) ? pathMatch[1] : '';
  const handle = sanitizeHandle(window.__BEEASY_HANDLE__ || params.get('u') || params.get('handle') || pathHandle || '');
  if (!handle) {
    card.innerHTML = '<div class="text-center py-20 px-6"><h1 class="text-2xl font-bold mb-2">Beeasy.bio</h1><p class="text-sm opacity-70 mb-6">No creator username specified.</p><a href="index.html?home=1" class="inline-flex px-5 py-2.5 rounded-full bg-[#8B5CF6] text-white text-sm font-semibold">Go to Login</a></div>';
    return;
  }

  // v81 Turbo SWR Cache: paint instant cached snapshot (<5m) while refreshing live data in background
  const swrKey = 'be_bio_swr_v81_' + handle.toLowerCase();
  let swrPainted = false;
  function sanitizeProfileForCache(prof) {
    if (!prof || typeof prof !== 'object') return prof;
    const copy = Object.assign({}, prof);
    if (copy.socials && typeof copy.socials === 'object') {
      const sCopy = Object.assign({}, copy.socials);
      delete sCopy._bookingRequests;
      if (sCopy._productMeta && typeof sCopy._productMeta === 'object') {
        const pmCopy = {};
        Object.keys(sCopy._productMeta).forEach(function (k) {
          const item = Object.assign({}, sCopy._productMeta[k] || {});
          delete item.deliveryUrl;
          delete item.deliveryNote;
          pmCopy[k] = item;
        });
        sCopy._productMeta = pmCopy;
      }
      copy.socials = sCopy;
    }
    return copy;
  }
  function paintBioSnapshot(prof, lnks, prods) {
    document.title = (prof.name || '@' + prof.handle) + ' — Beeasy.bio';
    const st = getStyleConfig(prof);
    page.className = 'bio-surface bio-is-nature ' + getThemeClass(st.theme) + ' ' + getFontClass(st.font) + ' ' + getBtnSurfaceClass(st.btnSurface) + ' ' + getBgEffectClass(st.bgEffect) + (st.animationsEnabled === false ? ' bio-anim-off' : '') + ' flex-1 min-h-[100dvh] w-full flex flex-col p-0 m-0';
    card.innerHTML = buildPublicBioHTML(prof, lnks, false, prods);
    bindInteractiveGlow(card);
    bindBioTabs(card);
    bindPublicShopAi(card, prof, lnks, prods);
    bindPublicBookingButtons(card, prof);
    if (window.lucide) window.lucide.createIcons();
  }
  try {
    const rawCache = localStorage.getItem(swrKey);
    if (rawCache) {
      const parsed = JSON.parse(rawCache);
      if (parsed && parsed.ts && (Date.now() - parsed.ts) < 300000 && parsed.profile) {
        paintBioSnapshot(parsed.profile, parsed.links || [], parsed.products || []);
        swrPainted = true;
      }
    }
  } catch (e) {}

  const { data: profile, error } = await sb.from('profiles').select('*').eq('handle', handle).maybeSingle();
  if (error || !profile) {
    if (!swrPainted) {
      card.innerHTML = '<div class="text-center py-20 px-6"><h1 class="text-2xl font-bold mb-2">@' + escapeHtml(handle) + '</h1><p class="text-sm opacity-70 mb-6">This Beeasy.bio profile was not found.</p><a href="index.html?home=1" class="inline-flex px-5 py-2.5 rounded-full bg-[#8B5CF6] text-white text-sm font-semibold">Claim this username</a></div>';
    }
    return;
  }

  const [linksRes, productsRes] = await Promise.all([
    sb.from('links').select('*').eq('user_id', profile.id).eq('active', true).order('position', { ascending: true }),
    sb.from('products').select('*').eq('user_id', profile.id).order('created_at', { ascending: false })
  ]);
  const links = (linksRes && linksRes.data) || [];
  const products = (productsRes && productsRes.data) || [];

  paintBioSnapshot(profile, links, products);
  try {
    localStorage.setItem(swrKey, JSON.stringify({
      ts: Date.now(),
      profile: sanitizeProfileForCache(profile),
      links: links,
      products: products
    }));
  } catch (e) {}

  const viewKey = 'be_viewed_' + profile.id;
  const isQrVisit = (params.get('src') || '').toLowerCase() === 'qr';
  const qrKey = 'be_qr_' + profile.id;
  const shouldIncView = !sessionStorage.getItem(viewKey);
  const shouldIncQr = isQrVisit && !sessionStorage.getItem(qrKey);

  function getTodayDateKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function detectClientDevice() {
    const ua = (navigator.userAgent || '').toLowerCase();
    if (/ipad|tablet|playbook|silk|(android(?!.*mobile))/i.test(ua)) return 'Tablet';
    if (/mobi|iphone|ipod|android|blackberry|opera mini|iemobile/i.test(ua)) return 'Mobile';
    return 'Desktop';
  }

  function detectClientReferrer(fromQr) {
    if (fromQr) return 'QR Code';
    const ref = (document.referrer || '').toLowerCase();
    if (!ref) return 'Direct';
    if (ref.includes('instagram.com') || ref.includes('l.instagram.com')) return 'Instagram';
    if (ref.includes('youtube.com') || ref.includes('youtu.be')) return 'YouTube';
    if (ref.includes('tiktok.com')) return 'TikTok';
    if (ref.includes('whatsapp.com') || ref.includes('wa.me')) return 'WhatsApp';
    if (ref.includes('facebook.com') || ref.includes('fb.me')) return 'Facebook';
    if (ref.includes('twitter.com') || ref.includes('t.co') || ref.includes('x.com')) return 'X / Twitter';
    if (ref.includes('google.')) return 'Google';
    if (ref.includes('linkedin.com')) return 'LinkedIn';
    return 'Other Web';
  }

  function ensureAnalyticsStruct(socObj) {
    const a = Object.assign({
      totalViews: 0,
      totalLinkClicks: 0,
      totalShopClicks: 0,
      daily: {},
      countries: {},
      devices: {},
      referrers: {},
      links: {},
      products: {}
    }, (socObj && socObj._analytics && typeof socObj._analytics === 'object') ? socObj._analytics : {});
    a.daily = Object.assign({}, a.daily || {});
    a.countries = Object.assign({}, a.countries || {});
    a.devices = Object.assign({}, a.devices || {});
    a.referrers = Object.assign({}, a.referrers || {});
    a.links = Object.assign({}, a.links || {});
    a.products = Object.assign({}, a.products || {});
    return a;
  }

  if (shouldIncView || shouldIncQr) {
    if (shouldIncView) sessionStorage.setItem(viewKey, '1');
    if (shouldIncQr) sessionStorage.setItem(qrKey, '1');
    (async function () {
      let countryName = 'Direct / Unknown';
      if (shouldIncView) {
        try {
          const ctrl = new AbortController();
          const t = setTimeout(function () { ctrl.abort(); }, 1800);
          const apiBase = (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost' || window.location.hostname === '')
            ? LIVE_PUBLIC_ORIGIN : window.location.origin;
          const gr = await fetch(apiBase + '/api/geo', { signal: ctrl.signal });
          clearTimeout(t);
          if (gr.ok) {
            const gj = await gr.json();
            if (gj && gj.countryName) countryName = String(gj.countryName);
          }
        } catch (e) {}
      }
      const nextSoc = Object.assign({}, getSocialsObj(profile));
      const patch = {};
      if (shouldIncView) {
        patch.views = (profile.views || 0) + 1;
        const ana = ensureAnalyticsStruct(nextSoc);
        const dayKey = getTodayDateKey();
        const dev = detectClientDevice();
        const ref = detectClientReferrer(isQrVisit);
        ana.totalViews = Math.max(Number(ana.totalViews) || 0, Number(profile.views) || 0) + 1;
        const dBucket = Object.assign({ views: 0, clicks: 0 }, ana.daily[dayKey] || {});
        dBucket.views = (Number(dBucket.views) || 0) + 1;
        ana.daily[dayKey] = dBucket;
        // Keep last 180 days max
        const dKeys = Object.keys(ana.daily).sort();
        while (dKeys.length > 180) { delete ana.daily[dKeys.shift()]; }
        ana.countries[countryName] = (Number(ana.countries[countryName]) || 0) + 1;
        ana.devices[dev] = (Number(ana.devices[dev]) || 0) + 1;
        ana.referrers[ref] = (Number(ana.referrers[ref]) || 0) + 1;
        nextSoc._analytics = ana;
      }
      if (shouldIncQr) {
        const curQr = Object.assign({ fg: '#2D2621', bg: '#FFFDF8', style: 'rounded', showLogo: true, label: '', scans: 0 }, nextSoc._qr || {});
        curQr.scans = (Number(curQr.scans) || 0) + 1;
        nextSoc._qr = curQr;
      }
      profile.socials = nextSoc;
      patch.socials = nextSoc;
      // Primary: safe SECURITY DEFINER RPC (works for anonymous phone/incognito visitors under RLS)
      let rpcOk = false;
      try {
        const { error: rpcErr } = await sb.rpc('record_bio_event', {
          p_profile_id: profile.id,
          p_inc_views: shouldIncView ? 1 : 0,
          p_socials: nextSoc
        });
        rpcOk = !rpcErr;
        if (rpcErr) console.warn('[Beeasy Analytics] RPC error:', rpcErr.message || rpcErr);
      } catch (e) {
        console.warn('[Beeasy Analytics] RPC failed:', e);
      }
      if (!rpcOk) {
        const { error: updErr } = await sb.from('profiles').update(patch).eq('id', profile.id);
        if (updErr) console.warn('[Beeasy Analytics] Update error:', updErr.message || updErr);
      }
    })();
  }

  // Track Link & Shop Product Clicks
  card.addEventListener('click', function (e) {
    const linkEl = e.target.closest('a[data-track-link]');
    const prodEl = e.target.closest('a[data-track-prod]');
    if (!linkEl && !prodEl) return;
    const nextSoc = Object.assign({}, getSocialsObj(profile));
    const ana = ensureAnalyticsStruct(nextSoc);
    const dayKey = getTodayDateKey();
    const dBucket = Object.assign({ views: 0, clicks: 0 }, ana.daily[dayKey] || {});
    dBucket.clicks = (Number(dBucket.clicks) || 0) + 1;
    ana.daily[dayKey] = dBucket;

    if (linkEl) {
      const lid = linkEl.getAttribute('data-track-link');
      const foundL = links.find(function (l) { return String(l.id) === String(lid); });
      const lTitle = (foundL && foundL.title) || (linkEl.textContent || '').trim().slice(0, 60) || 'Link';
      ana.totalLinkClicks = (Number(ana.totalLinkClicks) || 0) + 1;
      const prev = ana.links[lid] || { title: lTitle, clicks: 0 };
      ana.links[lid] = { title: lTitle, clicks: (Number(prev.clicks) || 0) + 1 };
    } else if (prodEl) {
      const pid = prodEl.getAttribute('data-track-prod');
      const pTitle = prodEl.getAttribute('data-track-title') || 'Product';
      ana.totalShopClicks = (Number(ana.totalShopClicks) || 0) + 1;
      const prev = ana.products[pid] || { title: pTitle, clicks: 0 };
      ana.products[pid] = { title: pTitle, clicks: (Number(prev.clicks) || 0) + 1 };
    }
    nextSoc._analytics = ana;
    profile.socials = nextSoc;
    // Use keepalive fetch so mobile browsers don't cancel tracking when opening target link
    sb.rpc('record_bio_event', {
      p_profile_id: profile.id,
      p_inc_views: 0,
      p_socials: nextSoc
    }).then(function (res) {
      if (res && res.error) {
        console.warn('[Beeasy Analytics] Click RPC error:', res.error.message || res.error);
        sb.from('profiles').update({ socials: nextSoc }).eq('id', profile.id).then(function () {});
      }
    }).catch(function () {
      sb.from('profiles').update({ socials: nextSoc }).eq('id', profile.id).then(function () {});
    });
  });

  async function savePublicLead(entry) {
    const nextSoc = Object.assign({}, getSocialsObj(profile));
    const curGr = Object.assign({}, nextSoc._growth || {});
    const leads = Array.isArray(curGr.leads) ? curGr.leads.slice(0, 199) : [];
    leads.unshift(Object.assign({ created_at: new Date().toISOString() }, entry));
    curGr.leads = leads;
    nextSoc._growth = curGr;
    profile.socials = nextSoc;
    const { error: lRpcErr } = await sb.rpc('record_bio_event', {
      p_profile_id: profile.id,
      p_inc_views: 0,
      p_socials: nextSoc
    });
    if (lRpcErr) return sb.from('profiles').update({ socials: nextSoc }).eq('id', profile.id);
    return { error: null };
  }

  const newsForm = document.getElementById('bioNewsletterForm');
  if (newsForm) {
    newsForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      const inp = document.getElementById('bioNewsEmail');
      const st = document.getElementById('bioNewsStatus');
      const btn = newsForm.querySelector('button[type="submit"]');
      const email = inp ? inp.value.trim() : '';
      if (!email || !email.includes('@')) return;
      if (btn) { btn.disabled = true; btn.textContent = 'Saving...'; }
      await savePublicLead({ type: 'newsletter', email: email, name: '', message: '' });
      if (inp) inp.value = '';
      if (btn) { btn.disabled = false; btn.textContent = 'Subscribed ✓'; }
      if (st) { st.textContent = '✓ You are on the list! Thanks for joining.'; st.classList.remove('hidden'); }
    });
  }

  const contactForm = document.getElementById('bioContactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      const nEl = document.getElementById('bioContactName');
      const eEl = document.getElementById('bioContactEmail');
      const mEl = document.getElementById('bioContactMsg');
      const st = document.getElementById('bioContactStatus');
      const btn = contactForm.querySelector('button[type="submit"]');
      const name = nEl ? nEl.value.trim() : '';
      const email = eEl ? eEl.value.trim() : '';
      const message = mEl ? mEl.value.trim() : '';
      if (!name || !email || !message) return;
      if (btn) { btn.disabled = true; btn.textContent = 'Sending...'; }
      await savePublicLead({ type: 'contact', name: name, email: email, message: message });
      if (nEl) nEl.value = '';
      if (eEl) eEl.value = '';
      if (mEl) mEl.value = '';
      if (btn) { btn.disabled = false; btn.textContent = 'Send Message'; }
      if (st) { st.textContent = '✓ Message sent! Thank you for reaching out.'; st.classList.remove('hidden'); }
    });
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
      openPublicShareQrSheet(profile);
    });
  }
}

// ============================================================

// v81: Vibrant 3D Clay QR & Share Sheet Modal for Public Profiles
function openPublicShareQrSheet(profile) {
  const existing = document.getElementById('bePublicShareModal');
  if (existing) existing.remove();
  const cleanHandle = sanitizeHandle((profile && profile.handle) || '') || 'creator';
  const cleanOrigin = (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost' || window.location.hostname === '')
    ? LIVE_PUBLIC_ORIGIN : window.location.origin;
  const shareUrl = cleanOrigin + '/@' + encodeURIComponent(cleanHandle);
  const qrUrl = shareUrl + '?src=qr';
  const displayName = (profile && profile.name) || ('@' + cleanHandle);

  let qrSvgHtml = '<div class="be-share-qr-fallback">🐝</div>';
  try {
    if (typeof window.qrcode === 'function') {
      const qr = window.qrcode(0, 'M');
      qr.addData(qrUrl);
      qr.make();
      qrSvgHtml = qr.createSvgTag({ cellSize: 5, margin: 2, scalable: true });
    }
  } catch (e) {}

  const overlay = document.createElement('div');
  overlay.id = 'bePublicShareModal';
  overlay.className = 'be-share-sheet-overlay';
  overlay.innerHTML =
    '<div class="be-share-sheet-card" role="dialog" aria-modal="true" aria-label="Share Profile">' +
      '<button type="button" class="be-share-sheet-close" id="beShareCloseBtn" aria-label="Close">&times;</button>' +
      '<div class="be-share-sheet-badge">✨ Share Profile</div>' +
      '<h3 class="be-share-sheet-title">' + escapeHtml(displayName) + '</h3>' +
      '<p class="be-share-sheet-sub">@' + escapeHtml(cleanHandle) + ' · Scan QR or share in 1 tap</p>' +
      '<div class="be-share-qr-box">' + qrSvgHtml + '</div>' +
      '<div class="be-share-actions-grid">' +
        '<button type="button" class="be-share-pill is-copy" id="beShareCopyBtn">📋 Copy Link</button>' +
        '<a class="be-share-pill is-wa" href="https://wa.me/?text=' + encodeURIComponent('Check out ' + displayName + ' on Beeasy.bio: ' + shareUrl) + '" target="_blank" rel="noopener">💬 WhatsApp</a>' +
        '<a class="be-share-pill is-x" href="https://twitter.com/intent/tweet?text=' + encodeURIComponent('Check out ' + displayName + ' on Beeasy.bio ✨') + '&url=' + encodeURIComponent(shareUrl) + '" target="_blank" rel="noopener">🐦 Share X</a>' +
        '<button type="button" class="be-share-pill is-native" id="beShareNativeBtn">🚀 More Apps</button>' +
      '</div>' +
    '</div>';

  document.body.appendChild(overlay);
  function closeSheet() {
    overlay.classList.remove('is-open');
    setTimeout(function () { overlay.remove(); }, 180);
  }
  requestAnimationFrame(function () { overlay.classList.add('is-open'); });
  overlay.addEventListener('click', function (ev) { if (ev.target === overlay) closeSheet(); });
  const cBtn = document.getElementById('beShareCloseBtn');
  if (cBtn) cBtn.addEventListener('click', closeSheet);
  const cpBtn = document.getElementById('beShareCopyBtn');
  if (cpBtn) {
    cpBtn.addEventListener('click', function () {
      copyText(shareUrl);
      cpBtn.textContent = '✓ Copied!';
      setTimeout(function () { cpBtn.textContent = '📋 Copy Link'; }, 1600);
    });
  }
  const natBtn = document.getElementById('beShareNativeBtn');
  if (natBtn) {
    natBtn.addEventListener('click', function () {
      if (navigator.share) {
        navigator.share({ title: displayName + ' — Beeasy.bio', url: shareUrl }).catch(function () {});
      } else {
        copyText(shareUrl);
      }
    });
  }
}

// 6. PRIVATE CREATOR DASHBOARD (editor.html)
// ============================================================
let activeAnalyticsRange = 'daily';

const COUNTRY_FLAGS = {
  'India': '🇮🇳', 'United States': '🇺🇸', 'United Kingdom': '🇬🇧', 'Canada': '🇨🇦',
  'Australia': '🇦🇺', 'UAE': '🇦🇪', 'Germany': '🇩🇪', 'France': '🇫🇷', 'Singapore': '🇸🇬',
  'Netherlands': '🇳🇱', 'Brazil': '🇧🇷', 'Indonesia': '🇮🇩', 'Pakistan': '🇵🇰',
  'Bangladesh': '🇧🇩', 'Nepal': '🇳🇵', 'Saudi Arabia': '🇸🇦', 'New Zealand': '🇳🇿',
  'Malaysia': '🇲🇾', 'Philippines': '🇵🇭', 'Japan': '🇯🇵', 'Italy': '🇮🇹', 'Spain': '🇪🇸',
  'Sweden': '🇸🇪', 'Switzerland': '🇨🇭', 'Ireland': '🇮🇪', 'South Africa': '🇿🇦'
};

function bindAnalyticsRangePills() {
  document.querySelectorAll('[data-ana-range]').forEach(function (btn) {
    if (btn.dataset.bound === '1') return;
    btn.dataset.bound = '1';
    btn.addEventListener('click', function () {
      activeAnalyticsRange = btn.getAttribute('data-ana-range') || 'daily';
      document.querySelectorAll('[data-ana-range]').forEach(function (b) {
        b.classList.toggle('active', b === btn);
      });
      renderAnalyticsSection(activeAnalyticsRange);
    });
  });
}

function renderAnalyticsSection(rangeOverride) {
  if (!currentProfile) return;
  bindAnalyticsRangePills();
  const setTxt = function (id, txt) { const el = document.getElementById(id); if (el) el.textContent = txt; };
  const range = rangeOverride || activeAnalyticsRange || 'daily';
  const soc = getSocialsObj(currentProfile);
  const ana = (soc && soc._analytics && typeof soc._analytics === 'object') ? soc._analytics : {};
  const qr = (soc && soc._qr && typeof soc._qr === 'object') ? soc._qr : {};
  const gr = (soc && soc._growth && typeof soc._growth === 'object') ? soc._growth : {};

  const totalViews = Math.max(Number(currentProfile.views) || 0, Number(ana.totalViews) || 0);
  const linkClicks = Number(ana.totalLinkClicks) || 0;
  const shopClicks = Number(ana.totalShopClicks) || 0;
  const totalClicks = linkClicks + shopClicks;
  const ctr = totalViews > 0 ? Math.min(100, Math.round((totalClicks / totalViews) * 1000) / 10) : 0;
  const qrScans = Number(qr.scans) || 0;
  const leadsCount = Array.isArray(gr.leads) ? gr.leads.length : 0;

  setTxt('anaTotalViews', totalViews.toLocaleString());
  setTxt('anaTotalClicks', totalClicks.toLocaleString());
  setTxt('anaClicksSplit', linkClicks + ' Links · ' + shopClicks + ' Shop');
  setTxt('anaCtrValue', ctr + '%');
  setTxt('anaQrLeadsValue', (qrScans + leadsCount).toLocaleString());
  setTxt('anaQrLeadsSub', qrScans + ' QR scans · ' + leadsCount + ' leads');

  // Build chart buckets (Daily 7D, Weekly 4W, Monthly 6M)
  const daily = (ana.daily && typeof ana.daily === 'object') ? ana.daily : {};
  const buckets = [];
  const now = new Date();
  const fmtKey = function (d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  if (range === 'daily') {
    setTxt('anaChartSubtitle', 'Last 7 days performance');
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      const k = fmtKey(d);
      const b = daily[k] || {};
      buckets.push({
        label: i === 0 ? 'Today' : DAYS[d.getDay()],
        full: k,
        views: Number(b.views) || 0,
        clicks: Number(b.clicks) || 0
      });
    }
  } else if (range === 'weekly') {
    setTxt('anaChartSubtitle', 'Last 4 weeks performance');
    for (let w = 3; w >= 0; w--) {
      let vSum = 0, cSum = 0;
      for (let dOff = w * 7 + 6; dOff >= w * 7; dOff--) {
        const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - dOff);
        const b = daily[fmtKey(d)] || {};
        vSum += Number(b.views) || 0;
        cSum += Number(b.clicks) || 0;
      }
      buckets.push({
        label: w === 0 ? 'This Wk' : (w + 'w ago'),
        full: w === 0 ? 'Current 7 days' : (w + ' week(s) ago'),
        views: vSum,
        clicks: cSum
      });
    }
  } else {
    setTxt('anaChartSubtitle', 'Last 6 months performance');
    for (let m = 5; m >= 0; m--) {
      const target = new Date(now.getFullYear(), now.getMonth() - m, 1);
      const prefix = target.getFullYear() + '-' + String(target.getMonth() + 1).padStart(2, '0');
      let vSum = 0, cSum = 0;
      Object.keys(daily).forEach(function (k) {
        if (k.startsWith(prefix)) {
          vSum += Number(daily[k].views) || 0;
          cSum += Number(daily[k].clicks) || 0;
        }
      });
      buckets.push({
        label: MONTHS[target.getMonth()],
        full: MONTHS[target.getMonth()] + ' ' + target.getFullYear(),
        views: vSum,
        clicks: cSum
      });
    }
  }

  const chartEl = document.getElementById('anaChartContainer');
  if (chartEl) {
    const maxVal = Math.max(1, ...buckets.map(function (b) { return Math.max(b.views, b.clicks); }));
    const hasAnyData = buckets.some(function (b) { return b.views > 0 || b.clicks > 0; });
    if (!hasAnyData) {
      chartEl.innerHTML = '<div class="w-full ana-empty-box">Share your Beeasy.bio link or QR code — your daily, weekly &amp; monthly visitor and click bars will appear here live!</div>';
    } else {
      chartEl.innerHTML = buckets.map(function (b) {
        const vh = Math.max(b.views > 0 ? 10 : 3, Math.round((b.views / maxVal) * 100));
        const ch = Math.max(b.clicks > 0 ? 10 : 3, Math.round((b.clicks / maxVal) * 100));
        const tip = escapeHtml(b.full + ': ' + b.views + ' visitors, ' + b.clicks + ' clicks');
        return '<div class="ana-bar-group" title="' + tip + '">' +
          '<span class="ana-bar-val">' + (b.views + b.clicks > 0 ? b.views : '') + '</span>' +
          '<div class="ana-bars-pair">' +
          '<div class="ana-bar ana-bar-views" style="height:' + vh + '%"></div>' +
          '<div class="ana-bar ana-bar-clicks" style="height:' + ch + '%"></div>' +
          '</div>' +
          '<span class="ana-bar-lbl">' + escapeHtml(b.label) + '</span>' +
          '</div>';
      }).join('');
    }
  }

  // Helper to render progress breakdown list
  function renderBreakdown(elId, obj, emptyText, isAccent, withFlags) {
    const el = document.getElementById(elId);
    if (!el) return;
    const entries = Object.entries(obj || {}).filter(function (e) { return Number(e[1]) > 0; })
      .sort(function (a, b) { return Number(b[1]) - Number(a[1]); }).slice(0, 6);
    const sum = entries.reduce(function (acc, e) { return acc + Number(e[1]); }, 0);
    if (entries.length === 0 || sum === 0) {
      el.innerHTML = '<div class="ana-empty-box">' + emptyText + '</div>';
      return;
    }
    el.innerHTML = entries.map(function (e) {
      const name = String(e[0]);
      const val = Number(e[1]);
      const pct = Math.round((val / sum) * 100);
      const prefix = withFlags ? ((COUNTRY_FLAGS[name] || '🌍') + ' ') : '';
      return '<div class="ana-prog-row">' +
        '<div class="ana-prog-head"><span class="truncate">' + prefix + escapeHtml(name) + '</span><span class="ana-prog-meta">' + val + ' (' + pct + '%)</span></div>' +
        '<div class="ana-prog-track"><div class="ana-prog-fill' + (isAccent ? ' is-accent' : '') + '" style="width:' + pct + '%"></div></div>' +
        '</div>';
    }).join('');
  }

  renderBreakdown('anaCountriesList', ana.countries, 'Country stats appear once visitors open your profile.', false, true);
  renderBreakdown('anaDevicesList', ana.devices, 'Mobile vs Desktop split appears after first visits.', true, false);
  renderBreakdown('anaReferrersList', ana.referrers, 'Instagram, YouTube & QR traffic sources appear here.', false, false);

  // Best-Performing Links & Top Shop Products
  function renderTopList(elId, mapObj, emptyText) {
    const el = document.getElementById(elId);
    if (!el) return;
    const rows = Object.values(mapObj || {}).filter(function (x) { return x && Number(x.clicks) > 0; })
      .sort(function (a, b) { return Number(b.clicks) - Number(a.clicks); }).slice(0, 5);
    if (rows.length === 0) {
      el.innerHTML = '<div class="ana-empty-box">' + emptyText + '</div>';
      return;
    }
    el.innerHTML = rows.map(function (r, idx) {
      const itemCtr = totalViews > 0 ? Math.min(100, Math.round((Number(r.clicks) / totalViews) * 1000) / 10) : 0;
      return '<div class="ana-rank-row">' +
        '<div class="flex items-center gap-2.5 min-w-0">' +
        '<span class="ana-rank-badge' + (idx === 0 ? ' is-top' : '') + '">#' + (idx + 1) + '</span>' +
        '<span class="text-xs font-bold truncate" style="color:#231D19;">' + escapeHtml(r.title || 'Untitled') + '</span>' +
        '</div>' +
        '<div class="text-right shrink-0">' +
        '<span class="text-xs font-extrabold" style="color:#2F5E4E;">' + Number(r.clicks) + ' clicks</span>' +
        '<span class="block text-[10px] font-semibold" style="color:#6B5D52;">' + itemCtr + '% CTR</span>' +
        '</div></div>';
    }).join('');
  }

  renderTopList('anaTopLinksList', ana.links, 'No link clicks yet — clicks on your links rank automatically here.');
  renderTopList('anaTopProductsList', ana.products, 'No shop clicks yet — your top-clicked products appear here.');
  if (window.lucide) window.lucide.createIcons();
}


let activeAiMode = 'bio';


function renderStructuredAiReply(bubbleEl, rawText, scrollContainer) {
  if (!bubbleEl) return;
  const text = String(rawText || '').replace(/\r\n/g, '\n').trim();
  if (!text) { bubbleEl.textContent = ''; return; }

  // Split into clean lines; if bullets are inline ("• A • B"), expand them cleanly
  let normalized = text.replace(/\s+•\s+/g, '\n• ');
  const rawLines = normalized.split('\n').map(function (l) { return l.trim(); }).filter(Boolean);

  // If it's a single short sentence, render cleanly as lead text
  if (rawLines.length <= 1 && text.length < 150) {
    bubbleEl.classList.add('is-structured');
    bubbleEl.innerHTML = '<div class="ai-reply-lead ai-step-reveal" style="animation-delay:0ms">' +
      escapeHtml(text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>') + '</div>';
    if (scrollContainer) scrollContainer.scrollTop = scrollContainer.scrollHeight;
    return;
  }

  const colors = ['mint', 'lav', 'peach', 'honey', 'sky'];
  const parts = [];
  let pointIdx = 0;

  rawLines.forEach(function (line, idx) {
    const isBullet = /^([•\-*▸▪]|\d+[.)])\s+/.test(line);
    const cleanLine = line.replace(/^([•\-*▸▪]|\d+[.)])\s+/, '').trim();
    const formattedHtml = escapeHtml(cleanLine)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/^([^:<]{2,36}:)(\s+)/, '<strong>$1</strong>$2');

    if (idx === 0 && !isBullet) {
      parts.push('<div class="ai-reply-lead ai-step-reveal" style="animation-delay:0ms">' + formattedHtml + '</div>');
    } else {
      const tone = colors[pointIdx % colors.length];
      const delay = Math.min(900, (pointIdx + 1) * 110);
      pointIdx++;
      parts.push(
        '<div class="ai-point-card is-' + tone + ' ai-step-reveal" style="animation-delay:' + delay + 'ms">' +
          '<span class="ai-point-num">' + pointIdx + '</span>' +
          '<div class="ai-point-body">' + formattedHtml + '</div>' +
        '</div>'
      );
    }
  });

  bubbleEl.classList.add('is-structured');
  bubbleEl.innerHTML = '<div class="ai-reply-stack">' + parts.join('') + '</div>';

  if (scrollContainer) {
    scrollContainer.scrollTop = scrollContainer.scrollHeight;
    setTimeout(function () { scrollContainer.scrollTop = scrollContainer.scrollHeight; }, 220);
    setTimeout(function () { scrollContainer.scrollTop = scrollContainer.scrollHeight; }, 520);
  }
}

function buildCreatorLiveAiPayload(mode, promptText, nicheText) {
  const soc = getSocialsObj(currentProfile);
  const ana = (soc && soc._analytics && typeof soc._analytics === 'object') ? soc._analytics : {};
  const qr = (soc && soc._qr && typeof soc._qr === 'object') ? soc._qr : {};
  const gr = (soc && soc._growth && typeof soc._growth === 'object') ? soc._growth : {};
  const prodMeta = getProductMetaMap(currentProfile);
  const style = getStyleConfig(currentProfile);
  const dashLang = (document.getElementById('aiDashLangSelect') || {}).value || 'auto';
  const dashGeoLang = window._beeasyDashGeoLang || '';

  const fmtTop = function (obj) {
    const arr = Object.entries(obj || {}).filter(function (e) { return Number(e[1]) > 0; }).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 4);
    return arr.length ? arr.map(function (e) { return e[0] + ' (' + e[1] + ')'; }).join(', ') : 'No visits yet';
  };

  const linksArr = (currentLinks || []).filter(function (l) { return l.active !== false; }).map(function (l) {
    const lc = (ana.links && ana.links[l.id]) ? Number(ana.links[l.id].clicks || 0) : 0;
    return { id: l.id, title: l.title || 'Link', url: l.url || '', clicks: lc };
  });

  const prodsArr = (currentProducts || []).map(function (p) {
    const m = prodMeta[p.id] || {};
    const pc = (ana.products && ana.products[p.id]) ? Number(ana.products[p.id].clicks || 0) : 0;
    const isDrop = isMetaLocked(m) || (m.productType && m.productType !== 'affiliate');
    return {
      id: p.id, title: p.title || 'Product', price_inr: p.price_inr || '', price_usd: p.price_usd || '',
      category: m.category || 'General', discount: m.discount || '', featured: Boolean(m.featured), clicks: pc,
      isDrop: Boolean(isDrop), productType: m.productType || (isDrop ? 'digital' : 'affiliate')
    };
  });
  const shopOnlyArr = prodsArr.filter(function (p) { return !p.isDrop; });
  const dropsOnlyArr = prodsArr.filter(function (p) { return p.isDrop; });
  const bkCfg = (soc && soc._bookingsConfig && typeof soc._bookingsConfig === 'object') ? soc._bookingsConfig : {};
  const bkServices = Array.isArray(bkCfg.services) ? bkCfg.services.map(function (b) {
    return { title: b.title || 'Session', duration: b.duration || 30, price: b.price || 'Free' };
  }) : [];
  const bkReqs = Array.isArray(soc && soc._bookingRequests) ? soc._bookingRequests : [];
  const dropsCfg = (soc && soc._dropsConfig && typeof soc._dropsConfig === 'object') ? soc._dropsConfig : {};
  const bvObj = (typeof getAiBrandVoice === 'function') ? getAiBrandVoice() : {};

  const topCountry = Object.entries(ana.countries || {}).sort(function (a, b) { return b[1] - a[1]; })[0];
  const topDevice = Object.entries(ana.devices || {}).sort(function (a, b) { return b[1] - a[1]; })[0];
  const topRef = Object.entries(ana.referrers || {}).sort(function (a, b) { return b[1] - a[1]; })[0];
  const topLink = Object.values(ana.links || {}).sort(function (a, b) { return (b.clicks || 0) - (a.clicks || 0); })[0];
  const topProd = Object.values(ana.products || {}).sort(function (a, b) { return (b.clicks || 0) - (a.clicks || 0); })[0];

  return {
    mode: mode,
    lang: dashLang,
    geoLang: dashGeoLang,
    creatorCountry: (typeof getActiveCurrencyInfo === 'function') ? getActiveCurrencyInfo().countryName : 'Global',
    creatorCurrency: (typeof getActiveCurrencyInfo === 'function') ? getActiveCurrencyInfo().code : 'USD',
    creatorCurrencySymbol: (typeof getActiveCurrencyInfo === 'function') ? getActiveCurrencyInfo().sym : '$',
    verifiedRevenueDisplay: (document.getElementById('storeKpiRevenue') && document.getElementById('storeKpiRevenue').textContent) || '',
    name: currentProfile.name || 'Creator',
    handle: currentProfile.handle || 'creator',
    bio: currentProfile.bio || '',
    niche: (nicheText || '').trim(),
    prompt: (promptText || '').trim(),
    views: Math.max(Number(currentProfile.views) || 0, Number(ana.totalViews) || 0),
    linkClicks: Number(ana.totalLinkClicks) || 0,
    shopClicks: Number(ana.totalShopClicks) || 0,
    qrScans: Number(qr.scans) || 0,
    leadsCount: Array.isArray(gr.leads) ? gr.leads.length : 0,
    countriesSummary: fmtTop(ana.countries),
    devicesSummary: fmtTop(ana.devices),
    referrersSummary: fmtTop(ana.referrers),
    topCountry: topCountry ? topCountry[0] : 'No visits yet',
    topDevice: topDevice ? topDevice[0] : 'No visits yet',
    topReferrer: topRef ? topRef[0] : 'Direct',
    topLink: topLink ? topLink.title : 'No clicks yet',
    topProduct: topProd ? topProd.title : 'No clicks yet',
    brandVoice: bvObj,
    linksCount: linksArr.length,
    productsCount: shopOnlyArr.length,
    dropsCount: dropsOnlyArr.length,
    links: linksArr,
    products: prodsArr,
    shopItems: shopOnlyArr,
    drops: dropsOnlyArr,
    bookingsServices: bkServices,
    bookingRequestsCount: bkReqs.length,
    couponsCount: Array.isArray(dropsCfg.coupons) ? dropsCfg.coupons.length : 0,
    bundlesCount: Array.isArray(dropsCfg.bundles) ? dropsCfg.bundles.length : 0,
    ordersCount: Array.isArray(currentOrders) ? currentOrders.length : 0,
    hasAvatar: Boolean(currentProfile.avatar_url),
    announcement: (gr && gr.announcement) ? String(gr.announcement) : '',
    socialsSummary: ['instagram', 'snapchat', 'youtube', 'tiktok', 'whatsapp', 'email']
      .filter(function (k) { return soc && soc[k]; })
      .map(function (k) { return k + ':' + soc[k]; }).join(', ') || 'None linked yet',
    recentTrend: (function () {
      const dMap = (ana && ana.daily && typeof ana.daily === 'object') ? ana.daily : {};
      const keys = Object.keys(dMap).sort().slice(-7);
      if (!keys.length) return 'No daily history yet';
      return keys.map(function (k) {
        const d = dMap[k] || {};
        return k.slice(5) + ': ' + (d.views || 0) + 'v/' + ((d.linkClicks || 0) + (d.shopClicks || 0)) + 'c';
      }).join(', ');
    })(),
    theme: style.theme || 'clay-peach'
  };
}

function renderAiAssistantSection() {
  if (!currentProfile) return;
  const nicheEl = document.getElementById('aiNicheInput');
  if (nicheEl && !nicheEl.value && currentProfile.bio) {
    nicheEl.value = String(currentProfile.bio).slice(0, 60);
  }

  // 1. Bind Creator Free-Text Chat + 5-min Auto-Clear Confirmation
  const chatForm = document.getElementById('aiDashChatForm');
  const chatInp = document.getElementById('aiDashChatInput');
  const chatMsgs = document.getElementById('aiDashChatMessages');
  const clearBtn = document.getElementById('aiClearChatBtn');
  if (!window._beeasyDashGeoFetched) {
    window._beeasyDashGeoFetched = true;
    const geoBase = (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost' || window.location.hostname === '')
      ? LIVE_PUBLIC_ORIGIN : window.location.origin;
    fetch(geoBase + '/api/geo').then(function (r) { return r.ok ? r.json() : null; }).then(function (g) {
      if (!g) return;
      if (g.autoLang) window._beeasyDashGeoLang = g.autoLang;
      const badgeTxt = document.getElementById('aiGeoStatusText');
      const langNamesShort = { pa: 'Punjabi', hi: 'Hindi', en: 'English', es: 'Español', fr: 'Français', de: 'Deutsch', pt: 'Português', it: 'Italiano', ar: 'Arabic', ja: '日本語', ko: '한국어', zh: '中文', ru: 'Русский', tr: 'Türkçe', id: 'Indonesian', ur: 'Urdu', bn: 'বাংলা', th: 'ไทย', vi: 'Tiếng Việt' };
      if (badgeTxt && g.autoLang) {
        const cn = (g.countryName && g.countryName !== 'Direct / Unknown') ? g.countryName : 'Global';
        badgeTxt.textContent = cn + ' · ' + (langNamesShort[g.autoLang] || g.autoLang.toUpperCase());
      }
      const wel = document.getElementById('aiDashWelcomeBubble');
      if (wel && g.autoLang === 'pa') {
        wel.innerHTML = 'Sat Sri Akal! Main <b>its bee</b> 🐝 haan — main tuhada desh te bhasha (Punjabi) aap detect kar layi aa! Thalle button dabao ya apne stats, My Shop, Digital Drops baare kujh vi puchho.';
      } else if (wel && g.autoLang === 'hi') {
        wel.innerHTML = 'नमस्ते! मैं <b>its bee</b> 🐝 हूँ — मैंने आपका देश और भाषा (हिन्दी) अपने आप पहचान ली है! नीचे किसी बटन पर टैप करें या अपने स्टैट्स, शॉप या डिजिटल ड्रॉप्स के बारे में पूछें।';
      }
    }).catch(function () {});
  }

  if (!window._dashChatAutoClear) {
    window._dashChatAutoClear = createChatAutoClearController({
      getContainer: function () { return document.getElementById('aiDashChatMessages'); },
      getLang: function () {
        const s = document.getElementById('aiDashLangSelect');
        return (s && s.value && s.value !== 'auto') ? s.value : 'en';
      },
      onClear: function () {
        const box = document.getElementById('aiDashChatMessages');
        if (box) {
          window._dashChatHistory = [];
          box.innerHTML = '<div class="bio-ai-bubble is-bot">Chat cleared! Ask <b>its bee</b> 🐝 anything about your audience, links, or shop products.</div>';
        }
      }
    });
  } else {
    window._dashChatAutoClear.checkIdleNow();
  }

  if (!Array.isArray(window._dashChatHistory)) window._dashChatHistory = [];

  async function sendCreatorChat(question) {
    const q = String(question || '').trim();
    if (!q || !chatMsgs) return;
    if (window._dashChatAutoClear) window._dashChatAutoClear.recordMessage();
    const uBubble = document.createElement('div');
    uBubble.className = 'bio-ai-bubble is-user';
    uBubble.textContent = q;
    chatMsgs.appendChild(uBubble);

    const bBubble = document.createElement('div');
    bBubble.className = 'bio-ai-searching';
    bBubble.innerHTML = buildSearchingBubbleHtml('Analyzing your live stats, links & shop...');
    chatMsgs.appendChild(bBubble);
    chatMsgs.scrollTop = chatMsgs.scrollHeight;

    const dashSendBtn = document.getElementById('aiDashChatSendBtn');
    if (dashSendBtn) dashSendBtn.classList.add('is-busy');

    const payload = buildCreatorLiveAiPayload('chat', q, nicheEl ? nicheEl.value : '');
    payload.history = window._dashChatHistory.slice(-4);

    try {
      const apiBase = (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost' || window.location.hostname === '')
        ? LIVE_PUBLIC_ORIGIN : window.location.origin;
      const ctrl = new AbortController();
      const timer = setTimeout(function () { ctrl.abort(); }, 16000);
      const res = await fetch(apiBase + '/api/bio-ai', {
        method: 'POST',
        signal: ctrl.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      clearTimeout(timer);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      if (!data || !data.reply) throw new Error('Empty');
      bBubble.className = 'bio-ai-bubble is-bot';
      renderStructuredAiReply(bBubble, data.reply, chatMsgs);
      window._dashChatHistory.push({ role: 'user', content: q }, { role: 'assistant', content: data.reply });
      if (window._dashChatHistory.length > 8) window._dashChatHistory = window._dashChatHistory.slice(-8);
    } catch (e) {
      if (window.console && console.warn) console.warn('Beeasy AI fallback:', e && e.message ? e.message : e);
      bBubble.className = 'bio-ai-bubble is-bot';
      const totClk = payload.linkClicks + payload.shopClicks;
      const ctr = payload.views > 0 ? Math.min(100, Math.round((totClk / payload.views) * 1000) / 10) : 0;
      const ql = q.toLowerCase().replace(/[!?.।,¿¡]+/g, '').trim();
      const fbLang = (payload.lang && payload.lang !== 'auto') ? payload.lang : (payload.geoLang || 'en');
      let replyText = '';

      if (/^(bonjour|bonsoir|salut|coucou|ca va|ça va|merci)$/.test(ql)) {
        replyText = 'Bonjour ' + payload.name + ' ! 🐝 Je suis votre assistant Beeasy.bio.\n• **Comment puis-je vous aider ?** Demandez-moi vos stats, un audit de page, vos liens, votre boutique ou vos Digital Drops !';
      } else if (/^(hola|buenas|que tal|gracias)$/.test(ql)) {
        replyText = '¡Hola ' + payload.name + '! 🐝 Soy tu asistente Beeasy.bio.\n• **¿En qué te ayudo?** Pregúntame por tus estadísticas, enlaces, tienda o Digital Drops.';
      } else if (/^(hallo|guten tag|danke)$/.test(ql)) {
        replyText = 'Hallo ' + payload.name + '! 🐝 Ich bin dein Beeasy.bio Assistent.\n• **Wobei kann ich helfen?** Frag mich zu deinen Stats, Links, Shop oder Digital Drops!';
      } else if (/^(ciao|buongiorno|grazie)$/.test(ql)) {
        replyText = 'Ciao ' + payload.name + '! 🐝 Sono il tuo assistente Beeasy.bio.\n• **Come posso aiutarti?** Chiedimi di statistiche, link, shop o Digital Drops!';
      } else if (/^(ola|olá|oi|tudo bem|obrigado)$/.test(ql)) {
        replyText = 'Olá ' + payload.name + '! 🐝 Sou seu assistente Beeasy.bio.\n• **Como posso ajudar?** Pergunte sobre estatísticas, links, loja ou Digital Drops!';
      } else if (/^(sat sri akal|ssa|kive ho|kive aa|kidaan|kida|ki haal|ki haal aa)$/.test(ql)) {
        replyText = 'Sat Sri Akal ' + payload.name + '! 🐝 Main tuhada Beeasy.bio AI haan.\n• **Dasso ki madad karaan?** Tusi apne stats, My Shop, Digital Drops ya Page Audit baare kujh vi puchh sakde ho!';
      } else if (/^(namaste|namaskar|kaise ho|kya haal hai)$/.test(ql)) {
        replyText = 'नमस्ते ' + payload.name + '! 🐝 मैं आपका Beeasy.bio AI हूँ।\n• **बताइए क्या मदद करूँ?** आप अपने स्टैट्स, शॉप, डिजिटल ड्रॉप्स या पेज ऑडिट के बारे में पूछ सकते हैं!';
      } else if (/^(hi+|hii+|hey+|hello+|hlo|yo|sup|heyy+|good morning|good afternoon|good evening|thanks|thank you|ok|bye)$/.test(ql)) {
        replyText = fbLang === 'pa'
          ? 'Sat Sri Akal ' + payload.name + '! 🐝 Main tuhada Beeasy.bio AI haan.\n• **Dasso ki help chahidi aa?** Apne stats, links, My Shop, Digital Drops ya Page Audit baare puchho!'
          : 'Hey ' + payload.name + '! 👋 I’m your Beeasy.bio AI.\n• **How can I help?** Ask about your stats, links, My Shop, Digital Drops, or run a Page Audit!';
      } else if (/digital|drop|ebook|pdf|template|preset|coach|lock|unlock/.test(ql)) {
        replyText = fbLang === 'pa'
          ? '💎 Digital Drops Studio:\n• **Step 1:** Digital Drops tab vich apni E-Book, PDF, Template ya 1:1 Coaching add karo.\n• **Step 2:** Secret download link payment ton pehla 100% locked rehnda aa.\n• **Step 3:** Payment hon te sirf us buyer layi private unlock khulda aa!'
          : '💎 Digital Drops Studio:\n• **Step 1:** Add your E-Book, PDF, Template, or 1:1 Coaching inside Digital Drops.\n• **Step 2:** Your secret delivery link stays auto-locked until payment.\n• **Step 3:** Each buyer gets a private 1-buyer unlock after paying!';
      } else if (/product|shop|store|item|price|discount|category|affiliate/.test(ql)) {
        replyText = payload.products.length
          ? '🛍️ My Shop (' + payload.products.length + ' items · ' + payload.shopClicks + ' clicks):\n' + payload.products.map(function (p, i) { return '• **' + p.title + ':** ' + p.clicks + ' clicks'; }).join('\n')
          : '🛍️ Your Mini-Shop has 0 items right now.\n• **Quick Start:** Open My Shop and paste any Amazon/Flipkart link to auto-fill photo & price!';
      } else if (/link|url|youtube|insta|snap/.test(ql)) {
        replyText = payload.links.length
          ? '🔗 My Links (' + payload.links.length + ' active · ' + payload.linkClicks + ' clicks):\n' + payload.links.map(function (l) { return '• **' + l.title + ':** ' + l.clicks + ' clicks'; }).join('\n')
          : '🔗 No active links yet.\n• **Quick Start:** Add your YouTube, Instagram, or Snapchat inside My Links!';
      } else if (/stat|view|visitor|traffic|audience|country|device|ctr|report|summary|analytics/.test(ql)) {
        replyText = fbLang === 'pa'
          ? '📊 ' + payload.name + ' di Live Report:\n• **Visitors & Clicks:** ' + payload.views + ' visitors · ' + totClk + ' clicks · ' + ctr + '% CTR\n• **Top Countries:** ' + payload.countriesSummary + '\n• **Devices:** ' + payload.devicesSummary + '\n• **Active Hub:** ' + payload.linksCount + ' Links · ' + payload.productsCount + ' Shop Products · ' + payload.qrScans + ' QR Scans'
          : '📊 Live Report for ' + payload.name + ':\n• **Visitors & Clicks:** ' + payload.views + ' visitors · ' + totClk + ' clicks · ' + ctr + '% CTR\n• **Top Countries:** ' + payload.countriesSummary + '\n• **Devices:** ' + payload.devicesSummary + '\n• **Active Hub:** ' + payload.linksCount + ' Links · ' + payload.productsCount + ' Shop Products · ' + payload.qrScans + ' QR Scans';
      } else {
        replyText = fbLang === 'pa'
          ? '🐝 Main tuhada sawaal samajh reha haan — ik vaar hor try karo ya thalle ditte button dabao:\n• **My Stats:** Visitors, clicks te countries dekho.\n• **Page Audit:** Apne page da health score check karo.\n• **My Shop / Digital Drops:** Products add te sell karan de tips lao.'
          : '🐝 I couldn’t reach the live AI server for that exact question — please try again or ask about:\n• **My Stats:** Live visitors, clicks, CTR & countries.\n• **Page Audit:** Your page score & top fixes.\n• **My Shop & Digital Drops:** How to add affiliate picks or sell locked digital products.';
      }
      renderStructuredAiReply(bBubble, replyText, chatMsgs);
    } finally {
      if (dashSendBtn) dashSendBtn.classList.remove('is-busy');
    }
    chatMsgs.scrollTop = chatMsgs.scrollHeight;
  }

  if (chatForm && chatForm.dataset.bound !== '1') {
    chatForm.dataset.bound = '1';
    chatForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const val = chatInp ? chatInp.value.trim() : '';
      if (!val) return;
      if (chatInp) chatInp.value = '';
      sendCreatorChat(val);
    });
  }
  if (clearBtn && clearBtn.dataset.bound !== '1') {
    clearBtn.dataset.bound = '1';
    clearBtn.addEventListener('click', function () {
      if (window._dashChatAutoClear) window._dashChatAutoClear.reset();
      window._dashChatHistory = [];
      if (chatMsgs) {
        chatMsgs.innerHTML = '<div class="bio-ai-bubble is-bot">Chat cleared! Ask <b>its bee</b> 🐝 anything about your audience, links, or shop products.</div>';
      }
    });
  }
  document.querySelectorAll('[data-dash-chat]').forEach(function (chip) {
    if (chip.dataset.bound === '1') return;
    chip.dataset.bound = '1';
    chip.addEventListener('click', function () {
      sendCreatorChat(chip.getAttribute('data-dash-chat'));
    });
  });

  // 2. Bind Guided 3-Step Channel Builder Wizard (v61)
  let activeCreatorType = 'YouTuber';
  let activeAiTone = 'Friendly';
  activeAiMode = 'pack';

  function refreshGenBtnLabel() {
    const btnTxt = document.getElementById('aiGenerateBtnText');
    if (!btnTxt) return;
    const labels = {
      pack: 'Build Everything for My Channel',
      bio: 'Generate 3 Bio Options',
      cta: 'Generate 3 Banner CTAs',
      titles: 'Generate 3 Link Titles',
      tips: 'Generate Growth Tips'
    };
    btnTxt.textContent = labels[activeAiMode] || 'Build Everything for My Channel';
  }
  refreshGenBtnLabel();

  document.querySelectorAll('[data-ai-type]').forEach(function (btn) {
    if (btn.dataset.bound === '1') return;
    btn.dataset.bound = '1';
    btn.addEventListener('click', function () {
      activeCreatorType = btn.getAttribute('data-ai-type') || 'YouTuber';
      document.querySelectorAll('[data-ai-type]').forEach(function (b) { b.classList.toggle('active', b === btn); });
    });
  });

  document.querySelectorAll('[data-ai-niche]').forEach(function (btn) {
    if (btn.dataset.bound === '1') return;
    btn.dataset.bound = '1';
    btn.addEventListener('click', function () {
      const picked = btn.getAttribute('data-ai-niche') || '';
      document.querySelectorAll('[data-ai-niche]').forEach(function (b) { b.classList.toggle('active', b === btn); });
      if (nicheEl) {
        nicheEl.value = picked;
        nicheEl.focus();
      }
    });
  });

  document.querySelectorAll('[data-ai-tone]').forEach(function (btn) {
    if (btn.dataset.bound === '1') return;
    btn.dataset.bound = '1';
    btn.addEventListener('click', function () {
      activeAiTone = btn.getAttribute('data-ai-tone') || 'Friendly';
      document.querySelectorAll('[data-ai-tone]').forEach(function (b) { b.classList.toggle('active', b === btn); });
    });
  });

  document.querySelectorAll('[data-ai-mode]').forEach(function (btn) {
    if (btn.dataset.bound === '1') return;
    btn.dataset.bound = '1';
    btn.addEventListener('click', function () {
      activeAiMode = btn.getAttribute('data-ai-mode') || 'pack';
      document.querySelectorAll('[data-ai-mode]').forEach(function (b) { b.classList.toggle('active', b === btn); });
      refreshGenBtnLabel();
    });
  });

  function buildLocalCreatorPack(cName, cType, cNiche, cTone, viewsCount) {
    const cleanNiche = (cNiche || 'Daily Content').trim();
    const toneEmoji = cTone === 'Bold' ? '🔥' : (cTone === 'Aesthetic' ? '🌸' : (cTone === 'Professional' ? '✨' : '💫'));
    return {
      bio: [
        cType + ' · ' + cleanNiche + ' ' + toneEmoji + ' Honest picks, links & exclusive drops below',
        'Hi, I’m ' + cName + '! Your go-to ' + cType.toLowerCase() + ' for ' + cleanNiche.toLowerCase() + ' ↓',
        cleanNiche + ' made simple ' + toneEmoji + ' Top links, shop & collabs in one cozy spot'
      ],
      cta: [
        toneEmoji + ' New ' + cleanNiche + ' picks & freebies just dropped below!',
        '💬 DM or tap below for ' + cType + ' collabs & top links'
      ],
      titles: [
        '▶️ Watch My Latest ' + cleanNiche + ' Video',
        '🛍️ My #1 Favorite ' + cleanNiche + ' Pick',
        '📩 Work With Me / Brand Collabs'
      ],
      tips: [
        'Pin your best ' + cleanNiche + ' video or product at #1 on your profile so visitors click right away.',
        'Add your Beeasy.bio link + QR code to your ' + cType + ' bio & stories to grow past ' + viewsCount + ' views.',
        'Update your Banner CTA weekly whenever you post a new ' + cleanNiche + ' drop.'
      ]
    };
  }

  function bindSuggActions(listEl, items) {
    listEl.querySelectorAll('[data-ai-copy]').forEach(function (b) {
      b.addEventListener('click', function () {
        const it = items[Number(b.getAttribute('data-ai-copy'))];
        if (!it) return;
        navigator.clipboard && navigator.clipboard.writeText(it.text).catch(function () {});
        showToast('Copied!');
      });
    });
    listEl.querySelectorAll('[data-ai-apply]').forEach(function (b) {
      b.addEventListener('click', async function () {
        const it = items[Number(b.getAttribute('data-ai-apply'))];
        if (!it || !it.text) return;
        if (it.kind === 'bio') {
          const { error } = await sb.from('profiles').update({ bio: it.text }).eq('id', currentProfile.id);
          if (!error) {
            currentProfile.bio = it.text;
            const bioInp = document.getElementById('inpBio') || document.getElementById('profBio');
            if (bioInp) bioInp.value = it.text;
            renderOverview();
            renderLivePreview();
            showToast('Bio applied live!');
          }
        } else if (it.kind === 'cta') {
          const nextSoc = Object.assign({}, getSocialsObj(currentProfile));
          const curGr = Object.assign({}, nextSoc._growth || {});
          curGr.bannerEnabled = true;
          curGr.bannerText = it.text;
          nextSoc._growth = curGr;
          const { error } = await sb.from('profiles').update({ socials: nextSoc }).eq('id', currentProfile.id);
          if (!error) {
            currentProfile.socials = nextSoc;
            renderLivePreview();
            showToast('Banner CTA applied live!');
          }
        }
      });
    });
  }

  function renderPackHtml(listEl, replyEl, title, packObj) {
    if (replyEl) replyEl.textContent = title;
    if (!listEl) return;
    const flat = [];
    const sections = [
      { key: 'bio', label: 'Bio Ideas (1-Click Apply)', apply: 'Use Bio' },
      { key: 'cta', label: 'Announcement Banner CTAs', apply: 'Use Banner' },
      { key: 'titles', label: 'High-Click Link Titles', apply: '' },
      { key: 'tips', label: 'Growth Tips for Your Channel', apply: '' }
    ];
    let html = '';
    sections.forEach(function (sec) {
      const arr = Array.isArray(packObj[sec.key]) ? packObj[sec.key] : [];
      if (!arr.length) return;
      html += '<p class="ai-kit-group-label">' + sec.label + '</p>';
      arr.forEach(function (txt) {
        const idx = flat.length;
        flat.push({ kind: sec.key, text: txt });
        html += '<div class="ai-sugg-card">' +
          '<p class="ai-sugg-text">' + escapeHtml(txt) + '</p>' +
          '<div class="flex items-center gap-1.5 shrink-0">' +
          (sec.apply ? '<button type="button" data-ai-apply="' + idx + '" class="ai-sugg-btn ai-sugg-apply">' + sec.apply + '</button>' : '') +
          '<button type="button" data-ai-copy="' + idx + '" class="ai-sugg-btn ai-sugg-copy">Copy</button>' +
          '</div></div>';
      });
    });
    listEl.innerHTML = html;
    bindSuggActions(listEl, flat);
  }

  const genBtn = document.getElementById('aiGenerateBtn');
  if (genBtn && genBtn.dataset.bound !== '1') {
    genBtn.dataset.bound = '1';
    genBtn.addEventListener('click', async function () {
      const btnTxt = document.getElementById('aiGenerateBtnText');
      const replyEl = document.getElementById('aiReplyText');
      const listEl = document.getElementById('aiSuggestionsList');
      const nicheVal = (nicheEl && nicheEl.value.trim()) ? nicheEl.value.trim() : 'General Content';

      genBtn.disabled = true;
      if (btnTxt) btnTxt.textContent = 'Building your ' + activeCreatorType + ' kit...';
      const payload = Object.assign(buildCreatorLiveAiPayload(activeAiMode, '', nicheVal), {
        creatorType: activeCreatorType,
        tone: activeAiTone
      });

      const localPack = buildLocalCreatorPack(payload.name || 'Creator', activeCreatorType, nicheVal, activeAiTone, payload.views || 0);

      try {
        const apiBase = (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost' || window.location.hostname === '')
          ? LIVE_PUBLIC_ORIGIN : window.location.origin;
        const ctrl = new AbortController();
        const timer = setTimeout(function () { ctrl.abort(); }, 15000);
        const res = await fetch(apiBase + '/api/bio-ai', {
          method: 'POST',
          signal: ctrl.signal,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        clearTimeout(timer);
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const data = await res.json();
        if (activeAiMode === 'pack') {
          if (data && data.pack && typeof data.pack === 'object') {
            renderPackHtml(listEl, replyEl, data.reply || ('Ready ' + activeCreatorType + ' Kit (' + nicheVal + '):'), data.pack);
          } else {
            renderPackHtml(listEl, replyEl, 'Ready ' + activeCreatorType + ' Kit (' + nicheVal + ' · ' + activeAiTone + '):', localPack);
          }
        } else {
          const suggs = (data && Array.isArray(data.suggestions) && data.suggestions.length) ? data.suggestions : localPack[activeAiMode] || localPack.bio;
          const packSingle = {};
          packSingle[activeAiMode] = suggs;
          renderPackHtml(listEl, replyEl, data.reply || ('Ready ' + activeCreatorType + ' options:'), packSingle);
        }
      } catch (e) {
        if (activeAiMode === 'pack') {
          renderPackHtml(listEl, replyEl, 'Ready ' + activeCreatorType + ' Kit (' + nicheVal + ' · ' + activeAiTone + '):', localPack);
        } else {
          const packSingle = {};
          packSingle[activeAiMode] = localPack[activeAiMode] || localPack.bio;
          renderPackHtml(listEl, replyEl, 'Ready ' + activeCreatorType + ' options:', packSingle);
        }
      } finally {
        genBtn.disabled = false;
        refreshGenBtnLabel();
        if (window.lucide) window.lucide.createIcons();
      }
    });
  }
  if (window.lucide) window.lucide.createIcons();
}

const SECTION_META = {
  overview: { title: 'Home', sub: 'Your simple 3D Clay creator hub at a glance' },
  analytics: { title: 'Creator Analytics', sub: 'Visitors, link & shop clicks, CTR, countries & devices' },
  ai: { title: 'Beeasy AI · Creator Studio', sub: 'Cute robot copilot — channel wizard, live stats, bio & growth' },
  links: { title: 'My Links', sub: 'Paste any URL to auto-detect platform, title & cover' },
  shop: { title: 'My Shop', sub: 'Curated affiliate & external product picks — zero lock' },
  drops: { title: 'Digital Drops 💎', sub: 'Sell your own E-books, PDFs, Templates, Coaching & Services — Auto-Lock & Auto-Unlock' },
  bookings: { title: '📅 1:1 Bookings Engine', sub: 'Offer free or paid 1:1 calls, audits & coaching directly from your Beeasy.bio' },
  profile: { title: 'My Profile', sub: 'Photo, bio, social icons & photo showcase' },
  appearance: { title: 'Appearance', sub: '8 handcrafted 3D Clay profile worlds' },
  qr: { title: 'Smart QR Studio', sub: 'Custom branded QR codes, PNG/SVG download & scan tracking' },
  growth: { title: 'Growth Tools', sub: 'Announcement banner, WhatsApp button, newsletter & contact form' },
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
  if (key === 'qr') renderQrStudio();
  if (key === 'growth') renderGrowthTools();
  if (key === 'analytics') renderAnalyticsSection();
  if (key === 'ai') renderAiAssistantSection();
  if (key === 'bookings') renderBookingsStudio();
  if (typeof showLeftSectionHelper === 'function') showLeftSectionHelper(key);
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
  const pMetaHub = getProductMetaMap(currentProfile);
  const affHubCnt = currentProducts.filter(function (p) {
    const m = pMetaHub[p.id] || {};
    return !m.paused && !isMetaLocked(m) && (!m.productType || m.productType === 'affiliate');
  }).length;
  const dropHubCnt = currentProducts.filter(function (p) {
    const m = pMetaHub[p.id] || {};
    return !m.paused && (isMetaLocked(m) || (m.productType && m.productType !== 'affiliate'));
  }).length;
  setTxt('hubLinksCount', activeCount + (activeCount === 1 ? ' Live Link' : ' Live Links'));
  setTxt('hubShopCount', affHubCnt + (affHubCnt === 1 ? ' Affiliate Pick' : ' Affiliate Picks'));
  setTxt('hubDropsCount', dropHubCnt + (dropHubCnt === 1 ? ' Digital Drop' : ' Digital Drops'));
  if (typeof renderCommandCenter === 'function') renderCommandCenter();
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

let slActiveFilter = 'all';

function readLinkFormProMeta() {
  const getVal = function (id) { const el = document.getElementById(id); return el ? el.value.trim() : ''; };
  const getChk = function (id) { const el = document.getElementById(id); return Boolean(el && el.checked); };
  return {
    badge: getVal('newLinkBadge').toUpperCase().slice(0, 12),
    pinned: getChk('newLinkPinned'),
    subtitle: getVal('newLinkSubtitle').slice(0, 80),
    category: getVal('newLinkCategory').slice(0, 28),
    startAt: getVal('newLinkStartAt'),
    endAt: getVal('newLinkEndAt'),
    fallbackUrl: getVal('newLinkFallbackUrl'),
    utmSource: getVal('newLinkUtmSource').slice(0, 32),
    utmMedium: getVal('newLinkUtmMedium').slice(0, 32),
    utmCampaign: getVal('newLinkUtmCampaign').slice(0, 40)
  };
}

function updateLinkLivePreview() {
  const titleEl = document.getElementById('newTitle');
  const urlEl = document.getElementById('newUrl');
  const iconEl = document.getElementById('newIcon');
  const imgEl = document.getElementById('newLinkImageUrl');
  const prevTitle = document.getElementById('slPrevTitle');
  const prevSub = document.getElementById('slPrevSub');
  const prevBadge = document.getElementById('slPrevBadge');
  const prevIcon = document.getElementById('slPrevIconBox');
  const prevState = document.getElementById('slPreviewStateBadge');
  if (!prevTitle || !prevSub) return;

  const meta = readLinkFormProMeta();
  const titleVal = (titleEl && titleEl.value.trim()) || 'Your Link Title';
  const rawUrl = (urlEl && urlEl.value.trim()) || 'https://beeasy.bio';
  const trackedUrl = buildTrackedLinkUrl(rawUrl, meta);
  const imgVal = (imgEl && imgEl.value.trim()) || '';
  const iconVal = (iconEl && iconEl.value) || 'link';

  prevTitle.textContent = titleVal;
  prevSub.textContent = meta.subtitle || formatCleanUrl(trackedUrl);
  if (prevBadge) prevBadge.innerHTML = buildLinkBadgeHtml(meta.badge);
  if (prevIcon) {
    if (imgVal) {
      prevIcon.innerHTML = '<img src="' + escapeHtml(imgVal) + '" alt="" referrerpolicy="no-referrer" />';
    } else {
      prevIcon.innerHTML = '<i data-lucide="' + escapeHtml(iconVal) + '" class="w-4 h-4"></i>';
      if (window.lucide) window.lucide.createIcons();
    }
  }
  if (prevState) {
    const st = getLinkScheduleState({ active: true }, meta);
    if (st === 'scheduled') {
      prevState.className = 'sl-mini-chip is-scheduled';
      prevState.textContent = '⏰ Goes live ' + formatShortScheduleTime(meta.startAt);
    } else if (st === 'expired') {
      prevState.className = 'sl-mini-chip is-expired';
      prevState.textContent = '⌛ Expired (auto-hidden)';
    } else if (st === 'fallback') {
      prevState.className = 'sl-mini-chip is-fallback';
      prevState.textContent = '↪ Redirects to fallback';
    } else {
      prevState.className = 'sl-mini-chip is-live';
      prevState.textContent = (meta.utmSource || meta.utmCampaign) ? '● Live + UTM active' : '● Live on save';
    }
  }
}

async function polishLinkTitleWithAI() {
  const titleEl = document.getElementById('newTitle');
  const urlEl = document.getElementById('newUrl');
  const subEl = document.getElementById('newLinkSubtitle');
  const btn = document.getElementById('aiPolishLinkTitleBtn');
  if (!titleEl) return;
  const curTitle = titleEl.value.trim();
  const curUrl = urlEl ? urlEl.value.trim() : '';
  if (!curTitle && !curUrl) return showToast('Paste a URL or title first!');

  if (btn) { btn.disabled = true; btn.textContent = '✨ Polishing...'; }
  const fallbackClean = function () {
    const base = curTitle || formatCleanUrl(curUrl) || 'Check this out';
    return base.replace(/\s+/g, ' ').trim().slice(0, 46);
  };

  try {
    const apiBase = (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost' || window.location.hostname === '')
      ? LIVE_PUBLIC_ORIGIN : window.location.origin;
    const prompt = 'Rewrite this creator bio link title into ONE short, high-CTR title (max 42 characters, no quotes, no markdown, no explanation). Title: "' + (curTitle || 'Link') + '", URL: "' + curUrl + '". Reply ONLY with the rewritten title.';
    const payload = typeof buildCreatorLiveAiPayload === 'function'
      ? buildCreatorLiveAiPayload('copy', prompt, '')
      : { mode: 'copy',
          brandVoice: (typeof getAiBrandVoice === 'function' ? getAiBrandVoice() : null), message: prompt, name: (currentProfile && currentProfile.name) || 'Creator' };
    const ctrl = new AbortController();
    const timer = setTimeout(function () { ctrl.abort(); }, 8000);
    const res = await fetch(apiBase + '/api/bio-ai', {
      method: 'POST',
      signal: ctrl.signal,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    clearTimeout(timer);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    const rawReply = String((data && (data.reply || data.text || data.result)) || '').split('\n')[0].replace(/^["'•\-*\s]+|["'\s]+$/g, '').trim();
    if (rawReply && rawReply.length >= 3 && rawReply.length <= 68) {
      titleEl.value = rawReply;
      updateLinkLivePreview();
      showToast('✨ Title polished by Beeasy AI!');
    } else {
      titleEl.value = fallbackClean();
      updateLinkLivePreview();
      showToast('Title tightened!');
    }
  } catch (e) {
    titleEl.value = fallbackClean();
    if (subEl && !subEl.value.trim()) subEl.value = 'Tap to explore';
    updateLinkLivePreview();
    showToast('Title polished!');
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = '✨ AI Polish'; }
  }
}

function renderLinksList() {
  const listEl = document.getElementById('editorLinksList');
  const countEl = document.getElementById('linksCountLabel');
  if (!listEl) return;

  const linkImages = getLinkImagesMap(currentProfile);
  const linkMeta = getLinkMetaMap(currentProfile);
  const nowMs = Date.now();

  // Update Preview Live link button
  const prevBtn = document.getElementById('slPreviewProfileBtn');
  if (prevBtn && currentProfile && currentProfile.handle) {
    prevBtn.href = getPublicProfileUrl(currentProfile.handle);
  }

  // Compute Real Top KPIs
  let liveCount = 0, schedCount = 0, totalClicks = 0;
  const catSet = [];
  currentLinks.forEach(function (l) {
    const lm = linkMeta[l.id] || {};
    const st = getLinkScheduleState(l, lm, nowMs);
    if (st === 'live' || st === 'fallback') liveCount++;
    if (st === 'scheduled') schedCount++;
    totalClicks += Number(l.clicks || 0);
    const c = (lm.category && String(lm.category).trim()) || '';
    if (c && catSet.indexOf(c) === -1) catSet.push(c);
  });

  const setTxt = function (id, v) { const e = document.getElementById(id); if (e) e.textContent = String(v); };
  setTxt('slStatTotal', currentLinks.length);
  setTxt('slStatLive', liveCount);
  setTxt('slStatScheduled', schedCount);
  setTxt('slStatClicks', totalClicks.toLocaleString());

  // Populate Category Filter Dropdown cleanly preserving selection
  const catSelect = document.getElementById('slCategoryFilter');
  const selectedCat = catSelect ? catSelect.value : '';
  if (catSelect) {
    catSelect.innerHTML = '<option value="">All Categories</option>' + catSet.map(function (c) {
      return '<option value="' + escapeHtml(c) + '"' + (c === selectedCat ? ' selected' : '') + '>' + escapeHtml(c) + '</option>';
    }).join('');
  }

  if (countEl) countEl.textContent = currentLinks.length + (currentLinks.length === 1 ? ' link' : ' links');

  if (currentLinks.length === 0) {
    listEl.innerHTML = '<div class="saas-card rounded-2xl p-9 text-center flex flex-col items-center"><div class="w-12 h-12 rounded-2xl bg-[#FBE9DC] border border-[#E5D4C0] flex items-center justify-center mb-3" style="color:#C96F53;"><i data-lucide="link-2" class="w-5 h-5"></i></div><p class="text-sm font-extrabold mb-1" style="color:#2D2118;">No smart links yet</p><p class="text-xs max-w-xs font-medium" style="color:#6B5D52;">Click "Add New Link" and paste any URL — we auto-detect the platform icon, title &amp; cover photo instantly.</p></div>';
    if (window.lucide) lucide.createIcons();
    return;
  }

  const qEl = document.getElementById('linksSearchInput');
  const q = qEl ? qEl.value.trim().toLowerCase() : '';
  const sortEl = document.getElementById('slSortSelect');
  const sortBy = sortEl ? sortEl.value : 'order';

  const filteredLinks = currentLinks.filter(function (l) {
    const lm = linkMeta[l.id] || {};
    const st = getLinkScheduleState(l, lm, nowMs);
    if (slActiveFilter === 'live' && st !== 'live' && st !== 'fallback') return false;
    if (slActiveFilter === 'scheduled' && st !== 'scheduled') return false;
    if (slActiveFilter === 'expired' && st !== 'expired' && st !== 'fallback') return false;
    if (slActiveFilter === 'paused' && st !== 'paused') return false;
    if (selectedCat && String(lm.category || '') !== selectedCat) return false;
    if (q) {
      const hay = (String(l.title || '') + ' ' + String(l.url || '') + ' ' + String(lm.subtitle || '') + ' ' + String(lm.category || '')).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }).slice().sort(function (a, b) {
    if (sortBy === 'clicks') return Number(b.clicks || 0) - Number(a.clicks || 0);
    if (sortBy === 'newest') return (Date.parse(b.created_at || 0) || 0) - (Date.parse(a.created_at || 0) || 0);
    const ap = linkMeta[a.id] && linkMeta[a.id].pinned ? 1 : 0;
    const bp = linkMeta[b.id] && linkMeta[b.id].pinned ? 1 : 0;
    return bp - ap;
  });

  if (countEl) {
    countEl.textContent = filteredLinks.length === currentLinks.length
      ? currentLinks.length + (currentLinks.length === 1 ? ' link' : ' links')
      : filteredLinks.length + ' of ' + currentLinks.length + ' links';
  }

  if (filteredLinks.length === 0) {
    listEl.innerHTML = '<div class="saas-card rounded-2xl p-6 text-center text-xs font-semibold" style="color:#6B5D52;">No links match this filter or search.</div>';
    return;
  }

  listEl.innerHTML = filteredLinks.map(function (link) {
    const imgUrl = linkImages[link.id] || '', isActive = link.active !== false;
    const lm = linkMeta[link.id] || {};
    const isPinned = Boolean(lm.pinned);
    const st = getLinkScheduleState(link, lm, nowMs);
    const brandCls = getLinkBrandAccent(link.icon, link.url);
    const cleanUrl = formatCleanUrl(link.url);
    const clicks = Number(link.clicks || 0);
    const hasUtm = Boolean(lm.utmSource || lm.utmMedium || lm.utmCampaign);

    let statusChip = '';
    if (st === 'scheduled') statusChip = '<span class="sl-mini-chip is-scheduled">⏰ ' + escapeHtml(formatShortScheduleTime(lm.startAt)) + '</span>';
    else if (st === 'expired') statusChip = '<span class="sl-mini-chip is-expired">⌛ EXPIRED</span>';
    else if (st === 'fallback') statusChip = '<span class="sl-mini-chip is-fallback">↪ FALLBACK</span>';
    else if (st === 'paused') statusChip = '<span class="sl-mini-chip is-paused">PAUSED</span>';

    return '<div class="link-row link-row-pro ' + (isActive ? '' : 'is-paused') + '" draggable="true" data-link-id="' + escapeHtml(link.id) + '">' +
      '<div class="cursor-grab text-slate-500 hover:text-slate-200 shrink-0 pl-1" title="Drag to reorder"><i data-lucide="grip-vertical" class="w-4 h-4"></i></div>' +
      (imgUrl
        ? '<img src="' + escapeHtml(imgUrl) + '" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" class="w-11 h-11 rounded-xl object-cover shrink-0 border border-white/20 shadow-md" />'
        : '<div class="link-icon-badge ' + brandCls + '"><i data-lucide="' + escapeHtml(link.icon || 'link') + '" class="w-5 h-5"></i></div>') +
      '<div class="flex-1 min-w-0">' +
        '<div class="flex items-center gap-1.5 min-w-0 flex-wrap">' +
          '<p class="text-sm font-bold text-white truncate leading-tight">' + escapeHtml(link.title) + '</p>' +
          (isPinned ? '<span class="px-2 py-0.5 rounded-full text-[9.5px] font-bold bg-amber-500/20 text-amber-700 shrink-0">⭐ PINNED</span>' : '') +
          buildLinkBadgeHtml(lm.badge) +
          (link.featured ? '<span class="px-2 py-0.5 rounded-full text-[9.5px] font-bold bg-amber-400/20 text-amber-700 border border-amber-400/35 shrink-0">FEATURED</span>' : '') +
          statusChip +
          (lm.category ? '<span class="sl-mini-chip is-cat">' + escapeHtml(lm.category) + '</span>' : '') +
          (hasUtm ? '<span class="sl-mini-chip is-utm" title="UTM tracking enabled">UTM</span>' : '') +
        '</div>' +
        (lm.subtitle ? '<p class="text-[11.5px] font-medium truncate mt-0.5" style="color:#6B5D52;">' + escapeHtml(lm.subtitle) + '</p>' : '') +
        '<div class="flex items-center gap-2 mt-1 min-w-0">' +
          '<span class="text-xs text-slate-300/80 truncate">' + escapeHtml(cleanUrl) + '</span>' +
          '<span class="link-clicks-pill"><i data-lucide="mouse-pointer-click" class="w-3 h-3 text-violet-300"></i>' + clicks + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="flex items-center gap-1.5 shrink-0">' +
        '<button type="button" data-pin-link="' + escapeHtml(link.id) + '" class="link-action-btn" title="' + (isPinned ? 'Unpin' : 'Pin to top') + '" style="' + (isPinned ? 'background:#FCECC8;color:#9A5B13;border-color:#E5B75C;' : '') + '">⭐</button>' +
        '<button type="button" data-toggle-link="' + escapeHtml(link.id) + '" class="toggle-pill ' + (isActive ? 'active' : '') + '" aria-label="Toggle link"></button>' +
        '<button type="button" data-dup-link="' + escapeHtml(link.id) + '" class="link-action-btn" title="Duplicate link"><i data-lucide="copy" class="w-3.5 h-3.5"></i></button>' +
        '<button type="button" data-edit-link="' + escapeHtml(link.id) + '" class="link-action-btn" title="Edit link"><i data-lucide="pencil" class="w-3.5 h-3.5"></i></button>' +
        '<button type="button" data-delete-link="' + escapeHtml(link.id) + '" class="link-action-btn is-danger" title="Delete link"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>' +
      '</div>' +
    '</div>';
  }).join('');

  listEl.querySelectorAll('[data-pin-link]').forEach(function (b) { b.addEventListener('click', function () { toggleLinkPinned(b.getAttribute('data-pin-link')); }); });
  listEl.querySelectorAll('[data-toggle-link]').forEach(function (b) { b.addEventListener('click', function () { toggleLinkActive(b.getAttribute('data-toggle-link')); }); });
  listEl.querySelectorAll('[data-dup-link]').forEach(function (b) { b.addEventListener('click', function () { duplicateLink(b.getAttribute('data-dup-link')); }); });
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
  showToast(error ? 'Could not update link' : (found.active ? 'Link enabled' : 'Link paused'));
}

async function duplicateLink(linkId) {
  const found = currentLinks.find(function (l) { return String(l.id) === String(linkId); });
  if (!found) return;
  const copyTitle = (String(found.title || 'Link') + ' (Copy)').slice(0, 72);
  const { data, error } = await sb.from('links').insert({
    user_id: currentUser.id,
    title: copyTitle,
    url: found.url,
    icon: found.icon || 'link',
    featured: false,
    active: found.active !== false,
    clicks: 0,
    position: currentLinks.length
  }).select().single();
  if (error) return showToast('Could not duplicate link');
  currentLinks.push(data);
  const imgUrl = getLinkImagesMap(currentProfile)[found.id] || '';
  const lm = Object.assign({}, getLinkMetaMap(currentProfile)[found.id] || {}, { pinned: false });
  await saveLinkImageMeta(data.id, imgUrl, lm);
  renderLinksList(); renderOverview(); renderLivePreview();
  showToast('Link duplicated!');
}

function openEditLinkForm(linkId) {
  const found = currentLinks.find(function (l) { return String(l.id) === String(linkId); });
  if (!found) return;
  const card = document.getElementById('linkFormCard');
  if (card) card.classList.remove('hidden');
  document.getElementById('linkFormTitle').textContent = 'Edit Smart Link';
  document.getElementById('saveLinkSubmitBtn').textContent = 'Update Link';
  document.getElementById('editLinkId').value = found.id;
  document.getElementById('newTitle').value = found.title || '';
  document.getElementById('newUrl').value = found.url || '';
  document.getElementById('newIcon').value = found.icon || 'link';
  document.getElementById('newFeatured').checked = Boolean(found.featured);
  const imgUrlEl = document.getElementById('newLinkImageUrl');
  if (imgUrlEl) imgUrlEl.value = getLinkImagesMap(currentProfile)[found.id] || '';
  const lm = getLinkMetaMap(currentProfile)[found.id] || {};
  const setVal = function (id, val) { const el = document.getElementById(id); if (el) el.value = val || ''; };
  setVal('newLinkBadge', lm.badge || '');
  setVal('newLinkSubtitle', lm.subtitle || '');
  setVal('newLinkCategory', lm.category || '');
  setVal('newLinkStartAt', lm.startAt || '');
  setVal('newLinkEndAt', lm.endAt || '');
  setVal('newLinkFallbackUrl', lm.fallbackUrl || '');
  setVal('newLinkUtmSource', lm.utmSource || '');
  setVal('newLinkUtmMedium', lm.utmMedium || '');
  setVal('newLinkUtmCampaign', lm.utmCampaign || '');
  const pEl = document.getElementById('newLinkPinned');
  if (pEl) pEl.checked = Boolean(lm.pinned);
  const dEl = document.getElementById('linkProDetails');
  if (dEl) dEl.open = Boolean(lm.badge || lm.pinned || lm.subtitle || lm.category || lm.startAt || lm.endAt || lm.fallbackUrl || lm.utmSource || lm.utmMedium || lm.utmCampaign);
  updateLinkLivePreview();
  if (card && card.scrollIntoView) card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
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
  const dEl = document.getElementById('linkProDetails');
  if (dEl) dEl.open = false;
  const card = document.getElementById('linkFormCard');
  if (card) card.classList.add('hidden');
  updateLinkLivePreview();
}

async function saveLinkImageMeta(linkId, imgDataUrl, proMeta) {
  const socials = Object.assign({}, getSocialsObj(currentProfile));
  const map = Object.assign({}, getLinkImagesMap(currentProfile));
  if (imgDataUrl && imgDataUrl.trim()) map[linkId] = imgDataUrl.trim();
  else delete map[linkId];
  socials._linkImages = map;
  if (proMeta !== undefined) {
    const lm = Object.assign({}, getLinkMetaMap(currentProfile));
    if (proMeta === null) {
      delete lm[linkId];
    } else if (proMeta && typeof proMeta === 'object') {
      const cleaned = {};
      const badge = String(proMeta.badge || '').trim().toUpperCase().slice(0, 12);
      if (badge) cleaned.badge = badge;
      if (proMeta.pinned) cleaned.pinned = true;
      const subtitle = String(proMeta.subtitle || '').trim().slice(0, 80);
      if (subtitle) cleaned.subtitle = subtitle;
      const category = String(proMeta.category || '').trim().slice(0, 28);
      if (category) cleaned.category = category;
      const startAt = String(proMeta.startAt || '').trim();
      if (startAt) cleaned.startAt = startAt;
      const endAt = String(proMeta.endAt || '').trim();
      if (endAt) cleaned.endAt = endAt;
      const fallbackUrl = String(proMeta.fallbackUrl || '').trim();
      if (fallbackUrl) cleaned.fallbackUrl = normalizeUrl(fallbackUrl);
      const utmSource = String(proMeta.utmSource || '').trim().slice(0, 32);
      if (utmSource) cleaned.utmSource = utmSource;
      const utmMedium = String(proMeta.utmMedium || '').trim().slice(0, 32);
      if (utmMedium) cleaned.utmMedium = utmMedium;
      const utmCampaign = String(proMeta.utmCampaign || '').trim().slice(0, 40);
      if (utmCampaign) cleaned.utmCampaign = utmCampaign;

      if (Object.keys(cleaned).length > 0) lm[linkId] = cleaned;
      else delete lm[linkId];
    }
    socials._linkMeta = lm;
  }
  currentProfile.socials = socials;
  await sb.from('profiles').update({ socials: socials, updated_at: new Date().toISOString() }).eq('id', currentUser.id);
}

async function toggleLinkPinned(linkId) {
  const lm = Object.assign({}, getLinkMetaMap(currentProfile)[linkId] || {});
  lm.pinned = !lm.pinned;
  const imgUrl = getLinkImagesMap(currentProfile)[linkId] || '';
  await saveLinkImageMeta(linkId, imgUrl, lm);
  renderLinksList(); renderLivePreview();
  showToast(lm.pinned ? 'Link pinned to top!' : 'Link unpinned');
}

async function deleteLink(linkId) {
  const { error } = await sb.from('links').delete().eq('id', linkId);
  if (error) return showToast('Error deleting link');
  currentLinks = currentLinks.filter(function (l) { return String(l.id) !== String(linkId); });
  await saveLinkImageMeta(linkId, '', null);
  renderLinksList(); renderOverview(); renderLivePreview();
  showToast('Link deleted');
}

// ============================================================
// 6B. CREATOR MINI-SHOP CRUD (V14)
// ============================================================
const PRODUCT_TYPE_META = {
  affiliate: { label: 'Affiliate', icon: '🔗', locked: false },
  ebook: { label: 'E-Book', icon: '📘', locked: true },
  digital: { label: 'Download', icon: '📦', locked: true },
  template: { label: 'Template', icon: '🎨', locked: true },
  service: { label: 'Service', icon: '🛠️', locked: true },
  coaching: { label: 'Coaching', icon: '🎯', locked: true }
};

function isMetaLocked(meta) {
  if (meta && typeof meta.requireLock === 'boolean') return meta.requireLock;
  return isLockedProductType(meta && meta.productType);
}

function isLockedProductType(type) {
  const m = PRODUCT_TYPE_META[type || 'affiliate'];
  return Boolean(m && m.locked);
}

let currentOrders = [];
let activeOrderFilter = 'all';

function parseOrderAmountNum(str) {
  const s = String(str || '').replace(/,/g, '');
  const m = s.match(/([0-9]+(?:\.[0-9]+)?)/);
  const n = m ? Number(m[1]) : 0;
  const up = s.toUpperCase();
  let cur = 'INR';
  if (s.indexOf('₹') !== -1 || up.indexOf('INR') !== -1) cur = 'INR';
  else if (s.indexOf('£') !== -1 || up.indexOf('GBP') !== -1) cur = 'GBP';
  else if (s.indexOf('€') !== -1 || up.indexOf('EUR') !== -1) cur = 'EUR';
  else if (up.indexOf('C$') !== -1 || up.indexOf('CAD') !== -1) cur = 'CAD';
  else if (up.indexOf('A$') !== -1 || up.indexOf('AUD') !== -1) cur = 'AUD';
  else if (up.indexOf('S$') !== -1 || up.indexOf('SGD') !== -1) cur = 'SGD';
  else if (up.indexOf('AED') !== -1) cur = 'AED';
  else if (up.indexOf('SAR') !== -1) cur = 'SAR';
  else if (up.indexOf('R$') !== -1 || up.indexOf('BRL') !== -1) cur = 'BRL';
  else if (up.indexOf('MX$') !== -1 || up.indexOf('MXN') !== -1) cur = 'MXN';
  else if (up.indexOf('PKR') !== -1) cur = 'PKR';
  else if (s.indexOf('৳') !== -1 || up.indexOf('BDT') !== -1) cur = 'BDT';
  else if (up.indexOf('NPR') !== -1) cur = 'NPR';
  else if (up.indexOf('IDR') !== -1 || up.indexOf('RP') !== -1) cur = 'IDR';
  else if (s.indexOf('₱') !== -1 || up.indexOf('PHP') !== -1) cur = 'PHP';
  else if (up.indexOf('MYR') !== -1 || up.indexOf('RM') !== -1) cur = 'MYR';
  else if (s.indexOf('¥') !== -1 || up.indexOf('JPY') !== -1) cur = 'JPY';
  else if (s.indexOf('$') !== -1 || up.indexOf('USD') !== -1) cur = 'USD';
  else if (typeof getActiveCurrencyInfo === 'function') cur = getActiveCurrencyInfo().code;
  return { num: isFinite(n) ? n : 0, currency: cur, isUsd: cur === 'USD' };
}

function updateStoreKpis() {
  const pMeta = getProductMetaMap(currentProfile);
  const drops = currentProducts.filter(function (p) {
    const m = pMeta[p.id] || {};
    return isMetaLocked(m) || (m.productType && m.productType !== 'affiliate');
  });
  const liveDrops = drops.filter(function (p) { return !(pMeta[p.id] && pMeta[p.id].paused); });
  const pend = currentOrders.filter(function (o) { return o.status === 'pending'; }).length;
  const paidOrders = currentOrders.filter(function (o) { return o.status === 'paid'; });
  const refunded = currentOrders.filter(function (o) { return o.status === 'refunded'; }).length;
  let totalInTarget = 0;
  const targetCur = (typeof getActiveCurrencyInfo === 'function') ? getActiveCurrencyInfo() : { code: 'INR', sym: '₹' };
  paidOrders.forEach(function (o) {
    const p = parseOrderAmountNum(o.amount_display);
    totalInTarget += (typeof convertMoneyAmount === 'function') ? convertMoneyAmount(p.num, p.currency, targetCur.code) : p.num;
  });
  const revLabel = (typeof formatCreatorMoney === 'function')
    ? formatCreatorMoney(totalInTarget, targetCur.code)
    : (targetCur.sym + Math.round(totalInTarget).toLocaleString());
  const uniqueCusts = new Set(currentOrders.map(function (o) { return String(o.buyer_email || '').toLowerCase().trim(); }).filter(Boolean)).size;
  const setTxt = function (id, v) { const el = document.getElementById(id); if (el) el.textContent = String(v); };
  setTxt('storeKpiTotal', liveDrops.length);
  setTxt('storeKpiRevenue', revLabel);
  setTxt('storeKpiDigital', drops.length);
  setTxt('storeKpiPaid', paidOrders.length);
  setTxt('storeKpiPending', pend + (refunded ? (' / ' + refunded) : ''));
  setTxt('dropsCustCntBadge', uniqueCusts);
  const badge = document.getElementById('storePendingTabBadge');
  if (badge) {
    badge.textContent = String(pend);
    badge.classList.toggle('hidden', pend === 0);
  }
}

async function loadStoreOrders() {
  const listEl = document.getElementById('storeOrdersList');
  const notice = document.getElementById('storeOrdersSetupNotice');
  if (!currentUser || !listEl) return;
  try {
    const { data, error } = await sb.from('store_orders').select('*').eq('creator_id', currentUser.id).order('created_at', { ascending: false });
    if (error) {
      if (notice) notice.classList.remove('hidden');
      currentOrders = [];
      updateStoreKpis();
      listEl.innerHTML = '<div class="saas-card rounded-2xl p-6 text-center text-xs font-semibold text-[#6B5D52]">Orders table is not initialized yet. Run <code>supabase-phase2-store-orders.sql</code> in Supabase SQL Editor to activate live orders.</div>';
      return;
    }
    if (notice) notice.classList.add('hidden');
    currentOrders = Array.isArray(data) ? data : [];
    updateStoreKpis();
    renderStoreOrdersList();
  } catch (_) {
    if (notice) notice.classList.remove('hidden');
  }
}

function renderStoreOrdersList() {
  const listEl = document.getElementById('storeOrdersList');
  if (!listEl) return;
  const filtered = activeOrderFilter === 'all'
    ? currentOrders
    : currentOrders.filter(function (o) { return o.status === activeOrderFilter; });
  if (!filtered.length) {
    listEl.innerHTML = '<div class="saas-card rounded-2xl p-8 text-center"><p class="text-sm font-bold" style="color:#2D2118;">No ' + (activeOrderFilter === 'all' ? '' : activeOrderFilter + ' ') + 'orders yet</p><p class="text-xs font-semibold mt-1" style="color:#6B5D52;">When a buyer submits a payment confirmation request on your public store, it appears here strictly locked until you verify it.</p></div>';
    return;
  }
  listEl.innerHTML = filtered.map(function (o) {
    const stCls = o.status === 'paid' ? 'is-paid' : (o.status === 'refunded' ? 'is-refunded' : 'is-pending');
    const stLabel = o.status === 'paid' ? '✅ Verified & Unlocked' : (o.status === 'refunded' ? '↩ Refunded (Locked)' : '⏳ Pending Confirmation');
    const dt = o.created_at ? new Date(o.created_at).toLocaleString() : '';
    return '<div class="store-order-card space-y-2.5">' +
      '<div class="flex flex-wrap items-start justify-between gap-2">' +
        '<div>' +
          '<p class="text-sm font-extrabold" style="color:#2D2118;">' + escapeHtml(o.product_title) + ' <span class="text-xs font-bold" style="color:#C96F53;">' + escapeHtml(o.amount_display || '') + '</span></p>' +
          '<p class="text-xs font-semibold" style="color:#6B5D52;">' + escapeHtml(o.buyer_name) + ' · ' + escapeHtml(o.buyer_email) + '</p>' +
          '<p class="text-[11px] font-semibold mt-0.5" style="color:#7A6A5B;">Code: <b>' + escapeHtml(o.order_code) + '</b>' + (o.payment_ref ? ' · Ref/UTR: <b>' + escapeHtml(o.payment_ref) + '</b>' : '') + (dt ? ' · ' + escapeHtml(dt) : '') + '</p>' +
        '</div>' +
        '<span class="store-status-pill ' + stCls + '">' + stLabel + '</span>' +
      '</div>' +
      '<div class="flex flex-wrap items-center gap-2 pt-1">' +
        (o.status !== 'paid'
          ? '<button type="button" data-confirm-order="' + escapeHtml(o.id) + '" data-prod-id="' + escapeHtml(o.product_id) + '" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition">✅ Confirm Payment &amp; Unlock</button>'
          : '') +
        (o.status !== 'refunded'
          ? '<button type="button" data-refund-order="' + escapeHtml(o.id) + '" class="px-3 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/30 text-rose-700 text-xs font-bold transition">🔒 Refund / Lock</button>'
          : '') +
      '</div>' +
    '</div>';
  }).join('');

  listEl.querySelectorAll('[data-confirm-order]').forEach(function (btn) {
    btn.addEventListener('click', async function () {
      const orderId = btn.getAttribute('data-confirm-order');
      const prodId = btn.getAttribute('data-prod-id');
      const meta = getProductMetaMap(currentProfile)[prodId] || {};
      const patch = {
        status: 'paid',
        delivery_url: meta.deliveryUrl || '',
        delivery_note: meta.deliveryNote || '',
        verified_at: new Date().toISOString(),
        verified_by: 'creator-manual'
      };
      const { error } = await sb.from('store_orders').update(patch).eq('id', orderId).eq('creator_id', currentUser.id);
      if (error) return showToast('Could not confirm order: ' + error.message);
      const found = currentOrders.find(function (x) { return String(x.id) === String(orderId); });
      if (found) Object.assign(found, patch);
      updateStoreKpis();
      renderStoreOrdersList();
      showToast('Payment confirmed & download unlocked for buyer!');
    });
  });

  listEl.querySelectorAll('[data-refund-order]').forEach(function (btn) {
    btn.addEventListener('click', async function () {
      const orderId = btn.getAttribute('data-refund-order');
      const patch = { status: 'refunded', delivery_url: '', delivery_note: '' };
      const { error } = await sb.from('store_orders').update(patch).eq('id', orderId).eq('creator_id', currentUser.id);
      if (error) return showToast('Could not update order: ' + error.message);
      const found = currentOrders.find(function (x) { return String(x.id) === String(orderId); });
      if (found) Object.assign(found, patch);
      updateStoreKpis();
      renderStoreOrdersList();
      showToast('Order marked refunded — access locked.');
    });
  });
}

let currentProductFormMode = 'shop';

function syncSellChoiceButtons() {
  toggleDeliveryFieldsUI();
}

function toggleDeliveryFieldsUI() {
  const isDrops = currentProductFormMode === 'drops';
  const shopBan = document.getElementById('formModeShopBanner');
  const dropsBan = document.getElementById('formModeDropsBanner');
  const metaRow = document.getElementById('prodDropsMetaRow');
  const box = document.getElementById('prodDeliveryFields');
  const urlLabel = document.getElementById('prodUrlLabel');
  const urlEl = document.getElementById('prodUrl');
  const descEl = document.getElementById('prodDesc');
  const submitBtn = document.getElementById('saveProductSubmitBtn');
  if (shopBan) shopBan.classList.toggle('hidden', isDrops);
  if (dropsBan) dropsBan.classList.toggle('hidden', !isDrops);
  if (metaRow) metaRow.classList.toggle('hidden', !isDrops);
  if (box) box.classList.toggle('hidden', !isDrops);
  const shopProF = document.getElementById('prodShopProFields');
  const dropsProF = document.getElementById('prodDropsProFields');
  const proSum = document.getElementById('prodProSummaryLabel');
  if (shopProF) shopProF.classList.toggle('hidden', isDrops);
  if (dropsProF) dropsProF.classList.toggle('hidden', !isDrops);
  if (proSum) proSum.innerHTML = isDrops ? '⚙️ Boost Sales Options <span class="font-semibold opacity-70">(Free Preview, What\'s Included, MRP &amp; Draft)</span>' : '⚙️ Pro Options <span class="font-semibold opacity-70">(MRP Cut, Coupon Code &amp; Pause)</span>';
  if (urlLabel) {
    urlLabel.textContent = isDrops
      ? 'Payment Link (Razorpay, UPI, Gumroad, Lemon Squeezy)'
      : 'Affiliate / Store Link (Amazon, Flipkart, Myntra, Meesho)';
  }
  if (urlEl) {
    urlEl.placeholder = isDrops
      ? 'https://rzp.io/... or Gumroad / payment link'
      : 'Paste Amazon, Flipkart, Myntra or store link';
  }
  if (descEl) {
    descEl.placeholder = isDrops
      ? 'Instant access after payment • Auto-unlocked privately'
      : 'Short note about why you recommend this pick';
  }
  if (submitBtn && !(document.getElementById('editProductId') && document.getElementById('editProductId').value)) {
    submitBtn.textContent = isDrops ? 'Publish Digital Drop' : 'Save Affiliate Pick';
  }
}

function buildDashProductCardHtml(prod, pImgs, pMeta) {
  const imgUrl = normalizeProductImageUrl(pImgs[prod.id] || '');
  const meta = (pMeta[prod.id] && typeof pMeta[prod.id] === 'object') ? pMeta[prod.id] : {};
  const buyUrl = normalizeUrl(prod.payment_url || '#');
  const isPaused = Boolean(meta.paused);
  const autoDisc = computeAutoDiscount(Number(prod.price_inr || 0), Number(meta.mrpInr || 0), Number(prod.price_usd || 0), Number(meta.mrpUsd || 0), meta.discount);
  const mrpTxt = (prod.price_inr && Number(meta.mrpInr || 0) > Number(prod.price_inr)) ? ('<span class="bio-mrp-cut">₹' + escapeHtml(meta.mrpInr) + '</span>') : ((prod.price_usd && Number(meta.mrpUsd || 0) > Number(prod.price_usd)) ? ('<span class="bio-mrp-cut">$' + escapeHtml(meta.mrpUsd) + '</span>') : '');
  const priceTxt = prod.price_inr ? ('₹' + prod.price_inr) : (prod.price_usd ? ('$' + prod.price_usd) : 'Free / Link');
  const badges = [
    isPaused ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-500/20 text-slate-600">👁️ Draft/Paused</span>' : '',
    meta.featured ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-600">★ Featured</span>' : '',
    autoDisc ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/15 text-rose-600">' + escapeHtml(autoDisc) + '</span>' : '',
    meta.couponCode ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-800">🎟️ ' + escapeHtml(meta.couponCode) + '</span>' : '',
    (meta.productType && PRODUCT_TYPE_META[meta.productType] && meta.productType !== 'affiliate' ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-orange-500/15 text-orange-700">' + PRODUCT_TYPE_META[meta.productType].icon + ' ' + PRODUCT_TYPE_META[meta.productType].label + '</span>' : ''),
    (isMetaLocked(meta) ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-800">🔒 Auto-Lock</span>' : '<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-500/15 text-slate-600">🔓 Direct Link</span>'),
    (meta.previewUrl ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-violet-500/15 text-violet-700">👀 Preview</span>' : ''),
    (meta.collection ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-violet-500/15 text-violet-700">' + escapeHtml(meta.collection) + '</span>' : '')
  ].filter(Boolean).join(' ');
  return '<div class="glass-panel winter-card rounded-2xl p-4 flex items-center gap-3.5 ' + (isPaused ? 'opacity-65' : '') + '">' +
    '<a href="' + escapeHtml(buyUrl) + '" target="_blank" rel="noopener noreferrer" class="flex items-center gap-3.5 flex-1 min-w-0 group">' +
    (imgUrl
      ? '<img src="' + escapeHtml(imgUrl) + '" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" class="w-14 h-14 rounded-xl object-contain bg-white p-1 shrink-0 border border-white/15" />'
      : '<div class="w-14 h-14 rounded-xl bg-emerald-500/15 text-emerald-300 flex items-center justify-center shrink-0"><i data-lucide="shopping-bag" class="w-6 h-6"></i></div>') +
    '<div class="flex-1 min-w-0">' +
    '<p class="text-sm font-semibold text-white group-hover:text-sky-300 transition truncate">' + escapeHtml(prod.title) + '</p>' +
    (prod.description ? '<p class="text-xs text-slate-400 truncate mt-0.5">' + escapeHtml(prod.description) + '</p>' : '') +
    '<div class="flex flex-wrap items-center gap-1.5 mt-1"><span class="text-xs font-bold text-emerald-400">' + mrpTxt + escapeHtml(priceTxt) + '</span>' + badges + '</div>' +
    '</div></a><div class="flex items-center gap-1 shrink-0">' +
    '<button type="button" data-share-prod="' + escapeHtml(prod.id) + '" class="p-2 rounded-xl bg-white/5 hover:bg-white/15 text-slate-300 transition" title="Copy Share Link">🔗</button>' +
    '<button type="button" data-pause-prod="' + escapeHtml(prod.id) + '" class="p-2 rounded-xl bg-white/5 hover:bg-white/15 text-slate-300 transition" title="' + (isPaused ? 'Make Live' : 'Pause / Draft') + '">' + (isPaused ? '▶️' : '👁️') + '</button>' +
    '<button type="button" data-dup-prod="' + escapeHtml(prod.id) + '" class="p-2 rounded-xl bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white transition" title="Duplicate"><i data-lucide="copy" class="w-4 h-4"></i></button>' +
    '<button type="button" data-edit-prod="' + escapeHtml(prod.id) + '" class="p-2 rounded-xl bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white transition" title="Edit"><i data-lucide="pencil" class="w-4 h-4"></i></button>' +
    '<button type="button" data-delete-prod="' + escapeHtml(prod.id) + '" class="p-2 rounded-xl bg-white/5 hover:bg-rose-500/20 text-slate-300 hover:text-rose-300 transition" title="Delete"><i data-lucide="trash-2" class="w-4 h-4"></i></button></div></div>';
}

function renderProductsList() {
  const affListEl = document.getElementById('editorProductsList');
  const digListEl = document.getElementById('editorDigitalList');
  const countEl = document.getElementById('productsCountLabel');
  const digCountEl = document.getElementById('digitalCountLabel');
  if (!affListEl) return;

  const pImgs = getProductImagesMap(currentProfile);
  const pMeta = getProductMetaMap(currentProfile);
  const affItems = currentProducts.filter(function (p) {
    const m = pMeta[p.id] || {};
    return !isMetaLocked(m) && (!m.productType || m.productType === 'affiliate');
  });
  const digItems = currentProducts.filter(function (p) {
    const m = pMeta[p.id] || {};
    return isMetaLocked(m) || (m.productType && m.productType !== 'affiliate');
  });

  if (countEl) countEl.textContent = affItems.length + (affItems.length === 1 ? ' pick' : ' picks');
  if (digCountEl) digCountEl.textContent = digItems.length + (digItems.length === 1 ? ' product' : ' products');
  const affBadge = document.getElementById('storeAffCntBadge');
  const digBadge = document.getElementById('storeDigCntBadge');
  if (affBadge) affBadge.textContent = String(affItems.length);
  if (digBadge) digBadge.textContent = String(digItems.length);
  updateStoreKpis();

  // v93 Real Affiliate Shop KPIs + Collections
  let shopLiveCnt = 0, shopClicksSum = 0, topPick = null;
  const shopCols = [];
  affItems.forEach(function (p) {
    const m = pMeta[p.id] || {};
    if (!m.paused) shopLiveCnt++;
    const clk = Number(p.clicks || 0);
    shopClicksSum += clk;
    if (clk > 0 && (!topPick || clk > Number(topPick.clicks || 0))) topPick = p;
    const col = (m.collection && String(m.collection).trim()) || '';
    if (col && shopCols.indexOf(col) === -1) shopCols.push(col);
  });
  const setS = function (id, v) { const e = document.getElementById(id); if (e) e.textContent = String(v); };
  setS('ashopStatTotal', affItems.length);
  setS('ashopStatLive', shopLiveCnt);
  setS('ashopStatClicks', shopClicksSum.toLocaleString());
  setS('ashopStatTop', topPick ? topPick.title : '—');
  setS('ashopStatTopSub', topPick ? (Number(topPick.clicks || 0) + ' real clicks') : 'Awaiting first shop clicks');

  const colFilterEl = document.getElementById('shopCollectionFilter');
  const chosenCol = colFilterEl ? colFilterEl.value : '';
  if (colFilterEl) {
    colFilterEl.innerHTML = '<option value="">All Collections</option>' + shopCols.map(function (c) {
      return '<option value="' + escapeHtml(c) + '"' + (c === chosenCol ? ' selected' : '') + '>' + escapeHtml(c) + '</option>';
    }).join('');
  }

  const shopQ = (document.getElementById('shopSearchInput') && document.getElementById('shopSearchInput').value.trim().toLowerCase()) || '';
  const dropsQ = (document.getElementById('dropsSearchInput') && document.getElementById('dropsSearchInput').value.trim().toLowerCase()) || '';
  const shopFilterMode = window._shopStatusFilter || 'all';
  const shopSortMode = (document.getElementById('shopSortSelect') && document.getElementById('shopSortSelect').value) || 'featured';

  const affFiltered = affItems.filter(function (p) {
    const m = pMeta[p.id] || {};
    if (shopFilterMode === 'live' && m.paused) return false;
    if (shopFilterMode === 'featured' && !m.featured) return false;
    if (shopFilterMode === 'paused' && !m.paused) return false;
    if (chosenCol && String(m.collection || '') !== chosenCol) return false;
    if (shopQ) {
      const hay = (String(p.title || '') + ' ' + String(p.description || '') + ' ' + String(m.brand || '') + ' ' + String(m.collection || '') + ' ' + String(m.category || '')).toLowerCase();
      if (!hay.includes(shopQ)) return false;
    }
    return true;
  }).slice().sort(function (a, b) {
    if (shopSortMode === 'clicks') return Number(b.clicks || 0) - Number(a.clicks || 0);
    if (shopSortMode === 'newest') return (Date.parse(b.created_at || 0) || 0) - (Date.parse(a.created_at || 0) || 0);
    const af = (pMeta[a.id] && pMeta[a.id].featured) ? 1 : 0;
    const bf = (pMeta[b.id] && pMeta[b.id].featured) ? 1 : 0;
    return bf - af;
  });
  const digFiltered = dropsQ ? digItems.filter(function (p) { return String(p.title || '').toLowerCase().includes(dropsQ) || String(p.description || '').toLowerCase().includes(dropsQ); }) : digItems;

  affListEl.innerHTML = affFiltered.length
    ? affFiltered.map(function (p) { return buildDashProductCardHtml(p, pImgs, pMeta); }).join('')
    : (shopQ
      ? '<div class="sm:col-span-2 saas-card rounded-2xl p-6 text-center text-xs font-semibold" style="color:#6B5D52;">No affiliate picks match "' + escapeHtml(shopQ) + '".</div>'
      : '<div class="sm:col-span-2 saas-card rounded-2xl p-7 text-center"><p class="text-sm font-bold" style="color:#2D2118;">No Affiliate Picks yet</p><p class="text-xs font-semibold mt-1" style="color:#6B5D52;">Add Amazon, Flipkart, Myntra or external links here — they open directly with zero lock.</p></div>');

  if (digListEl) {
    digListEl.innerHTML = digFiltered.length
      ? digFiltered.map(function (p) { return buildDashProductCardHtml(p, pImgs, pMeta); }).join('')
      : (dropsQ
        ? '<div class="sm:col-span-2 saas-card rounded-2xl p-6 text-center text-xs font-semibold" style="color:#5B4B6B;">No digital drops match "' + escapeHtml(dropsQ) + '".</div>'
        : '<div class="sm:col-span-2 saas-card rounded-2xl p-7 text-center"><p class="text-sm font-bold" style="color:#2D2118;">No Digital Products yet</p><p class="text-xs font-semibold mt-1" style="color:#6B5D52;">Sell your own E-books, PDFs, Templates, Presets, Services or 1:1 Coaching here — each sits in its own clean Digital Store shelf with Payment Lock ON.</p></div>');
  }

  [affListEl, digListEl].forEach(function (root) {
    if (!root) return;
    root.querySelectorAll('[data-share-prod]').forEach(function (b) {
      b.addEventListener('click', function () {
        const pid = b.getAttribute('data-share-prod');
        const m = pMeta[pid] || {};
        const isDig = isMetaLocked(m) || (m.productType && m.productType !== 'affiliate');
        const base = getPublicProfileUrl(currentProfile && currentProfile.handle);
        const shareUrl = base + '?tab=' + (isDig ? 'digital' : 'shop');
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareUrl).catch(function () {});
        showToast((isDig ? 'Digital Drop' : 'Shop') + ' link copied!');
      });
    });
    root.querySelectorAll('[data-pause-prod]').forEach(function (b) {
      b.addEventListener('click', async function () {
        const pid = b.getAttribute('data-pause-prod');
        const curMeta = Object.assign({}, pMeta[pid] || {});
        curMeta.paused = !curMeta.paused;
        await saveProductImageMeta(pid, pImgs[pid] || '', curMeta);
        renderProductsList(); renderLivePreview();
        showToast(curMeta.paused ? 'Hidden from public profile (Draft)' : 'Now live on your profile!');
      });
    });
    root.querySelectorAll('[data-dup-prod]').forEach(function (b) { b.addEventListener('click', function () { duplicateProduct(b.getAttribute('data-dup-prod')); }); });
    root.querySelectorAll('[data-edit-prod]').forEach(function (b) { b.addEventListener('click', function () { openEditProductForm(b.getAttribute('data-edit-prod')); }); });
    root.querySelectorAll('[data-delete-prod]').forEach(function (b) { b.addEventListener('click', function () { deleteProduct(b.getAttribute('data-delete-prod')); }); });
  });
  if (window.lucide) window.lucide.createIcons();
}

function mountProductFormIn(targetSection) {
  currentProductFormMode = targetSection === 'drops' ? 'drops' : 'shop';
  const card = document.getElementById('productFormCard');
  const mountId = currentProductFormMode === 'drops' ? 'dropsFormMount' : 'shopFormMount';
  const mount = document.getElementById(mountId);
  if (card && mount && card.parentElement !== mount) {
    mount.appendChild(card);
  }
  const tEl = document.getElementById('prodType');
  if (currentProductFormMode === 'drops' && tEl && (!tEl.value || tEl.value === 'affiliate')) {
    tEl.value = 'ebook';
  }
  toggleDeliveryFieldsUI();
}

function openEditProductForm(prodId) {
  const found = currentProducts.find(function (p) { return String(p.id) === String(prodId); });
  if (!found) return;
  const metaForMount = getProductMetaMap(currentProfile)[found.id] || {};
  mountProductFormIn(isMetaLocked(metaForMount) || (metaForMount.productType && metaForMount.productType !== 'affiliate') ? 'drops' : 'shop');
  const card = document.getElementById('productFormCard');
  if (card) card.classList.remove('hidden');
  document.getElementById('productFormTitle').textContent = currentProductFormMode === 'drops' ? 'Edit Digital Drop' : 'Edit Affiliate Pick';
  document.getElementById('saveProductSubmitBtn').textContent = currentProductFormMode === 'drops' ? 'Update Digital Drop' : 'Update Pick';
  document.getElementById('editProductId').value = found.id;
  document.getElementById('prodTitle').value = found.title || '';
  document.getElementById('prodDesc').value = found.description || '';
  document.getElementById('prodUrl').value = found.payment_url || '';
  document.getElementById('prodPriceInr').value = found.price_inr != null ? found.price_inr : '';
  document.getElementById('prodPriceUsd').value = found.price_usd != null ? found.price_usd : '';
  const pImg = normalizeProductImageUrl(getProductImagesMap(currentProfile)[found.id] || '');
  document.getElementById('prodImageUrl').value = pImg;
  updateProdImagePreview(pImg);
  const meta = getProductMetaMap(currentProfile)[found.id] || {};
  const catEl = document.getElementById('prodCategory');
  const discEl = document.getElementById('prodDiscount');
  const featEl = document.getElementById('prodFeatured');
  if (catEl) catEl.value = meta.category || 'General';
  if (discEl) discEl.value = meta.discount || '';
  if (featEl) featEl.checked = Boolean(meta.featured);
  const tEl = document.getElementById('prodType');
  const colEl = document.getElementById('prodCollection');
  const dUrlEl = document.getElementById('prodDeliveryUrl');
  const dNoteEl = document.getElementById('prodDeliveryNote');
  if (tEl && currentProductFormMode === 'drops') tEl.value = (meta.productType && meta.productType !== 'affiliate') ? meta.productType : 'ebook';
  if (colEl) colEl.value = meta.collection || '';
  if (dUrlEl) dUrlEl.value = meta.deliveryUrl || '';
  if (dNoteEl) dNoteEl.value = meta.deliveryNote || '';
  const setP = function (id, v) { const el = document.getElementById(id); if (el) el.value = v || ''; };
  setP('prodMrpInr', meta.mrpInr || '');
  setP('prodMrpUsd', meta.mrpUsd || '');
  setP('prodCouponCode', meta.couponCode || '');
  setP('prodPreviewUrl', meta.previewUrl || '');
  setP('prodHighlights', meta.highlights || '');
  const pauseEl = document.getElementById('prodPaused');
  if (pauseEl) pauseEl.checked = Boolean(meta.paused);
  setP('prodShopCollection', meta.collection || '');
  setP('prodBrandName', meta.brand || '');
  setP('prodSmartBadge', meta.badge || '');
  setP('prodCtaText', meta.ctaText || '');
  const proDet = document.getElementById('prodProDetails');
  if (proDet) proDet.open = Boolean(meta.mrpInr || meta.mrpUsd || meta.couponCode || meta.brand || meta.badge || meta.ctaText || meta.collection || meta.previewUrl || meta.highlights || meta.paused);
  toggleDeliveryFieldsUI();
  if (typeof updateShopLiveCardPreview === 'function') updateShopLiveCardPreview();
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
  const proDet = document.getElementById('prodProDetails');
  if (proDet) proDet.open = false;
  syncSellChoiceButtons(false);
  const card = document.getElementById('productFormCard');
  if (card) card.classList.add('hidden');
}

async function saveProductImageMeta(prodId, imgDataUrl, extraMeta) {
  const socials = Object.assign({}, getSocialsObj(currentProfile));
  const map = Object.assign({}, getProductImagesMap(currentProfile));
  if (imgDataUrl && imgDataUrl.trim()) map[prodId] = normalizeProductImageUrl(imgDataUrl.trim());
  else delete map[prodId];
  socials._productImages = map;

  const metaMap = Object.assign({}, getProductMetaMap(currentProfile));
  if (extraMeta === null) {
    delete metaMap[prodId];
  } else if (extraMeta && typeof extraMeta === 'object') {
    metaMap[prodId] = {
      category: extraMeta.category || 'General',
      discount: (extraMeta.discount || '').trim().slice(0, 18),
      featured: Boolean(extraMeta.featured),
      requireLock: typeof extraMeta.requireLock === 'boolean' ? extraMeta.requireLock : isLockedProductType(extraMeta.productType),
      productType: extraMeta.productType || 'affiliate',
      collection: (extraMeta.collection || '').trim().slice(0, 40),
      deliveryUrl: (extraMeta.deliveryUrl || '').trim(),
      deliveryNote: (extraMeta.deliveryNote || '').trim().slice(0, 140),
      mrpInr: extraMeta.mrpInr ? Number(extraMeta.mrpInr) : null,
      mrpUsd: extraMeta.mrpUsd ? Number(extraMeta.mrpUsd) : null,
      couponCode: (extraMeta.couponCode || '').trim().toUpperCase().slice(0, 24),
      previewUrl: (extraMeta.previewUrl || '').trim(),
      highlights: (extraMeta.highlights || '').trim().slice(0, 180),
      brand: (extraMeta.brand || '').trim().slice(0, 32),
      badge: (extraMeta.badge || '').trim().toUpperCase().slice(0, 20),
      ctaText: (extraMeta.ctaText || '').trim().slice(0, 24),
      paused: Boolean(extraMeta.paused)
    };
  }
  socials._productMeta = metaMap;
  currentProfile.socials = socials;
  await sb.from('profiles').update({ socials: socials, updated_at: new Date().toISOString() }).eq('id', currentUser.id);
}

async function deleteProduct(prodId) {
  const { error } = await sb.from('products').delete().eq('id', prodId);
  if (error) return showToast('Error deleting product');
  currentProducts = currentProducts.filter(function (p) { return String(p.id) !== String(prodId); });
  await saveProductImageMeta(prodId, '', null);
  renderProductsList(); renderOverview(); renderLivePreview();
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
  setVal('inpSnap', socials.snapchat);
  setVal('inpEmail', socials.email);
  const ext = getProfileExt(currentProfile);
  setVal('inpCoverUrl', ext.coverUrl && !ext.coverUrl.startsWith('data:') ? ext.coverUrl : '');
  setVal('inpVideoTitle', ext.videoTitle);
  setVal('inpVideoUrl', ext.videoUrl);
  updateCoverPreviewUI(ext.coverUrl);
  renderSectionOrderEditor();
  renderGalleryEditor();
}

function updateCoverPreviewUI(coverUrl) {
  const wrap = document.getElementById('editorCoverPreviewWrap');
  const img = document.getElementById('editorCoverPreviewImg');
  const rmBtn = document.getElementById('removeCoverBtn');
  const hasCover = Boolean(coverUrl && String(coverUrl).trim());
  if (wrap) wrap.classList.toggle('hidden', !hasCover);
  if (img && hasCover) img.src = coverUrl;
  if (rmBtn) rmBtn.classList.toggle('hidden', !hasCover);
}

function renderSectionOrderEditor() {
  const list = document.getElementById('profileSectionOrderList');
  if (!list || !currentProfile) return;
  const ext = getProfileExt(currentProfile);
  const meta = {
    links: { label: 'Links & Featured Cards', icon: 'link-2' },
    video: { label: 'Featured Video Embed', icon: 'play-circle' },
    gallery: { label: 'Visual Photo Showcase', icon: 'images' },
    growth: { label: 'Newsletter & Contact Cards', icon: 'mail' }
  };
  list.innerHTML = ext.sectionOrder.map(function (key, idx) {
    const m = meta[key] || { label: key, icon: 'layers' };
    const isHidden = ext.hiddenSections.includes(key);
    return '<div class="profile-sec-order-row">' +
      '<div class="flex items-center gap-2.5 min-w-0">' +
        '<span class="w-6 h-6 rounded-lg bg-black/5 flex items-center justify-center text-xs font-bold text-[#7A6A5B]">' + (idx + 1) + '</span>' +
        '<i data-lucide="' + m.icon + '" class="w-4 h-4 text-[#C96F53] shrink-0"></i>' +
        '<span class="text-xs font-bold truncate ' + (isHidden ? 'opacity-45 line-through' : '') + '">' + m.label + '</span>' +
      '</div>' +
      '<div class="flex items-center gap-1.5 shrink-0">' +
        '<button type="button" data-sec-move="up" data-sec-key="' + key + '" ' + (idx === 0 ? 'disabled' : '') + ' class="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-[11px] font-bold disabled:opacity-30 transition" title="Move Up">▲</button>' +
        '<button type="button" data-sec-move="down" data-sec-key="' + key + '" ' + (idx === ext.sectionOrder.length - 1 ? 'disabled' : '') + ' class="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-[11px] font-bold disabled:opacity-30 transition" title="Move Down">▼</button>' +
        '<button type="button" data-sec-toggle="' + key + '" class="px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ' + (isHidden ? 'bg-rose-500/15 border-rose-400/30 text-rose-400' : 'bg-emerald-500/15 border-emerald-400/30 text-emerald-500') + '">' + (isHidden ? 'Hidden' : 'Visible') + '</button>' +
      '</div>' +
    '</div>';
  }).join('');

  async function saveProfileExtPatch(patch) {
    const prev = getProfileExt(currentProfile);
    const nextExt = Object.assign({}, prev, patch);
    const socials = Object.assign({}, getSocialsObj(currentProfile), { _profileExt: nextExt });
    currentProfile.socials = socials;
    renderSectionOrderEditor();
    renderLivePreview();
    await sb.from('profiles').update({ socials: socials, updated_at: new Date().toISOString() }).eq('id', currentUser.id);
  }

  list.querySelectorAll('[data-sec-move]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const dir = btn.getAttribute('data-sec-move');
      const key = btn.getAttribute('data-sec-key');
      const arr = getProfileExt(currentProfile).sectionOrder.slice();
      const idx = arr.indexOf(key);
      if (idx < 0) return;
      const swapIdx = dir === 'up' ? idx - 1 : idx + 1;
      if (swapIdx < 0 || swapIdx >= arr.length) return;
      const tmp = arr[idx]; arr[idx] = arr[swapIdx]; arr[swapIdx] = tmp;
      saveProfileExtPatch({ sectionOrder: arr });
      showToast('Section order updated');
    });
  });

  list.querySelectorAll('[data-sec-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const key = btn.getAttribute('data-sec-toggle');
      const hidden = getProfileExt(currentProfile).hiddenSections.slice();
      const pos = hidden.indexOf(key);
      if (pos >= 0) hidden.splice(pos, 1);
      else hidden.push(key);
      saveProfileExtPatch({ hiddenSections: hidden });
      showToast(pos >= 0 ? 'Section shown' : 'Section hidden');
    });
  });
  if (window.lucide) window.lucide.createIcons();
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

  try { applyDashboardAmbience(localStorage.getItem('be_dash_ambience_v30') || 'clay3d'); } catch (e) {}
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
  const m = (mode === 'mobile' || mode === 'tablet' || mode === 'desktop') ? mode : 'mobile';
  ['appearancePreviewWrap', 'fullPreviewViewportWrap'].forEach(function (id) {
    const wrap = document.getElementById(id);
    if (!wrap) return;
    wrap.classList.toggle('is-mobile-view', m === 'mobile');
    wrap.classList.toggle('is-tablet-view', m === 'tablet');
    wrap.classList.toggle('is-desktop-view', m === 'desktop');
  });
  document.querySelectorAll('.preview-device-btn').forEach(function (btn) {
    btn.classList.toggle('active', btn.getAttribute('data-preview-device') === m);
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


// ============================================================
// DASHBOARD PLANS MODAL (Auto-show after Login / Claim Username, Close with X)
// ============================================================
function openDashboardPlansModal() {
  const modal = document.getElementById('dashPlansModal');
  if (!modal) return;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeDashboardPlansModal() {
  const modal = document.getElementById('dashPlansModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
  try { sessionStorage.setItem('be_plans_seen', '1'); } catch (e) {}
}

function bindDashboardPlansModal() {
  const modal = document.getElementById('dashPlansModal');
  if (!modal || modal.dataset.bound === '1') return;
  modal.dataset.bound = '1';

  const closeBtn = document.getElementById('dashPlansCloseBtn');
  if (closeBtn) closeBtn.addEventListener('click', closeDashboardPlansModal);
  modal.addEventListener('click', function (e) {
    if (e.target === modal) closeDashboardPlansModal();
  });
  modal.querySelectorAll('[data-close-plans]').forEach(function (btn) {
    btn.addEventListener('click', closeDashboardPlansModal);
  });

  const sideBtn = document.getElementById('openPlansSidebarBtn');
  if (sideBtn) sideBtn.addEventListener('click', openDashboardPlansModal);

  const localBtn = document.getElementById('modalCurLocal');
  const inrBtn = document.getElementById('modalCurInr');
  const usdBtn = document.getElementById('modalCurUsd');
  const proEl = document.getElementById('modalProPrice');
  const freeEl = document.getElementById('modalFreePrice');
  const geoBadge = document.getElementById('modalGeoBadge');

  // Instant timezone fallback before /api/geo responds
  let detectedPricing = (function () {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      if (/Kolkata|Calcutta|Asia\/India/i.test(tz)) return { flag: '🇮🇳', countryName: 'India', currency: 'INR', free: '₹0', pro: '₹199' };
      if (/Europe\/London/i.test(tz)) return { flag: '🇬🇧', countryName: 'United Kingdom', currency: 'GBP', free: '£0', pro: '£4' };
      if (/^Europe\//i.test(tz)) return { flag: '🇪🇺', countryName: 'Europe', currency: 'EUR', free: '€0', pro: '€5' };
      if (/Dubai|Riyadh/i.test(tz)) return { flag: '🇦🇪', countryName: 'UAE', currency: 'AED', free: 'AED 0', pro: 'AED 19' };
    } catch (e) {}
    return { flag: '🌍', countryName: 'Global', currency: 'USD', free: '$0', pro: '$5' };
  })();

  function applyModalPricing(mode) {
    const p = mode === 'inr'
      ? { flag: '🇮🇳', countryName: 'India', currency: 'INR', free: '₹0', pro: '₹199' }
      : (mode === 'usd'
        ? { flag: '🌍', countryName: 'Global', currency: 'USD', free: '$0', pro: '$5' }
        : detectedPricing);

    if (proEl) proEl.textContent = p.pro;
    if (freeEl) freeEl.textContent = p.free;
    if (geoBadge) {
      geoBadge.textContent = p.flag + ' Showing ' + p.countryName + ' pricing (' + p.currency + ')';
    }
    const btns = { local: localBtn, inr: inrBtn, usd: usdBtn };
    Object.keys(btns).forEach(function (k) {
      const b = btns[k];
      if (!b) return;
      const active = (k === mode);
      b.style.background = active ? 'linear-gradient(180deg,#DA8265 0%,#C2674A 100%)' : 'transparent';
      b.style.color = active ? '#FFFDF8' : '#65564A';
    });
  }

  applyModalPricing('local');
  if (localBtn) localBtn.addEventListener('click', function () { applyModalPricing('local'); });
  if (inrBtn) inrBtn.addEventListener('click', function () { applyModalPricing('inr'); });
  if (usdBtn) usdBtn.addEventListener('click', function () { applyModalPricing('usd'); });

  // Live Cloudflare Edge Country Detection (/api/geo)
  (function fetchGeoPricing() {
    const apiBase = (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost' || window.location.hostname === '')
      ? LIVE_PUBLIC_ORIGIN : window.location.origin;
    fetch(apiBase + '/api/geo').then(function (r) { return r.ok ? r.json() : null; }).then(function (g) {
      if (g && g.pricing && g.pricing.pro) {
        detectedPricing = {
          flag: g.pricing.flag || '🌍',
          countryName: (g.countryName && g.countryName !== 'Direct / Unknown') ? g.countryName : 'Global',
          currency: g.pricing.currency || 'USD',
          free: g.pricing.free || '$0',
          pro: g.pricing.pro || '$5'
        };
        if (localBtn) localBtn.textContent = detectedPricing.flag + ' ' + detectedPricing.currency + ' (Auto)';
        applyModalPricing('local');
      }
    }).catch(function () {});
  })();

  const claimFoundingBtn = document.getElementById('modalClaimFoundingBtn');
  if (claimFoundingBtn) {
    claimFoundingBtn.addEventListener('click', async function () {
      claimFoundingBtn.disabled = true;
      claimFoundingBtn.textContent = 'Activating 90-Day Trial...';
      try {
        if (currentProfile && currentUser) {
          const nextSoc = Object.assign({}, getSocialsObj(currentProfile), {
            _trial: { plan: 'founding_90d', startedAt: new Date().toISOString() }
          });
          const { data } = await sb.from('profiles')
            .update({ socials: nextSoc, updated_at: new Date().toISOString() })
            .eq('id', currentUser.id).select().single();
          if (data) currentProfile = data;
        }
      } catch (e) {}
      closeDashboardPlansModal();
      showToast('🎉 Founding Creator 90-Day Pro Trial activated!');
      claimFoundingBtn.disabled = false;
      claimFoundingBtn.textContent = 'Claim 90 Days Free ✨';
    });
  }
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
  try { applyDashboardAmbience(localStorage.getItem('be_dash_ambience_v30') || 'clay3d'); } catch (e) {}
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

  [
    renderOverview, renderLinksList, renderProductsList, populateProfileForm,
    renderAppearanceControls, renderSettings, renderLivePreview,
    bindDashboardEvents, bindBookingsStudio, bindCommandCenter,
    bindDashboardPlansModal, handleIncomingGrabbedProduct
  ].forEach(function (fn) {
    try { if (typeof fn === 'function') fn(); } catch (e) { console.error('[Beeasy init]', fn && fn.name, e); }
  });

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

  let plansSeen = false;
  try { plansSeen = sessionStorage.getItem('be_plans_seen') === '1'; } catch (e) {}
  const hasActiveTrial = Boolean(socials && socials._trial && socials._trial.plan);
  if (!plansSeen && currentProfile.plan !== 'pro' && !hasActiveTrial) {
    setTimeout(function () { openDashboardPlansModal(); }, 400);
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

  const askAiGuideBtn = document.getElementById('overviewAskAiGuideBtn');
  if (askAiGuideBtn) {
    askAiGuideBtn.addEventListener('click', function () {
      if (typeof switchSection === 'function') switchSection('ai');
      setTimeout(function () {
        const chip = document.getElementById('aiExplainAllChip');
        if (chip) chip.click();
      }, 120);
    });
  }
  document.querySelectorAll('[data-go-section]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (typeof switchSection === 'function') switchSection(b.getAttribute('data-go-section'));
    });
  });
  const openAddProdBtn = document.getElementById('openAddProductBtn');
  if (openAddProdBtn) {
    openAddProdBtn.addEventListener('click', function () {
      resetProductForm();
      mountProductFormIn('shop');
      const ft = document.getElementById('productFormTitle');
      if (ft) ft.textContent = 'Add Affiliate Pick';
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
  const prodDeliveryEl = document.getElementById('prodDeliveryUrl');
  if (prodDeliveryEl) {
    let delDebounceT = null;
    const triggerDelDetect = function (force) {
      const val = prodDeliveryEl.value.trim();
      if (val && (val.includes('.') || val.startsWith('http'))) {
        runSmartProductAutoDetect(val, force);
      }
    };
    prodDeliveryEl.addEventListener('paste', function () {
      setTimeout(function () { triggerDelDetect(true); }, 60);
    });
    prodDeliveryEl.addEventListener('input', function () {
      clearTimeout(delDebounceT);
      delDebounceT = setTimeout(function () { triggerDelDetect(false); }, 500);
    });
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

  const prodTypeEl = document.getElementById('prodType');
  const prodLockEl = document.getElementById('prodRequireLock');
  if (prodTypeEl) {
    prodTypeEl.addEventListener('change', function () {
      if (prodLockEl) prodLockEl.checked = isLockedProductType(prodTypeEl.value);
      toggleDeliveryFieldsUI();
    });
  }
  if (prodLockEl) prodLockEl.addEventListener('change', function () { syncSellChoiceButtons(prodLockEl.checked); });
  document.querySelectorAll('[data-sell-choice]').forEach(function (b) {
    b.addEventListener('click', function () {
      const isYes = b.getAttribute('data-sell-choice') === 'yes';
      const tEl = document.getElementById('prodType');
      if (isYes && tEl && tEl.value === 'affiliate') tEl.value = 'ebook';
      if (!isYes && tEl && tEl.value !== 'affiliate') tEl.value = 'affiliate';
      syncSellChoiceButtons(isYes);
    });
  });

  document.querySelectorAll('[data-quick-prod]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const pType = btn.getAttribute('data-quick-prod') || 'ebook';
      resetProductForm();
      mountProductFormIn('drops');
      const card = document.getElementById('productFormCard');
      if (card) card.classList.remove('hidden');
      const tEl = document.getElementById('prodType');
      if (tEl) tEl.value = pType === 'affiliate' ? 'ebook' : pType;
      const ft = document.getElementById('productFormTitle');
      const chosen = tEl ? tEl.value : 'ebook';
      if (ft && PRODUCT_TYPE_META[chosen]) {
        ft.textContent = 'New ' + PRODUCT_TYPE_META[chosen].icon + ' ' + PRODUCT_TYPE_META[chosen].label + ' · Locked Until Paid';
      }
      toggleDeliveryFieldsUI();
      if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  document.querySelectorAll('[data-store-tab]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const target = btn.getAttribute('data-store-tab');
      document.querySelectorAll('[data-store-tab]').forEach(function (b) { b.classList.toggle('active', b === btn); });
      const prodPanel = document.querySelector('[data-store-panel="products"]');
      const ordPanel = document.querySelector('[data-store-panel="orders"]');
      const payPanel = document.querySelector('[data-store-panel="payments"]');
      const affWrap = document.getElementById('affiliateSectionWrap');
      const digWrap = document.getElementById('digitalSectionWrap');

      if (target === 'affiliate' || target === 'digital') {
        if (prodPanel) prodPanel.classList.remove('hidden');
        if (ordPanel) ordPanel.classList.add('hidden');
        if (payPanel) payPanel.classList.add('hidden');
        if (affWrap) affWrap.classList.toggle('hidden', target !== 'affiliate');
        if (digWrap) digWrap.classList.toggle('hidden', target !== 'digital');
      } else {
        if (prodPanel) prodPanel.classList.add('hidden');
        if (ordPanel) ordPanel.classList.toggle('hidden', target !== 'orders');
        if (payPanel) payPanel.classList.toggle('hidden', target !== 'payments');
        if (target === 'orders') loadStoreOrders();
      }
    });
  });

  document.querySelectorAll('[data-order-filter]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeOrderFilter = btn.getAttribute('data-order-filter') || 'all';
      document.querySelectorAll('[data-order-filter]').forEach(function (b) { b.classList.toggle('active', b === btn); });
      renderStoreOrdersList();
    });
  });

  document.querySelectorAll('[data-drop-tab]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const target = btn.getAttribute('data-drop-tab');
      document.querySelectorAll('[data-drop-tab]').forEach(function (b) { b.classList.toggle('active', b === btn); });
      document.querySelectorAll('[data-drop-panel]').forEach(function (p) {
        p.classList.toggle('hidden', p.getAttribute('data-drop-panel') !== target);
      });
      if (target === 'orders' || target === 'customers') loadStoreOrders().then(function () { if (typeof renderDropsCustomersList === 'function') renderDropsCustomersList(); });
      if (target === 'coupons' && typeof renderDropsCouponsAndBundles === 'function') renderDropsCouponsAndBundles();
      if (target === 'payments' && typeof loadDropsSettingsForm === 'function') loadDropsSettingsForm();
    });
  });

  const linksSearchEl = document.getElementById('linksSearchInput');
  if (linksSearchEl) linksSearchEl.addEventListener('input', renderLinksList);
  const shopSearchEl = document.getElementById('shopSearchInput');
  if (shopSearchEl) shopSearchEl.addEventListener('input', renderProductsList);
  const dropsSearchEl = document.getElementById('dropsSearchInput');
  if (dropsSearchEl) dropsSearchEl.addEventListener('input', renderProductsList);

  const refreshOrdersBtn = document.getElementById('refreshOrdersBtn');
  if (refreshOrdersBtn) refreshOrdersBtn.addEventListener('click', loadStoreOrders);

  const exportOrdersCsvBtn = document.getElementById('exportOrdersCsvBtn');
  if (exportOrdersCsvBtn) {
    exportOrdersCsvBtn.addEventListener('click', function () {
      if (!currentOrders.length) return showToast('No orders to export yet');
      const rows = [['Order Code', 'Product', 'Amount', 'Buyer Name', 'Buyer Email', 'Payment Ref', 'Status', 'Created At']];
      currentOrders.forEach(function (o) {
        rows.push([o.order_code, o.product_title, o.amount_display, o.buyer_name, o.buyer_email, o.payment_ref, o.status, o.created_at]);
      });
      const csv = rows.map(function (r) { return r.map(function (c) { return '"' + String(c || '').replace(/"/g, '""') + '"'; }).join(','); }).join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'beeasy-store-orders.csv';
      a.click();
      showToast('Orders CSV exported!');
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
      const isDropsSubmit = currentProductFormMode === 'drops';
      const chosenDropType = (document.getElementById('prodType') && document.getElementById('prodType').value) || 'ebook';
      const prodMetaObj = {
        category: (document.getElementById('prodCategory') && document.getElementById('prodCategory').value) || 'General',
        discount: (document.getElementById('prodDiscount') && document.getElementById('prodDiscount').value.trim()) || '',
        featured: Boolean(document.getElementById('prodFeatured') && document.getElementById('prodFeatured').checked),
        requireLock: isDropsSubmit,
        productType: isDropsSubmit ? (chosenDropType === 'affiliate' ? 'ebook' : chosenDropType) : 'affiliate',
        collection: isDropsSubmit
          ? ((document.getElementById('prodCollection') && document.getElementById('prodCollection').value.trim()) || '')
          : ((document.getElementById('prodShopCollection') && document.getElementById('prodShopCollection').value.trim()) || ''),
        deliveryUrl: isDropsSubmit ? ((document.getElementById('prodDeliveryUrl') && document.getElementById('prodDeliveryUrl').value.trim()) || '') : '',
        deliveryNote: isDropsSubmit ? ((document.getElementById('prodDeliveryNote') && document.getElementById('prodDeliveryNote').value.trim()) || '') : '',
        mrpInr: (document.getElementById('prodMrpInr') && document.getElementById('prodMrpInr').value.trim()) ? Number(document.getElementById('prodMrpInr').value.trim()) : null,
        mrpUsd: (document.getElementById('prodMrpUsd') && document.getElementById('prodMrpUsd').value.trim()) ? Number(document.getElementById('prodMrpUsd').value.trim()) : null,
        couponCode: !isDropsSubmit ? ((document.getElementById('prodCouponCode') && document.getElementById('prodCouponCode').value.trim().toUpperCase()) || '') : '',
        brand: !isDropsSubmit ? ((document.getElementById('prodBrandName') && document.getElementById('prodBrandName').value.trim()) || '') : '',
        badge: !isDropsSubmit ? ((document.getElementById('prodSmartBadge') && document.getElementById('prodSmartBadge').value.trim()) || '') : '',
        ctaText: !isDropsSubmit ? ((document.getElementById('prodCtaText') && document.getElementById('prodCtaText').value.trim()) || '') : '',
        previewUrl: isDropsSubmit ? ((document.getElementById('prodPreviewUrl') && document.getElementById('prodPreviewUrl').value.trim()) || '') : '',
        highlights: isDropsSubmit ? ((document.getElementById('prodHighlights') && document.getElementById('prodHighlights').value.trim()) || '') : '',
        paused: Boolean(document.getElementById('prodPaused') && document.getElementById('prodPaused').checked)
      };
      if (!title || !payment_url) return showToast('Please enter product title and buy link');

      if (editId) {
        const { data, error } = await sb.from('products').update({ title: title, description: description, payment_url: payment_url, price_inr: price_inr, price_usd: price_usd }).eq('id', editId).select().single();
        if (error) return showToast('Error updating product: ' + error.message);
        const idx = currentProducts.findIndex(function (p) { return String(p.id) === String(editId); });
        if (idx >= 0) currentProducts[idx] = data;
        await saveProductImageMeta(editId, imgUrl, prodMetaObj);
        showToast('Product updated!');
      } else {
        const { data, error } = await sb.from('products').insert({
          user_id: currentUser.id, title: title, description: description, payment_url: payment_url, price_inr: price_inr, price_usd: price_usd
        }).select().single();
        if (error) return showToast('Error adding product: ' + error.message);
        currentProducts.unshift(data);
        await saveProductImageMeta(data.id, imgUrl, prodMetaObj);
        showToast('Product added to Mini-Shop!');
      }
      resetProductForm(); renderProductsList(); renderOverview(); renderLivePreview();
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
      updateLinkLivePreview();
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
        const linkProPayload = readLinkFormProMeta();
        await saveLinkImageMeta(editId, imgUrl, linkProPayload);
        showToast('Smart link updated!');
      } else {
        const { data, error } = await sb.from('links').insert({
          user_id: currentUser.id, title: title, url: url, icon: icon, featured: featured, active: true, clicks: 0, position: currentLinks.length
        }).select().single();
        if (error) return showToast('Error adding link: ' + error.message);
        currentLinks.push(data);
        const linkProPayload = readLinkFormProMeta();
        if (imgUrl || Object.values(linkProPayload).some(Boolean)) await saveLinkImageMeta(data.id, imgUrl, linkProPayload);
        showToast('Smart link added!');
      }
      resetLinkForm(); renderLinksList(); renderOverview(); renderLivePreview();
    });
  }

  // v88 Smart Links Pro live preview, AI polish, filter & sort bindings
  ['newTitle', 'newUrl', 'newIcon', 'newLinkImageUrl', 'newLinkSubtitle', 'newLinkCategory', 'newLinkBadge', 'newLinkStartAt', 'newLinkEndAt', 'newLinkFallbackUrl', 'newLinkUtmSource', 'newLinkUtmMedium', 'newLinkUtmCampaign'].forEach(function (id) {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', updateLinkLivePreview);
      el.addEventListener('change', updateLinkLivePreview);
    }
  });
  const aiPolishBtn = document.getElementById('aiPolishLinkTitleBtn');
  if (aiPolishBtn) aiPolishBtn.addEventListener('click', polishLinkTitleWithAI);

  const slFilterBar = document.getElementById('slStatusFilterBar');
  if (slFilterBar) {
    slFilterBar.querySelectorAll('[data-sl-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        slActiveFilter = btn.getAttribute('data-sl-filter') || 'all';
        slFilterBar.querySelectorAll('[data-sl-filter]').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        renderLinksList();
      });
    });
  }
  const slCatSel = document.getElementById('slCategoryFilter');
  if (slCatSel) slCatSel.addEventListener('change', renderLinksList);
  const slSortSel = document.getElementById('slSortSelect');
  if (slSortSel) slSortSel.addEventListener('change', renderLinksList);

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

  const coverFile = document.getElementById('coverFileInput');
  if (coverFile) {
    coverFile.addEventListener('change', async function () {
      const f = coverFile.files && coverFile.files[0];
      if (!f) return;
      const dataUrl = await compressImageFile(f, 1100, 0.80);
      const nextExt = Object.assign({}, getProfileExt(currentProfile), { coverUrl: dataUrl });
      const socials = Object.assign({}, getSocialsObj(currentProfile), { _profileExt: nextExt });
      currentProfile.socials = socials;
      const urlInp = document.getElementById('inpCoverUrl');
      if (urlInp) urlInp.value = '';
      updateCoverPreviewUI(dataUrl);
      coverFile.value = '';
      await sb.from('profiles').update({ socials: socials, updated_at: new Date().toISOString() }).eq('id', currentUser.id);
      renderLivePreview();
      showToast('Cover banner updated!');
    });
  }

  const removeCoverBtn = document.getElementById('removeCoverBtn');
  if (removeCoverBtn) {
    removeCoverBtn.addEventListener('click', async function () {
      const nextExt = Object.assign({}, getProfileExt(currentProfile), { coverUrl: '' });
      const socials = Object.assign({}, getSocialsObj(currentProfile), { _profileExt: nextExt });
      currentProfile.socials = socials;
      const urlInp = document.getElementById('inpCoverUrl');
      if (urlInp) urlInp.value = '';
      updateCoverPreviewUI('');
      await sb.from('profiles').update({ socials: socials, updated_at: new Date().toISOString() }).eq('id', currentUser.id);
      renderLivePreview();
      showToast('Cover banner removed');
    });
  }

  document.querySelectorAll('[data-niche-template]').forEach(function (btn) {
    btn.addEventListener('click', async function () {
      const key = btn.getAttribute('data-niche-template');
      const tpl = CREATOR_NICHE_TEMPLATES[key];
      if (!tpl || !currentProfile) return;
      document.querySelectorAll('[data-niche-template]').forEach(function (b) {
        b.classList.toggle('is-selected', b === btn);
      });
      previewAppearance({
        theme: tpl.theme,
        accent: tpl.accent,
        font: tpl.font,
        btnStyle: tpl.btnStyle
      });
      const nextExt = Object.assign({}, getProfileExt(currentProfile), {
        sectionOrder: tpl.sectionOrder.slice(),
        nicheTemplate: key
      });
      const socials = Object.assign({}, getSocialsObj(currentProfile), { _profileExt: nextExt });
      currentProfile.socials = socials;
      let bioUpdate = {};
      if (!currentProfile.bio || !String(currentProfile.bio).trim()) {
        currentProfile.bio = tpl.defaultBio;
        bioUpdate.bio = tpl.defaultBio;
        const bioEl = document.getElementById('inpBio');
        if (bioEl) bioEl.value = tpl.defaultBio;
      }
      renderSectionOrderEditor();
      await applyAppearanceChanges();
      await sb.from('profiles').update(Object.assign({ socials: socials, updated_at: new Date().toISOString() }, bioUpdate)).eq('id', currentUser.id);
      renderLivePreview();
      showToast(tpl.label + ' template applied!');
    });
  });

  const profileForm = document.getElementById('profileForm');
  if (profileForm) {
    profileForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      const name = document.getElementById('inpName').value.trim();
      const handle = sanitizeHandle(document.getElementById('inpHandle').value);
      const bio = document.getElementById('inpBio').value.trim();
      if (!handle) return showToast('Please enter a valid username');
      const curExt = getProfileExt(currentProfile);
      const coverUrlInputVal = document.getElementById('inpCoverUrl') ? document.getElementById('inpCoverUrl').value.trim() : '';
      const nextCoverUrl = coverUrlInputVal || (curExt.coverUrl && curExt.coverUrl.startsWith('data:') ? curExt.coverUrl : '');
      const nextVideoUrl = document.getElementById('inpVideoUrl') ? document.getElementById('inpVideoUrl').value.trim() : '';
      const nextVideoTitle = document.getElementById('inpVideoTitle') ? document.getElementById('inpVideoTitle').value.trim() : '';
      if (nextVideoUrl && !parseVideoEmbedUrl(nextVideoUrl)) {
        return showToast('Please enter a valid YouTube, Shorts, or Vimeo URL');
      }
      const nextExt = Object.assign({}, curExt, {
        coverUrl: nextCoverUrl,
        videoUrl: nextVideoUrl,
        videoTitle: nextVideoTitle
      });
      const socials = Object.assign({}, getSocialsObj(currentProfile), {
        instagram: document.getElementById('inpInsta').value.trim(),
        youtube: document.getElementById('inpYt').value.trim(),
        tiktok: document.getElementById('inpTiktok').value.trim(),
        snapchat: document.getElementById('inpSnap') ? document.getElementById('inpSnap').value.trim() : '',
        whatsapp: document.getElementById('inpWa').value.trim(),
        email: document.getElementById('inpEmail').value.trim(),
        _profileExt: nextExt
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
      setTimeout(function () { openDashboardPlansModal(); }, 450);
    });
  }
}


// ============================================================
// 8. SMART QR STUDIO + AUDIENCE GROWTH TOOLS (v32)
// ============================================================
let qrDraft = null;

function getQrConfig(profile) {
  const socials = getSocialsObj(profile);
  const saved = (socials._qr && typeof socials._qr === 'object') ? socials._qr : {};
  const handle = (profile && profile.handle) ? '@' + profile.handle : 'Beeasy.bio';
  return {
    fg: saved.fg || '#2D2621',
    bg: saved.bg || '#FFFDF8',
    style: saved.style || 'rounded',
    showLogo: saved.showLogo !== false,
    customLogo: saved.customLogo || '',
    label: saved.label != null ? saved.label : ('Scan to visit ' + handle),
    scans: Number(saved.scans) || 0
  };
}

function getTrackedQrUrl() {
  const base = getPublicProfileUrl(currentProfile && currentProfile.handle);
  return base + (base.includes('?') ? '&src=qr' : '?src=qr');
}

function buildQrMatrix(text) {
  if (typeof window.qrcode !== 'function') return null;
  const qr = window.qrcode(0, 'H');
  qr.addData(text);
  qr.make();
  return qr;
}

function isFinderCell(r, c, n) {
  return (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function drawQrCanvas() {
  const canvas = document.getElementById('qrPreviewCanvas');
  if (!canvas || !currentProfile) return;
  if (!qrDraft) qrDraft = getQrConfig(currentProfile);

  const trackedUrl = getTrackedQrUrl();
  const urlPreview = document.getElementById('qrTrackedUrlPreview');
  if (urlPreview) urlPreview.textContent = trackedUrl;
  const scanBadge = document.getElementById('qrScanCountBadge');
  if (scanBadge) scanBadge.textContent = String(qrDraft.scans || 0);

  const qr = buildQrMatrix(trackedUrl);
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  // Card background
  drawRoundedRect(ctx, 0, 0, W, H, 40);
  ctx.fillStyle = qrDraft.bg;
  ctx.fill();

  if (!qr) {
    ctx.fillStyle = qrDraft.fg;
    ctx.font = 'bold 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Loading QR Studio...', W / 2, H / 2);
    return;
  }

  const n = qr.getModuleCount();
  const pad = 56;
  const qrSize = W - pad * 2;
  const cell = qrSize / n;
  const offsetY = 52;

  ctx.fillStyle = qrDraft.fg;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (!qr.isDark(r, c)) continue;
      const x = pad + c * cell;
      const y = offsetY + r * cell;
      if (qrDraft.style === 'dots' && !isFinderCell(r, c, n)) {
        ctx.beginPath();
        ctx.arc(x + cell / 2, y + cell / 2, cell * 0.44, 0, Math.PI * 2);
        ctx.fill();
      } else if (qrDraft.style === 'rounded') {
        drawRoundedRect(ctx, x + cell * 0.06, y + cell * 0.06, cell * 0.88, cell * 0.88, cell * 0.32);
        ctx.fill();
      } else {
        ctx.fillRect(x, y, Math.ceil(cell), Math.ceil(cell));
      }
    }
  }

  // Caption & Beeasy badge
  const caption = (qrDraft.label || '').trim() || ('@' + (currentProfile.handle || 'creator'));
  ctx.fillStyle = qrDraft.fg;
  ctx.font = '800 26px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(caption.slice(0, 34), W / 2, offsetY + qrSize + 58);
  ctx.globalAlpha = 0.65;
  ctx.font = '600 18px system-ui, -apple-system, sans-serif';
  ctx.fillText('beeasy.bio', W / 2, offsetY + qrSize + 92);
  ctx.globalAlpha = 1;

  // Center Logo / Profile Avatar
  if (qrDraft.showLogo) {
    const logoSrc = qrDraft.customLogo || currentProfile.avatar_url || '';
    const cx = W / 2, cy = offsetY + qrSize / 2, rad = 54;
    ctx.beginPath();
    ctx.arc(cx, cy, rad + 10, 0, Math.PI * 2);
    ctx.fillStyle = qrDraft.bg;
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = qrDraft.fg;
    ctx.stroke();

    if (logoSrc) {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = function () {
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(img, cx - rad, cy - rad, rad * 2, rad * 2);
        ctx.restore();
      };
      img.src = logoSrc;
    } else {
      ctx.fillStyle = qrDraft.fg;
      ctx.font = '800 34px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(((currentProfile.name || 'B')[0] || 'B').toUpperCase(), cx, cy + 2);
      ctx.textBaseline = 'alphabetic';
    }
  }
}

function buildQrSvg() {
  if (!qrDraft) qrDraft = getQrConfig(currentProfile);
  const trackedUrl = getTrackedQrUrl();
  const qr = buildQrMatrix(trackedUrl);
  if (!qr) return '';
  const n = qr.getModuleCount();
  const W = 640, H = 760, pad = 56, qrSize = W - pad * 2, cell = qrSize / n, offsetY = 52;
  let shapes = '';
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (!qr.isDark(r, c)) continue;
      const x = (pad + c * cell).toFixed(2);
      const y = (offsetY + r * cell).toFixed(2);
      if (qrDraft.style === 'dots' && !isFinderCell(r, c, n)) {
        shapes += '<circle cx="' + (pad + c * cell + cell / 2).toFixed(2) + '" cy="' + (offsetY + r * cell + cell / 2).toFixed(2) + '" r="' + (cell * 0.44).toFixed(2) + '" fill="' + qrDraft.fg + '"/>';
      } else if (qrDraft.style === 'rounded') {
        shapes += '<rect x="' + (pad + c * cell + cell * 0.06).toFixed(2) + '" y="' + (offsetY + r * cell + cell * 0.06).toFixed(2) + '" width="' + (cell * 0.88).toFixed(2) + '" height="' + (cell * 0.88).toFixed(2) + '" rx="' + (cell * 0.32).toFixed(2) + '" fill="' + qrDraft.fg + '"/>';
      } else {
        shapes += '<rect x="' + x + '" y="' + y + '" width="' + (cell + 0.4).toFixed(2) + '" height="' + (cell + 0.4).toFixed(2) + '" fill="' + qrDraft.fg + '"/>';
      }
    }
  }
  const caption = escapeHtml(((qrDraft.label || '').trim() || ('@' + (currentProfile.handle || 'creator'))).slice(0, 34));
  const cx = W / 2, cy = offsetY + qrSize / 2;
  let centerBadge = '';
  if (qrDraft.showLogo) {
    const initial = escapeHtml(((currentProfile.name || 'B')[0] || 'B').toUpperCase());
    centerBadge = '<circle cx="' + cx + '" cy="' + cy + '" r="60" fill="' + qrDraft.bg + '" stroke="' + qrDraft.fg + '" stroke-width="4"/>' +
      '<text x="' + cx + '" y="' + (cy + 12) + '" text-anchor="middle" font-family="system-ui,sans-serif" font-size="36" font-weight="800" fill="' + qrDraft.fg + '">' + initial + '</text>';
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '">' +
    '<rect width="' + W + '" height="' + H + '" rx="40" fill="' + qrDraft.bg + '"/>' +
    shapes + centerBadge +
    '<text x="' + cx + '" y="' + (offsetY + qrSize + 58) + '" text-anchor="middle" font-family="system-ui,sans-serif" font-size="26" font-weight="800" fill="' + qrDraft.fg + '">' + caption + '</text>' +
    '<text x="' + cx + '" y="' + (offsetY + qrSize + 92) + '" text-anchor="middle" font-family="system-ui,sans-serif" font-size="18" font-weight="600" fill="' + qrDraft.fg + '" opacity="0.65">beeasy.bio</text>' +
    '</svg>';
}

function renderQrStudio() {
  if (!currentProfile) return;
  qrDraft = getQrConfig(currentProfile);
  const fgEl = document.getElementById('qrFgColor');
  const bgEl = document.getElementById('qrBgColor');
  const logoEl = document.getElementById('qrShowLogo');
  const capEl = document.getElementById('qrCaptionInput');
  if (fgEl) fgEl.value = qrDraft.fg;
  if (bgEl) bgEl.value = qrDraft.bg;
  if (logoEl) logoEl.checked = qrDraft.showLogo;
  if (capEl) capEl.value = qrDraft.label;
  document.querySelectorAll('.qr-style-btn').forEach(function (b) {
    b.classList.toggle('active', b.getAttribute('data-qr-style') === qrDraft.style);
  });
  drawQrCanvas();
  if (window.lucide) window.lucide.createIcons();
}

function getGrowthConfig(profile) {
  const socials = getSocialsObj(profile);
  const g = (socials._growth && typeof socials._growth === 'object') ? socials._growth : {};
  return {
    bannerEnabled: Boolean(g.bannerEnabled),
    bannerEmoji: g.bannerEmoji || '🔥',
    bannerText: g.bannerText || '',
    bannerUrl: g.bannerUrl || '',
    whatsappEnabled: Boolean(g.whatsappEnabled),
    whatsappNumber: g.whatsappNumber || socials.whatsapp || '',
    whatsappMessage: g.whatsappMessage || 'Hi! I found you on Beeasy.bio',
    newsletterEnabled: Boolean(g.newsletterEnabled),
    newsletterTitle: g.newsletterTitle || 'Join my VIP list',
    newsletterSubtitle: g.newsletterSubtitle || 'Get exclusive drops, updates & freebies.',
    contactEnabled: Boolean(g.contactEnabled),
    contactTitle: g.contactTitle || 'Work with me / Say Hi',
    leads: Array.isArray(g.leads) ? g.leads : []
  };
}

function renderGrowthTools() {
  if (!currentProfile) return;
  const g = getGrowthConfig(currentProfile);
  const setChk = function (id, v) { const e = document.getElementById(id); if (e) e.checked = Boolean(v); };
  const setV = function (id, v) { const e = document.getElementById(id); if (e) e.value = v || ''; };
  setChk('grBannerEnabled', g.bannerEnabled);
  setV('grBannerEmoji', g.bannerEmoji);
  setV('grBannerText', g.bannerText);
  setV('grBannerUrl', g.bannerUrl);
  setChk('grWaEnabled', g.whatsappEnabled);
  setV('grWaNumber', g.whatsappNumber);
  setV('grWaMessage', g.whatsappMessage);
  setChk('grNewsEnabled', g.newsletterEnabled);
  setV('grNewsTitle', g.newsletterTitle);
  setV('grNewsSub', g.newsletterSubtitle);
  setChk('grContactEnabled', g.contactEnabled);
  setV('grContactTitle', g.contactTitle);
  renderGrowthLeads(g.leads);
  if (window.lucide) window.lucide.createIcons();
}

function renderGrowthLeads(leads) {
  const listEl = document.getElementById('growthLeadsList');
  const sumEl = document.getElementById('growthLeadsSummary');
  if (!listEl) return;
  const items = Array.isArray(leads) ? leads : [];
  const subs = items.filter(function (x) { return x.type === 'newsletter'; }).length;
  const msgs = items.filter(function (x) { return x.type === 'contact'; }).length;
  if (sumEl) sumEl.textContent = subs + ' subscriber' + (subs === 1 ? '' : 's') + ' • ' + msgs + ' message' + (msgs === 1 ? '' : 's');

  if (!items.length) {
    listEl.innerHTML = '<div class="p-4 rounded-xl border border-white/10 text-xs text-[#94A3B8] text-center">No leads or messages yet. Turn on Newsletter or Contact Form above to start collecting!</div>';
    return;
  }

  listEl.innerHTML = items.map(function (it, idx) {
    const isNews = it.type === 'newsletter';
    const badge = isNews
      ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-violet-500/15 text-violet-500">Newsletter</span>'
      : '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-500/15 text-sky-500">Message</span>';
    const dt = it.created_at ? new Date(it.created_at).toLocaleDateString() : '';
    return '<div class="p-3.5 rounded-xl border border-white/10 bg-[#080B14] flex items-start justify-between gap-3">' +
      '<div class="min-w-0 flex-1 space-y-1">' +
      '<div class="flex flex-wrap items-center gap-2">' + badge +
      '<span class="text-xs font-bold text-white truncate">' + escapeHtml(it.name || it.email || 'Visitor') + '</span>' +
      (it.name && it.email ? '<span class="text-[11px] text-[#94A3B8] truncate">(' + escapeHtml(it.email) + ')</span>' : '') +
      '<span class="text-[10px] text-[#94A3B8]">' + escapeHtml(dt) + '</span>' +
      '</div>' +
      (it.message ? '<p class="text-xs text-[#CBD5E1] leading-relaxed">' + escapeHtml(it.message) + '</p>' : '') +
      '</div>' +
      '<button type="button" data-del-lead="' + idx + '" class="p-1.5 rounded-lg text-[#94A3B8] hover:text-red-400 transition shrink-0" title="Delete"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>' +
      '</div>';
  }).join('');

  listEl.querySelectorAll('[data-del-lead]').forEach(function (btn) {
    btn.addEventListener('click', async function () {
      const idx = parseInt(btn.getAttribute('data-del-lead'), 10);
      const socials = Object.assign({}, getSocialsObj(currentProfile));
      const g = getGrowthConfig(currentProfile);
      g.leads = g.leads.filter(function (_, i) { return i !== idx; });
      socials._growth = g;
      currentProfile.socials = socials;
      await sb.from('profiles').update({ socials: socials, updated_at: new Date().toISOString() }).eq('id', currentUser.id);
      renderGrowthLeads(g.leads);
      if (window.lucide) window.lucide.createIcons();
      showToast('Lead removed');
    });
  });
}

function bindStep1StudioEvents() {
  // QR Studio events
  document.querySelectorAll('.qr-style-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (!qrDraft && currentProfile) qrDraft = getQrConfig(currentProfile);
      if (!qrDraft) return;
      qrDraft.style = btn.getAttribute('data-qr-style') || 'rounded';
      document.querySelectorAll('.qr-style-btn').forEach(function (b) { b.classList.toggle('active', b === btn); });
      drawQrCanvas();
    });
  });
  document.querySelectorAll('.qr-preset-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (!qrDraft && currentProfile) qrDraft = getQrConfig(currentProfile);
      if (!qrDraft) return;
      qrDraft.fg = btn.getAttribute('data-fg') || '#2D2621';
      qrDraft.bg = btn.getAttribute('data-bg') || '#FFFDF8';
      const fgEl = document.getElementById('qrFgColor'), bgEl = document.getElementById('qrBgColor');
      if (fgEl) fgEl.value = qrDraft.fg;
      if (bgEl) bgEl.value = qrDraft.bg;
      drawQrCanvas();
    });
  });
  const fgEl = document.getElementById('qrFgColor');
  if (fgEl) fgEl.addEventListener('input', function () { if (qrDraft) { qrDraft.fg = fgEl.value; drawQrCanvas(); } });
  const bgEl = document.getElementById('qrBgColor');
  if (bgEl) bgEl.addEventListener('input', function () { if (qrDraft) { qrDraft.bg = bgEl.value; drawQrCanvas(); } });
  const logoEl = document.getElementById('qrShowLogo');
  if (logoEl) logoEl.addEventListener('change', function () { if (qrDraft) { qrDraft.showLogo = logoEl.checked; drawQrCanvas(); } });
  const capEl = document.getElementById('qrCaptionInput');
  if (capEl) capEl.addEventListener('input', function () { if (qrDraft) { qrDraft.label = capEl.value; drawQrCanvas(); } });

  const logoUp = document.getElementById('qrCustomLogoInput');
  if (logoUp) {
    logoUp.addEventListener('change', async function () {
      const f = logoUp.files && logoUp.files[0];
      if (!f || !qrDraft) return;
      try {
        const dataUrl = await compressImageFile(f, 200, 0.85);
        qrDraft.customLogo = dataUrl;
        qrDraft.showLogo = true;
        if (logoEl) logoEl.checked = true;
        drawQrCanvas();
        showToast('Custom logo added to QR!');
      } catch (e) { showToast('Could not load logo'); }
      logoUp.value = '';
    });
  }
  const resetLogo = document.getElementById('qrResetLogoBtn');
  if (resetLogo) {
    resetLogo.addEventListener('click', function () {
      if (!qrDraft) return;
      qrDraft.customLogo = '';
      qrDraft.showLogo = true;
      if (logoEl) logoEl.checked = true;
      drawQrCanvas();
      showToast('Using your profile photo');
    });
  }
  const saveQrBtn = document.getElementById('saveQrSettingsBtn');
  if (saveQrBtn) {
    saveQrBtn.addEventListener('click', async function () {
      if (!currentProfile || !qrDraft) return;
      saveQrBtn.disabled = true;
      const socials = Object.assign({}, getSocialsObj(currentProfile), { _qr: qrDraft });
      currentProfile.socials = socials;
      await sb.from('profiles').update({ socials: socials, updated_at: new Date().toISOString() }).eq('id', currentUser.id);
      saveQrBtn.disabled = false;
      showToast('QR style saved!');
    });
  }
  const copyQrBtn = document.getElementById('copyQrLinkBtn');
  if (copyQrBtn) copyQrBtn.addEventListener('click', function () { copyText(getTrackedQrUrl()); });

  const dlPng = document.getElementById('downloadQrPngBtn');
  if (dlPng) {
    dlPng.addEventListener('click', function () {
      const canvas = document.getElementById('qrPreviewCanvas');
      if (!canvas) return;
      const a = document.createElement('a');
      a.download = 'beeasy-qr-' + ((currentProfile && currentProfile.handle) || 'profile') + '.png';
      a.href = canvas.toDataURL('image/png');
      a.click();
      showToast('PNG QR downloaded!');
    });
  }
  const dlSvg = document.getElementById('downloadQrSvgBtn');
  if (dlSvg) {
    dlSvg.addEventListener('click', function () {
      const svgStr = buildQrSvg();
      if (!svgStr) return;
      const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.download = 'beeasy-qr-' + ((currentProfile && currentProfile.handle) || 'profile') + '.svg';
      a.href = url;
      a.click();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      showToast('SVG QR downloaded!');
    });
  }

  // Growth Tools events
  const saveGrBtn = document.getElementById('saveGrowthToolsBtn');
  if (saveGrBtn) {
    saveGrBtn.addEventListener('click', async function () {
      if (!currentProfile) return;
      saveGrBtn.disabled = true;
      const existing = getGrowthConfig(currentProfile);
      const val = function (id) { const e = document.getElementById(id); return e ? e.value.trim() : ''; };
      const chk = function (id) { const e = document.getElementById(id); return Boolean(e && e.checked); };
      const nextGrowth = {
        bannerEnabled: chk('grBannerEnabled'),
        bannerEmoji: val('grBannerEmoji') || '🔥',
        bannerText: val('grBannerText'),
        bannerUrl: val('grBannerUrl'),
        whatsappEnabled: chk('grWaEnabled'),
        whatsappNumber: val('grWaNumber'),
        whatsappMessage: val('grWaMessage') || 'Hi! I found you on Beeasy.bio',
        newsletterEnabled: chk('grNewsEnabled'),
        newsletterTitle: val('grNewsTitle') || 'Join my VIP list',
        newsletterSubtitle: val('grNewsSub') || 'Get exclusive drops, updates & freebies.',
        contactEnabled: chk('grContactEnabled'),
        contactTitle: val('grContactTitle') || 'Work with me / Say Hi',
        leads: existing.leads
      };
      const socials = Object.assign({}, getSocialsObj(currentProfile), { _growth: nextGrowth });
      currentProfile.socials = socials;
      const { error } = await sb.from('profiles').update({ socials: socials, updated_at: new Date().toISOString() }).eq('id', currentUser.id);
      saveGrBtn.disabled = false;
      if (error) return showToast('Save failed: ' + error.message);
      renderLivePreview();
      showToast('Growth Tools saved & live on your bio!');
    });
  }

  const exportCsvBtn = document.getElementById('exportLeadsCsvBtn');
  if (exportCsvBtn) {
    exportCsvBtn.addEventListener('click', function () {
      const g = getGrowthConfig(currentProfile);
      if (!g.leads.length) return showToast('No leads to export yet');
      const rows = [['Type', 'Name', 'Email', 'Message', 'Date']];
      g.leads.forEach(function (it) {
        rows.push([it.type || '', it.name || '', it.email || '', it.message || '', it.created_at || ''].map(function (v) {
          return '"' + String(v).replace(/"/g, '""') + '"';
        }));
      });
      const blob = new Blob([rows.map(function (r) { return r.join(','); }).join('\n')], { type: 'text/csv;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.download = 'beeasy-leads-' + ((currentProfile && currentProfile.handle) || 'creator') + '.csv';
      a.href = url;
      a.click();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      showToast('Leads exported as CSV!');
    });
  }
}

document.addEventListener('DOMContentLoaded', function () {
  if (window.lucide) window.lucide.createIcons();
  bindLoginButtons();
  if (document.getElementById('sec-overview')) {
    initDashboard();
    bindStep1StudioEvents();
  } else if (document.getElementById('publicBioCard')) {
    initPublicBioPage();
  }
});

function openPublicOrderUnlockModal(profile) {
  if (!profile || !profile.id) return;
  const old = document.getElementById('bioOrderUnlockBackdrop');
  if (old) old.remove();

  const pMeta = getProductMetaMap(profile);
  const lockedProds = (Array.isArray(currentPublicProducts) ? currentPublicProducts : []).filter(function (p) {
    return isMetaLocked(pMeta[p.id]);
  });
  const allSelectable = lockedProds.length ? lockedProds : (Array.isArray(currentPublicProducts) ? currentPublicProducts : []);
  const prodOptsHtml = allSelectable.map(function (p) {
    const pr = p.price_inr ? ('₹' + p.price_inr) : (p.price_usd ? ('$' + p.price_usd) : '');
    const t = (pMeta[p.id] || {}).productType || 'digital';
    return '<option value="' + escapeHtml(p.id) + '" data-title="' + escapeHtml(p.title) + '" data-type="' + escapeHtml(t) + '" data-price="' + escapeHtml(pr) + '">' + escapeHtml(p.title) + (pr ? ' (' + escapeHtml(pr) + ')' : '') + '</option>';
  }).join('');

  const backdrop = document.createElement('div');
  backdrop.id = 'bioOrderUnlockBackdrop';
  backdrop.className = 'bio-order-backdrop';
  backdrop.innerHTML =
    '<div class="bio-order-modal space-y-3.5">' +
      '<div class="flex items-center justify-between">' +
        '<h3 class="font-heading text-lg font-extrabold">🛍️ Order &amp; Verified Unlock</h3>' +
        '<button type="button" id="closeUnlockModal" class="w-8 h-8 rounded-full bg-black/5 font-bold cursor-pointer">✕</button>' +
      '</div>' +
      '<div class="grid grid-cols-2 gap-1.5 p-1 rounded-2xl" style="background:#EFE3D2;">' +
        '<button type="button" data-ord-tab="submit" class="store-subtab-btn active justify-center text-[11px] py-2">🧾 I Paid (Get Code)</button>' +
        '<button type="button" data-ord-tab="unlock" class="store-subtab-btn justify-center text-[11px] py-2">🔑 Unlock Download</button>' +
      '</div>' +

      '<!-- TAB 1: Submit Payment Ref (Creates PENDING order, stays strictly locked) -->' +
      '<div data-ord-panel="submit" class="space-y-2.5">' +
        '<p class="text-[11.5px] font-semibold" style="color:#6B5D52;">Already paid via UPI / Razorpay / link? Submit your details &amp; Payment Ref/UTR to get your Order Code. Access unlocks once the creator verifies payment.</p>' +
        '<form id="bioCreateOrderForm" class="space-y-2">' +
          (prodOptsHtml
            ? '<select id="ordProdSelect" required class="bio-ai-inp w-full">' + prodOptsHtml + '</select>'
            : '<input id="ordProdManual" type="text" required placeholder="Product name" class="bio-ai-inp w-full" />') +
          '<input id="ordBuyerName" type="text" required maxlength="80" placeholder="Your full name" class="bio-ai-inp w-full" />' +
          '<input id="ordBuyerEmail" type="email" required maxlength="120" placeholder="Your email (for unlock)" class="bio-ai-inp w-full" />' +
          '<input id="ordPayRef" type="text" required maxlength="100" placeholder="Payment Ref / UPI UTR / Transaction ID" class="bio-ai-inp w-full" />' +
          '<button type="submit" id="ordCreateBtn" class="store-clay-add-btn w-full">Submit Payment Confirmation →</button>' +
        '</form>' +
        '<div id="createOrderResultBox" class="hidden rounded-2xl p-3 text-xs font-semibold border"></div>' +
      '</div>' +

      '<!-- TAB 2: Unlock Verified Order -->' +
      '<div data-ord-panel="unlock" class="hidden space-y-2.5">' +
        '<p class="text-[11.5px] font-semibold" style="color:#6B5D52;">Enter your Order Code and buyer email. Download opens ONLY after payment is confirmed.</p>' +
        '<form id="bioUnlockForm" class="space-y-2">' +
          '<input id="unlockCodeInp" type="text" required placeholder="Order Code (e.g. BEE-A1B2C3)" class="bio-ai-inp w-full" />' +
          '<input id="unlockEmailInp" type="email" required placeholder="Your buyer email" class="bio-ai-inp w-full" />' +
          '<button type="submit" class="store-clay-add-btn w-full">Check Status &amp; Unlock</button>' +
        '</form>' +
        '<div id="unlockResultBox" class="hidden rounded-2xl p-3 text-xs font-semibold border"></div>' +
      '</div>' +
    '</div>';

  document.body.appendChild(backdrop);
  backdrop.addEventListener('click', function (e) { if (e.target === backdrop) backdrop.remove(); });
  backdrop.querySelector('#closeUnlockModal').addEventListener('click', function () { if (backdrop._autoPollTimer) clearInterval(backdrop._autoPollTimer); backdrop.remove(); });

  backdrop.querySelectorAll('[data-ord-tab]').forEach(function (tabBtn) {
    tabBtn.addEventListener('click', function () {
      const target = tabBtn.getAttribute('data-ord-tab');
      backdrop.querySelectorAll('[data-ord-tab]').forEach(function (b) { b.classList.toggle('active', b === tabBtn); });
      backdrop.querySelectorAll('[data-ord-panel]').forEach(function (p) {
        p.classList.toggle('hidden', p.getAttribute('data-ord-panel') !== target);
      });
    });
  });

  // Tab 1 submit: create_store_order RPC
  const createForm = backdrop.querySelector('#bioCreateOrderForm');
  if (createForm) {
    createForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      const box = backdrop.querySelector('#createOrderResultBox');
      const btn = backdrop.querySelector('#ordCreateBtn');
      const sel = backdrop.querySelector('#ordProdSelect');
      let prodId = 'custom', prodTitle = 'Digital Product', prodType = 'digital', amountDisp = '';
      if (sel && sel.options[sel.selectedIndex]) {
        const opt = sel.options[sel.selectedIndex];
        prodId = opt.value || 'custom';
        prodTitle = opt.getAttribute('data-title') || opt.textContent || 'Digital Product';
        prodType = opt.getAttribute('data-type') || 'digital';
        amountDisp = opt.getAttribute('data-price') || '';
      } else {
        const man = backdrop.querySelector('#ordProdManual');
        if (man) prodTitle = man.value.trim() || 'Digital Product';
      }
      const buyerName = backdrop.querySelector('#ordBuyerName').value.trim();
      const buyerEmail = backdrop.querySelector('#ordBuyerEmail').value.trim();
      const payRef = backdrop.querySelector('#ordPayRef').value.trim();

      if (btn) { btn.disabled = true; btn.textContent = 'Submitting...'; }
      box.classList.remove('hidden');
      box.style.background = '#FAF3E8';
      box.style.borderColor = '#E2D1BC';
      box.textContent = 'Recording your payment reference...';

      const { data, error } = await sb.rpc('create_store_order', {
        p_creator_id: profile.id,
        p_product_id: String(prodId),
        p_product_title: prodTitle,
        p_product_type: prodType,
        p_amount_display: amountDisp,
        p_buyer_name: buyerName,
        p_buyer_email: buyerEmail,
        p_payment_ref: payRef
      });

      if (btn) { btn.disabled = false; btn.textContent = 'Submit Payment Confirmation →'; }
      if (error || !data || !data.ok) {
        box.style.background = '#FCE8E6';
        box.style.borderColor = '#E6A7A1';
        box.textContent = (data && data.error) ? data.error : 'Could not submit order. Please ask the creator to enable orders in Supabase.';
        return;
      }
      box.style.background = '#FEF3C7';
      box.style.borderColor = '#FCD34D';
      box.innerHTML = '⏳ <b>Order Submitted (Pending Verification)</b><br>' +
        'Save your Order Code: <b style="font-size:13px;color:#92400E;">' + escapeHtml(data.order_code) + '</b><br>' +
        'Your file stays locked until ' + escapeHtml(profile.name || 'the creator') + ' confirms payment. Then use the <b>Unlock Download</b> tab with this code!';
      const uCode = backdrop.querySelector('#unlockCodeInp');
      const uEmail = backdrop.querySelector('#unlockEmailInp');
      if (uCode) uCode.value = data.order_code;
      if (uEmail) uEmail.value = buyerEmail;
    });
  }

  // Tab 2 submit: unlock_store_order RPC
  backdrop.querySelector('#bioUnlockForm').addEventListener('submit', async function (e) {
    e.preventDefault();
    const resBox = backdrop.querySelector('#unlockResultBox');
    const code = backdrop.querySelector('#unlockCodeInp').value.trim();
    const email = backdrop.querySelector('#unlockEmailInp').value.trim();
    resBox.classList.remove('hidden');
    resBox.style.background = '#FAF3E8';
    resBox.style.borderColor = '#E2D1BC';
    resBox.textContent = 'Checking payment verification...';
    const { data, error } = await sb.rpc('unlock_store_order', {
      p_creator_id: profile.id,
      p_order_code: code,
      p_buyer_email: email
    });
    if (error || !data || !data.ok) {
      resBox.style.background = '#FCE8E6';
      resBox.style.borderColor = '#E6A7A1';
      resBox.textContent = (data && data.error) ? data.error : 'Order verification service is not enabled yet by the creator.';
      return;
    }
    if (data.status === 'paid' && data.delivery_url) {
      resBox.style.background = '#DCFCE7';
      resBox.style.borderColor = '#86EFAC';
      resBox.innerHTML = '✅ <b>Payment Verified!</b><br>' + escapeHtml(data.delivery_note || 'Your download is ready below.') +
        '<br><a href="' + escapeHtml(normalizeUrl(data.delivery_url)) + '" target="_blank" rel="noopener noreferrer" class="inline-block mt-2 px-3 py-1.5 rounded-xl bg-emerald-700 text-white font-bold">Open / Download Now →</a>';
    } else if (data.status === 'pending') {
      resBox.style.background = '#FEF3C7';
      resBox.style.borderColor = '#FCD34D';
      resBox.innerHTML = '⏳ Order <b>' + escapeHtml(data.order_code) + '</b> is waiting for payment verification... <span style="opacity:0.75">(Auto-checking every 4s — will unlock automatically as soon as payment is confirmed!)</span>';
      if (!backdrop._autoPollTimer) {
        let polls = 0;
        backdrop._autoPollTimer = setInterval(async function () {
          polls++;
          if (polls > 30 || !document.body.contains(backdrop)) {
            clearInterval(backdrop._autoPollTimer);
            backdrop._autoPollTimer = null;
            return;
          }
          const chk = await sb.rpc('unlock_store_order', { p_creator_id: profile.id, p_order_code: code, p_buyer_email: email });
          if (chk && chk.data && chk.data.ok && chk.data.status === 'paid' && chk.data.delivery_url) {
            clearInterval(backdrop._autoPollTimer);
            backdrop._autoPollTimer = null;
            resBox.style.background = '#DCFCE7';
            resBox.style.borderColor = '#86EFAC';
            resBox.innerHTML = '✅ <b>Payment Verified Automatically!</b><br>' + escapeHtml(chk.data.delivery_note || 'Your download is ready below.') +
              '<br><a href="' + escapeHtml(normalizeUrl(chk.data.delivery_url)) + '" target="_blank" rel="noopener noreferrer" class="inline-block mt-2 px-3 py-1.5 rounded-xl bg-emerald-700 text-white font-bold">Open / Download Now →</a>';
          }
        }, 4000);
      }
    } else {
      resBox.style.background = '#FEE2E2';
      resBox.style.borderColor = '#FCA5A5';
      resBox.textContent = '🔒 Order ' + data.order_code + ' is ' + data.status + '. Download access is locked.';
    }
  });
}

// Clean Pro v72: 1-Click Coupon Copy & Free Preview Link handler
document.addEventListener('click', function (ev) {
  const cBtn = ev.target && ev.target.closest ? ev.target.closest('[data-copy-coupon]') : null;
  if (cBtn) {
    ev.preventDefault();
    ev.stopPropagation();
    const code = cBtn.getAttribute('data-copy-coupon') || '';
    if (code && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).catch(function () {});
    }
    const orig = cBtn.textContent;
    cBtn.textContent = '✓ Copied ' + code + '!';
    setTimeout(function () { cBtn.textContent = orig; }, 1600);
    if (typeof showToast === 'function') showToast('Coupon ' + code + ' copied!');
    return;
  }
  const pBtn = ev.target && ev.target.closest ? ev.target.closest('[data-open-preview]') : null;
  if (pBtn) {
    ev.preventDefault();
    ev.stopPropagation();
    const u = pBtn.getAttribute('data-open-preview');
    if (u) window.open(u, '_blank', 'noopener,noreferrer');
  }
});




// ============================================================
// v86: FUTURISTIC 1:1 BOOKINGS STUDIO (CREATOR + PUBLIC MODAL)
// ============================================================
function getBookingsConfig(prof) {
  const s = getSocialsObj(prof);
  const cfg = (s && s._bookingsConfig && typeof s._bookingsConfig === 'object') ? s._bookingsConfig : {};
  return { services: Array.isArray(cfg.services) ? cfg.services : [] };
}

function getBookingRequests(prof) {
  const s = getSocialsObj(prof);
  return (s && Array.isArray(s._bookingRequests)) ? s._bookingRequests : [];
}

function bindBookingsStudio() {
  const form = document.getElementById('bkServiceForm');
  if (!form || form.dataset.bound === '1') return;
  form.dataset.bound = '1';

  document.querySelectorAll('[data-bk-tab]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const tab = btn.getAttribute('data-bk-tab') || 'services';
      document.querySelectorAll('[data-bk-tab]').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      const pSrv = document.getElementById('bkPanelServices');
      const pInb = document.getElementById('bkPanelInbox');
      if (pSrv) pSrv.classList.toggle('hidden', tab !== 'services');
      if (pInb) pInb.classList.toggle('hidden', tab !== 'inbox');
    });
  });

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    if (!currentUser || !currentProfile) return;
    const title = (document.getElementById('bkTitleInput')?.value || '').trim();
    if (!title) return;
    const duration = document.getElementById('bkDurationSelect')?.value || '30 min';
    const mode = document.getElementById('bkModeSelect')?.value || 'Google Meet';
    const price = (document.getElementById('bkPriceInput')?.value || '').trim() || 'Free';
    const payUrl = (document.getElementById('bkPayUrlInput')?.value || '').trim();
    const desc = (document.getElementById('bkDescInput')?.value || '').trim();
    const rawSlots = (document.getElementById('bkSlotsInput')?.value || '10:00 AM, 12:00 PM, 4:00 PM, 7:00 PM');
    const slots = rawSlots.split(',').map(function (x) { return x.trim(); }).filter(Boolean).slice(0, 10);

    const btn = document.getElementById('bkSaveServiceBtn');
    if (btn) { btn.disabled = true; btn.textContent = 'Saving...'; }
    try {
      const nextSoc = Object.assign({}, getSocialsObj(currentProfile));
      const cfg = getBookingsConfig(currentProfile);
      const nextServices = cfg.services.concat([{
        id: 'bk_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        title: title,
        duration: duration,
        mode: mode,
        price: price,
        payUrl: payUrl,
        desc: desc,
        slots: slots.length ? slots : ['10:00 AM', '4:00 PM', '7:00 PM'],
        active: true
      }]);
      nextSoc._bookingsConfig = { services: nextServices };
      const { data: upd, error } = await sb.from('profiles').update({ socials: nextSoc }).eq('id', currentUser.id).select().single();
      if (error) throw error;
      if (upd) currentProfile = upd;
      form.reset();
      const slotsEl = document.getElementById('bkSlotsInput');
      if (slotsEl) slotsEl.value = '10:00 AM, 12:00 PM, 4:00 PM, 7:00 PM';
      renderBookingsStudio();
      renderLivePreview();
      showToast('⚡ 1:1 Booking service is now live on your page!');
    } catch (err) {
      showToast('Save error: ' + ((err && err.message) || 'Try again'));
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = '⚡ Publish 1:1 Booking Service'; }
    }
  });
}

function renderBookingsStudio() {
  if (!currentProfile) return;
  const cfg = getBookingsConfig(currentProfile);
  const reqs = getBookingRequests(currentProfile);
  const pendingCount = reqs.filter(function (r) { return (r.status || 'pending') === 'pending'; }).length;

  const sEl = document.getElementById('bkStatServices');
  const tEl = document.getElementById('bkStatTotal');
  const pEl = document.getElementById('bkStatPending');
  const bEl = document.getElementById('bkInboxBadge');
  if (sEl) sEl.textContent = String(cfg.services.filter(function (x) { return x.active !== false; }).length);
  if (tEl) tEl.textContent = String(reqs.length);
  if (pEl) pEl.textContent = String(pendingCount);
  if (bEl) bEl.textContent = String(pendingCount || reqs.length);

  const listEl = document.getElementById('bkServicesList');
  if (listEl) {
    if (!cfg.services.length) {
      listEl.innerHTML = '<div class="bk-empty-box">No 1:1 services yet. Add your first Free or Paid call on the left — a sleek <b>Book</b> tab will appear automatically on your live Beeasy.bio!</div>';
    } else {
      listEl.innerHTML = cfg.services.map(function (srv) {
        const isActive = srv.active !== false;
        return (
          '<div class="bk-service-item' + (isActive ? '' : ' is-paused') + '">' +
            '<div class="flex items-start justify-between gap-2">' +
              '<div class="min-w-0">' +
                '<div class="flex items-center gap-2 flex-wrap">' +
                  '<span class="bk-srv-title">' + escapeHtml(srv.title) + '</span>' +
                  '<span class="bk-srv-price">' + escapeHtml(srv.price || 'Free') + '</span>' +
                '</div>' +
                '<p class="bk-srv-meta">⏱ ' + escapeHtml(srv.duration || '30 min') + ' · ' + escapeHtml(srv.mode || 'Google Meet') + ' · ' + escapeHtml((srv.slots || []).join(', ')) + '</p>' +
              '</div>' +
              '<div class="flex items-center gap-1.5 shrink-0">' +
                '<button type="button" class="bk-mini-btn" data-bk-toggle="' + escapeHtml(srv.id) + '">' + (isActive ? 'Pause' : 'Enable') + '</button>' +
                '<button type="button" class="bk-mini-btn is-danger" data-bk-del="' + escapeHtml(srv.id) + '">Delete</button>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      }).join('');

      listEl.querySelectorAll('[data-bk-toggle]').forEach(function (btn) {
        btn.addEventListener('click', function () { toggleBookingService(btn.getAttribute('data-bk-toggle')); });
      });
      listEl.querySelectorAll('[data-bk-del]').forEach(function (btn) {
        btn.addEventListener('click', function () { deleteBookingService(btn.getAttribute('data-bk-del')); });
      });
    }
  }

  const inboxEl = document.getElementById('bkInboxList');
  if (inboxEl) {
    if (!reqs.length) {
      inboxEl.innerHTML = '<div class="bk-empty-box">No booking requests yet. Share your Beeasy.bio link and incoming 1:1 bookings will show up right here!</div>';
    } else {
      inboxEl.innerHTML = reqs.slice().reverse().map(function (r) {
        const st = r.status || 'pending';
        const contact = String(r.contact || '').trim();
        const isPhone = /^\+?\d[\d\s-]{7,}$/.test(contact);
        const cleanDigits = contact.replace(/[^\d]/g, '');
        const waMsg = encodeURIComponent('Hi ' + (r.visitorName || '') + '! Your 1:1 booking for "' + (r.serviceTitle || 'Session') + '" on ' + (r.date || '') + ' at ' + (r.slot || '') + ' is CONFIRMED! Looking forward to speaking with you.');
        const replyLink = isPhone
          ? '<a class="bk-reply-btn is-wa" href="https://wa.me/' + cleanDigits + '?text=' + waMsg + '" target="_blank" rel="noopener">💬 WhatsApp Confirm</a>'
          : (contact.includes('@') ? '<a class="bk-reply-btn is-mail" href="mailto:' + encodeURIComponent(contact) + '?subject=' + encodeURIComponent('Booking Confirmed: ' + (r.serviceTitle || '1:1 Session')) + '&body=' + waMsg + '">✉️ Email Confirm</a>' : '');
        return (
          '<div class="bk-req-card">' +
            '<div class="flex items-start justify-between gap-3 flex-wrap">' +
              '<div class="min-w-0">' +
                '<div class="flex items-center gap-2 flex-wrap">' +
                  '<span class="bk-req-name">' + escapeHtml(r.visitorName || 'Guest') + '</span>' +
                  '<span class="bk-req-status is-' + escapeHtml(st) + '">' + escapeHtml(st.toUpperCase()) + '</span>' +
                '</div>' +
                '<p class="bk-req-meta">📅 <b>' + escapeHtml(r.serviceTitle || '1:1 Session') + '</b> · ' + escapeHtml(r.date || '') + ' at ' + escapeHtml(r.slot || '') + '</p>' +
                '<p class="bk-req-contact">📬 ' + escapeHtml(contact || 'No contact') + (r.note ? ' · “' + escapeHtml(r.note) + '”' : '') + '</p>' +
              '</div>' +
              '<div class="flex items-center gap-1.5 flex-wrap">' +
                replyLink +
                (st !== 'confirmed' ? '<button type="button" class="bk-mini-btn is-confirm" data-bk-status="' + escapeHtml(r.id) + '" data-next-st="confirmed">✓ Confirm</button>' : '') +
                (st !== 'done' ? '<button type="button" class="bk-mini-btn" data-bk-status="' + escapeHtml(r.id) + '" data-next-st="done">Mark Done</button>' : '') +
                '<button type="button" class="bk-mini-btn is-danger" data-bk-rmreq="' + escapeHtml(r.id) + '">×</button>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      }).join('');

      inboxEl.querySelectorAll('[data-bk-status]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          updateBookingReqStatus(btn.getAttribute('data-bk-status'), btn.getAttribute('data-next-st'));
        });
      });
      inboxEl.querySelectorAll('[data-bk-rmreq]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          deleteBookingReq(btn.getAttribute('data-bk-rmreq'));
        });
      });
    }
  }
}

async function toggleBookingService(srvId) {
  if (!currentUser || !currentProfile) return;
  const nextSoc = Object.assign({}, getSocialsObj(currentProfile));
  const cfg = getBookingsConfig(currentProfile);
  nextSoc._bookingsConfig = {
    services: cfg.services.map(function (s) { return s.id === srvId ? Object.assign({}, s, { active: s.active === false }) : s; })
  };
  const { data: upd } = await sb.from('profiles').update({ socials: nextSoc }).eq('id', currentUser.id).select().single();
  if (upd) currentProfile = upd;
  renderBookingsStudio();
  renderLivePreview();
}

async function deleteBookingService(srvId) {
  if (!currentUser || !currentProfile) return;
  const nextSoc = Object.assign({}, getSocialsObj(currentProfile));
  const cfg = getBookingsConfig(currentProfile);
  nextSoc._bookingsConfig = { services: cfg.services.filter(function (s) { return s.id !== srvId; }) };
  const { data: upd } = await sb.from('profiles').update({ socials: nextSoc }).eq('id', currentUser.id).select().single();
  if (upd) currentProfile = upd;
  renderBookingsStudio();
  renderLivePreview();
  showToast('Service removed.');
}

async function updateBookingReqStatus(reqId, nextStatus) {
  if (!currentUser || !currentProfile) return;
  const nextSoc = Object.assign({}, getSocialsObj(currentProfile));
  const reqs = getBookingRequests(currentProfile);
  nextSoc._bookingRequests = reqs.map(function (r) { return r.id === reqId ? Object.assign({}, r, { status: nextStatus }) : r; });
  const { data: upd } = await sb.from('profiles').update({ socials: nextSoc }).eq('id', currentUser.id).select().single();
  if (upd) currentProfile = upd;
  renderBookingsStudio();
  showToast('Booking marked as ' + nextStatus + '!');
}

async function deleteBookingReq(reqId) {
  if (!currentUser || !currentProfile) return;
  const nextSoc = Object.assign({}, getSocialsObj(currentProfile));
  const reqs = getBookingRequests(currentProfile);
  nextSoc._bookingRequests = reqs.filter(function (r) { return r.id !== reqId; });
  const { data: upd } = await sb.from('profiles').update({ socials: nextSoc }).eq('id', currentUser.id).select().single();
  if (upd) currentProfile = upd;
  renderBookingsStudio();
}

// Public Profile 1:1 Booking Modal (bio.html)
function bindPublicBookingButtons(rootEl, profile) {
  if (!rootEl || !profile) return;
  const cfg = getBookingsConfig(profile);
  rootEl.querySelectorAll('[data-open-booking]').forEach(function (btn) {
    if (btn.dataset.bkBound === '1') return;
    btn.dataset.bkBound = '1';
    btn.addEventListener('click', function () {
      const id = btn.getAttribute('data-open-booking');
      const srv = cfg.services.find(function (s) { return s.id === id; });
      if (srv) openPublicBookingModal(profile, srv);
    });
  });
}

function openPublicBookingModal(profile, srv) {
  const existing = document.getElementById('bePublicBookingModal');
  if (existing) existing.remove();

  const slots = (Array.isArray(srv.slots) && srv.slots.length) ? srv.slots : ['10:00 AM', '12:00 PM', '4:00 PM', '7:00 PM'];
  let chosenSlot = slots[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);

  const overlay = document.createElement('div');
  overlay.id = 'bePublicBookingModal';
  overlay.className = 'bk-modal-overlay';
  overlay.innerHTML =
    '<div class="bk-modal-card" role="dialog" aria-modal="true">' +
      '<button type="button" class="bk-modal-close" id="bkModalCloseBtn">&times;</button>' +
      '<div class="bk-modal-badge">⚡ 1:1 BOOKING · ' + escapeHtml(srv.duration || '30 min') + ' · ' + escapeHtml(srv.price || 'Free') + '</div>' +
      '<h3 class="bk-modal-title">' + escapeHtml(srv.title || '1:1 Session') + '</h3>' +
      '<p class="bk-modal-sub">With ' + escapeHtml(profile.name || '@' + profile.handle) + ' via ' + escapeHtml(srv.mode || 'Google Meet') + '</p>' +
      '<form id="bkPublicSubmitForm" class="space-y-3 text-left">' +
        '<div><label class="bk-m-label">Pick Date</label><input id="bkPubDate" type="date" required value="' + tomorrow + '" min="' + new Date().toISOString().slice(0, 10) + '" class="bk-m-input" /></div>' +
        '<div><label class="bk-m-label">Pick Time Slot</label><div class="bk-m-slots">' +
          slots.map(function (sl, i) { return '<button type="button" class="bk-m-slot-pill' + (i === 0 ? ' is-selected' : '') + '" data-slot-val="' + escapeHtml(sl) + '">' + escapeHtml(sl) + '</button>'; }).join('') +
        '</div></div>' +
        '<div><label class="bk-m-label">Your Name</label><input id="bkPubName" type="text" required maxlength="60" class="bk-m-input" placeholder="Your full name" /></div>' +
        '<div><label class="bk-m-label">Email or WhatsApp Number</label><input id="bkPubContact" type="text" required maxlength="80" class="bk-m-input" placeholder="you@email.com or +91 98..." /></div>' +
        '<div><label class="bk-m-label">Topic / Note (Optional)</label><input id="bkPubNote" type="text" maxlength="120" class="bk-m-input" placeholder="What would you like to discuss?" /></div>' +
        '<button type="submit" id="bkPubSubmitBtn" class="bk-cyber-btn w-full">' +
          (srv.payUrl ? '⚡ Reserve Slot &amp; Pay (' + escapeHtml(srv.price || '') + ') →' : '⚡ Confirm Free 1:1 Booking →') +
        '</button>' +
      '</form>' +
    '</div>';

  document.body.appendChild(overlay);
  requestAnimationFrame(function () { overlay.classList.add('is-open'); });
  function closeM() { overlay.classList.remove('is-open'); setTimeout(function () { overlay.remove(); }, 180); }
  overlay.addEventListener('click', function (ev) { if (ev.target === overlay) closeM(); });
  document.getElementById('bkModalCloseBtn')?.addEventListener('click', closeM);

  overlay.querySelectorAll('[data-slot-val]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      chosenSlot = btn.getAttribute('data-slot-val') || slots[0];
      overlay.querySelectorAll('[data-slot-val]').forEach(function (b) { b.classList.toggle('is-selected', b === btn); });
    });
  });

  document.getElementById('bkPublicSubmitForm')?.addEventListener('submit', async function (e) {
    e.preventDefault();
    const sBtn = document.getElementById('bkPubSubmitBtn');
    const vName = (document.getElementById('bkPubName')?.value || '').trim();
    const vContact = (document.getElementById('bkPubContact')?.value || '').trim();
    const vDate = document.getElementById('bkPubDate')?.value || tomorrow;
    const vNote = (document.getElementById('bkPubNote')?.value || '').trim();
    if (!vName || !vContact) return;
    if (sBtn) { sBtn.disabled = true; sBtn.textContent = 'Reserving slot...'; }

    try {
      const nextSoc = Object.assign({}, getSocialsObj(profile));
      const existingReqs = Array.isArray(nextSoc._bookingRequests) ? nextSoc._bookingRequests.slice(-49) : [];
      existingReqs.push({
        id: 'req_' + Date.now().toString(36),
        serviceId: srv.id,
        serviceTitle: srv.title || '1:1 Session',
        price: srv.price || 'Free',
        date: vDate,
        slot: chosenSlot,
        visitorName: vName,
        contact: vContact,
        note: vNote,
        status: 'pending',
        createdAt: new Date().toISOString()
      });
      nextSoc._bookingRequests = existingReqs;
      profile.socials = nextSoc;
      await sb.rpc('record_bio_event', { p_profile_id: profile.id, p_inc_views: 0, p_socials: nextSoc });

      showToast('🎉 Slot requested for ' + vDate + ' at ' + chosenSlot + '!');
      closeM();
      if (srv.payUrl && /^https?:\/\//i.test(srv.payUrl)) {
        window.open(srv.payUrl, '_blank', 'noopener');
      }
    } catch (err) {
      showToast('Could not submit booking — please try again.');
      if (sBtn) { sBtn.disabled = false; sBtn.textContent = '⚡ Confirm 1:1 Booking →'; }
    }
  });
}


// ============================================================
// v87: PREMIUM CREATOR COMMAND CENTER ENGINE (100% REAL DATA)
// ============================================================
let ccPeriod = '7d';
let ccActFilter = 'all';
let ccOrdersCache = [];
let ccOrdersLoaded = false;

function bindCommandCenter() {
  if (document.body.dataset.ccBound === '1') return;
  document.body.dataset.ccBound = '1';

  // Period filter pills
  document.querySelectorAll('[data-cc-period]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      ccPeriod = btn.getAttribute('data-cc-period') || '7d';
      document.querySelectorAll('[data-cc-period]').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      renderCommandCenter();
    });
  });

  // Activity filter pills
  document.querySelectorAll('[data-act-filter]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      ccActFilter = btn.getAttribute('data-act-filter') || 'all';
      document.querySelectorAll('[data-act-filter]').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      renderCcActivityTimeline();
    });
  });

  // Refresh AI Daily Briefing
  const refBtn = document.getElementById('ccRefreshBriefingBtn');
  if (refBtn) {
    refBtn.addEventListener('click', function () {
      renderCcDailyBriefing(true);
    });
  }

  // Edit Goals toggle & save
  const editGoalsBtn = document.getElementById('ccEditGoalsBtn');
  const goalsForm = document.getElementById('ccGoalsEditForm');
  if (editGoalsBtn && goalsForm) {
    editGoalsBtn.addEventListener('click', function () {
      goalsForm.classList.toggle('hidden');
    });
    goalsForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      if (!currentUser || !currentProfile) return;
      const gViews = Math.max(10, Number(document.getElementById('ccGoalViewsInp')?.value) || 500);
      const gClicks = Math.max(5, Number(document.getElementById('ccGoalClicksInp')?.value) || 100);
      const gOrders = Math.max(1, Number(document.getElementById('ccGoalOrdersInp')?.value) || 10);
      try {
        const nextSoc = Object.assign({}, getSocialsObj(currentProfile), {
          _goals: { views: gViews, clicks: gClicks, orders: gOrders }
        });
        const { data: upd, error } = await sb.from('profiles').update({ socials: nextSoc }).eq('id', currentUser.id).select().single();
        if (error) throw error;
        if (upd) currentProfile = upd;
        goalsForm.classList.add('hidden');
        renderCommandCenter();
        showToast('🎯 Monthly goals saved!');
      } catch (err) {
        showToast('Could not save goals — try again.');
      }
    });
  }

  // Compact / Comfortable Density Toggle
  const densBtn = document.getElementById('toggleDensityBtn');
  try {
    const savedDens = localStorage.getItem('be_cc_density');
    if (savedDens === 'compact') document.body.classList.add('cc-compact');
  } catch (e) {}
  if (densBtn) {
    densBtn.addEventListener('click', function () {
      const isComp = document.body.classList.toggle('cc-compact');
      try { localStorage.setItem('be_cc_density', isComp ? 'compact' : 'comfortable'); } catch (e) {}
      showToast(isComp ? 'Compact layout enabled' : 'Comfortable layout enabled');
    });
  }

  // Notification Center Dropdown
  const notifBtn = document.getElementById('notifBtn');
  const notifDrop = document.getElementById('notifDropdown');
  if (notifBtn && notifDrop) {
    notifBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      notifDrop.classList.toggle('hidden');
      renderCcNotifications();
    });
    document.addEventListener('click', function (e) {
      if (!notifDrop.contains(e.target) && e.target !== notifBtn) notifDrop.classList.add('hidden');
    });
  }
  const markAllBtn = document.getElementById('notifMarkAllBtn');
  if (markAllBtn) {
    markAllBtn.addEventListener('click', function () {
      try { localStorage.setItem('be_notif_seen_ts', String(Date.now())); } catch (e) {}
      renderCcNotifications();
      showToast('All notifications marked as read');
    });
  }

  // Global Search & Ctrl+K / Cmd+K Command Palette
  const openCmdBtn = document.getElementById('openCmdPaletteBtn');
  const cmdModal = document.getElementById('cmdPaletteModal');
  const cmdInput = document.getElementById('cmdPaletteInput');
  const cmdClose = document.getElementById('cmdPaletteCloseBtn');

  function openCmdPalette() {
    if (!cmdModal) return;
    cmdModal.classList.remove('hidden');
    if (cmdInput) { cmdInput.value = ''; setTimeout(function () { cmdInput.focus(); }, 40); }
    renderCmdPaletteResults('');
  }
  function closeCmdPalette() {
    if (cmdModal) cmdModal.classList.add('hidden');
  }
  if (openCmdBtn) openCmdBtn.addEventListener('click', openCmdPalette);
  if (cmdClose) cmdClose.addEventListener('click', closeCmdPalette);
  if (cmdModal) cmdModal.addEventListener('click', function (e) { if (e.target === cmdModal) closeCmdPalette(); });
  if (cmdInput) cmdInput.addEventListener('input', function () { renderCmdPaletteResults(cmdInput.value); });

  document.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdModal && !cmdModal.classList.contains('hidden')) closeCmdPalette();
      else openCmdPalette();
    } else if (e.key === 'Escape' && cmdModal && !cmdModal.classList.contains('hidden')) {
      closeCmdPalette();
    }
  });

  // Load real store_orders once for Command Center revenue & activity
  loadCcRealOrders().then(function () {
    renderCommandCenter();
    renderCcNotifications();
  });
}

async function loadCcRealOrders() {
  if (!currentUser) return [];
  try {
    const { data, error } = await sb.from('store_orders').select('*').eq('creator_id', currentUser.id).order('created_at', { ascending: false }).limit(60);
    if (!error && Array.isArray(data)) {
      ccOrdersCache = data;
      ccOrdersLoaded = true;
    }
  } catch (e) {}
  return ccOrdersCache;
}

function getCcGoals() {
  const s = getSocialsObj(currentProfile);
  const g = (s && s._goals && typeof s._goals === 'object') ? s._goals : {};
  return {
    views: Math.max(10, Number(g.views) || 500),
    clicks: Math.max(5, Number(g.clicks) || 100),
    orders: Math.max(1, Number(g.orders) || 10)
  };
}

function renderCommandCenter() {
  if (!currentProfile) return;
  const soc = getSocialsObj(currentProfile);
  const ana = (soc && soc._analytics && typeof soc._analytics === 'object') ? soc._analytics : {};
  const daily = (ana && ana.daily && typeof ana.daily === 'object') ? ana.daily : {};

  // Compute real period stats
  const daysLimit = ccPeriod === '7d' ? 7 : (ccPeriod === '30d' ? 30 : 9999);
  const today = new Date();
  const cutoffTs = daysLimit < 9999 ? (Date.now() - daysLimit * 86400000) : 0;

  let periodViews = 0;
  let periodClicks = 0;
  if (ccPeriod === 'all') {
    periodViews = Math.max(Number(currentProfile.views) || 0, Number(ana.totalViews) || 0);
    periodClicks = Math.max(
      (currentLinks || []).reduce(function (acc, l) { return acc + (Number(l.clicks) || 0); }, 0),
      Number(ana.totalLinkClicks) || 0
    );
  } else {
    Object.keys(daily).forEach(function (dk) {
      const dt = new Date(dk + 'T00:00:00');
      if (!isNaN(dt.getTime()) && dt.getTime() >= cutoffTs) {
        periodViews += Number(daily[dk]?.views) || 0;
        periodClicks += Number(daily[dk]?.clicks) || 0;
      }
    });
  }

  const ctr = periodViews > 0 ? ((periodClicks / periodViews) * 100).toFixed(1) + '%' : '0%';
  const shopClicks = Number(ana.totalShopClicks) || 0;
  const filteredOrders = (ccOrdersCache || []).filter(function (o) {
    if (ccPeriod === 'all') return true;
    const t = o.created_at ? new Date(o.created_at).getTime() : 0;
    return t >= cutoffTs;
  });
  const paidOrders = filteredOrders.filter(function (o) {
    return ['paid', 'completed', 'unlocked'].includes(String(o.status || '').toLowerCase());
  });
  let totalInr = 0;
  let totalUsd = 0;
  paidOrders.forEach(function (o) {
    const amt = Number(o.amount || o.price || 0) || 0;
    const cur = String(o.currency || 'INR').toUpperCase();
    if (cur === 'USD') totalUsd += amt;
    else totalInr += amt;
  });
  const revText = totalUsd > 0 && totalInr > 0
    ? ('₹' + totalInr.toLocaleString() + ' + $' + totalUsd.toLocaleString())
    : (totalUsd > 0 ? ('$' + totalUsd.toLocaleString()) : ('₹' + totalInr.toLocaleString()));

  const setT = function (id, val) { const el = document.getElementById(id); if (el) el.textContent = val; };
  setT('ccStatCtr', ctr);
  setT('ccStatCtrSub', periodViews > 0 ? (periodClicks + ' clicks / ' + periodViews + ' views') : 'Awaiting first visits');
  setT('ccStatShopClicks', String(shopClicks));
  setT('ccStatOrders', String(filteredOrders.length));
  setT('ccStatOrdersSub', paidOrders.length + ' paid · ' + Math.max(0, filteredOrders.length - paidOrders.length) + ' pending');
  setT('ccStatRevenue', revText);
  setT('ccSparkRangeLbl', ccPeriod === '7d' ? 'Last 7 days' : (ccPeriod === '30d' ? 'Last 30 days' : 'Last 14 active days'));

  // Render real sparkline bars
  const sparkEl = document.getElementById('ccSparkBars');
  if (sparkEl) {
    const numBars = ccPeriod === '30d' ? 14 : 7;
    const barPoints = [];
    for (let i = numBars - 1; i >= 0; i--) {
      const d = new Date(today.getTime() - i * 86400000);
      const dk = d.toISOString().slice(0, 10);
      const v = Number(daily[dk]?.views) || 0;
      const c = Number(daily[dk]?.clicks) || 0;
      barPoints.push({ label: d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }), views: v, clicks: c, total: v + c });
    }
    const maxVal = Math.max(1, Math.max.apply(null, barPoints.map(function (b) { return b.total; })));
    sparkEl.innerHTML = barPoints.map(function (bp) {
      const hPct = Math.max(10, Math.round((bp.total / maxVal) * 100));
      return (
        '<div class="cc-spark-col" title="' + escapeHtml(bp.label + ': ' + bp.views + ' views, ' + bp.clicks + ' clicks') + '">' +
          '<div class="cc-spark-track"><div class="cc-spark-fill" style="height:' + hPct + '%"></div></div>' +
          '<span class="cc-spark-lbl">' + escapeHtml(bp.label.split(' ')[1] || bp.label) + '</span>' +
        '</div>'
      );
    }).join('');
  }

  // Render Growth Score (0-100) + Smart Recommendations
  const activeLinksCnt = (currentLinks || []).filter(function (l) { return l.active !== false; }).length;
  const totalProdsCnt = (currentProducts || []).length;
  const activeBkCnt = (typeof getBookingsConfig === 'function' ? getBookingsConfig(currentProfile).services.filter(function (s) { return s.active !== false; }).length : 0);
  const socialCount = ['instagram', 'youtube', 'tiktok', 'whatsapp', 'snapchat'].filter(function (k) { return Boolean(soc[k]); }).length;
  const allViews = Math.max(Number(currentProfile.views) || 0, Number(ana.totalViews) || 0);

  const pProfile = (currentProfile.name ? 8 : 0) + (currentProfile.bio ? 9 : 0) + (currentProfile.avatar_url ? 8 : 0);
  const pLinks = Math.min(20, activeLinksCnt * 7);
  const pMonetize = Math.min(25, (totalProdsCnt > 0 ? 15 : 0) + (activeBkCnt > 0 ? 10 : 0));
  const pSocials = Math.min(15, socialCount * 5);
  const pEngage = Math.min(15, (allViews > 0 ? 8 : 0) + (periodClicks > 0 ? 7 : 0));
  const growthScore = Math.min(100, pProfile + pLinks + pMonetize + pSocials + pEngage);

  setT('ccGrowthScoreNum', String(growthScore));
  const bkEl = document.getElementById('ccGrowthBreakdown');
  if (bkEl) {
    const pillars = [
      { lbl: 'Profile Identity', pts: pProfile, max: 25 },
      { lbl: 'Active Links', pts: pLinks, max: 20 },
      { lbl: 'Monetization (Shop/Drops/1:1)', pts: pMonetize, max: 25 },
      { lbl: 'Socials & Engagement', pts: pSocials + pEngage, max: 30 }
    ];
    bkEl.innerHTML = pillars.map(function (pl) {
      const pct = Math.round((pl.pts / pl.max) * 100);
      return (
        '<div>' +
          '<div class="flex justify-between text-[11px] font-bold mb-1" style="color:#2D2118;"><span>' + pl.lbl + '</span><span>' + pl.pts + '/' + pl.max + '</span></div>' +
          '<div class="cc-mini-bar"><div class="cc-mini-bar-fill" style="width:' + pct + '%"></div></div>' +
        '</div>'
      );
    }).join('');
  }

  const recsEl = document.getElementById('ccSmartRecs');
  if (recsEl) {
    const recs = [];
    if (!currentProfile.bio) recs.push({ lbl: '✏️ Write Bio', sec: 'profile' });
    if (!currentProfile.avatar_url) recs.push({ lbl: '📸 Add Photo', sec: 'profile' });
    if (activeLinksCnt === 0) recs.push({ lbl: '🔗 Add First Link', sec: 'links' });
    if (totalProdsCnt === 0) recs.push({ lbl: '💎 Launch Digital Drop', sec: 'drops' });
    if (activeBkCnt === 0) recs.push({ lbl: '📅 Add 1:1 Call', sec: 'bookings' });
    if (socialCount === 0) recs.push({ lbl: '🌐 Connect Socials', sec: 'profile' });
    if (!recs.length) recs.push({ lbl: '🚀 Share QR Code', sec: 'qr' }, { lbl: '📊 Check Analytics', sec: 'analytics' });
    recsEl.innerHTML = recs.slice(0, 4).map(function (r) {
      return '<button type="button" class="cc-rec-chip" data-go-section="' + r.sec + '">' + r.lbl + ' →</button>';
    }).join('');
    recsEl.querySelectorAll('[data-go-section]').forEach(function (b) {
      b.addEventListener('click', function () { switchSection(b.getAttribute('data-go-section')); });
    });
  }

  // Render Goals & Badges
  const goals = getCcGoals();
  const gvInp = document.getElementById('ccGoalViewsInp');
  const gcInp = document.getElementById('ccGoalClicksInp');
  const goInp = document.getElementById('ccGoalOrdersInp');
  if (gvInp && document.activeElement !== gvInp) gvInp.value = goals.views;
  if (gcInp && document.activeElement !== gcInp) gcInp.value = goals.clicks;
  if (goInp && document.activeElement !== goInp) goInp.value = goals.orders;

  const totalAllClicks = (currentLinks || []).reduce(function (a, l) { return a + (Number(l.clicks) || 0); }, 0);
  const totalAllOrders = (ccOrdersCache || []).length;
  const goalsBarsEl = document.getElementById('ccGoalsBars');
  if (goalsBarsEl) {
    const gItems = [
      { lbl: 'Profile Views', cur: allViews, target: goals.views },
      { lbl: 'Link Clicks', cur: totalAllClicks, target: goals.clicks },
      { lbl: 'Digital Drop Orders', cur: totalAllOrders, target: goals.orders }
    ];
    goalsBarsEl.innerHTML = gItems.map(function (g) {
      const pct = Math.min(100, Math.round((g.cur / Math.max(1, g.target)) * 100));
      return (
        '<div>' +
          '<div class="flex justify-between text-xs font-bold mb-1" style="color:#2D2118;"><span>' + g.lbl + '</span><span>' + g.cur + ' / ' + g.target + ' (' + pct + '%)</span></div>' +
          '<div class="cc-mini-bar is-peach"><div class="cc-mini-bar-fill is-peach" style="width:' + pct + '%"></div></div>' +
        '</div>'
      );
    }).join('');
  }

  const badgesEl = document.getElementById('ccBadgesRow');
  if (badgesEl) {
    const badges = [
      { ok: activeLinksCnt > 0, txt: '🔗 First Link Live' },
      { ok: totalProdsCnt > 0, txt: '💎 Creator Store Active' },
      { ok: activeBkCnt > 0, txt: '📅 1:1 Bookings Live' },
      { ok: allViews >= 10, txt: '🔥 10+ Real Views' },
      { ok: totalAllOrders > 0, txt: '🏆 First Sale' }
    ];
    badgesEl.innerHTML = badges.map(function (b) {
      return '<span class="cc-badge-chip' + (b.ok ? ' is-earned' : '') + '">' + b.txt + '</span>';
    }).join('');
  }

  renderCcDailyBriefing(false);
  renderCcActivityTimeline();
  renderCcNotifications();
}

function renderCcDailyBriefing(withToast) {
  const el = document.getElementById('ccBriefingList');
  if (!el || !currentProfile) return;
  const sortedLinks = (currentLinks || []).slice().sort(function (a, b) { return (Number(b.clicks) || 0) - (Number(a.clicks) || 0); });
  const topLink = sortedLinks[0];
  const topProd = (currentProducts || [])[0];
  const reqs = typeof getBookingRequests === 'function' ? getBookingRequests(currentProfile) : [];
  const pendingBk = reqs.filter(function (r) { return (r.status || 'pending') === 'pending'; }).length;
  const views = Number(currentProfile.views) || 0;

  const insights = [];
  insights.push({
    icon: '📈',
    title: views > 0 ? ('Your hub has ' + views + ' total profile views') : 'Your page is live & ready for its first visitors',
    sub: views > 0 ? 'Keep sharing your /@' + (currentProfile.handle || 'creator') + ' link on Stories & bios.' : 'Copy your short link above and paste it in your Instagram & YouTube bio.'
  });
  if (topLink) {
    insights.push({
      icon: '🔗',
      title: 'Top Link: ' + topLink.title,
      sub: (Number(topLink.clicks) || 0) + ' total clicks recorded so far.'
    });
  } else {
    insights.push({ icon: '➕', title: 'No active links yet', sub: 'Add your YouTube, Instagram, or portfolio link to start capturing clicks.' });
  }
  if (pendingBk > 0) {
    insights.push({ icon: '📅', title: pendingBk + ' pending 1:1 booking request' + (pendingBk === 1 ? '' : 's'), sub: 'Open 1:1 Bookings Inbox to confirm with 1 tap.' });
  } else if (topProd) {
    insights.push({ icon: '💎', title: 'Featured Item: ' + topProd.title, sub: 'Highlight this in your bio or Reels to drive direct conversions.' });
  } else {
    insights.push({ icon: '💡', title: 'Next Revenue Step: Add a Digital Drop or 1:1 Call', sub: 'Turn profile visitors into paying customers with zero commission.' });
  }

  el.innerHTML = insights.map(function (ins) {
    return (
      '<div class="cc-brief-row">' +
        '<span class="cc-brief-icon">' + ins.icon + '</span>' +
        '<div class="min-w-0">' +
          '<p class="text-xs font-extrabold" style="color:#2D2118;">' + escapeHtml(ins.title) + '</p>' +
          '<p class="text-[11px] font-medium mt-0.5" style="color:#5B4B6B;">' + escapeHtml(ins.sub) + '</p>' +
        '</div>' +
      '</div>'
    );
  }).join('');
  if (withToast) showToast('🤖 Daily Briefing refreshed from live data!');
}

function renderCcActivityTimeline() {
  const el = document.getElementById('ccActivityTimeline');
  if (!el || !currentProfile) return;
  const events = [];

  (ccOrdersCache || []).slice(0, 12).forEach(function (o) {
    events.push({
      type: 'orders',
      icon: '💎',
      title: 'Digital Drop Order · ' + (o.product_title || 'Product'),
      meta: (o.status || 'pending').toUpperCase() + (o.amount ? (' · ' + (o.currency === 'USD' ? '$' : '₹') + o.amount) : ''),
      ts: o.created_at ? new Date(o.created_at).getTime() : 0
    });
  });

  const reqs = typeof getBookingRequests === 'function' ? getBookingRequests(currentProfile) : [];
  reqs.slice(-12).forEach(function (r) {
    events.push({
      type: 'bookings',
      icon: '📅',
      title: '1:1 Booking: ' + (r.serviceTitle || 'Session'),
      meta: (r.date || '') + ' · ' + (r.slot || '') + ' (' + (r.status || 'pending') + ')',
      ts: r.createdAt ? new Date(r.createdAt).getTime() : 0
    });
  });

  const filtered = events
    .filter(function (ev) { return ccActFilter === 'all' || ev.type === ccActFilter; })
    .sort(function (a, b) { return b.ts - a.ts; })
    .slice(0, 10);

  if (!filtered.length) {
    el.innerHTML = '<div class="cc-empty-mini">No recorded orders or bookings in this filter yet. Real events will appear here automatically!</div>';
    return;
  }

  el.innerHTML = filtered.map(function (ev) {
    const when = ev.ts ? new Date(ev.ts).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : 'Recent';
    return (
      '<div class="cc-act-row">' +
        '<span class="cc-act-ic">' + ev.icon + '</span>' +
        '<div class="min-w-0 flex-1">' +
          '<p class="text-xs font-bold truncate" style="color:#2D2118;">' + escapeHtml(ev.title) + '</p>' +
          '<p class="text-[11px] font-medium" style="color:#6B5849;">' + escapeHtml(ev.meta) + '</p>' +
        '</div>' +
        '<span class="text-[10.5px] font-bold shrink-0" style="color:#8D7B6C;">' + escapeHtml(when) + '</span>' +
      '</div>'
    );
  }).join('');
}

function renderCcNotifications() {
  const listEl = document.getElementById('notifList');
  const badgeEl = document.getElementById('notifUnreadBadge');
  if (!listEl || !currentProfile) return;

  const seenTs = Number(localStorage.getItem('be_notif_seen_ts') || 0);
  const items = [];
  const reqs = typeof getBookingRequests === 'function' ? getBookingRequests(currentProfile) : [];
  reqs.filter(function (r) { return (r.status || 'pending') === 'pending'; }).forEach(function (r) {
    items.push({
      title: 'New 1:1 Booking: ' + (r.serviceTitle || 'Call'),
      sub: (r.date || '') + ' at ' + (r.slot || ''),
      sec: 'bookings',
      ts: r.createdAt ? new Date(r.createdAt).getTime() : Date.now()
    });
  });
  (ccOrdersCache || []).slice(0, 5).forEach(function (o) {
    items.push({
      title: 'Order (' + (o.status || 'pending') + '): ' + (o.product_title || 'Digital Drop'),
      sub: o.amount ? ((o.currency === 'USD' ? '$' : '₹') + o.amount) : 'Check Digital Drops orders',
      sec: 'drops',
      ts: o.created_at ? new Date(o.created_at).getTime() : Date.now()
    });
  });

  const unread = items.filter(function (it) { return it.ts > seenTs; }).length;
  if (badgeEl) {
    badgeEl.textContent = String(unread);
    badgeEl.classList.toggle('hidden', unread === 0);
  }

  if (!items.length) {
    listEl.innerHTML = '<div class="p-4 text-center text-xs font-semibold" style="color:#6B5849;">You’re all caught up! Real bookings &amp; orders will appear here.</div>';
    return;
  }
  listEl.innerHTML = items.slice(0, 8).map(function (it) {
    return (
      '<button type="button" class="cc-notif-item" data-notif-sec="' + it.sec + '">' +
        '<p class="text-xs font-bold text-left" style="color:#2D2118;">' + escapeHtml(it.title) + '</p>' +
        '<p class="text-[11px] text-left" style="color:#6B5849;">' + escapeHtml(it.sub) + '</p>' +
      '</button>'
    );
  }).join('');
  listEl.querySelectorAll('[data-notif-sec]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      switchSection(btn.getAttribute('data-notif-sec'));
      document.getElementById('notifDropdown')?.classList.add('hidden');
    });
  });
}

function renderCmdPaletteResults(query) {
  const resEl = document.getElementById('cmdPaletteResults');
  if (!resEl) return;
  const q = String(query || '').trim().toLowerCase();
  const actions = [
    { icon: '➕', title: 'Add New Link', sub: 'Open My Links', sec: 'links' },
    { icon: '🛍️', title: 'Add Affiliate Shop Pick', sub: 'Open Affiliate Shop', sec: 'shop' },
    { icon: '💎', title: 'Create Digital Drop', sub: 'Open Digital Drops Studio', sec: 'drops' },
    { icon: '📅', title: 'Manage 1:1 Bookings', sub: 'Calls, Coaching & Inbox', sec: 'bookings' },
    { icon: '📊', title: 'View Full Analytics', sub: 'Visitors, CTR, Countries & Devices', sec: 'analytics' },
    { icon: '🤖', title: 'Open Beeasy AI Studio', sub: 'AI Bio, Growth & Multilingual Copilot', sec: 'ai' },
    { icon: '📱', title: 'Open Smart QR Studio', sub: 'Download branded QR code', sec: 'qr' },
    { icon: '🎨', title: 'Customize 3D Clay Theme', sub: 'Switch between 8 Clay Worlds', sec: 'appearance' },
    { icon: '⚙️', title: 'Account Settings', sub: 'Handle, verification & preferences', sec: 'settings' }
  ];
  (currentLinks || []).slice(0, 10).forEach(function (l) {
    actions.push({ icon: '🔗', title: l.title || 'Link', sub: l.url || '', sec: 'links' });
  });
  (currentProducts || []).slice(0, 10).forEach(function (p) {
    actions.push({ icon: '📦', title: p.title || 'Product', sub: 'Product in Shop / Drops', sec: 'drops' });
  });

  const matches = actions.filter(function (a) {
    return !q || a.title.toLowerCase().includes(q) || a.sub.toLowerCase().includes(q);
  }).slice(0, 10);

  if (!matches.length) {
    resEl.innerHTML = '<div class="p-4 text-center text-xs font-semibold" style="color:#6B5849;">No matching commands or items found.</div>';
    return;
  }
  resEl.innerHTML = matches.map(function (m) {
    return (
      '<button type="button" class="cc-cmd-row" data-cmd-sec="' + m.sec + '">' +
        '<span class="text-base">' + m.icon + '</span>' +
        '<div class="min-w-0 flex-1 text-left">' +
          '<p class="text-xs font-bold truncate" style="color:#2D2118;">' + escapeHtml(m.title) + '</p>' +
          '<p class="text-[11px] truncate" style="color:#6B5849;">' + escapeHtml(m.sub) + '</p>' +
        '</div>' +
        '<span class="text-[11px] font-bold" style="color:#7C3AED;">↵</span>' +
      '</button>'
    );
  }).join('');

  resEl.querySelectorAll('[data-cmd-sec]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      switchSection(btn.getAttribute('data-cmd-sec'));
      document.getElementById('cmdPaletteModal')?.classList.add('hidden');
    });
  });
}

// v89 Public Profile Link Category Pill Filter Delegation
(function () {
  if (typeof document === 'undefined' || window._bioLinkCatDelegated) return;
  window._bioLinkCatDelegated = true;
  document.addEventListener('click', function (ev) {
    const btn = ev.target && ev.target.closest ? ev.target.closest('[data-bio-link-cat]') : null;
    if (!btn) return;
    const bar = btn.closest('[data-bio-link-cats]');
    if (!bar) return;
    const chosen = btn.getAttribute('data-bio-link-cat') || '';
    bar.querySelectorAll('[data-bio-link-cat]').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
    const scope = bar.parentElement || document;
    scope.querySelectorAll('[data-link-cat]').forEach(function (card) {
      const c = card.getAttribute('data-link-cat') || '';
      card.style.display = (!chosen || c === chosen) ? '' : 'none';
    });
  });
})();


// ============================================================
// v90 BEEASY SELF-HEALING & CRASH-PROOF SHIELD
// ============================================================
(function initBeeasySelfHealingShield() {
  if (typeof window === 'undefined' || window.BeeasyShield) return;

  const shield = {
    healedCount: 0,
    logs: [],
    recordHeal: function (reason) {
      this.healedCount++;
      this.logs.unshift({ at: new Date().toISOString(), reason: String(reason || 'Recovered') });
      if (this.logs.length > 15) this.logs.length = 15;
      this.updateUI();
    },
    safeRun: function (label, fn) {
      try {
        return typeof fn === 'function' ? fn() : undefined;
      } catch (e) {
        console.error('[BeeasyShield isolated]', label, e);
        this.recordHeal('Isolated ' + label);
        return undefined;
      }
    },
    cleanCorruptCache: function (forceClearAppCache) {
      let cleaned = 0;
      try {
        const keys = [];
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k) keys.push(k);
        }
        keys.forEach(function (k) {
          // Never touch Supabase auth tokens (sb-*)
          if (/^sb-/i.test(k)) return;
          const isBeeasyKey = /^(beeasy|be_easy)/i.test(k);
          if (!isBeeasyKey) return;
          if (forceClearAppCache) {
            localStorage.removeItem(k);
            cleaned++;
            return;
          }
          const raw = localStorage.getItem(k);
          if (raw && (raw.charAt(0) === '{' || raw.charAt(0) === '[')) {
            try { JSON.parse(raw); } catch (e) {
              localStorage.removeItem(k);
              cleaned++;
            }
          }
        });
      } catch (e) {}
      if (cleaned > 0) this.recordHeal('Cleaned ' + cleaned + ' corrupt cache key(s)');
      this.updateUI();
      return cleaned;
    },
    countAppCacheKeys: function () {
      let c = 0;
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k && /^(beeasy|be_easy)/i.test(k)) c++;
        }
      } catch (e) {}
      return c;
    },
    updateUI: function () {
      const hEl = document.getElementById('shieldHealedCount');
      const cEl = document.getElementById('shieldCacheCount');
      const sEl = document.getElementById('shieldStatusBadge');
      if (hEl) hEl.textContent = String(this.healedCount);
      if (cEl) cEl.textContent = String(this.countAppCacheKeys());
      if (sEl) {
        sEl.textContent = this.healedCount > 0
          ? ('● Active · ' + this.healedCount + ' Auto-Healed')
          : '● Active & Healthy';
        sEl.className = 'shield-status-ok';
      }
    },
    runAutoRepair: async function () {
      const btn = document.getElementById('shieldAutoRepairBtn');
      if (btn) { btn.disabled = true; btn.textContent = '🛡️ Repairing...'; }
      try {
        this.cleanCorruptCache(true);
        if (typeof sb !== 'undefined' && typeof currentUser !== 'undefined' && currentUser && currentUser.id) {
          const [pRes, lRes, prRes] = await Promise.all([
            sb.from('profiles').select('*').eq('id', currentUser.id).single(),
            sb.from('links').select('*').eq('user_id', currentUser.id).order('position', { ascending: true }),
            sb.from('products').select('*').eq('user_id', currentUser.id).order('created_at', { ascending: false })
          ]);
          if (pRes && pRes.data) currentProfile = pRes.data;
          if (lRes && Array.isArray(lRes.data)) currentLinks = lRes.data;
          if (prRes && Array.isArray(prRes.data)) currentProducts = prRes.data;
        }
        [
          typeof renderOverview === 'function' ? renderOverview : null,
          typeof renderLinksList === 'function' ? renderLinksList : null,
          typeof renderProductsList === 'function' ? renderProductsList : null,
          typeof populateProfileForm === 'function' ? populateProfileForm : null,
          typeof renderSettings === 'function' ? renderSettings : null,
          typeof renderLivePreview === 'function' ? renderLivePreview : null
        ].forEach(function (fn, idx) {
          if (fn) shield.safeRun('repair_' + idx, fn);
        });
        if (window.lucide) try { window.lucide.createIcons(); } catch (e) {}
        this.recordHeal('Manual 1-Click Auto-Repair');
        if (typeof showToast === 'function') showToast('🛡️ Auto-Repair complete! Everything synced & fresh.');
      } catch (e) {
        console.error('[BeeasyShield repair]', e);
        if (typeof showToast === 'function') showToast('Repair finished with fallback — reloading if needed.');
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = '<i data-lucide="shield-check" class="w-4 h-4"></i> 1-Click Auto-Repair';
          if (window.lucide) try { window.lucide.createIcons(); } catch (e) {}
        }
        this.updateUI();
      }
    }
  };

  window.BeeasyShield = shield;

  // 1. Auto-clean corrupt cache on boot
  shield.cleanCorruptCache(false);

  // 2. Global Error & Promise Rejection Shield
  window.addEventListener('error', function (ev) {
    if (!ev) return;
    shield.recordHeal('Caught runtime error');
    // Auto-clean corrupt cache if JSON/storage error occurs
    if (ev.message && /JSON|localStorage|QuotaExceeded/i.test(ev.message)) {
      shield.cleanCorruptCache(true);
    }
  });
  window.addEventListener('unhandledrejection', function (ev) {
    if (!ev) return;
    const msg = String((ev.reason && ev.reason.message) || ev.reason || '');
    if (/AbortError|Failed to fetch|NetworkError|Load failed/i.test(msg)) {
      ev.preventDefault();
      shield.recordHeal('Handled network hiccup');
    }
  });

  // 3. Universal Click Watchdog (Delegated fallback so navigation never freezes)
  document.addEventListener('click', function (ev) {
    const t = ev.target && ev.target.closest ? ev.target.closest('.sidebar-link, .mobile-nav-btn, .jump-section-btn, [data-go-section]') : null;
    if (!t) return;
    const sec = t.getAttribute('data-section') || t.getAttribute('data-go-section');
    if (!sec || typeof switchSection !== 'function') return;
    setTimeout(function () {
      const targetSec = document.getElementById('sec-' + sec);
      if (targetSec && targetSec.classList.contains('hidden')) {
        shield.safeRun('watchdog_switch_' + sec, function () { switchSection(sec); });
        shield.recordHeal('Watchdog restored click -> ' + sec);
      }
    }, 35);
  }, true);

  // 4. Loader Freeze Watchdog (if loader ever hangs > 7s on slow connection, offer instant recovery)
  setTimeout(function () {
    const loader = document.getElementById('dashboardLoader');
    if (loader && !loader.classList.contains('hidden')) {
      if (!document.getElementById('shieldLoaderRecoverBtn')) {
        const box = document.createElement('div');
        box.className = 'mt-4 text-center';
        box.innerHTML = '<button id="shieldLoaderRecoverBtn" type="button" class="px-4 py-2 rounded-xl bg-[#C96F53] text-white text-xs font-bold shadow-md">🛡️ Taking long? Tap to Auto-Recover</button>';
        loader.appendChild(box);
        const rBtn = document.getElementById('shieldLoaderRecoverBtn');
        if (rBtn) {
          rBtn.addEventListener('click', function () {
            shield.cleanCorruptCache(true);
            window.location.reload();
          });
        }
      }
    }
    shield.updateUI();
  }, 7000);

  // 5. Wire Settings Auto-Repair & Hard Reload buttons safely
  document.addEventListener('click', function (ev) {
    const repairBtn = ev.target && ev.target.closest ? ev.target.closest('#shieldAutoRepairBtn') : null;
    if (repairBtn) {
      ev.preventDefault();
      shield.runAutoRepair();
      return;
    }
    const reloadBtn = ev.target && ev.target.closest ? ev.target.closest('#shieldHardReloadBtn') : null;
    if (reloadBtn) {
      ev.preventDefault();
      shield.cleanCorruptCache(true);
      const u = new URL(window.location.href);
      u.searchParams.set('_refresh', String(Date.now()));
      window.location.replace(u.toString());
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { shield.updateUI(); });
  } else {
    shield.updateUI();
  }
})();


// v91 Analytics 2-Tab Switcher (Top Winners vs Audience Breakdown)
(function initAnalyticsSubTabs() {
  if (typeof document === 'undefined' || window._anaSubTabsBound) return;
  window._anaSubTabsBound = true;
  document.addEventListener('click', function (ev) {
    const btn = ev.target && ev.target.closest ? ev.target.closest('[data-ana-subtab]') : null;
    if (!btn) return;
    const tab = btn.getAttribute('data-ana-subtab');
    const bar = document.getElementById('anaSubTabBar');
    if (bar) {
      bar.querySelectorAll('[data-ana-subtab]').forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
      });
    }
    const wPanel = document.getElementById('anaPanelWinners');
    const aPanel = document.getElementById('anaPanelAudience');
    if (wPanel) wPanel.classList.toggle('hidden', tab !== 'winners');
    if (aPanel) aPanel.classList.toggle('hidden', tab !== 'audience');
  });
})();


// ============================================================
// v93 AFFILIATE SHOP PRO ENGINE + ZERO-REFRESH LIVE AUTO-SYNC
// ============================================================
function getShopSettingsObj(profile) {
  const s = getSocialsObj(profile)._shopSettings;
  return Object.assign({
    layout: 'grid',
    disclosureEnabled: true,
    disclosureText: 'Some links on this page are affiliate links. I may earn a commission if you purchase through them, at no extra cost to you.'
  }, s && typeof s === 'object' ? s : {});
}

function updateShopLiveCardPreview() {
  const wrap = document.getElementById('shopLiveCardWrap');
  if (wrap) wrap.classList.toggle('hidden', currentProductFormMode === 'drops');
  const tEl = document.getElementById('prodTitle');
  const dEl = document.getElementById('prodDesc');
  const inrEl = document.getElementById('prodPriceInr');
  const usdEl = document.getElementById('prodPriceUsd');
  const imgEl = document.getElementById('prodImageUrl');
  const brandEl = document.getElementById('prodBrandName');
  const badgeEl = document.getElementById('prodSmartBadge');
  const ctaEl = document.getElementById('prodCtaText');

  const pTitle = document.getElementById('shopPrevTitle');
  const pDesc = document.getElementById('shopPrevDesc');
  const pPrice = document.getElementById('shopPrevPrice');
  const pBrand = document.getElementById('shopPrevBrand');
  const pCta = document.getElementById('shopPrevCta');
  const pBadge = document.getElementById('shopPrevBadgeSlot');
  const pThumb = document.getElementById('shopPrevThumb');
  if (!pTitle) return;

  pTitle.textContent = (tEl && tEl.value.trim()) || 'Your Affiliate Pick Title';
  pDesc.textContent = (dEl && dEl.value.trim()) || 'Short recommendation line appears here';
  pBrand.textContent = (brandEl && brandEl.value.trim()) || 'Affiliate Pick';
  pCta.textContent = ((ctaEl && ctaEl.value.trim()) || 'View Deal') + ' →';
  if (pBadge) pBadge.innerHTML = (badgeEl && badgeEl.value) ? ('<span class="sl-mini-chip is-fallback">' + escapeHtml(badgeEl.value) + '</span>') : '';

  const inr = inrEl && inrEl.value.trim() ? Number(inrEl.value.trim()) : 0;
  const usd = usdEl && usdEl.value.trim() ? Number(usdEl.value.trim()) : 0;
  pPrice.textContent = inr > 0 ? ('₹' + inr.toLocaleString('en-IN')) : (usd > 0 ? ('$' + usd) : 'Check Price');

  if (pThumb) {
    const imgUrl = imgEl ? imgEl.value.trim() : '';
    pThumb.innerHTML = imgUrl ? ('<img src="' + escapeHtml(imgUrl) + '" alt="" referrerpolicy="no-referrer" />') : '🛍️';
  }
}

async function duplicateProduct(prodId) {
  const found = currentProducts.find(function (p) { return String(p.id) === String(prodId); });
  if (!found) return;
  const copyTitle = (String(found.title || 'Product') + ' (Copy)').slice(0, 80);
  const { data, error } = await sb.from('products').insert({
    user_id: currentUser.id,
    title: copyTitle,
    description: found.description || '',
    payment_url: found.payment_url,
    price_inr: found.price_inr,
    price_usd: found.price_usd
  }).select().single();
  if (error) return showToast('Could not duplicate pick');
  currentProducts.unshift(data);
  const imgUrl = getProductImagesMap(currentProfile)[found.id] || '';
  const meta = Object.assign({}, getProductMetaMap(currentProfile)[found.id] || {}, { featured: false });
  await saveProductImageMeta(data.id, imgUrl, meta);
  renderProductsList(); renderOverview(); renderLivePreview();
  showToast('Pick duplicated instantly!');
}

async function polishProdDescWithAI() {
  const tEl = document.getElementById('prodTitle');
  const dEl = document.getElementById('prodDesc');
  const bEl = document.getElementById('prodBrandName');
  const btn = document.getElementById('aiPolishProdDescBtn');
  if (!dEl) return;
  const title = (tEl && tEl.value.trim()) || '';
  const brand = (bEl && bEl.value.trim()) || '';
  if (!title) return showToast('Enter a product title first!');
  if (btn) { btn.disabled = true; btn.textContent = '✨ Writing...'; }
  try {
    const apiBase = (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost' || window.location.hostname === '')
      ? LIVE_PUBLIC_ORIGIN : window.location.origin;
    const prompt = 'Write ONE short, honest, friendly 1-sentence recommendation (max 95 chars, no quotes, no invented specs or fake discounts) for this creator pick: "' + title + '"' + (brand ? (' by ' + brand) : '') + '. Reply ONLY with the sentence.';
    const payload = typeof buildCreatorLiveAiPayload === 'function'
      ? buildCreatorLiveAiPayload('copy', prompt, '')
      : { mode: 'copy', message: prompt, name: (currentProfile && currentProfile.name) || 'Creator' };
    const res = await fetchWithTimeout(apiBase + '/api/bio-ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }, 8000);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    const clean = String((data && (data.reply || data.text || data.result)) || '').split('\n')[0].replace(/^["'•\-*\s]+|["'\s]+$/g, '').trim();
    if (clean && clean.length >= 6) {
      dEl.value = clean.slice(0, 140);
      updateShopLiveCardPreview();
      showToast('✨ Pitch written by Beeasy AI!');
    }
  } catch (e) {
    dEl.value = 'One of my go-to picks — tap to check current availability and details.';
    updateShopLiveCardPreview();
    showToast('Short pitch added!');
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = '✨ AI Write Pitch'; }
  }
}

(function initAffiliateShopProAndLiveSync() {
  if (typeof document === 'undefined' || window._v93ShopProBound) return;
  window._v93ShopProBound = true;
  let parsedCsvRows = [];

  function parseSimpleCsv(text) {
    const lines = String(text || '').replace(/\r/g, '').split('\n').filter(function (l) { return l.trim(); });
    if (lines.length < 2) return [];
    const headers = lines[0].split(',').map(function (h) { return h.trim().toLowerCase().replace(/^"|"$/g, ''); });
    const rows = [];
    for (let i = 1; i < lines.length && rows.length < 50; i++) {
      const cols = lines[i].split(',').map(function (c) { return c.trim().replace(/^"|"$/g, ''); });
      const obj = {};
      headers.forEach(function (h, idx) { obj[h] = cols[idx] || ''; });
      const title = obj.title || obj.name || obj.product || '';
      const url = obj.url || obj.link || obj.affiliate_url || '';
      if (title && url) {
        rows.push({
          title: title.slice(0, 80),
          url: normalizeUrl(url),
          price_inr: obj.price_inr ? Number(obj.price_inr) : null,
          category: obj.category || 'General',
          brand: obj.brand || '',
          collection: obj.collection || '',
          description: (obj.description || '').slice(0, 140)
        });
      }
    }
    return rows;
  }

  function hydrateShopSettingsUI() {
    if (typeof currentProfile === 'undefined' || !currentProfile) return;
    const cfg = getShopSettingsObj(currentProfile);
    const chk = document.getElementById('shopDisclosureEnabled');
    const txt = document.getElementById('shopDisclosureText');
    if (chk) chk.checked = Boolean(cfg.disclosureEnabled);
    if (txt) txt.value = cfg.disclosureText || '';
    const picker = document.getElementById('shopLayoutPicker');
    if (picker) {
      picker.querySelectorAll('[data-shop-layout]').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-shop-layout') === cfg.layout);
      });
    }
  }

  document.addEventListener('click', async function (ev) {
    const t = ev.target;
    if (!t || !t.closest) return;

    // Toggle Store Settings Panel
    if (t.closest('#toggleShopSettingsBtn')) {
      const p = document.getElementById('shopSettingsPanel');
      if (p) { p.classList.toggle('hidden'); hydrateShopSettingsUI(); }
      return;
    }
    if (t.closest('#closeShopSettingsBtn')) {
      const p = document.getElementById('shopSettingsPanel');
      if (p) p.classList.add('hidden');
      return;
    }

    // Storefront Layout Switcher (Instant Live Update!)
    const layoutBtn = t.closest('[data-shop-layout]');
    if (layoutBtn && typeof currentProfile !== 'undefined' && currentProfile) {
      const chosen = layoutBtn.getAttribute('data-shop-layout') || 'grid';
      const picker = document.getElementById('shopLayoutPicker');
      if (picker) picker.querySelectorAll('[data-shop-layout]').forEach(function (b) { b.classList.toggle('is-active', b === layoutBtn); });
      const socials = Object.assign({}, getSocialsObj(currentProfile));
      socials._shopSettings = Object.assign({}, getShopSettingsObj(currentProfile), { layout: chosen });
      currentProfile.socials = socials;
      if (typeof renderLivePreview === 'function') renderLivePreview();
      await sb.from('profiles').update({ socials: socials, updated_at: new Date().toISOString() }).eq('id', currentUser.id);
      showToast('Shop layout updated live!');
      return;
    }

    // Save Store Settings (Disclosure)
    if (t.closest('#saveShopSettingsBtn') && typeof currentProfile !== 'undefined' && currentProfile) {
      const chk = document.getElementById('shopDisclosureEnabled');
      const txt = document.getElementById('shopDisclosureText');
      const socials = Object.assign({}, getSocialsObj(currentProfile));
      socials._shopSettings = Object.assign({}, getShopSettingsObj(currentProfile), {
        disclosureEnabled: Boolean(chk && chk.checked),
        disclosureText: ((txt && txt.value.trim()) || 'Some links on this page are affiliate links. I may earn a commission at no extra cost to you.').slice(0, 220)
      });
      currentProfile.socials = socials;
      if (typeof renderLivePreview === 'function') renderLivePreview();
      await sb.from('profiles').update({ socials: socials, updated_at: new Date().toISOString() }).eq('id', currentUser.id);
      showToast('Store settings saved live!');
      return;
    }

    // CSV Import Toggle & Run
    if (t.closest('#toggleShopCsvBtn')) {
      const p = document.getElementById('shopCsvPanel');
      if (p) p.classList.toggle('hidden');
      return;
    }
    if (t.closest('#closeShopCsvBtn')) {
      const p = document.getElementById('shopCsvPanel');
      if (p) p.classList.add('hidden');
      return;
    }
    if (t.closest('#shopCsvImportRunBtn') && parsedCsvRows.length > 0 && typeof currentUser !== 'undefined' && currentUser) {
      const btn = document.getElementById('shopCsvImportRunBtn');
      if (btn) { btn.disabled = true; btn.textContent = 'Importing...'; }
      let added = 0;
      for (let i = 0; i < parsedCsvRows.length; i++) {
        const r = parsedCsvRows[i];
        const { data, error } = await sb.from('products').insert({
          user_id: currentUser.id,
          title: r.title,
          description: r.description,
          payment_url: r.url,
          price_inr: r.price_inr,
          price_usd: null
        }).select().single();
        if (!error && data) {
          currentProducts.unshift(data);
          await saveProductImageMeta(data.id, '', {
            category: r.category,
            brand: r.brand,
            collection: r.collection,
            productType: 'affiliate',
            requireLock: false
          });
          added++;
        }
      }
      parsedCsvRows = [];
      if (btn) { btn.disabled = false; btn.classList.add('hidden'); btn.textContent = 'Import Parsed Picks'; }
      const p = document.getElementById('shopCsvPanel');
      if (p) p.classList.add('hidden');
      renderProductsList(); renderOverview(); renderLivePreview();
      showToast('Imported ' + added + ' picks live — zero refresh!');
      return;
    }

    // AI Polish Product Pitch
    if (t.closest('#aiPolishProdDescBtn')) {
      polishProdDescWithAI();
      return;
    }

    // Shop Status Filter Pills
    const fBtn = t.closest('[data-shop-filter]');
    if (fBtn) {
      window._shopStatusFilter = fBtn.getAttribute('data-shop-filter') || 'all';
      const bar = document.getElementById('shopStatusFilterBar');
      if (bar) bar.querySelectorAll('[data-shop-filter]').forEach(function (b) { b.classList.toggle('is-active', b === fBtn); });
      if (typeof renderProductsList === 'function') renderProductsList();
      return;
    }
  });

  // Live preview + filter/sort + CSV file listeners
  ['prodTitle', 'prodDesc', 'prodPriceInr', 'prodPriceUsd', 'prodImageUrl', 'prodBrandName', 'prodSmartBadge', 'prodCtaText'].forEach(function (id) {
    document.addEventListener('input', function (ev) { if (ev.target && ev.target.id === id) updateShopLiveCardPreview(); });
    document.addEventListener('change', function (ev) { if (ev.target && ev.target.id === id) updateShopLiveCardPreview(); });
  });
  document.addEventListener('change', function (ev) {
    if (!ev.target) return;
    if (ev.target.id === 'shopCollectionFilter' || ev.target.id === 'shopSortSelect') {
      if (typeof renderProductsList === 'function') renderProductsList();
    }
    if (ev.target.id === 'shopCsvFileInput') {
      const f = ev.target.files && ev.target.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = function () {
        parsedCsvRows = parseSimpleCsv(reader.result);
        const st = document.getElementById('shopCsvStatus');
        const prev = document.getElementById('shopCsvPreviewList');
        const runBtn = document.getElementById('shopCsvImportRunBtn');
        if (st) st.textContent = parsedCsvRows.length ? ('Ready to import ' + parsedCsvRows.length + ' picks') : 'No valid rows found (need title,url columns).';
        if (runBtn) runBtn.classList.toggle('hidden', parsedCsvRows.length === 0);
        if (prev) {
          prev.classList.toggle('hidden', parsedCsvRows.length === 0);
          prev.innerHTML = parsedCsvRows.slice(0, 8).map(function (r) {
            return '<div class="px-3 py-1.5 rounded-xl bg-white/80 border border-[#E5D4C0] flex justify-between gap-2"><span class="font-bold truncate">' + escapeHtml(r.title) + '</span><span class="opacity-65 truncate">' + escapeHtml(r.collection || r.category) + '</span></div>';
          }).join('');
        }
      };
      reader.readAsText(f);
    }
  });

  // ZERO-REFRESH LIVE BACKGROUND AUTO-SYNC (every 25s when dashboard tab is active)
  // Silently updates real views, clicks, bookings & orders from other phones without reloading!
  window.BeeasyLiveSync = {
    running: false,
    syncNow: async function () {
      if (this.running || document.hidden) return;
      if (typeof sb === 'undefined' || typeof currentUser === 'undefined' || !currentUser || !currentUser.id) return;
      // Don't interrupt while user is actively typing in an open form!
      const activeTag = document.activeElement && document.activeElement.tagName;
      if (activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT') return;
      this.running = true;
      try {
        const [pRes, lRes, prRes] = await Promise.all([
          sb.from('profiles').select('*').eq('id', currentUser.id).single(),
          sb.from('links').select('*').eq('user_id', currentUser.id).order('position', { ascending: true }),
          sb.from('products').select('*').eq('user_id', currentUser.id).order('created_at', { ascending: false })
        ]);
        let changed = false;
        if (pRes && pRes.data) {
          const oldReqs = ((getSocialsObj(currentProfile)._bookingRequests) || []).length;
          const newReqs = ((getSocialsObj(pRes.data)._bookingRequests) || []).length;
          if (Number(pRes.data.views || 0) !== Number(currentProfile.views || 0) || oldReqs !== newReqs) changed = true;
          currentProfile = pRes.data;
        }
        if (lRes && Array.isArray(lRes.data)) {
          const oldClk = currentLinks.reduce(function (s, x) { return s + Number(x.clicks || 0); }, 0);
          const newClk = lRes.data.reduce(function (s, x) { return s + Number(x.clicks || 0); }, 0);
          if (oldClk !== newClk || lRes.data.length !== currentLinks.length) changed = true;
          currentLinks = lRes.data;
        }
        if (prRes && Array.isArray(prRes.data)) {
          const oldPClk = currentProducts.reduce(function (s, x) { return s + Number(x.clicks || 0); }, 0);
          const newPClk = prRes.data.reduce(function (s, x) { return s + Number(x.clicks || 0); }, 0);
          if (oldPClk !== newPClk || prRes.data.length !== currentProducts.length) changed = true;
          currentProducts = prRes.data;
        }
        if (changed) {
          if (typeof renderOverview === 'function') try { renderOverview(); } catch (e) {}
          if (typeof renderLinksList === 'function') try { renderLinksList(); } catch (e) {}
          if (typeof renderProductsList === 'function') try { renderProductsList(); } catch (e) {}
          if (typeof renderBookingsStudio === 'function') try { renderBookingsStudio(); } catch (e) {}
          if (typeof renderAnalytics === 'function') try { renderAnalytics(); } catch (e) {}
        }
      } catch (e) {}
      finally { this.running = false; }
    }
  };
  setInterval(function () { window.BeeasyLiveSync.syncNow(); }, 25000);
})();


// ============================================================
// v98 DIGITAL DROPS PRO (MINI-GUMROAD ENGINE) — BY DEEPNAV
// ============================================================
function getDropsConfig(profile) {
  const s = getSocialsObj(profile || currentProfile);
  const cfg = (s && s._dropsConfig && typeof s._dropsConfig === 'object') ? s._dropsConfig : {};
  return {
    coupons: Array.isArray(cfg.coupons) ? cfg.coupons : [],
    bundles: Array.isArray(cfg.bundles) ? cfg.bundles : [],
    settings: (cfg.settings && typeof cfg.settings === 'object') ? cfg.settings : {}
  };
}

async function saveDropsConfig(nextCfg) {
  if (!currentProfile || !currentUser) return false;
  const socials = Object.assign({}, getSocialsObj(currentProfile));
  socials._dropsConfig = nextCfg;
  const { error } = await sb.from('profiles').update({ socials: socials }).eq('id', currentUser.id);
  if (error) {
    showToast('Could not save settings: ' + error.message);
    return false;
  }
  currentProfile.socials = socials;
  renderLivePreview();
  return true;
}

function buildPublicDropsBundlesHtml(profile, digitalProds) {
  const cfg = getDropsConfig(profile);
  const bundles = (cfg.bundles || []).filter(function (b) { return b && b.title && b.payUrl; });
  if (!bundles.length) return '';
  const titleById = {};
  (digitalProds || []).forEach(function (e) { if (e && e.item) titleById[String(e.item.id)] = e.item.title; });
  return '<div class="space-y-2.5 mb-3">' + bundles.map(function (b) {
    const incNames = (Array.isArray(b.dropIds) ? b.dropIds : []).map(function (id) { return titleById[String(id)]; }).filter(Boolean);
    return '<a href="' + escapeHtml(normalizeUrl(b.payUrl)) + '" target="_blank" rel="noopener noreferrer" class="bio-v98-bundle-card">' +
      '<div class="flex items-center justify-between gap-2 mb-1">' +
        '<span class="bio-v98-bundle-pill">📦 Value Bundle</span>' +
        (b.save ? '<span class="bio-v98-save-pill">' + escapeHtml(b.save) + '</span>' : '') +
      '</div>' +
      '<h4 class="bio-v98-bundle-title">' + escapeHtml(b.title) + '</h4>' +
      (incNames.length ? '<div class="bio-v98-bundle-chips">' + incNames.map(function (n) { return '<span>✓ ' + escapeHtml(n) + '</span>'; }).join('') + '</div>' : '') +
      '<div class="mt-2.5 flex items-center justify-between">' +
        '<span class="bio-drop-cta-pill">Unlock Bundle · ' + escapeHtml(b.price || 'Get Pack') + ' →</span>' +
      '</div>' +
    '</a>';
  }).join('') + '</div>';
}

function renderDropsCustomersList() {
  const el = document.getElementById('dropsCustomersList');
  if (!el) return;
  const q = (document.getElementById('dropsCustSearchInput')?.value || '').trim().toLowerCase();
  const byEmail = {};
  (currentOrders || []).forEach(function (o) {
    const em = String(o.buyer_email || '').toLowerCase().trim();
    if (!em) return;
    if (!byEmail[em]) {
      byEmail[em] = { name: o.buyer_name || 'Buyer', email: em, orders: 0, paidCount: 0, revInr: 0, revUsd: 0, products: [], lastAt: o.created_at };
    }
    const c = byEmail[em];
    c.orders += 1;
    if (o.status === 'paid') {
      c.paidCount += 1;
      const p = parseOrderAmountNum(o.amount_display);
      const tgtCode = (typeof getActiveCurrencyInfo === 'function') ? getActiveCurrencyInfo().code : 'INR';
      c.revTarget = (c.revTarget || 0) + ((typeof convertMoneyAmount === 'function') ? convertMoneyAmount(p.num, p.currency, tgtCode) : p.num);
    }
    if (o.product_title && c.products.indexOf(o.product_title) === -1) c.products.push(o.product_title);
    if (o.created_at && (!c.lastAt || o.created_at > c.lastAt)) c.lastAt = o.created_at;
  });
  let list = Object.values(byEmail);
  if (q) {
    list = list.filter(function (c) {
      return c.name.toLowerCase().includes(q) || c.email.includes(q) || c.products.join(' ').toLowerCase().includes(q);
    });
  }
  if (!list.length) {
    el.innerHTML = '<div class="sm:col-span-2 saas-card rounded-2xl p-7 text-center"><p class="text-sm font-bold" style="color:#2D2118;">No customers yet</p><p class="text-xs font-semibold mt-1" style="color:#6B5D52;">Real buyers will appear here automatically as soon as they order your Digital Drops.</p></div>';
    return;
  }
  el.innerHTML = list.map(function (c) {
    const spent = (typeof formatCreatorMoney === 'function') ? formatCreatorMoney(c.revTarget || 0) : ('$' + Math.round(c.revTarget || 0));
    return '<div class="saas-card rounded-2xl p-4 space-y-2">' +
      '<div class="flex items-start justify-between gap-2">' +
        '<div class="min-w-0">' +
          '<p class="text-sm font-extrabold truncate" style="color:#2D2118;">' + escapeHtml(c.name) + '</p>' +
          '<p class="text-[11px] font-semibold truncate" style="color:#6B5D52;">' + escapeHtml(c.email) + '</p>' +
        '</div>' +
        '<span class="px-2.5 py-1 rounded-full text-[11px] font-extrabold shrink-0" style="background:#DDF3E4;color:#166534;">' + escapeHtml(spent) + '</span>' +
      '</div>' +
      '<div class="flex flex-wrap gap-1.5 text-[10.5px] font-bold" style="color:#5B4B6B;">' +
        '<span class="px-2 py-0.5 rounded-full" style="background:#F3EBF9;">' + c.orders + (c.orders === 1 ? ' order' : ' orders') + ' (' + c.paidCount + ' paid)</span>' +
        c.products.slice(0, 3).map(function (pt) { return '<span class="px-2 py-0.5 rounded-full" style="background:#FFF5EB;color:#8D3F27;">💎 ' + escapeHtml(pt) + '</span>'; }).join('') +
      '</div>' +
    '</div>';
  }).join('');
}

function renderDropsCouponsAndBundles() {
  const cfg = getDropsConfig(currentProfile);
  const cEl = document.getElementById('dropsCouponsList');
  if (cEl) {
    if (!cfg.coupons.length) {
      cEl.innerHTML = '<p class="text-[11px] font-semibold text-center py-3" style="color:#7C6A5B;">No coupons yet. Create your first code above!</p>';
    } else {
      cEl.innerHTML = cfg.coupons.map(function (c, idx) {
        const lbl = c.type === 'flat' ? ('Flat ' + c.value + ' OFF') : (c.value + '% OFF');
        return '<div class="flex items-center justify-between gap-2 p-2.5 rounded-xl" style="background:#FFFBF5;border:1.5px solid #E5D4BD;">' +
          '<div class="min-w-0">' +
            '<span class="text-xs font-extrabold px-2 py-0.5 rounded-lg mr-1.5" style="background:#FCE5D8;color:#8D3F27;">' + escapeHtml(c.code) + '</span>' +
            '<span class="text-xs font-bold" style="color:#2D2118;">' + escapeHtml(lbl) + '</span>' +
            (c.expiry ? '<span class="text-[10px] font-semibold ml-1.5" style="color:#7C6A5B;">Exp: ' + escapeHtml(c.expiry) + '</span>' : '') +
          '</div>' +
          '<div class="flex items-center gap-1.5 shrink-0">' +
            '<button type="button" data-toggle-coupon="' + idx + '" class="px-2.5 py-1 rounded-lg text-[10.5px] font-extrabold cursor-pointer" style="background:' + (c.active !== false ? '#DDF3E4;color:#166534' : '#F1E8DC;color:#6B5D52') + ';">' + (c.active !== false ? 'Active' : 'Paused') + '</button>' +
            '<button type="button" data-del-coupon="' + idx + '" class="px-2 py-1 rounded-lg text-[10.5px] font-extrabold cursor-pointer" style="background:#FCE8E6;color:#991B1B;">✕</button>' +
          '</div>' +
        '</div>';
      }).join('');
    }
  }
  const chkEl = document.getElementById('dbDropCheckboxes');
  if (chkEl) {
    const pMeta = getProductMetaMap(currentProfile);
    const drops = (currentProducts || []).filter(function (p) {
      const m = pMeta[p.id] || {};
      return isMetaLocked(m) || (m.productType && m.productType !== 'affiliate');
    });
    chkEl.innerHTML = drops.length
      ? drops.map(function (p) {
          return '<label class="flex items-center gap-2 text-xs font-semibold cursor-pointer" style="color:#2D2118;"><input type="checkbox" value="' + escapeHtml(p.id) + '" class="db-drop-chk accent-[#7C58B8]" /> <span class="truncate">' + escapeHtml(p.title) + '</span></label>';
        }).join('')
      : '<p class="text-[11px] font-semibold" style="color:#7C6A5B;">Add at least 1 Digital Drop first to include in a bundle.</p>';
  }
  const bEl = document.getElementById('dropsBundlesList');
  if (bEl) {
    if (!cfg.bundles.length) {
      bEl.innerHTML = '<p class="text-[11px] font-semibold text-center py-3" style="color:#7C6A5B;">No bundles published yet.</p>';
    } else {
      bEl.innerHTML = cfg.bundles.map(function (b, idx) {
        return '<div class="flex items-center justify-between gap-2 p-2.5 rounded-xl" style="background:#FAF6FF;border:1.5px solid #DFCEF5;">' +
          '<div class="min-w-0">' +
            '<p class="text-xs font-extrabold truncate" style="color:#2D1F3D;">📦 ' + escapeHtml(b.title) + ' <span style="color:#6E4FA3;">(' + escapeHtml(b.price) + ')</span></p>' +
            '<p class="text-[10.5px] font-semibold" style="color:#6B5A7A;">' + ((b.dropIds && b.dropIds.length) || 0) + ' drops included' + (b.save ? ' · ' + escapeHtml(b.save) : '') + '</p>' +
          '</div>' +
          '<button type="button" data-del-bundle="' + idx + '" class="px-2 py-1 rounded-lg text-[10.5px] font-extrabold cursor-pointer shrink-0" style="background:#FCE8E6;color:#991B1B;">✕</button>' +
        '</div>';
      }).join('');
    }
  }
}

function loadDropsSettingsForm() {
  const cfg = getDropsConfig(currentProfile);
  const s = cfg.settings || {};
  const sup = document.getElementById('dsSupport');
  const ref = document.getElementById('dsRefundPolicy');
  if (sup) sup.value = s.support || '';
  if (ref) ref.value = s.refundPolicy || '';
}

function openPublicDropDetailsModal(prodId) {
  if (!currentPublicProfile) return;
  const prod = (currentPublicProducts || []).find(function (p) { return String(p.id) === String(prodId); });
  if (!prod) return;
  const pMeta = getProductMetaMap(currentPublicProfile)[prod.id] || {};
  const pImg = normalizeProductImageUrl(getProductImagesMap(currentPublicProfile)[prod.id] || '');
  const cfg = getDropsConfig(currentPublicProfile);
  const highlights = String(pMeta.highlights || '').split(/[,\n]+/).map(function (x) { return x.trim(); }).filter(Boolean).slice(0, 6);
  const basePriceNum = prod.price_inr ? Number(prod.price_inr) : (prod.price_usd ? Number(prod.price_usd) : 0);
  const currSym = prod.price_inr ? '₹' : (prod.price_usd ? '$' : '');
  const payUrl = normalizeUrl(prod.payment_url || '#');

  let modal = document.getElementById('publicDropDetailModal');
  if (modal) modal.remove();
  modal = document.createElement('div');
  modal.id = 'publicDropDetailModal';
  modal.className = 'fixed inset-0 z-[95] flex items-center justify-center p-4';
  modal.style.cssText = 'background:rgba(36,24,16,0.62);backdrop-filter:blur(6px);';
  modal.innerHTML =
    '<div class="w-full max-w-md rounded-3xl p-5 space-y-3.5 max-h-[90vh] overflow-y-auto" style="background:linear-gradient(180deg,#FFFDF9,#F6ECDE);border:2.5px solid #E5D3BC;box-shadow:0 24px 60px rgba(36,24,16,0.32);color:#2D2118;">' +
      '<div class="flex items-start justify-between gap-2">' +
        '<span class="px-3 py-1 rounded-full text-[11px] font-extrabold" style="background:#ECE0FA;color:#5B3DC4;">🔒 Auto-Locked Digital Drop</span>' +
        '<button type="button" id="closeDropDetailModal" class="w-8 h-8 rounded-full font-extrabold text-sm cursor-pointer" style="background:#EFE2CE;color:#2D2118;">✕</button>' +
      '</div>' +
      (pImg ? '<div class="rounded-2xl overflow-hidden max-h-48 border border-white"><img src="' + escapeHtml(pImg) + '" alt="" class="w-full h-44 object-cover" /></div>' : '') +
      '<div>' +
        '<h3 class="font-clay-display text-xl font-bold leading-snug" style="color:#2D2118;">' + escapeHtml(prod.title) + '</h3>' +
        (prod.description ? '<p class="text-xs font-semibold leading-relaxed mt-1" style="color:#5C4B3E;">' + escapeHtml(prod.description) + '</p>' : '') +
      '</div>' +
      (highlights.length ? '<div class="rounded-2xl p-3 space-y-1.5" style="background:rgba(255,255,255,0.82);border:1.5px solid #E9D9C5;"><p class="text-[11px] font-extrabold" style="color:#5B3DC4;">What&#39;s Included:</p>' + highlights.map(function (h) { return '<p class="text-xs font-bold" style="color:#2D2118;">✓ ' + escapeHtml(h) + '</p>'; }).join('') + '</div>' : '') +
      (basePriceNum > 0 && cfg.coupons.length ? (
        '<div class="flex gap-2">' +
          '<input id="pubDropCouponInp" type="text" placeholder="Have a coupon code?" class="flex-1 px-3 py-2 rounded-xl text-xs font-bold uppercase" style="background:#FFFBF5;border:1.5px solid #DFCBB0;color:#2D2118;" />' +
          '<button type="button" id="pubDropApplyCoupon" class="px-3.5 py-2 rounded-xl text-xs font-extrabold cursor-pointer" style="background:#2D2118;color:#FFFDF8;">Apply</button>' +
        '</div>' +
        '<p id="pubDropCouponMsg" class="text-[11px] font-bold hidden"></p>'
      ) : '') +
      '<div class="rounded-2xl p-3 flex items-center justify-between" style="background:#FFF7F0;border:1.5px solid #EFC6B1;">' +
        '<span class="text-xs font-bold" style="color:#5C4B3E;">Total Price</span>' +
        '<span id="pubDropFinalPrice" class="font-clay-display text-lg font-bold" style="color:#C96F53;">' + (basePriceNum > 0 ? (currSym + basePriceNum) : 'Free / Open') + '</span>' +
      '</div>' +
      '<div class="space-y-2">' +
        '<a href="' + escapeHtml(payUrl) + '" target="_blank" rel="noopener noreferrer" class="w-full py-3 rounded-2xl text-sm font-extrabold flex items-center justify-center gap-2" style="background:linear-gradient(180deg,#DC8467,#C2674A);color:#FFFDF8;box-shadow:0 8px 18px rgba(194,103,74,0.30);">⚡ Proceed to Secure Payment →</a>' +
        '<button type="button" id="pubDropUnlockJump" class="w-full py-2.5 rounded-2xl text-xs font-extrabold cursor-pointer" style="background:#ECE0FA;color:#4C2F8A;">🔑 Already Paid? Submit Order / Unlock File</button>' +
      '</div>' +
      ((cfg.settings.refundPolicy || cfg.settings.support) ? (
        '<div class="text-[10.5px] font-semibold pt-2 border-t space-y-0.5" style="border-color:#E5D3BC;color:#6B5D52;">' +
          (cfg.settings.refundPolicy ? '<p>🛡️ ' + escapeHtml(cfg.settings.refundPolicy) + '</p>' : '') +
          (cfg.settings.support ? '<p>📩 Support: ' + escapeHtml(cfg.settings.support) + '</p>' : '') +
        '</div>'
      ) : '') +
    '</div>';
  document.body.appendChild(modal);

  modal.addEventListener('click', function (ev) { if (ev.target === modal) modal.remove(); });
  modal.querySelector('#closeDropDetailModal')?.addEventListener('click', function () { modal.remove(); });
  modal.querySelector('#pubDropUnlockJump')?.addEventListener('click', function () {
    modal.remove();
    if (typeof openPublicOrderUnlockModal === 'function') openPublicOrderUnlockModal(currentPublicProfile);
  });
  const applyBtn = modal.querySelector('#pubDropApplyCoupon');
  if (applyBtn) {
    applyBtn.addEventListener('click', function () {
      const code = (modal.querySelector('#pubDropCouponInp')?.value || '').trim().toUpperCase();
      const msgEl = modal.querySelector('#pubDropCouponMsg');
      const priceEl = modal.querySelector('#pubDropFinalPrice');
      const found = (cfg.coupons || []).find(function (c) { return c && c.active !== false && String(c.code || '').toUpperCase() === code; });
      if (!found) {
        if (msgEl) { msgEl.textContent = '❌ Invalid or inactive coupon code.'; msgEl.style.color = '#991B1B'; msgEl.classList.remove('hidden'); }
        return;
      }
      if (found.expiry && new Date(found.expiry + 'T23:59:59').getTime() < Date.now()) {
        if (msgEl) { msgEl.textContent = '⏳ This coupon has expired.'; msgEl.style.color = '#B45309'; msgEl.classList.remove('hidden'); }
        return;
      }
      const disc = found.type === 'flat' ? Number(found.value || 0) : Math.round(basePriceNum * Number(found.value || 0) / 100);
      const finalAmt = Math.max(0, basePriceNum - disc);
      if (priceEl) priceEl.textContent = currSym + finalAmt + ' (Saved ' + currSym + Math.min(basePriceNum, disc) + ')';
      if (msgEl) { msgEl.textContent = '✅ Coupon ' + found.code + ' applied!'; msgEl.style.color = '#166534'; msgEl.classList.remove('hidden'); }
    });
  }
}

// Delegated listeners for v98 Digital Drops Pro (Dashboard + Public Profile)
(function () {
  if (typeof document === 'undefined' || window._v98DropsBound) return;
  window._v98DropsBound = true;

  document.addEventListener('click', async function (ev) {
    const detBtn = ev.target && ev.target.closest ? ev.target.closest('[data-open-drop-detail]') : null;
    if (detBtn) {
      ev.preventDefault();
      ev.stopPropagation();
      openPublicDropDetailsModal(detBtn.getAttribute('data-open-drop-detail'));
      return;
    }
    const togC = ev.target && ev.target.closest ? ev.target.closest('[data-toggle-coupon]') : null;
    if (togC) {
      const idx = Number(togC.getAttribute('data-toggle-coupon'));
      const cfg = getDropsConfig(currentProfile);
      if (cfg.coupons[idx]) {
        cfg.coupons[idx].active = cfg.coupons[idx].active === false ? true : false;
        await saveDropsConfig(cfg);
        renderDropsCouponsAndBundles();
      }
      return;
    }
    const delC = ev.target && ev.target.closest ? ev.target.closest('[data-del-coupon]') : null;
    if (delC) {
      const idx = Number(delC.getAttribute('data-del-coupon'));
      const cfg = getDropsConfig(currentProfile);
      cfg.coupons.splice(idx, 1);
      await saveDropsConfig(cfg);
      renderDropsCouponsAndBundles();
      showToast('Coupon removed');
      return;
    }
    const delB = ev.target && ev.target.closest ? ev.target.closest('[data-del-bundle]') : null;
    if (delB) {
      const idx = Number(delB.getAttribute('data-del-bundle'));
      const cfg = getDropsConfig(currentProfile);
      cfg.bundles.splice(idx, 1);
      await saveDropsConfig(cfg);
      renderDropsCouponsAndBundles();
      showToast('Bundle removed');
      return;
    }
  });

  document.addEventListener('submit', async function (ev) {
    if (ev.target && ev.target.id === 'dropsCouponForm') {
      ev.preventDefault();
      const code = (document.getElementById('dcCode')?.value || '').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '');
      const type = document.getElementById('dcType')?.value || 'percent';
      const val = Number(document.getElementById('dcValue')?.value || 0);
      const expiry = document.getElementById('dcExpiry')?.value || '';
      if (!code || val <= 0) return showToast('Enter a valid code and discount value');
      if (type === 'percent' && val > 100) return showToast('Percentage cannot exceed 100%');
      const cfg = getDropsConfig(currentProfile);
      cfg.coupons = cfg.coupons.filter(function (c) { return String(c.code || '').toUpperCase() !== code; });
      cfg.coupons.unshift({ code: code, type: type, value: val, expiry: expiry, active: true });
      if (await saveDropsConfig(cfg)) {
        ev.target.reset();
        renderDropsCouponsAndBundles();
        showToast('Coupon ' + code + ' saved!');
      }
    } else if (ev.target && ev.target.id === 'dropsBundleForm') {
      ev.preventDefault();
      const title = (document.getElementById('dbTitle')?.value || '').trim();
      const price = (document.getElementById('dbPrice')?.value || '').trim();
      const save = (document.getElementById('dbSave')?.value || '').trim();
      const payUrl = (document.getElementById('dbPayUrl')?.value || '').trim();
      const dropIds = Array.from(document.querySelectorAll('.db-drop-chk:checked')).map(function (c) { return c.value; });
      if (!title || !price || !payUrl) return showToast('Fill bundle name, price & payment link');
      const cfg = getDropsConfig(currentProfile);
      cfg.bundles.unshift({ id: 'bnd_' + Date.now(), title: title, price: price, save: save, payUrl: payUrl, dropIds: dropIds });
      if (await saveDropsConfig(cfg)) {
        ev.target.reset();
        renderDropsCouponsAndBundles();
        showToast('Bundle published on your profile!');
      }
    } else if (ev.target && ev.target.id === 'dropsSettingsForm') {
      ev.preventDefault();
      const cfg = getDropsConfig(currentProfile);
      cfg.settings = {
        support: (document.getElementById('dsSupport')?.value || '').trim(),
        refundPolicy: (document.getElementById('dsRefundPolicy')?.value || '').trim()
      };
      if (await saveDropsConfig(cfg)) showToast('Digital Store settings saved!');
    }
  });

  document.addEventListener('input', function (ev) {
    if (ev.target && ev.target.id === 'dropsCustSearchInput') renderDropsCustomersList();
  });

  document.addEventListener('click', async function (ev) {
    if (ev.target && ev.target.id === 'exportCustomersCsvBtn') {
      if (!currentOrders || !currentOrders.length) return showToast('No customers to export yet');
      const rows = [['Name', 'Email', 'Product', 'Amount', 'Status', 'Date']];
      currentOrders.forEach(function (o) { rows.push([o.buyer_name, o.buyer_email, o.product_title, o.amount_display, o.status, o.created_at]); });
      const csv = rows.map(function (r) { return r.map(function (v) { return '"' + String(v || '').replace(/"/g, '""') + '"'; }).join(','); }).join('\n');
      const blob = new Blob([csv], { type: 'text/csv' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'beeasy-customers.csv'; a.click();
      showToast('Customers CSV downloaded!');
    } else if (ev.target && ev.target.id === 'dropsAiWriteCopyBtn') {
      const idea = (document.getElementById('dropsAiIdeaInp')?.value || '').trim();
      if (!idea) return showToast('Enter a product name or idea first!');
      const btn = ev.target;
      const box = document.getElementById('dropsAiOutputBox');
      const out = document.getElementById('dropsAiOutputText');
      btn.disabled = true; btn.textContent = '✨ Writing...';
      try {
        const apiBase = (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost' || window.location.hostname === '')
          ? LIVE_PUBLIC_ORIGIN : window.location.origin;
        const res = await fetch(apiBase + '/api/bio-ai', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            mode: 'copy',
            name: (currentProfile && currentProfile.name) || 'Creator',
            handle: (currentProfile && currentProfile.handle) || 'creator',
            brandVoice: (typeof getAiBrandVoice === 'function' ? getAiBrandVoice() : null),
            prompt: 'Write a short, high-converting digital product sales pitch for "' + idea + '": 1) Catchy 1-line description (max 140 chars), 2) 3 short "What\'s Included" items separated by commas. Keep it super simple and clear.'
          })
        });
        const data = await res.json();
        const txt = (data && (data.reply || data.response || data.answer)) || ('Get instant access to ' + idea + ' — practical, ready-to-use and beginner friendly.');
        if (out) out.textContent = txt;
        if (box) box.classList.remove('hidden');
      } catch (_) {
        showToast('AI helper is busy — try again in a moment');
      } finally {
        btn.disabled = false; btn.textContent = '✨ Write Copy';
      }
    } else if (ev.target && ev.target.id === 'dropsAiUseInFormBtn') {
      const idea = (document.getElementById('dropsAiIdeaInp')?.value || '').trim();
      const txt = (document.getElementById('dropsAiOutputText')?.textContent || '').trim();
      const launchBtn = document.querySelector('#sec-drops [data-quick-prod="ebook"]');
      if (launchBtn) launchBtn.click();
      setTimeout(function () {
        const t = document.getElementById('prodTitle');
        const d = document.getElementById('prodDesc');
        if (t && idea) t.value = idea;
        if (d && txt) d.value = txt.slice(0, 220);
      }, 120);
    }
  });
})();


// ============================================================
// v99 BEEASY AI BRAIN STUDIO — CUTE, NEAT & CONTEXT-AWARE
// ============================================================
function getAiPrefsObj() {
  const s = getSocialsObj(currentProfile);
  const p = (s && s._aiPrefs && typeof s._aiPrefs === 'object') ? s._aiPrefs : {};
  return {
    voice: (p.voice && typeof p.voice === 'object') ? p.voice : {},
    saved: Array.isArray(p.saved) ? p.saved : []
  };
}

function getAiBrandVoice() {
  return getAiPrefsObj().voice || {};
}

async function saveAiPrefsObj(nextPrefs) {
  if (!currentProfile || !currentUser) return false;
  const socials = Object.assign({}, getSocialsObj(currentProfile));
  socials._aiPrefs = nextPrefs;
  const { error } = await sb.from('profiles').update({ socials: socials }).eq('id', currentUser.id);
  if (error) {
    showToast('Could not save AI preferences: ' + error.message);
    return false;
  }
  currentProfile.socials = socials;
  updateAiWorkspaceContextBar();
  return true;
}

function updateAiWorkspaceContextBar() {
  const linksCnt = Array.isArray(currentLinks) ? currentLinks.length : 0;
  const pMeta = getProductMetaMap(currentProfile);
  const prods = Array.isArray(currentProducts) ? currentProducts : [];
  const dropsCnt = prods.filter(function (p) {
    const m = pMeta[p.id] || {};
    return isMetaLocked(m) || (m.productType && m.productType !== 'affiliate');
  }).length;
  const shopCnt = Math.max(0, prods.length - dropsCnt);
  const socAna = (getSocialsObj(currentProfile)._analytics || {});
  const clicksTot = (Number(socAna.totalLinkClicks) || 0) + (Number(socAna.totalShopClicks) || 0);
  const v = getAiBrandVoice();
  const setT = function (id, txt) { const el = document.getElementById(id); if (el) el.textContent = txt; };
  setT('aiBrainLinksPill', '🔗 ' + linksCnt + (linksCnt === 1 ? ' Link' : ' Links'));
  setT('aiBrainShopPill', '🛍️ ' + shopCnt + ' Shop');
  setT('aiBrainDropsPill', '💎 ' + dropsCnt + (dropsCnt === 1 ? ' Drop' : ' Drops'));
  setT('aiBrainClicksPill', '👆 ' + clicksTot + ' Clicks');
  setT('aiBrainVoicePill', '🎭 Voice: ' + (v.niche ? v.niche.slice(0, 18) : 'Default'));
}

function loadAiBrandVoiceForm() {
  const v = getAiBrandVoice();
  const setV = function (id, val) { const el = document.getElementById(id); if (el) el.value = val || ''; };
  setV('aiBvNiche', v.niche || '');
  setV('aiBvTone', v.tone || 'Warm & Friendly');
  setV('aiBvAudience', v.audience || '');
  setV('aiBvGoal', v.goal || '');
}

function renderSavedAiDrafts() {
  const el = document.getElementById('aiSavedDraftsList');
  const cntEl = document.getElementById('aiSavedCountPill');
  const saved = getAiPrefsObj().saved || [];
  if (cntEl) cntEl.textContent = saved.length + ' saved';
  if (!el) return;
  if (!saved.length) {
    el.innerHTML = '<div class="rounded-2xl p-6 text-center text-xs font-semibold" style="background:rgba(255,255,255,0.75);color:#5B4C3F;border:1.5px dashed #C5E2CE;">No saved AI drafts yet. Tap <b>💾 Save</b> in AI Copilot to keep your favorite bios, scripts or emails here!</div>';
    return;
  }
  el.innerHTML = saved.map(function (item, idx) {
    return '<div class="rounded-2xl p-3.5 space-y-2" style="background:rgba(255,255,255,0.92);border:1.5px solid #D8EBDD;">' +
      '<div class="flex items-center justify-between gap-2">' +
        '<span class="text-[10.5px] font-extrabold" style="color:#256A46;">📌 ' + escapeHtml(item.label || 'Saved Draft') + '</span>' +
        '<span class="text-[10px] font-semibold" style="color:#7C6A5B;">' + escapeHtml(item.date || '') + '</span>' +
      '</div>' +
      '<p class="text-xs font-semibold whitespace-pre-wrap leading-relaxed" style="color:#2D2118;">' + escapeHtml(item.text || '') + '</p>' +
      '<div class="flex flex-wrap items-center gap-1.5 pt-1">' +
        '<button type="button" data-copy-ai-draft="' + idx + '" class="px-2.5 py-1 rounded-lg text-[10.5px] font-extrabold cursor-pointer" style="background:#EFE2CE;color:#2D2118;">📋 Copy</button>' +
        '<button type="button" data-apply-ai-bio="' + idx + '" class="px-2.5 py-1 rounded-lg text-[10.5px] font-extrabold cursor-pointer" style="background:#DDF3E4;color:#166534;">✨ Apply as Bio</button>' +
        '<button type="button" data-del-ai-draft="' + idx + '" class="px-2.5 py-1 rounded-lg text-[10.5px] font-extrabold cursor-pointer" style="background:#FCE8E6;color:#991B1B;">Delete</button>' +
      '</div>' +
    '</div>';
  }).join('');
}

(function () {
  if (typeof document === 'undefined' || window._v99AiStudioBound) return;
  window._v99AiStudioBound = true;

  document.addEventListener('click', async function (ev) {
    // 1. Switch 3-Mode Cute AI Studio Tabs
    const tabBtn = ev.target && ev.target.closest ? ev.target.closest('[data-ai-studio-tab]') : null;
    if (tabBtn) {
      const target = tabBtn.getAttribute('data-ai-studio-tab');
      document.querySelectorAll('[data-ai-studio-tab]').forEach(function (b) { b.classList.toggle('is-active', b === tabBtn); });
      document.querySelectorAll('[data-ai-studio-panel]').forEach(function (p) {
        p.classList.toggle('hidden', p.getAttribute('data-ai-studio-panel') !== target);
      });
      updateAiWorkspaceContextBar();
      if (target === 'voice') { loadAiBrandVoiceForm(); renderSavedAiDrafts(); }
      return;
    }

    // 2. Click any of the 6 Creator Studio Template Cards -> Jump cleanly to AI Copilot & run prompt
    const tplBtn = ev.target && ev.target.closest ? ev.target.closest('[data-ai-tpl]') : null;
    if (tplBtn) {
      const promptTxt = tplBtn.getAttribute('data-ai-tpl') || '';
      const chatTab = document.querySelector('[data-ai-studio-tab="chat"]');
      if (chatTab) chatTab.click();
      const inp = document.getElementById('aiDashChatInput');
      const form = document.getElementById('aiDashChatForm');
      if (inp && form && promptTxt) {
        inp.value = promptTxt;
        form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
      }
      return;
    }

    // 3. Save Last Bot Reply to Saved AI Drafts
    if (ev.target && ev.target.id === 'aiSaveLastReplyBtn') {
      const bubbles = document.querySelectorAll('#aiDashChatMessages .bio-ai-bubble.is-bot');
      const last = bubbles.length ? bubbles[bubbles.length - 1] : null;
      const txt = last ? (last.innerText || last.textContent || '').trim() : '';
      if (!txt || txt.length < 15) return showToast('Ask Beeasy AI something first to save a reply!');
      const prefs = getAiPrefsObj();
      prefs.saved.unshift({ label: 'AI Copilot Draft', text: txt.slice(0, 900), date: new Date().toLocaleDateString() });
      prefs.saved = prefs.saved.slice(0, 20);
      if (await saveAiPrefsObj(prefs)) {
        renderSavedAiDrafts();
        showToast('💾 Saved to Brand Voice & Saved!');
      }
      return;
    }

    // 4. Reset Brand Voice
    if (ev.target && ev.target.id === 'aiClearVoiceBtn') {
      const prefs = getAiPrefsObj();
      prefs.voice = {};
      if (await saveAiPrefsObj(prefs)) {
        loadAiBrandVoiceForm();
        showToast('Brand Voice reset to default');
      }
      return;
    }

    // 5. Saved Draft Actions (Copy / Apply as Bio with confirmation / Delete)
    const copyD = ev.target && ev.target.closest ? ev.target.closest('[data-copy-ai-draft]') : null;
    if (copyD) {
      const idx = Number(copyD.getAttribute('data-copy-ai-draft'));
      const item = (getAiPrefsObj().saved || [])[idx];
      if (item && navigator.clipboard) navigator.clipboard.writeText(item.text || '').catch(function () {});
      showToast('Copied to clipboard!');
      return;
    }
    const applyBio = ev.target && ev.target.closest ? ev.target.closest('[data-apply-ai-bio]') : null;
    if (applyBio) {
      const idx = Number(applyBio.getAttribute('data-apply-ai-bio'));
      const item = (getAiPrefsObj().saved || [])[idx];
      if (!item || !currentUser) return;
      const cleanBio = String(item.text || '').replace(/\s+/g, ' ').trim().slice(0, 160);
      if (!window.confirm('Apply this text as your live Beeasy.bio profile bio?\n\n"' + cleanBio + '"')) return;
      const { error } = await sb.from('profiles').update({ bio: cleanBio }).eq('id', currentUser.id);
      if (error) return showToast('Could not update bio: ' + error.message);
      currentProfile.bio = cleanBio;
      const bioInp = document.getElementById('inpBio');
      if (bioInp) bioInp.value = cleanBio;
      renderLivePreview();
      showToast('✨ Live profile bio updated!');
      return;
    }
    const delD = ev.target && ev.target.closest ? ev.target.closest('[data-del-ai-draft]') : null;
    if (delD) {
      const idx = Number(delD.getAttribute('data-del-ai-draft'));
      const prefs = getAiPrefsObj();
      prefs.saved.splice(idx, 1);
      if (await saveAiPrefsObj(prefs)) {
        renderSavedAiDrafts();
        showToast('Draft deleted');
      }
      return;
    }

    // Refresh brain pills whenever user opens Beeasy AI sidebar section
    const navAi = ev.target && ev.target.closest ? ev.target.closest('[data-section="ai"]') : null;
    if (navAi) setTimeout(updateAiWorkspaceContextBar, 80);
  });

  document.addEventListener('submit', async function (ev) {
    if (ev.target && ev.target.id === 'aiBrandVoiceForm') {
      ev.preventDefault();
      const prefs = getAiPrefsObj();
      prefs.voice = {
        niche: (document.getElementById('aiBvNiche')?.value || '').trim(),
        tone: (document.getElementById('aiBvTone')?.value || 'Warm & Friendly').trim(),
        audience: (document.getElementById('aiBvAudience')?.value || '').trim(),
        goal: (document.getElementById('aiBvGoal')?.value || '').trim()
      };
      if (await saveAiPrefsObj(prefs)) showToast('🎭 Brand Voice saved!');
    }
  });
})();

// ============================================================
// v101 POST-LOGIN ANIMATED 3D CLAY FEATURE GUIDE MODAL
// ============================================================
function openWelcomeTourModal() {
  const modal = document.getElementById('welcomeTourModal');
  if (!modal) return;
  const nameEl = document.getElementById('tourCreatorName');
  const handleEl = document.getElementById('tourHandlePill');
  const chk = document.getElementById('tourDontShowAgainChk');
  if (nameEl && currentProfile && currentProfile.name) {
    nameEl.textContent = String(currentProfile.name).split(' ')[0] || 'Creator';
  }
  if (handleEl && currentProfile && currentProfile.handle) {
    handleEl.textContent = 'beeasy.bio/@' + currentProfile.handle;
  }
  if (chk) {
    try { chk.checked = localStorage.getItem('beeasy_hide_welcome_tour') === '1'; } catch (_) {}
  }
  modal.classList.remove('hidden');
}

function closeWelcomeTourModal() {
  const modal = document.getElementById('welcomeTourModal');
  if (!modal) return;
  const chk = document.getElementById('tourDontShowAgainChk');
  try {
    if (chk && chk.checked) {
      localStorage.setItem('beeasy_hide_welcome_tour', '1');
    } else if (chk) {
      localStorage.removeItem('beeasy_hide_welcome_tour');
    }
    sessionStorage.removeItem('beeasy_just_logged_in');
  } catch (_) {}
  modal.classList.add('hidden');
}

(function initWelcomeTourV101() {
  if (typeof document === 'undefined' || window._v101WelcomeTourBound) return;
  window._v101WelcomeTourBound = true;

  document.addEventListener('click', function (ev) {
    const t = ev.target;
    if (!t) return;
    if (t.id === 'closeWelcomeTourX' || t.id === 'closeWelcomeTourBtn' || t.id === 'welcomeTourModal') {
      closeWelcomeTourModal();
      return;
    }
    const openBtn = t.closest ? t.closest('#openWelcomeTourBtn') : null;
    if (openBtn) {
      openWelcomeTourModal();
      return;
    }
    const goBtn = t.closest ? t.closest('[data-tour-go]') : null;
    if (goBtn) {
      const dest = goBtn.getAttribute('data-tour-go');
      closeWelcomeTourModal();
      if (dest === 'copy-link') {
        const url = currentProfile && currentProfile.handle ? getPublicProfileUrl(currentProfile.handle) : window.location.origin;
        if (navigator.clipboard) navigator.clipboard.writeText(url).catch(function () {});
        showToast('🚀 Public link copied: ' + url.replace(/^https?:\/\//, ''));
      } else if (dest && typeof switchSection === 'function') {
        switchSection(dest);
      }
    }
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') {
      const modal = document.getElementById('welcomeTourModal');
      if (modal && !modal.classList.contains('hidden')) closeWelcomeTourModal();
    }
  });

  // Auto-pop smoothly right after login (when dashboard finishes loading profile)
  let tourTries = 0;
  const tourPoll = setInterval(function () {
    tourTries++;
    const loader = document.getElementById('dashboardLoader');
    const modal = document.getElementById('welcomeTourModal');
    if (!modal) { clearInterval(tourPoll); return; }
    const isLoaded = currentProfile && (!loader || loader.classList.contains('hidden') || loader.style.display === 'none');
    if (isLoaded) {
      clearInterval(tourPoll);
      let justLoggedIn = false;
      let hideAuto = false;
      try {
        justLoggedIn = sessionStorage.getItem('beeasy_just_logged_in') === '1';
        hideAuto = localStorage.getItem('beeasy_hide_welcome_tour') === '1';
      } catch (_) {}
      if ((justLoggedIn && !hideAuto) || (!hideAuto && !sessionStorage.getItem('beeasy_tour_shown_session'))) {
        try {
          sessionStorage.removeItem('beeasy_just_logged_in');
          sessionStorage.setItem('beeasy_tour_shown_session', '1');
        } catch (_) {}
        setTimeout(openWelcomeTourModal, 420);
      }
    } else if (tourTries >= 50) {
      clearInterval(tourPoll);
    }
  }, 200);
})();

// ============================================================
// v104 DEEP-EXPLAIN UNDERLINED 3D CLAY AI COACH CARD (ALL SECTIONS)
// ============================================================
const LEFT_HELPER_GUIDES = {
  overview: {
    ico: '🏠',
    title: 'Your Home Hub',
    target: '#copyUrlTopBtn',
    steps: [
      '<strong>Copy your live link</strong> at the top and paste it into your Instagram, YouTube &amp; WhatsApp bio.',
      'Follow the <strong>3 simple left-menu steps</strong>: Build My Page → Earn Money → Grow &amp; AI.',
      'Check your <strong>real-time views &amp; clicks</strong> here anytime without refreshing.'
    ],
    what: 'Connects every link, shop pick, digital drop &amp; booking into one fast 3D Clay page.',
    love: 'Your audience stops searching across 5 apps — they find everything you offer in 1 cozy tap!'
  },
  profile: {
    ico: '✨',
    title: 'My Profile & Bio',
    target: '#inpBio',
    steps: [
      '<strong>Upload a clear photo</strong> so fans recognize you in 1 second.',
      'Write a <strong>short 1-line bio</strong> saying who you are &amp; what value you share.',
      'Paste your <strong>Instagram, YouTube, Snapchat &amp; WhatsApp</strong> handles and hit Save.'
    ],
    what: 'Updates your live /@username header, social icons &amp; preview immediately.',
    love: 'A real face + warm bio builds instant trust — new visitors feel connected and click 2x more!'
  },
  links: {
    ico: '🔗',
    title: 'My Smart Links',
    target: '#newLinkUrl',
    steps: [
      '<strong>Paste any URL</strong> — Beeasy auto-fills the title, platform icon &amp; cover photo.',
      'Add a <strong>Badge (NEW / HOT / SALE)</strong> or tap <strong>✨ AI Polish</strong> for a higher-click title.',
      '<strong>Pin your #1 link</strong> to the top so everyone sees your most important offer first.'
    ],
    what: 'Auto-groups your links into neat 3D Clay sections (Videos, Socials, Shopping &amp; Quick Links).',
    love: 'Fans love visual thumbnail cards over boring text links — they spot your latest video or deal immediately!'
  },
  appearance: {
    ico: '🎨',
    title: '8 3D Clay Worlds',
    target: '#sec-appearance',
    steps: [
      '<strong>Preview all 8 Clay Worlds</strong> (Peach, Sakura, Ocean, Lavender, Mint, Midnight, Strawberry, Castle).',
      'Tap your favorite world to <strong>apply it in 1 click</strong> with zero coding.',
      'Check <strong>Live Preview</strong> to see how your page shines on phones.'
    ],
    what: 'Styles your entire public profile with tactile 3D Clay colors, shadows &amp; matching buttons.',
    love: 'Your page looks like a handcrafted personal brand instead of a generic list — followers remember you!'
  },
  shop: {
    ico: '🛍️',
    title: 'Affiliate Mini-Shop',
    target: '#prodUrl',
    steps: [
      '<strong>Paste any Amazon, Flipkart, Meesho or Myntra link</strong> — photo &amp; price auto-fill.',
      'Add a <strong>Brand name, Coupon Code</strong> or tap <strong>✨ AI Write Pitch</strong> for an honest 1-liner.',
      'Mark your best pick <strong>★ Featured</strong> so it sits right at the top of your Shop tab.'
    ],
    what: 'Creates a zero-lock curated storefront that opens your affiliate link directly so you keep 100% commission.',
    love: 'Followers never have to comment "link please?" — they copy your coupon &amp; buy in 1 tap!'
  },
  drops: {
    ico: '💎',
    title: 'Digital Drops Studio',
    target: '#sec-drops [data-quick-prod="ebook"]',
    steps: [
      'Pick a format (<strong>E-Book, PDF, Template, Preset or Service</strong>) and set your price.',
      'Paste your <strong>secret download link</strong> — Auto-Lock keeps it 100% hidden until payment succeeds.',
      'Add <strong>Discount Coupons &amp; Value Bundles</strong> in the tabs to double your sales (0% platform fee).'
    ],
    what: 'Turns your bio into a Mini-Gumroad store with automatic buyer unlocks &amp; revenue tracking in your currency.',
    love: 'Buyers get safe, instant access right after paying — and feel confident with your support &amp; refund note!'
  },
  bookings: {
    ico: '📅',
    title: '1:1 Bookings Studio',
    target: '#sec-bookings',
    steps: [
      'Create a <strong>free or paid 1:1 session</strong> (call, audit, coaching or consulting).',
      'Set your <strong>duration, price &amp; available days</strong> — it goes live on your public Book tab.',
      'Confirm incoming requests from your private <strong>Booking Inbox in 1 tap</strong> via WhatsApp or Email.'
    ],
    what: 'Lets fans &amp; brands book your time directly without messy DM back-and-forth.',
    love: 'Clients love picking a slot in 10 seconds and getting a fast, personal confirmation from you!'
  },
  ai: {
    ico: '🤖',
    title: 'Beeasy AI Brain',
    target: '#aiDashChatInput',
    steps: [
      'Ask anything in <strong>English, Punjabi or Hindi</strong> — or tap a <strong>Creator Studio card</strong>.',
      'Save your <strong>Brand Voice</strong> once so AI always writes in your exact style &amp; local currency.',
      'Tap <strong>💾 Save</strong> on your favorite reply or <strong>✨ Apply as Bio</strong> with 1 click.'
    ],
    what: 'Reads your real links, shop, drops, revenue &amp; country to write bios, Reel hooks, pitches &amp; growth plans.',
    love: 'Sharper bios, punchier titles &amp; clearer offers make your whole page feel pro and boost audience clicks!'
  },
  analytics: {
    ico: '📊',
    title: 'Live Analytics',
    target: '#sec-analytics',
    steps: [
      'Check your <strong>real Visitors, Link Clicks &amp; Shop Clicks</strong> in the top cards.',
      'See your <strong>Top Countries &amp; Devices</strong> to understand who watches you most.',
      'Spot your <strong>#1 clicked link/product</strong> and Pin it higher for even more conversions.'
    ],
    what: 'Tracks every real visit &amp; click automatically every 25 seconds — zero fake numbers.',
    love: 'When you highlight what your audience already clicks most, they get more of what they genuinely want!'
  },
  qr: {
    ico: '📱',
    title: 'Smart QR Studio',
    target: '#sec-qr',
    steps: [
      'Customize your <strong>branded 3D Clay QR card</strong> with your live handle.',
      'Tap <strong>Download PNG</strong> to save a crisp, print-ready code.',
      'Drop it into <strong>Reels, YouTube outros, visiting cards or shop counters</strong>.'
    ],
    what: 'Turns offline viewers &amp; TV/desktop watchers into instant mobile visitors.',
    love: 'People love scanning a cute QR in 1 second instead of spelling out long usernames!'
  },
  growth: {
    ico: '📣',
    title: 'Growth Tools',
    target: '#sec-growth',
    steps: [
      'Turn on your <strong>Top Announcement Banner</strong> for new drops, sales or videos.',
      'Enable the <strong>WhatsApp Button</strong> for fast fan or brand inquiries.',
      'Activate <strong>Lead Capture</strong> to collect real fan emails right on your page.'
    ],
    what: 'Captures attention the moment someone lands and builds your own direct audience list.',
    love: 'Visitors immediately see your newest update and can message you in 1 tap with zero friction!'
  },
  preview: {
    ico: '👀',
    title: 'Live Preview',
    target: '#sec-preview',
    steps: [
      'Inspect your <strong>exact public page</strong> in mobile &amp; desktop view.',
      'Test your <strong>Links, Shop, Digital Drops &amp; Book tabs</strong> just like a fan.',
      'Tap <strong>Open Live</strong> to view your real public URL.'
    ],
    what: 'Shows every edit in real time before you announce your link to followers.',
    love: 'A polished, tested page ensures every visitor gets a smooth, delightful first impression!'
  },
  settings: {
    ico: '⚙️',
    title: 'Settings & Auto-Repair',
    target: '#sec-settings',
    steps: [
      'Manage your <strong>@username handle</strong> &amp; account details cleanly.',
      'Switch your <strong>preferred currency</strong> anytime from the top bar.',
      'Use <strong>1-Click Auto-Repair</strong> if anything ever feels out of sync.'
    ],
    what: 'Keeps your workspace fast, secure, and self-healing on Cloudflare global edge.',
    love: 'Fast loading and zero broken links keep your audience happy every single time they tap!'
  }
};

window._clayLhState = { timerId: null, secsLeft: 30, paused: false, currentKey: 'overview' };

function hideLeftSectionHelper() {
  const card = document.getElementById('clayLeftHelperCard');
  if (card) card.classList.add('hidden');
  if (window._clayLhState.timerId) {
    clearInterval(window._clayLhState.timerId);
    window._clayLhState.timerId = null;
  }
}

function spotlightCurrentSectionTarget(sectionKey) {
  const g = LEFT_HELPER_GUIDES[sectionKey] || LEFT_HELPER_GUIDES.overview;
  if (!g || !g.target) return;
  const el = document.querySelector(g.target);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  el.classList.remove('clay-spotlight-ring');
  void el.offsetWidth;
  el.classList.add('clay-spotlight-ring');
  setTimeout(function () { el.classList.remove('clay-spotlight-ring'); }, 3500);
}

function showLeftSectionHelper(sectionKey) {
  const card = document.getElementById('clayLeftHelperCard');
  if (!card) return;
  const key = LEFT_HELPER_GUIDES[sectionKey] ? sectionKey : 'overview';
  const g = LEFT_HELPER_GUIDES[key];
  window._clayLhState.currentKey = key;
  window._clayLhState.secsLeft = 30;
  window._clayLhState.paused = false;

  const setT = function (id, txt) { const el = document.getElementById(id); if (el) el.textContent = txt; };
  setT('clayLhIcon', g.ico);
  setT('clayLhTitle', g.title);
  setT('clayLhWhat', g.what);
  setT('clayLhLove', g.love);
  setT('clayLhTimer', '30s');

  const stepsEl = document.getElementById('clayLhSteps');
  if (stepsEl) {
    stepsEl.innerHTML = (g.steps || []).map(function (st) { return '<li>' + st + '</li>'; }).join('');
  }
  const aiBox = document.getElementById('clayLhAiBox');
  if (aiBox) aiBox.classList.add('hidden');

  const bar = document.getElementById('clayLhProgressBar');
  if (bar) {
    bar.style.transition = 'none';
    bar.style.width = '100%';
    void bar.offsetWidth;
    bar.style.transition = 'width 1s linear';
  }

  card.classList.remove('hidden');
  card.style.animation = 'none';
  void card.offsetWidth;
  card.style.animation = '';

  if (window._clayLhState.timerId) clearInterval(window._clayLhState.timerId);
  window._clayLhState.timerId = setInterval(function () {
    if (window._clayLhState.paused) return;
    window._clayLhState.secsLeft -= 1;
    const left = Math.max(0, window._clayLhState.secsLeft);
    setT('clayLhTimer', left + 's');
    if (bar) bar.style.width = ((left / 30) * 100) + '%';
    if (left <= 0) hideLeftSectionHelper();
  }, 1000);
}

async function runLeftHelperAiCoach() {
  const btn = document.getElementById('clayLhAiBtn');
  const box = document.getElementById('clayLhAiBox');
  const txtEl = document.getElementById('clayLhAiText');
  const key = window._clayLhState.currentKey || 'overview';
  const g = LEFT_HELPER_GUIDES[key] || LEFT_HELPER_GUIDES.overview;
  window._clayLhState.paused = true;
  if (btn) { btn.disabled = true; btn.textContent = '✨ Thinking...'; }
  if (box) box.classList.remove('hidden');
  if (txtEl) txtEl.textContent = 'Analyzing your live account for ' + g.title + '...';
  try {
    const apiBase = (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost' || window.location.hostname === '')
      ? LIVE_PUBLIC_ORIGIN : window.location.origin;
    const curInfo = (typeof getActiveCurrencyInfo === 'function') ? getActiveCurrencyInfo() : { code: 'USD', sym: '$' };
    const prompt = 'Give ONE super specific, practical 2-sentence action tip for my "' + g.title + '" section right now based on my real live account stats, links, shop, drops & currency (' + curInfo.sym + ' ' + curInfo.code + '). Also tell me how my audience will react when I do it. Keep it warm and super simple.';
    const payload = (typeof buildCreatorLiveAiPayload === 'function')
      ? buildCreatorLiveAiPayload('copy', prompt, '')
      : { mode: 'copy', prompt: prompt, name: (currentProfile && currentProfile.name) || 'Creator' };
    const res = await fetch(apiBase + '/api/bio-ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    const reply = (data && data.reply) ? String(data.reply).trim() : '';
    if (txtEl) txtEl.textContent = reply || ('Start by completing Step 1 above in ' + g.title + ' — your audience will notice the upgrade right away!');
  } catch (_) {
    if (txtEl) txtEl.textContent = 'Start with Step 1 above in ' + g.title + ' — it takes 30 seconds and makes your live page way more engaging for your audience!';
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = '✨ AI Tip for Me'; }
    window._clayLhState.secsLeft = Math.max(window._clayLhState.secsLeft, 20);
    window._clayLhState.paused = false;
  }
}

(function initLeftHelperV104() {
  if (typeof document === 'undefined' || window._v104LeftHelperBound) return;
  window._v104LeftHelperBound = true;

  document.addEventListener('click', function (ev) {
    const t = ev.target;
    if (!t) return;
    if (t.id === 'closeClayLeftHelperBtn') {
      hideLeftSectionHelper();
      return;
    }
    if (t.id === 'clayLhSpotBtn') {
      spotlightCurrentSectionTarget(window._clayLhState.currentKey || 'overview');
      return;
    }
    if (t.id === 'clayLhAiBtn') {
      runLeftHelperAiCoach();
      return;
    }
    const tipBtn = t.closest ? t.closest('#showLeftHelperTipBtn') : null;
    if (tipBtn) {
      const activeSec = document.querySelector('.dash-section:not(.hidden)');
      const k = activeSec && activeSec.id ? activeSec.id.replace('sec-', '') : (window._clayLhState.currentKey || 'overview');
      showLeftSectionHelper(k);
    }
  });

  const card = document.getElementById('clayLeftHelperCard');
  if (card) {
    card.addEventListener('mouseenter', function () { window._clayLhState.paused = true; });
    card.addEventListener('mouseleave', function () { window._clayLhState.paused = false; });
  }
})();

// ============================================================
// v103 GLOBAL AUTO-CURRENCY, COUNTRY & EMAIL DETECTION ENGINE
// ============================================================
const GLOBAL_CURRENCIES = {
  INR: { code: 'INR', sym: '₹', flag: '🇮🇳', countryName: 'India', ratePerUsd: 84, free: '₹0', pro: '₹99', proYearly: '₹1,099', zeroDec: true },
  USD: { code: 'USD', sym: '$', flag: '🇺🇸', countryName: 'United States', ratePerUsd: 1, free: '$0', pro: '$3', proYearly: '$33', zeroDec: false },
  GBP: { code: 'GBP', sym: '£', flag: '🇬🇧', countryName: 'United Kingdom', ratePerUsd: 0.79, free: '£0', pro: '£2.50', proYearly: '£27', zeroDec: false },
  EUR: { code: 'EUR', sym: '€', flag: '🇪🇺', countryName: 'Europe', ratePerUsd: 0.92, free: '€0', pro: '€3', proYearly: '€33', zeroDec: false },
  CAD: { code: 'CAD', sym: 'C$', flag: '🇨🇦', countryName: 'Canada', ratePerUsd: 1.38, free: 'C$0', pro: 'C$4', proYearly: 'C$44', zeroDec: false },
  AUD: { code: 'AUD', sym: 'A$', flag: '🇦🇺', countryName: 'Australia', ratePerUsd: 1.53, free: 'A$0', pro: 'A$4.50', proYearly: 'A$49', zeroDec: false },
  AED: { code: 'AED', sym: 'AED ', flag: '🇦🇪', countryName: 'UAE', ratePerUsd: 3.67, free: 'AED 0', pro: 'AED 10', proYearly: 'AED 109', zeroDec: true },
  SAR: { code: 'SAR', sym: 'SAR ', flag: '🇸🇦', countryName: 'Saudi Arabia', ratePerUsd: 3.75, free: 'SAR 0', pro: 'SAR 10', proYearly: 'SAR 109', zeroDec: true },
  SGD: { code: 'SGD', sym: 'S$', flag: '🇸🇬', countryName: 'Singapore', ratePerUsd: 1.34, free: 'S$0', pro: 'S$4', proYearly: 'S$44', zeroDec: false },
  PKR: { code: 'PKR', sym: 'Rs ', flag: '🇵🇰', countryName: 'Pakistan', ratePerUsd: 278, free: 'Rs 0', pro: 'Rs 299', proYearly: 'Rs 3,299', zeroDec: true },
  BDT: { code: 'BDT', sym: '৳', flag: '🇧🇩', countryName: 'Bangladesh', ratePerUsd: 119, free: '৳0', pro: '৳149', proYearly: '৳1,649', zeroDec: true },
  NPR: { code: 'NPR', sym: 'NPR ', flag: '🇳🇵', countryName: 'Nepal', ratePerUsd: 134, free: 'NPR 0', pro: 'NPR 149', proYearly: 'NPR 1,649', zeroDec: true },
  BRL: { code: 'BRL', sym: 'R$', flag: '🇧🇷', countryName: 'Brazil', ratePerUsd: 5.7, free: 'R$0', pro: 'R$15', proYearly: 'R$165', zeroDec: false },
  MXN: { code: 'MXN', sym: 'MX$', flag: '🇲🇽', countryName: 'Mexico', ratePerUsd: 20, free: 'MX$0', pro: 'MX$59', proYearly: 'MX$649', zeroDec: true },
  IDR: { code: 'IDR', sym: 'Rp ', flag: '🇮🇩', countryName: 'Indonesia', ratePerUsd: 15700, free: 'Rp 0', pro: 'Rp 39,000', proYearly: 'Rp 429,000', zeroDec: true },
  PHP: { code: 'PHP', sym: '₱', flag: '🇵🇭', countryName: 'Philippines', ratePerUsd: 58, free: '₱0', pro: '₱149', proYearly: '₱1,649', zeroDec: true },
  MYR: { code: 'MYR', sym: 'RM ', flag: '🇲🇾', countryName: 'Malaysia', ratePerUsd: 4.4, free: 'RM 0', pro: 'RM 12', proYearly: 'RM 129', zeroDec: false },
  JPY: { code: 'JPY', sym: '¥', flag: '🇯🇵', countryName: 'Japan', ratePerUsd: 153, free: '¥0', pro: '¥450', proYearly: '¥4,950', zeroDec: true }
};

function inferCurrencyFromEmailDomain(email) {
  const em = String(email || '').toLowerCase().trim();
  if (!em || em.indexOf('@') === -1) return '';
  const dom = em.split('@')[1] || '';
  if (/\.in$/.test(dom)) return 'INR';
  if (/\.uk$|\.co\.uk$/.test(dom)) return 'GBP';
  if (/\.ca$/.test(dom)) return 'CAD';
  if (/\.au$|\.com\.au$/.test(dom)) return 'AUD';
  if (/\.ae$/.test(dom)) return 'AED';
  if (/\.sa$/.test(dom)) return 'SAR';
  if (/\.sg$/.test(dom)) return 'SGD';
  if (/\.pk$/.test(dom)) return 'PKR';
  if (/\.bd$/.test(dom)) return 'BDT';
  if (/\.np$/.test(dom)) return 'NPR';
  if (/\.br$|\.com\.br$/.test(dom)) return 'BRL';
  if (/\.mx$/.test(dom)) return 'MXN';
  if (/\.id$/.test(dom)) return 'IDR';
  if (/\.ph$/.test(dom)) return 'PHP';
  if (/\.my$/.test(dom)) return 'MYR';
  if (/\.jp$/.test(dom)) return 'JPY';
  if (/\.(de|fr|es|it|nl|pt|be|at|ie|fi|gr|se)$/.test(dom)) return 'EUR';
  return '';
}

function inferCurrencyFromTimezone() {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (/Kolkata|Calcutta|Asia\/India/i.test(tz)) return 'INR';
    if (/Europe\/London/i.test(tz)) return 'GBP';
    if (/^Europe\//i.test(tz)) return 'EUR';
    if (/Toronto|Vancouver|Edmonton|Winnipeg|Halifax/i.test(tz)) return 'CAD';
    if (/Sydney|Melbourne|Brisbane|Perth|Adelaide/i.test(tz)) return 'AUD';
    if (/Dubai/i.test(tz)) return 'AED';
    if (/Riyadh/i.test(tz)) return 'SAR';
    if (/Singapore/i.test(tz)) return 'SGD';
    if (/Karachi/i.test(tz)) return 'PKR';
    if (/Dhaka/i.test(tz)) return 'BDT';
    if (/Kathmandu/i.test(tz)) return 'NPR';
    if (/Sao_Paulo|Brazil/i.test(tz)) return 'BRL';
    if (/Mexico_City/i.test(tz)) return 'MXN';
    if (/Jakarta/i.test(tz)) return 'IDR';
    if (/Manila/i.test(tz)) return 'PHP';
    if (/Kuala_Lumpur/i.test(tz)) return 'MYR';
    if (/Tokyo/i.test(tz)) return 'JPY';
  } catch (_) {}
  return 'USD';
}

window._beeasyCurrencyState = {
  autoCode: inferCurrencyFromTimezone(),
  autoCountryName: '',
  selectedCode: (function () {
    try { return localStorage.getItem('beeasy_currency_pref') || 'auto'; } catch (_) { return 'auto'; }
  })()
};

function getActiveCurrencyInfo() {
  const st = window._beeasyCurrencyState || { autoCode: 'USD', selectedCode: 'auto' };
  const emailHint = (typeof currentUser !== 'undefined' && currentUser && currentUser.email) ? inferCurrencyFromEmailDomain(currentUser.email) : '';
  const code = (st.selectedCode && st.selectedCode !== 'auto' && GLOBAL_CURRENCIES[st.selectedCode])
    ? st.selectedCode
    : (GLOBAL_CURRENCIES[st.autoCode] ? st.autoCode : (GLOBAL_CURRENCIES[emailHint] ? emailHint : 'USD'));
  const base = GLOBAL_CURRENCIES[code] || GLOBAL_CURRENCIES.USD;
  return Object.assign({}, base, {
    countryName: (st.selectedCode === 'auto' && st.autoCountryName) ? st.autoCountryName : base.countryName,
    isAuto: !st.selectedCode || st.selectedCode === 'auto'
  });
}

function convertMoneyAmount(amount, fromCode, toCode) {
  const val = Number(amount) || 0;
  if (val === 0) return 0;
  const f = GLOBAL_CURRENCIES[fromCode] || GLOBAL_CURRENCIES.USD;
  const t = GLOBAL_CURRENCIES[toCode] || GLOBAL_CURRENCIES.USD;
  if (f.code === t.code) return val;
  const usd = val / (f.ratePerUsd || 1);
  return usd * (t.ratePerUsd || 1);
}

function formatCreatorMoney(amount, forceCode) {
  const info = (forceCode && GLOBAL_CURRENCIES[forceCode]) ? GLOBAL_CURRENCIES[forceCode] : getActiveCurrencyInfo();
  const n = Number(amount) || 0;
  if (info.zeroDec || n === 0) {
    return info.sym + Math.round(n).toLocaleString();
  }
  return info.sym + (Math.round(n * 100) / 100).toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 2 });
}

function syncAllDashboardCurrencyDisplays() {
  const info = getActiveCurrencyInfo();
  const sel = document.getElementById('dashCurrencySelect');
  if (sel) {
    const autoOpt = sel.querySelector('option[value="auto"]');
    if (autoOpt) {
      const autoBase = GLOBAL_CURRENCIES[window._beeasyCurrencyState.autoCode] || GLOBAL_CURRENCIES.USD;
      autoOpt.textContent = autoBase.flag + ' Auto (' + autoBase.sym.trim() + ' ' + autoBase.code + ')';
    }
    sel.value = window._beeasyCurrencyState.selectedCode || 'auto';
  }
  // Update Plans modal prices immediately to match selected/auto country currency
  const freeEl = document.getElementById('modalFreePrice');
  const proEl = document.getElementById('modalProPrice');
  const geoBadge = document.getElementById('modalGeoBadge');
  if (freeEl) freeEl.textContent = info.free;
  if (proEl) proEl.textContent = info.pro;
  if (geoBadge) {
    geoBadge.textContent = info.flag + ' ' + info.countryName + ' pricing (' + info.code + ')' + (info.isAuto ? ' · Auto-Detected' : '');
  }
  if (typeof updateStoreKpis === 'function') updateStoreKpis();
  if (typeof renderDropsCustomersList === 'function') renderDropsCustomersList();
}

(function initGlobalCurrencyV103() {
  if (typeof document === 'undefined' || window._v103CurrencyBound) return;
  window._v103CurrencyBound = true;

  // 1. Live Cloudflare Edge Geo auto-detect (plus email domain fallback)
  const apiBase = (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost' || window.location.hostname === '')
    ? LIVE_PUBLIC_ORIGIN : window.location.origin;
  fetch(apiBase + '/api/geo').then(function (r) { return r.ok ? r.json() : null; }).then(function (g) {
    if (g && g.pricing && g.pricing.currency && GLOBAL_CURRENCIES[g.pricing.currency]) {
      window._beeasyCurrencyState.autoCode = g.pricing.currency;
      if (g.countryName && g.countryName !== 'Direct / Unknown') {
        window._beeasyCurrencyState.autoCountryName = g.countryName;
      }
    }
    syncAllDashboardCurrencyDisplays();
  }).catch(function () {
    syncAllDashboardCurrencyDisplays();
  });

  // 2. Bind manual currency selector in header (saves to localStorage + Supabase profile socials._currencyPref)
  document.addEventListener('change', async function (ev) {
    if (ev.target && ev.target.id === 'dashCurrencySelect') {
      const nextVal = ev.target.value || 'auto';
      window._beeasyCurrencyState.selectedCode = nextVal;
      try { localStorage.setItem('beeasy_currency_pref', nextVal); } catch (_) {}
      syncAllDashboardCurrencyDisplays();
      const info = getActiveCurrencyInfo();
      showToast(info.flag + ' Currency set to ' + info.code + ' (' + info.sym.trim() + ') — revenue & plans updated!');
      if (currentProfile && currentUser && typeof sb !== 'undefined') {
        try {
          const socials = Object.assign({}, getSocialsObj(currentProfile));
          socials._currencyPref = nextVal;
          await sb.from('profiles').update({ socials: socials }).eq('id', currentUser.id);
          currentProfile.socials = socials;
        } catch (_) {}
      }
    }
  });

  // 3. Load saved currency preference from Supabase profile once loaded
  let curTries = 0;
  const curPoll = setInterval(function () {
    curTries++;
    if (typeof currentProfile !== 'undefined' && currentProfile) {
      clearInterval(curPoll);
      const soc = getSocialsObj(currentProfile);
      if (soc && soc._currencyPref && (soc._currencyPref === 'auto' || GLOBAL_CURRENCIES[soc._currencyPref])) {
        window._beeasyCurrencyState.selectedCode = soc._currencyPref;
        try { localStorage.setItem('beeasy_currency_pref', soc._currencyPref); } catch (_) {}
      }
      syncAllDashboardCurrencyDisplays();
    } else if (curTries >= 40) {
      clearInterval(curPoll);
    }
  }, 250);
})();

// ============================================================
// v105 30-DAY FREE PRO TRIAL + SAFE PRO SOFT-LOCK + INSTANT UNLOCK
// ============================================================
const BEEASY_TRIAL_DAYS = 30;
window._modalBillingCycle = 'mo';

function getCreatorPlanStatus(profile) {
  if (!profile) return { state: 'trial', hasProAccess: true, daysLeft: BEEASY_TRIAL_DAYS, isPaidPro: false };
  const soc = getSocialsObj(profile);
  const trial = (soc && soc._trial && typeof soc._trial === 'object') ? soc._trial : {};
  const isPaidPro = String(profile.plan || '').toLowerCase() === 'pro' || Boolean(trial.paidPro);
  if (isPaidPro) {
    return { state: 'pro', hasProAccess: true, daysLeft: 999, isPaidPro: true };
  }
  const nowMs = Date.now();
  let startMs = 0;
  if (trial.startedAt) startMs = Date.parse(trial.startedAt) || 0;
  else if (profile.created_at) startMs = Date.parse(profile.created_at) || 0;
  if (!startMs) startMs = nowMs;
  const trialDays = Number(trial.days) > 0 ? Math.min(Number(trial.days), 90) : BEEASY_TRIAL_DAYS;
  const endMs = startMs + (trialDays * 86400000);
  const daysLeft = Math.ceil((endMs - nowMs) / 86400000);
  if (daysLeft > 0) {
    return { state: 'trial', hasProAccess: true, daysLeft: daysLeft, isPaidPro: false };
  }
  return { state: 'locked_free', hasProAccess: false, daysLeft: 0, isPaidPro: false };
}

function renderDashboardTrialAndSoftLocks() {
  if (typeof currentProfile === 'undefined' || !currentProfile) return;
  const st = getCreatorPlanStatus(currentProfile);
  const info = (typeof getActiveCurrencyInfo === 'function') ? getActiveCurrencyInfo() : { pro: '₹99', proYearly: '₹1,099' };

  // Update sidebar plan badge cleanly
  const badge = document.getElementById('sidebarPlanBadge');
  if (badge) {
    if (st.state === 'pro') badge.textContent = '👑 Creator Pro';
    else if (st.state === 'trial') badge.textContent = '✨ Pro Trial (' + st.daysLeft + 'd left)';
    else badge.textContent = '🌱 Free Plan (Pro Paused)';
  }

  // Top gentle reminder / soft-lock banner
  const topBanner = document.getElementById('dashTrialStatusBanner');
  if (topBanner) {
    if (st.state === 'pro') {
      topBanner.classList.add('hidden');
      topBanner.innerHTML = '';
    } else if (st.state === 'trial') {
      topBanner.classList.remove('hidden');
      topBanner.innerHTML =
        '<div class="clay-trial-banner">' +
          '<div class="text-xs sm:text-[13px] font-bold">' +
            '🎁 <b>30-Day Free Pro Trial Active:</b> <span style="color:#8D3F27;">' + st.daysLeft + (st.daysLeft === 1 ? ' day' : ' days') + ' left</span> with ALL Pro tools unlocked! After trial, your data stays 100% safe.' +
          '</div>' +
          '<button type="button" data-open-plans-now="1" class="px-3.5 py-1.5 rounded-full text-xs font-extrabold text-white cursor-pointer shrink-0" style="background:linear-gradient(180deg,#DC8467,#C2674A);box-shadow:0 6px 14px rgba(194,103,74,0.28);">View Plans (' + escapeHtml(info.pro) + '/mo) →</button>' +
        '</div>';
    } else {
      topBanner.classList.remove('hidden');
      topBanner.innerHTML =
        '<div class="clay-trial-banner is-locked">' +
          '<div class="text-xs sm:text-[13px] font-bold">' +
            '🔒 <b>Your 30-Day Free Trial Ended — All Your Work Is 100% Saved!</b> Free features keep running; Pro features are paused from your audience until you upgrade.' +
          '</div>' +
          '<button type="button" data-open-plans-now="1" class="px-4 py-1.5 rounded-full text-xs font-extrabold text-white cursor-pointer shrink-0" style="background:linear-gradient(180deg,#DC8467,#C2674A);box-shadow:0 6px 14px rgba(194,103,74,0.32);">✨ Unlock Pro (' + escapeHtml(info.pro) + '/mo) →</button>' +
        '</div>';
    }
  }

  // Safe Soft-Lock banner inside Pro sections ONLY when state === 'locked_free' (zero data hidden from creator!)
  const proSections = [
    { id: 'sec-drops', label: 'Digital Drops Studio' },
    { id: 'sec-bookings', label: '1:1 Bookings Studio' },
    { id: 'sec-appearance', label: 'All 8 3D Clay Worlds' }
  ];
  proSections.forEach(function (ps) {
    const sec = document.getElementById(ps.id);
    if (!sec) return;
    const existing = sec.querySelector('.clay-softlock-card');
    if (st.hasProAccess) {
      if (existing) existing.remove();
      return;
    }
    if (!existing) {
      const box = document.createElement('div');
      box.className = 'clay-softlock-card';
      box.innerHTML =
        '<div class="space-y-0.5 max-w-xl">' +
          '<p class="text-xs sm:text-sm font-extrabold">🔒 ' + ps.label + ' is Paused from Your Audience (Data 100% Safe)</p>' +
          '<p class="text-[11.5px] font-semibold" style="color:#6B4433;">Everything you created is safely saved right here in your account. Upgrade to Creator Pro (' + escapeHtml(info.pro) + '/mo or ' + escapeHtml(info.proYearly) + '/yr) to make it live again in 1 second!</p>' +
        '</div>' +
        '<button type="button" data-open-plans-now="1" class="px-4 py-2 rounded-full text-xs font-extrabold text-white cursor-pointer shrink-0" style="background:linear-gradient(180deg,#DC8467,#C2674A);box-shadow:0 8px 18px rgba(194,103,74,0.30);">Unlock Instantly →</button>';
      sec.insertBefore(box, sec.firstChild);
    }
  });
}

function updateModalBillingDisplayV105() {
  const info = (typeof getActiveCurrencyInfo === 'function') ? getActiveCurrencyInfo() : { pro: '₹99', proYearly: '₹1,099' };
  const proEl = document.getElementById('modalProPrice');
  const perEl = document.getElementById('modalProPeriod');
  const moBtn = document.getElementById('modalBillMoBtn');
  const yrBtn = document.getElementById('modalBillYrBtn');
  const isYr = window._modalBillingCycle === 'yr';
  if (proEl) proEl.textContent = isYr ? (info.proYearly || info.pro) : info.pro;
  if (perEl) perEl.textContent = isYr ? '/ year' : '/ month';
  if (moBtn && yrBtn) {
    moBtn.style.background = !isYr ? 'linear-gradient(180deg,#DC8467,#C2674A)' : 'transparent';
    moBtn.style.color = !isYr ? '#FFFDF8' : '#655446';
    yrBtn.style.background = isYr ? 'linear-gradient(180deg,#DC8467,#C2674A)' : 'transparent';
    yrBtn.style.color = isYr ? '#FFFDF8' : '#655446';
  }
}

(function initTrialAndSoftLockV105() {
  if (typeof document === 'undefined' || window._v105TrialBound) return;
  window._v105TrialBound = true;

  document.addEventListener('click', function (ev) {
    const t = ev.target;
    if (!t) return;
    if (t.id === 'modalBillMoBtn') { window._modalBillingCycle = 'mo'; updateModalBillingDisplayV105(); return; }
    if (t.id === 'modalBillYrBtn') { window._modalBillingCycle = 'yr'; updateModalBillingDisplayV105(); return; }
    const openBtn = t.closest ? t.closest('[data-open-plans-now]') : null;
    if (openBtn && typeof openDashboardPlansModal === 'function') {
      openDashboardPlansModal();
      updateModalBillingDisplayV105();
    }
  });

  // Auto-initialize 30-day free trial timestamp on first dashboard load if missing, then render banners
  let tries = 0;
  const poll = setInterval(async function () {
    tries++;
    if (typeof currentProfile !== 'undefined' && currentProfile) {
      clearInterval(poll);
      const soc = getSocialsObj(currentProfile);
      if ((!soc._trial || !soc._trial.startedAt) && currentUser && typeof sb !== 'undefined') {
        const nextSoc = Object.assign({}, soc, {
          _trial: Object.assign({}, soc._trial || {}, { startedAt: currentProfile.created_at || new Date().toISOString(), days: BEEASY_TRIAL_DAYS })
        });
        currentProfile.socials = nextSoc;
        try { await sb.from('profiles').update({ socials: nextSoc }).eq('id', currentUser.id); } catch (_) {}
      }
      renderDashboardTrialAndSoftLocks();
      updateModalBillingDisplayV105();
    } else if (tries >= 50) {
      clearInterval(poll);
    }
  }, 250);
})();
