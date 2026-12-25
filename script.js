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
const DASH_AMBIENCES = ['dusk', 'pine', 'alpine', 'ocean', 'sakura', 'lavender', 'autumn', 'mist'];

function resolveNatureTheme(rawTheme) {
  return NATURE_THEMES.includes(rawTheme) ? rawTheme : 'forest';
}

function getStyleConfig(profile) {
  const st = getSocialsObj(profile)._style || {};
  return {
    theme: resolveNatureTheme(profile && profile.theme),
    accent: st.accent || '#8B5CF6',
    btnStyle: st.btnStyle || 'pill',
    font: st.font || 'serif'
  };
}

function getLinkImagesMap(profile) {
  const m = getSocialsObj(profile)._linkImages;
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
    'amazon.in': 'Amazon', 'amazon.com': 'Amazon', 'amzn.to': 'Amazon',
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
  } else if (/amazon\.|flipkart\.|shopify\.|etsy\.|gumroad\./.test(host)) {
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

// ============================================================
// 5. FULL-SCREEN LIVING NATURE BIO RENDERER (FAST & FLUID V13)
// ============================================================
function buildNatureSceneHTML(themeKey) {
  const clean = resolveNatureTheme(themeKey);
  const isFalling = ['sakura', 'alpine', 'autumn', 'woodland'].includes(clean);
  const isRain = clean === 'woodland';
  const isSmallScreen = typeof window !== 'undefined' && window.innerWidth < 640;
  const count = isRain ? (isSmallScreen ? 14 : 20) : (clean === 'mist' ? 8 : (isSmallScreen ? 10 : 14));
  let dots = '';
  for (let i = 0; i < count; i++) {
    const left = (3 + ((i * (94 / count)) % 94)).toFixed(1);
    const top = isFalling ? (-8 - (i % 5) * 6) : (16 + ((i * 19) % 76));
    const dur = isRain ? (1.2 + (i % 5) * 0.22).toFixed(2) : (6.8 + (i % 5) * 1.4).toFixed(1);
    const delay = isRain ? (-(i * 0.19)).toFixed(2) : (-(i * 0.85)).toFixed(2);
    dots += '<span style="left:' + left + '%;top:' + top + '%;animation-duration:' + dur + 's;animation-delay:' + delay + 's"></span>';
  }
  return '<div class="bio-nature-bg"></div><div class="bio-nature-veil"></div><div class="bio-nature-particles">' + dots + '</div>';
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

function applyDashboardAmbience(mode) {
  const clean = DASH_AMBIENCES.includes(mode) ? mode : 'dusk';
  DASH_AMBIENCES.forEach(function (m) { document.body.classList.remove('dash-nature-' + m); });
  document.body.classList.add('dash-nature-' + clean);
  try { localStorage.setItem('be_dash_ambience', clean); } catch (e) {}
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
    regularHtml = '<div class="text-center py-8 px-4 rounded-2xl border border-dashed border-white/25 opacity-75 text-xs">No active links yet.</div>';
  } else if (useVisualGrid) {
    regularHtml = '<div class="bio-link-grid">' + regularLinks.map(function (link) {
      const href = normalizeUrl(link.url), imgUrl = linkImages[link.id] || '', brand = getSiteBrand(href);
      const clickAttr = isPreview ? '' : ' data-track-link="' + escapeHtml(link.id) + '"';
      return '<a href="' + escapeHtml(href) + '" target="_blank" rel="noopener noreferrer"' + clickAttr + ' class="bio-tile-card">' +
        '<div class="bio-tile-thumb">' + (imgUrl ? '<img src="' + escapeHtml(imgUrl) + '" alt="" loading="lazy" decoding="async" />' : '<div class="w-full h-full flex items-center justify-center opacity-60"><i data-lucide="' + escapeHtml(link.icon || 'link') + '" class="w-6 h-6"></i></div>') + '</div>' +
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
        ? '<img src="' + escapeHtml(imgUrl) + '" alt="" loading="lazy" decoding="async" class="w-11 h-11 rounded-xl object-cover shrink-0" />'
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
        (imgUrl ? '<img src="' + escapeHtml(imgUrl) + '" alt="" loading="lazy" decoding="async" class="bio-feat-bg" />' : '') +
        '<div class="bio-feat-content"><span class="bio-feat-pill">Featured</span>' +
        '<h3 class="bio-serif-heading text-[21px] font-bold leading-tight text-white mt-2 line-clamp-2">' + escapeHtml(link.title) + '</h3>' +
        '<span class="bio-feat-cta">' + (brand.favicon ? '<img src="' + escapeHtml(brand.favicon) + '" alt="" loading="lazy" decoding="async" onerror="this.style.display=\'none\'" />' : '') + '<span>' + escapeHtml(ctaLabel) + '</span><i data-lucide="chevron-right" class="w-3.5 h-3.5"></i></span></div>' +
        '<div class="bio-feat-play"><i data-lucide="' + (isVideo ? 'play' : 'arrow-up-right') + '" class="w-5 h-5"></i></div></a>';
    }).join('') + '</div>';
  }

  let shopHtml = '';
  if (shopItems.length > 0) {
    shopHtml = '<div class="mt-6"><div class="flex items-center justify-between mb-3"><h2 class="bio-serif-heading text-lg font-bold tracking-tight">Shop My Favorites</h2>' +
      '<span class="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-[10px] font-semibold">' + shopItems.length + ' Products</span></div><div class="bio-shop-grid">' +
      shopItems.map(function (item) {
        const payUrl = normalizeUrl(item.payment_url || '#');
        const priceLabel = item.price_inr ? ('₹' + item.price_inr) : (item.price_usd ? ('$' + item.price_usd) : 'Buy');
        return '<a href="' + escapeHtml(payUrl) + '" target="_blank" rel="noopener noreferrer" class="bio-shop-card p-2.5">' +
          '<div class="h-24 rounded-xl bg-white/10 mb-2 flex items-center justify-center"><i data-lucide="shopping-bag" class="w-6 h-6 opacity-60"></i></div>' +
          '<div class="flex items-end justify-between gap-2"><div class="min-w-0 text-left"><p class="text-xs font-bold truncate">' + escapeHtml(item.title) + '</p>' +
          '<p class="text-[11px] opacity-80 font-semibold mt-0.5">' + escapeHtml(priceLabel) + '</p></div>' +
          '<span class="bio-shop-bag"><i data-lucide="shopping-bag" class="w-3.5 h-3.5"></i></span></div></a>';
      }).join('') + '</div></div>';
  }

  let galleryHtml = '';
  if (gallery.length > 0) {
    const gridCls = gallery.length === 1 ? 'grid-cols-1' : 'grid-cols-2';
    galleryHtml = '<div class="grid ' + gridCls + ' gap-2.5 mt-5">' + gallery.map(function (src) {
      return '<div class="rounded-2xl overflow-hidden aspect-square border border-white/20 shadow-lg"><img src="' + escapeHtml(src) + '" alt="Showcase" loading="lazy" decoding="async" class="w-full h-full object-cover" /></div>';
    }).join('') + '</div>';
  }

  const verifiedHtml = isVerified ? '<span class="inline-flex items-center justify-center w-[18px] h-[18px] rounded-full bg-[#B59472] text-white ml-1.5 align-middle shadow-sm" title="Verified"><i data-lucide="check" class="w-2.5 h-2.5"></i></span>' : '';
  const shareBtnHtml = isPreview ? '' : '<button type="button" id="publicShareBtn" aria-label="Share profile" class="relative z-10 w-10 h-10 rounded-full bg-black/25 hover:bg-black/45 text-white backdrop-blur-md flex items-center justify-center transition"><i data-lucide="share-2" class="w-4 h-4"></i></button>';
  const footerHtml = '<div class="pt-8 pb-6 flex flex-col items-center gap-3.5">' +
    '<div class="w-full flex items-center gap-3 opacity-65"><div class="flex-1 h-px bg-current"></div><span class="text-[11px] font-medium tracking-wide">' + escapeHtml(displayName) + ' ♥</span><div class="flex-1 h-px bg-current"></div></div>' +
    (isPro ? '' : '<a href="index.html?home=1" class="bio-cta-pill"><i data-lucide="sparkles" class="w-3.5 h-3.5 text-[#8B5CF6]"></i><span>Create my Beeasy.bio</span></a>') + '</div>';

  const natureSceneHtml = buildNatureSceneHTML(style.theme);
  const surfaceHeight = isPreview ? 'min-h-[620px] rounded-2xl' : 'min-h-[100dvh]';
  return '<div class="bio-surface bio-is-nature ' + getThemeClass(style.theme) + ' ' + getFontClass(style.font) + ' ' + surfaceHeight + ' w-full flex flex-col justify-between relative overflow-hidden" style="--bio-accent:' + escapeHtml(style.accent) + '">' +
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
  page.className = 'bio-surface bio-is-nature ' + getThemeClass(style.theme) + ' ' + getFontClass(style.font) + ' flex-1 min-h-[100dvh] w-full flex flex-col p-0 m-0';
  card.innerHTML = buildPublicBioHTML(profile, links, false, products);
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
  setTxt('dropdownName', name);
  setTxt('dropdownEmail', (currentUser && currentUser.email) || '');
  setTxt('sidebarHandleText', handle ? '@' + handle : '@username');
  setTxt('sidebarPlanBadge', currentProfile.plan === 'pro' ? 'Pro Plan' : 'Free Plan');
  if (window.lucide) window.lucide.createIcons();
}

function renderLinksList() {
  const listEl = document.getElementById('editorLinksList');
  const countEl = document.getElementById('linksCountLabel');
  if (!listEl) return;
  if (countEl) countEl.textContent = currentLinks.length + (currentLinks.length === 1 ? ' link' : ' links');

  if (currentLinks.length === 0) {
    listEl.innerHTML = '<div class="glass-panel rounded-2xl p-8 text-center"><p class="text-sm font-semibold text-white mb-1">No links added yet</p><p class="text-xs text-slate-400">Click "Add New Link" and paste any URL — we auto-detect the icon, title & thumbnail.</p></div>';
    return;
  }

  const linkImages = getLinkImagesMap(currentProfile);
  listEl.innerHTML = currentLinks.map(function (link) {
    const imgUrl = linkImages[link.id] || '', isActive = link.active !== false;
    return '<div class="link-row glass-panel rounded-2xl p-4 flex items-center gap-3.5 transition" draggable="true" data-link-id="' + escapeHtml(link.id) + '">' +
      '<div class="cursor-grab text-slate-500 hover:text-slate-300 shrink-0" title="Drag to reorder"><i data-lucide="grip-vertical" class="w-4 h-4"></i></div>' +
      (imgUrl ? '<img src="' + escapeHtml(imgUrl) + '" alt="" loading="lazy" decoding="async" class="w-11 h-11 rounded-xl object-cover shrink-0 border border-white/15" />' : '<div class="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center shrink-0 text-violet-300"><i data-lucide="' + escapeHtml(link.icon || 'link') + '" class="w-5 h-5"></i></div>') +
      '<div class="flex-1 min-w-0"><div class="flex items-center gap-2"><p class="text-sm font-semibold text-white truncate">' + escapeHtml(link.title) + '</p>' +
      (link.featured ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-400/20 text-amber-300 border border-amber-400/30">FEATURED</span>' : '') +
      '</div><p class="text-xs text-slate-400 truncate mt-0.5">' + escapeHtml(link.url) + '</p><p class="text-[11px] text-slate-500 mt-1">' + Number(link.clicks || 0) + ' clicks</p></div>' +
      '<div class="flex items-center gap-2 shrink-0">' +
      '<button type="button" data-toggle-link="' + escapeHtml(link.id) + '" class="toggle-pill ' + (isActive ? 'active' : '') + '" aria-label="Toggle link"></button>' +
      '<button type="button" data-edit-link="' + escapeHtml(link.id) + '" class="p-2 rounded-xl bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white transition" title="Edit"><i data-lucide="pencil" class="w-4 h-4"></i></button>' +
      '<button type="button" data-delete-link="' + escapeHtml(link.id) + '" class="p-2 rounded-xl bg-white/5 hover:bg-rose-500/20 text-slate-300 hover:text-rose-300 transition" title="Delete"><i data-lucide="trash-2" class="w-4 h-4"></i></button></div></div>';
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

function renderAppearanceControls() {
  const st = getStyleConfig(currentProfile);
  document.querySelectorAll('.theme-opt').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-theme') === st.theme); });
  document.querySelectorAll('.accent-opt').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-accent') === st.accent); });
  document.querySelectorAll('.btn-style-opt').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-btn-style') === st.btnStyle); });
  const fontSel = document.getElementById('appearanceFontSelect');
  if (fontSel) fontSel.value = st.font;
  try { applyDashboardAmbience(localStorage.getItem('be_dash_ambience') || 'dusk'); } catch (e) {}
}

async function updateAppearance(patch) {
  const socials = Object.assign({}, getSocialsObj(currentProfile));
  const st = Object.assign({}, getStyleConfig(currentProfile), patch);
  const nextTheme = resolveNatureTheme(patch.theme || currentProfile.theme);
  socials._style = { accent: st.accent, btnStyle: st.btnStyle, font: st.font };
  currentProfile.theme = nextTheme;
  currentProfile.socials = socials;
  renderAppearanceControls();
  renderLivePreview();
  const { error } = await sb.from('profiles').update({ theme: nextTheme, socials: socials, updated_at: new Date().toISOString() }).eq('id', currentUser.id);
  if (!error) showToast('Nature theme updated!');
}

function renderLivePreview() {
  const phone = document.getElementById('livePhonePreview');
  if (!phone || !currentProfile) return;
  phone.innerHTML = buildPublicBioHTML(currentProfile, currentLinks, true);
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
  try { applyDashboardAmbience(localStorage.getItem('be_dash_ambience') || 'dusk'); } catch (e) {}
  const session = await waitForAuthSession();
  if (!session || !session.user) return window.location.replace('index.html');
  if (window.location.hash.includes('access_token') || window.location.search.includes('code=')) {
    try { window.history.replaceState({}, document.title, window.location.pathname); } catch (e) {}
  }

  currentUser = session.user;
  currentProfile = await ensureUserProfile(currentUser);
  const { data: linksData } = await sb.from('links').select('*').eq('user_id', currentUser.id).order('position', { ascending: true });
  currentLinks = linksData || [];

  const loader = document.getElementById('dashboardLoader');
  if (loader) loader.classList.add('hidden');

  renderOverview(); renderLinksList(); populateProfileForm(); renderAppearanceControls(); renderSettings(); renderLivePreview(); bindDashboardEvents();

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

  document.querySelectorAll('.theme-opt').forEach(function (b) { b.addEventListener('click', function () { updateAppearance({ theme: b.getAttribute('data-theme') }); }); });
  document.querySelectorAll('.accent-opt').forEach(function (b) { b.addEventListener('click', function () { updateAppearance({ accent: b.getAttribute('data-accent') }); }); });
  document.querySelectorAll('.btn-style-opt').forEach(function (b) { b.addEventListener('click', function () { updateAppearance({ btnStyle: b.getAttribute('data-btn-style') }); }); });
  document.querySelectorAll('.dash-amb-opt').forEach(function (b) { b.addEventListener('click', function () { applyDashboardAmbience(b.getAttribute('data-ambience')); showToast('Dashboard scene updated!'); }); });

  const fontSel = document.getElementById('appearanceFontSelect');
  if (fontSel) fontSel.addEventListener('change', function () { updateAppearance({ font: fontSel.value }); });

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