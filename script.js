const SUPABASE_URL = 'https://mewtjfwjrwahtxmvzyxg.supabase.co';
const SUPABASE_KEY = 'sb_publishable_vDtGKMf4y52Twng9Qqm_5Q_yc6orzd6';
const LIVE_PUBLIC_ORIGIN = 'https://be-easy-bio.deepnavsingh63.workers.dev';

const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
    storage: window.localStorage
  }
});

// ============================================================
// FULL-SCREEN LIQUID-GLASS SHATTER ANIMATION (MOBILE-FAST 60FPS)
// ============================================================
function injectGlassShatterStyles() {
  if (document.getElementById('be-glass-shatter-styles')) return;
  const style = document.createElement('style');
  style.id = 'be-glass-shatter-styles';
  style.textContent = `
    #glassShatterOverlay {
      position: fixed; inset: 0; z-index: 99999;
      pointer-events: none; overflow: hidden; perspective: 1000px;
    }
    .gs-flash {
      position: absolute; inset: 0;
      background: radial-gradient(circle at 50% 50%, rgba(255,255,255,0.92) 0%, rgba(167,139,250,0.45) 35%, rgba(5,7,18,0) 75%);
      opacity: 0; animation: gsFlashAnim 460ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
    @keyframes gsFlashAnim {
      0% { opacity: 0; transform: scale(0.35); }
      22% { opacity: 0.95; transform: scale(1.06); }
      100% { opacity: 0; transform: scale(1.4); }
    }
    .gs-cracks {
      position: absolute; inset: 0; width: 100%; height: 100%;
      opacity: 0; filter: drop-shadow(0 0 8px rgba(255,255,255,0.9));
      animation: gsCracksAnim 420ms ease-out forwards;
    }
    @keyframes gsCracksAnim {
      0% { opacity: 0; transform: scale(0.92); }
      20% { opacity: 1; transform: scale(1); }
      100% { opacity: 0; transform: scale(1.06); }
    }
    .gs-shard {
      position: absolute; inset: 0;
      background: linear-gradient(135deg, rgba(255,255,255,0.42) 0%, rgba(139,92,246,0.30) 48%, rgba(56,189,248,0.24) 100%);
      box-shadow: inset 0 0 0 1.5px rgba(255,255,255,0.55);
      will-change: transform, opacity; transform-origin: center center;
    }
    .gs-label {
      position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%);
      padding: 10px 20px; border-radius: 999px;
      background: rgba(10, 14, 28, 0.78); border: 1px solid rgba(255,255,255,0.25);
      color: #F8FAFC; font-family: 'Outfit', 'Plus Jakarta Sans', system-ui, sans-serif;
      font-size: 13px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;
      box-shadow: 0 16px 40px rgba(0,0,0,0.45);
      animation: gsLabelAnim 540ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
    @keyframes gsLabelAnim {
      0% { opacity: 0; transform: translate(-50%, -40%) scale(0.85); }
      28% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
      100% { opacity: 0; transform: translate(-50%, -62%) scale(1.06); }
    }
  `;
  document.head.appendChild(style);
}

function playGlassShatterAnimation(options) {
  const opts = options || {};
  const labelText = opts.label || '';
  const duration = opts.duration || 520;

  return new Promise(function (resolve) {
    if (!document.body) { resolve(); return; }
    injectGlassShatterStyles();

    const existing = document.getElementById('glassShatterOverlay');
    if (existing) existing.remove();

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
      'M50,50 L12,0', 'M50,50 L48,0', 'M50,50 L86,0',
      'M50,50 L100,26', 'M50,50 L100,64', 'M50,50 L90,100',
      'M50,50 L54,100', 'M50,50 L16,100', 'M50,50 L0,74', 'M50,50 L0,30',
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

    const shardPolygons = [
      '0% 0%, 28% 0%, 34% 24%, 0% 28%', '28% 0%, 52% 0%, 50% 24%, 34% 24%',
      '52% 0%, 78% 0%, 68% 24%, 50% 24%', '78% 0%, 100% 0%, 100% 28%, 68% 24%',
      '0% 28%, 34% 24%, 50% 50%, 0% 54%', '34% 24%, 50% 24%, 50% 50%',
      '50% 24%, 68% 24%, 50% 50%', '68% 24%, 100% 28%, 100% 56%, 50% 50%',
      '0% 54%, 50% 50%, 30% 74%, 0% 78%', '50% 50%, 52% 78%, 30% 74%',
      '50% 50%, 74% 72%, 52% 78%', '50% 50%, 100% 56%, 100% 80%, 74% 72%',
      '0% 78%, 30% 74%, 22% 100%, 0% 100%', '30% 74%, 52% 78%, 54% 100%, 22% 100%',
      '52% 78%, 74% 72%, 82% 100%, 54% 100%', '74% 72%, 100% 80%, 100% 100%, 82% 100%'
    ];

    shardPolygons.forEach(function (poly, idx) {
      const shard = document.createElement('div');
      shard.className = 'gs-shard';
      shard.style.clipPath = 'polygon(' + poly + ')';
      shard.style.webkitClipPath = 'polygon(' + poly + ')';

      const pts = poly.split(',').map(function (pair) {
        const nums = pair.trim().split(/\s+/).map(function (v) { return parseFloat(v) || 0; });
        return { x: nums[0], y: nums[1] };
      });
      const cx = pts.reduce(function (s, p) { return s + p.x; }, 0) / pts.length;
      const cy = pts.reduce(function (s, p) { return s + p.y; }, 0) / pts.length;
      const dx = (cx - 50) * (10 + (idx % 4) * 2.4);
      const dy = (cy - 50) * (9 + (idx % 3) * 2.2) + 160;
      const rotZ = ((cx - 50) * 0.9) + (idx % 2 === 0 ? 18 : -18);
      const delay = 45 + (idx % 5) * 14;

      shard.style.transition =
        'transform ' + (duration - delay) + 'ms cubic-bezier(0.16, 1, 0.3, 1) ' + delay + 'ms, ' +
        'opacity ' + Math.round((duration - delay) * 0.85) + 'ms ease-in ' + (delay + 70) + 'ms';
      overlay.appendChild(shard);

      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          shard.style.transform =
            'translate3d(' + dx.toFixed(1) + 'px, ' + dy.toFixed(1) + 'px, 140px) ' +
            'rotateZ(' + rotZ.toFixed(1) + 'deg) scale(0.84)';
          shard.style.opacity = '0';
        });
      });
    });

    if (labelText) {
      const label = document.createElement('div');
      label.className = 'gs-label';
      label.textContent = labelText;
      overlay.appendChild(label);
    }

    document.body.appendChild(overlay);
    setTimeout(function () { overlay.remove(); resolve(); }, duration + 90);
  });
}

// ============================================================
// PERSISTENT GOOGLE LOGIN: AUTO-OPEN DASHBOARD IF LOGGED IN
// ============================================================
(function autoOpenDashboardIfLoggedIn() {
  const path = (window.location.pathname || '/').toLowerCase();
  const isHomeOrLogin = path === '/' || path.endsWith('/index.html') || path.endsWith('/login.html');
  const stayHome = new URLSearchParams(window.location.search).get('home') === '1';
  if (!isHomeOrLogin || stayHome) return;

  sb.auth.getSession().then(function (res) {
    if (res && res.data && res.data.session && res.data.session.user) {
      const ov = document.getElementById('authCheckOverlay');
      if (ov) { ov.classList.remove('hidden'); ov.classList.add('flex'); }
      try { sessionStorage.setItem('be_easy_shatter_enter', '1'); } catch (e) {}
      window.location.replace('editor.html');
    }
  });
})();

// ============================================================
// GLOBAL STATE & HELPERS
// ============================================================
let currentUser = null;
let currentProfile = null;
let currentLinks = [];
let draggedLinkId = null;

function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  const msgEl = document.getElementById('toastMsg');
  if (msgEl) msgEl.textContent = msg;
  t.classList.remove('hidden');
  t.classList.add('flex');
  clearTimeout(window.__toastT);
  window.__toastT = setTimeout(function () {
    t.classList.add('hidden');
    t.classList.remove('flex');
  }, 2600);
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
  return String(str || '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function sanitizeHandle(raw) {
  return String(raw || '').toLowerCase().trim()
    .replace(/[^a-z0-9._-]/g, '').replace(/^[._-]+|[._-]+$/g, '').slice(0, 30);
}

function normalizeUrl(raw) {
  let u = String(raw || '').trim();
  if (!u) return '';
  if (u.startsWith('mailto:') || u.startsWith('tel:')) return u;
  if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
  return u;
}

function getPublicProfileUrl(handle) {
  const clean = sanitizeHandle(handle);
  const basePath = window.location.pathname.replace(/[^/]*$/, '');
  return window.location.origin + basePath + 'bio.html?u=' + encodeURIComponent(clean);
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

function getStyleConfig(profile) {
  const socials = getSocialsObj(profile);
  const st = socials._style && typeof socials._style === 'object' ? socials._style : {};
  return {
    theme: (profile && profile.theme) || 'blush',
    accent: st.accent || '#8B5CF6',
    btnStyle: st.btnStyle || 'pill',
    font: st.font || 'serif'
  };
}

function getLinkImagesMap(profile) {
  const socials = getSocialsObj(profile);
  return socials._linkImages && typeof socials._linkImages === 'object' ? socials._linkImages : {};
}

function getGalleryList(profile) {
  const socials = getSocialsObj(profile);
  return Array.isArray(socials._gallery) ? socials._gallery.filter(Boolean).slice(0, 4) : [];
}

function compressImageFile(file, maxSize, quality) {
  return new Promise(function (resolve, reject) {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = function (ev) {
      const img = new Image();
      img.onerror = reject;
      img.onload = function () {
        let w = img.width, h = img.height, limit = maxSize || 720;
        if (w > h && w > limit) { h = Math.round((h * limit) / w); w = limit; }
        else if (h >= w && h > limit) { w = Math.round((w * limit) / h); h = limit; }
        const canvas = document.createElement('canvas');
        canvas.width = w; canvas.height = h;
        canvas.getContext('2d').drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', quality || 0.78));
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
}

// ============================================================
// GOOGLE SIGN-IN HANDLER
// ============================================================
async function signInWithGoogle() {
  try { sessionStorage.setItem('be_easy_shatter_enter', '1'); } catch (e) {}
  const btn = document.getElementById('googleLoginBtn');
  if (btn) { btn.disabled = true; btn.style.opacity = '0.75'; }
  await playGlassShatterAnimation({ label: 'Signing in...', duration: 480 });

  const redirectTo = window.location.origin + window.location.pathname.replace(/[^/]*$/, '') + 'editor.html';
  const { error } = await sb.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: redirectTo,
      queryParams: { access_type: 'offline', prompt: 'select_account' }
    }
  });
  if (error) {
    if (btn) { btn.disabled = false; btn.style.opacity = '1'; }
    showToast('Google login error: ' + error.message);
  }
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
// SMART LINK AUTO-DETECTION ENGINE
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

function detectPlatformMeta(rawUrl) {
  const urlStr = normalizeUrl(rawUrl);
  if (!urlStr) return null;
  let host = '', pathname = '';
  try {
    const u = new URL(urlStr);
    host = u.hostname.replace(/^www\./, '').toLowerCase();
    pathname = u.pathname || '';
  } catch (e) { return null; }

  let platform = host.split('.')[0] || 'Link';
  platform = platform.charAt(0).toUpperCase() + platform.slice(1);
  let icon = 'globe', suggestedTitle = platform, thumbnail = '';

  const ytId = extractYouTubeId(urlStr);
  if (host.includes('youtube.com') || host === 'youtu.be') {
    platform = 'YouTube'; icon = 'youtube';
    suggestedTitle = ytId ? 'Watch on YouTube' : 'YouTube Channel';
    if (ytId) thumbnail = 'https://img.youtube.com/vi/' + ytId + '/hqdefault.jpg';
  } else if (host.includes('instagram.com')) {
    platform = 'Instagram'; icon = 'instagram';
    const seg = pathname.split('/').filter(Boolean)[0];
    suggestedTitle = seg && !['p', 'reel', 'reels', 'stories'].includes(seg) ? 'Instagram (@' + seg + ')' : 'Watch on Instagram';
  } else if (host.includes('tiktok.com')) {
    platform = 'TikTok'; icon = 'music'; suggestedTitle = 'Follow on TikTok';
  } else if (host.includes('spotify.com') || host.includes('soundcloud.com')) {
    platform = host.includes('spotify') ? 'Spotify' : 'Music'; icon = 'music'; suggestedTitle = 'Listen on ' + platform;
  } else if (host.includes('amazon.') || host.includes('flipkart.') || host.includes('shopify.') || host.includes('gumroad.')) {
    icon = 'shopping-bag'; suggestedTitle = 'Shop on ' + platform;
  } else if (host.includes('substack.') || host.includes('notion.') || host.includes('medium.')) {
    icon = 'book-open'; suggestedTitle = 'Read on ' + platform;
  } else if (host.includes('linkedin.') || host.includes('cal.com') || host.includes('calendly.')) {
    icon = 'briefcase'; suggestedTitle = 'Work With Me on ' + platform;
  } else if (urlStr.startsWith('mailto:')) {
    platform = 'Email'; icon = 'mail'; suggestedTitle = 'Email Me';
  } else if (host.includes('wa.me') || host.includes('whatsapp.com')) {
    platform = 'WhatsApp'; icon = 'mail'; suggestedTitle = 'Chat on WhatsApp';
  }

  return { url: urlStr, host: host, platform: platform, icon: icon, suggestedTitle: suggestedTitle, thumbnail: thumbnail };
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
  showToast('Detected ' + meta.platform + ' link...');

  try {
    const resp = await fetch('https://api.microlink.io/?url=' + encodeURIComponent(meta.url));
    if (!resp.ok) return;
    const json = await resp.json();
    if (mySeq !== smartDetectSeq) return;
    const data = json && json.data ? json.data : null;
    if (!data) return;
    if (data.title && (!titleEl.value.trim() || titleEl.value.trim() === meta.suggestedTitle)) {
      const cleanTitle = String(data.title).replace(/\s*[-|•]\s*(YouTube|Instagram|TikTok)$/i, '').trim();
      if (cleanTitle) titleEl.value = cleanTitle.slice(0, 72);
    }
    const ogImg = (data.image && data.image.url) || (data.logo && data.logo.url) || '';
    if (ogImg && imgEl && !imgEl.value.trim()) imgEl.value = ogImg;
    showToast('Smart-detected ' + meta.platform + '!');
  } catch (e) {}
}

function getDomainSubtitle(rawUrl) {
  try { return new URL(normalizeUrl(rawUrl)).hostname.replace(/^www\./, ''); }
  catch (e) { return ''; }
}

// ============================================================
// PUBLIC BIO RENDERER (bio.html & LIVE PREVIEW)
// ============================================================
function getThemeClass(k) { return 'bio-theme-' + (['blush', 'sand', 'navy', 'cyber', 'aurora', 'light'].includes(k) ? k : 'blush'); }
function getFontClass(k) { return 'bio-font-' + (['serif', 'manrope', 'jakarta', 'grotesk', 'inter'].includes(k) ? k : 'serif'); }
function getBtnClass(k) { return 'bio-btn-' + (['pill', 'rounded', 'sharp'].includes(k) ? k : 'pill'); }

function buildPublicBioHTML(profile, links, isPreview) {
  const style = getStyleConfig(profile);
  const socials = getSocialsObj(profile);
  const linkImages = getLinkImagesMap(profile);
  const gallery = getGalleryList(profile);

  const displayName = (profile && profile.name) || 'Creator';
  const handle = sanitizeHandle((profile && profile.handle) || '');
  const bioText = (profile && profile.bio) || (handle ? '@' + handle : '');
  const avatarUrl = (profile && profile.avatar_url) || getDefaultAvatar(displayName);
  const isVerified = !!(profile && profile.verified);
  const isPro = profile && profile.plan && profile.plan !== 'free';
  const activeLinks = (links || []).filter(function (l) { return l.active !== false; });

  const socialDefs = [
    { key: 'instagram', icon: 'instagram', label: 'Instagram', prefix: 'https://instagram.com/' },
    { key: 'youtube', icon: 'youtube', label: 'YouTube', prefix: 'https://youtube.com/' },
    { key: 'tiktok', icon: 'music', label: 'TikTok', prefix: 'https://tiktok.com/@' },
    { key: 'whatsapp', icon: 'message-circle', label: 'WhatsApp', prefix: 'https://wa.me/' },
    { key: 'email', icon: 'mail', label: 'Email', prefix: 'mailto:' }
  ];

  let socialsHtml = '';
  socialDefs.forEach(function (s) {
    const rawVal = socials[s.key];
    if (!rawVal || !String(rawVal).trim()) return;
    let href = String(rawVal).trim();
    if (s.key === 'email') href = href.startsWith('mailto:') ? href : 'mailto:' + href;
    else if (!/^https?:\/\//i.test(href)) href = s.prefix + href.replace(/^@/, '');
    socialsHtml += '<a href="' + escapeHtml(href) + '" target="_blank" rel="noopener noreferrer" aria-label="' + s.label + '" class="bio-social-btn"><i data-lucide="' + s.icon + '" class="w-4 h-4"></i></a>';
  });

  let linksHtml = '';
  if (activeLinks.length === 0) {
    linksHtml = '<div class="text-center py-8 px-4 rounded-2xl border border-dashed border-current/20 opacity-65 text-xs">No active links yet.</div>';
  } else {
    activeLinks.forEach(function (link, idx) {
      const href = normalizeUrl(link.url);
      const imgUrl = linkImages[link.id] || '';
      const domain = getDomainSubtitle(href);
      const favicon = domain ? 'https://www.google.com/s2/favicons?domain=' + encodeURIComponent(domain) + '&sz=64' : '';
      const clickAttr = isPreview ? '' : ' data-track-link="' + escapeHtml(link.id) + '"';
      const animDelay = (idx * 65) + 'ms';

      if (link.featured && imgUrl) {
        linksHtml +=
          '<a href="' + escapeHtml(href) + '" target="_blank" rel="noopener noreferrer"' + clickAttr +
          ' class="bio-hero-card block relative overflow-hidden group" style="animation-delay:' + animDelay + '">' +
          '<img src="' + escapeHtml(imgUrl) + '" alt="' + escapeHtml(link.title) + '" class="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105" />' +
          '<span class="bio-hero-badge">New</span>' +
          '<div class="bio-hero-overlay"><div class="min-w-0">' +
          '<p class="font-semibold text-base leading-tight text-white truncate">' + escapeHtml(link.title) + '</p>' +
          (domain ? '<p class="text-[11px] text-white/75 truncate mt-0.5">' + escapeHtml(domain) + '</p>' : '') +
          '</div><span class="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white shrink-0"><i data-lucide="arrow-up-right" class="w-4 h-4"></i></span></div></a>';
      } else {
        const thumbHtml = imgUrl
          ? '<img src="' + escapeHtml(imgUrl) + '" alt="" class="w-9 h-9 rounded-full object-cover shrink-0 border border-white/25" />'
          : (favicon
              ? '<span class="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center shrink-0 overflow-hidden"><img src="' + escapeHtml(favicon) + '" alt="" class="w-5 h-5 object-contain" onerror="this.style.display=\'none\'" /></span>'
              : '<span class="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center shrink-0"><i data-lucide="' + escapeHtml(link.icon || 'link') + '" class="w-4 h-4"></i></span>');

        linksHtml +=
          '<a href="' + escapeHtml(href) + '" target="_blank" rel="noopener noreferrer"' + clickAttr +
          ' class="bio-card-link ' + getBtnClass(style.btnStyle) + (link.featured ? ' bio-card-featured' : '') + '"' +
          ' style="--bio-accent:' + escapeHtml(style.accent) + '; animation-delay:' + animDelay + '">' +
          thumbHtml +
          '<div class="flex-1 min-w-0 text-left px-1"><div class="flex items-center gap-2">' +
          '<span class="font-semibold text-sm truncate">' + escapeHtml(link.title) + '</span>' +
          (link.featured ? '<span class="bio-new-badge">NEW</span>' : '') +
          '</div>' + (domain ? '<p class="text-[11px] opacity-60 truncate">' + escapeHtml(domain) + '</p>' : '') +
          '</div><i data-lucide="chevron-right" class="bio-card-arrow w-4 h-4 shrink-0 opacity-65"></i></a>';
      }
    });
  }

  let galleryHtml = '';
  if (gallery.length === 1) {
    galleryHtml = '<div class="mt-5"><div class="bio-photo-tile rounded-2xl overflow-hidden aspect-[16/10]"><img src="' + escapeHtml(gallery[0]) + '" alt="Showcase" class="w-full h-full object-cover" /></div></div>';
  } else if (gallery.length > 1) {
    galleryHtml = '<div class="bio-photo-grid mt-5">' + gallery.map(function (src) {
      return '<div class="bio-photo-tile"><img src="' + escapeHtml(src) + '" alt="Showcase" class="w-full h-full object-cover" /></div>';
    }).join('') + '</div>';
  }

  const verifiedHtml = isVerified
    ? '<span class="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#38BDF8] text-white ml-1 align-middle"><i data-lucide="check" class="w-3 h-3"></i></span>'
    : '';
  const shareBtnHtml = isPreview ? ''
    : '<button type="button" id="publicShareBtn" aria-label="Share profile" class="w-9 h-9 rounded-full bg-black/10 hover:bg-black/20 flex items-center justify-center transition"><i data-lucide="share-2" class="w-4 h-4"></i></button>';
  const footerCtaHtml = isPro ? ''
    : '<div class="pt-8 pb-2 flex justify-center"><a href="index.html?home=1" class="bio-cta-pill"><i data-lucide="sparkles" class="w-3.5 h-3.5 text-[#8B5CF6]"></i><span>Create my link-in-bio page</span></a></div>';

  return (
    '<div class="bio-surface ' + getThemeClass(style.theme) + ' ' + getFontClass(style.font) + ' w-full min-h-full flex flex-col justify-between p-5 sm:p-6 relative overflow-hidden" style="--bio-accent:' + escapeHtml(style.accent) + '">' +
    '<div class="relative z-10 w-full">' +
    '<div class="flex items-center justify-between mb-3"><span class="text-[11px] font-medium opacity-60">' + (handle ? '@' + escapeHtml(handle) : '') + '</span>' + shareBtnHtml + '</div>' +
    '<div class="flex flex-col items-center text-center">' +
    '<div class="bio-avatar-wrap mb-3.5"><div class="bio-avatar-inner"><img src="' + escapeHtml(avatarUrl) + '" alt="' + escapeHtml(displayName) + '" class="w-full h-full object-cover rounded-full" /></div></div>' +
    '<h1 class="bio-display-name text-2xl sm:text-[26px] font-bold tracking-tight">' + escapeHtml(displayName) + verifiedHtml + '</h1>' +
    (bioText ? '<p class="bio-tagline mt-1.5 max-w-[320px]">' + escapeHtml(bioText) + '</p>' : '') +
    (socialsHtml ? '<div class="flex items-center justify-center flex-wrap gap-2.5 mt-4">' + socialsHtml + '</div>' : '') +
    '</div><div class="mt-6 space-y-3">' + linksHtml + '</div>' + galleryHtml +
    '</div><div class="relative z-10">' + footerCtaHtml + '</div></div>'
  );
}

async function initPublicBioPage() {
  const card = document.getElementById('publicBioCard');
  const page = document.getElementById('publicBioPage');
  if (!card || !page) return;

  const params = new URLSearchParams(window.location.search);
  const handle = sanitizeHandle(params.get('u') || params.get('handle') || '');
  if (!handle) {
    card.innerHTML = '<div class="text-center py-20 px-6"><h1 class="text-2xl font-bold mb-2">Be Easy Bio</h1><p class="text-sm opacity-70 mb-6">No creator username specified.</p><a href="index.html?home=1" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#8B5CF6] text-white text-sm font-semibold">Go to Homepage</a></div>';
    return;
  }

  const { data: profile, error } = await sb.from('profiles').select('*').eq('handle', handle).maybeSingle();
  if (error || !profile) {
    card.innerHTML = '<div class="text-center py-20 px-6"><h1 class="text-2xl font-bold mb-2">@' + escapeHtml(handle) + '</h1><p class="text-sm opacity-70 mb-6">This profile was not found.</p><a href="index.html?home=1" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#8B5CF6] text-white text-sm font-semibold">Claim this username</a></div>';
    return;
  }

  document.title = (profile.name || '@' + profile.handle) + ' — Be Easy Bio';
  const { data: links } = await sb.from('links').select('*').eq('user_id', profile.id).eq('active', true).order('position', { ascending: true });

  const style = getStyleConfig(profile);
  page.className = 'bio-surface ' + getThemeClass(style.theme) + ' ' + getFontClass(style.font) + ' flex-1 min-h-screen w-full flex flex-col items-center justify-between px-4 py-6 sm:py-10';
  card.innerHTML = buildPublicBioHTML(profile, links || [], false);
  if (window.lucide) window.lucide.createIcons();

  const viewKey = 'be_viewed_' + profile.id;
  if (!sessionStorage.getItem(viewKey)) {
    sessionStorage.setItem(viewKey, '1');
    sb.from('profiles').update({ views: (profile.views || 0) + 1 }).eq('id', profile.id).then(function () {});
  }

  card.querySelectorAll('[data-track-link]').forEach(function (a) {
    a.addEventListener('click', function () {
      const linkId = a.getAttribute('data-track-link');
      const found = (links || []).find(function (l) { return String(l.id) === String(linkId); });
      if (found) sb.from('links').update({ clicks: (found.clicks || 0) + 1 }).eq('id', found.id).then(function () {});
    });
  });

  const shareBtn = document.getElementById('publicShareBtn');
  if (shareBtn) {
    shareBtn.addEventListener('click', function () {
      if (navigator.share) navigator.share({ title: profile.name || 'Be Easy Bio', url: window.location.href }).catch(function () {});
      else copyText(window.location.href);
    });
  }
}

// ============================================================
// PRIVATE CREATOR DASHBOARD (editor.html)
// ============================================================
const SECTION_META = {
  overview: { title: 'Overview', sub: 'Your live creator hub & real-time stats' },
  links: { title: 'My Links', sub: 'Paste any URL to auto-detect platform, title & cover' },
  profile: { title: 'My Profile', sub: 'Photo, bio, social icons & 2×2 showcase grid' },
  appearance: { title: 'Appearance', sub: 'Themes, accents, button shapes & typography' },
  preview: { title: 'Live Preview', sub: 'Exact mobile view for Instagram & TikTok' },
  settings: { title: 'Settings', sub: 'Account details, plan & verification' }
};

function switchSection(sectionKey) {
  const key = SECTION_META[sectionKey] ? sectionKey : 'overview';
  document.querySelectorAll('.dash-section').forEach(function (sec) {
    sec.classList.toggle('hidden', sec.id !== 'sec-' + key);
  });
  document.querySelectorAll('.sidebar-link, .mobile-nav-btn').forEach(function (btn) {
    btn.classList.toggle('active', btn.getAttribute('data-section') === key);
  });
  const titleEl = document.getElementById('headerSectionTitle');
  const subEl = document.getElementById('headerWelcomeSub');
  if (titleEl) titleEl.textContent = SECTION_META[key].title;
  if (subEl) subEl.textContent = key === 'overview' && currentProfile && currentProfile.name ? 'Welcome back, ' + currentProfile.name : SECTION_META[key].sub;
  if (key === 'preview') renderLivePreview();
}

function renderOverview() {
  if (!currentProfile) return;
  const name = currentProfile.name || 'Creator';
  const handle = currentProfile.handle || '';
  const pubUrl = getPublicProfileUrl(handle);
  const socials = getSocialsObj(currentProfile);

  const setTxt = function (id, txt) { const el = document.getElementById(id); if (el) el.textContent = txt; };
  const setHref = function (id, url) { const el = document.getElementById(id); if (el) el.href = url; };

  setTxt('overviewWelcomeTitle', 'Welcome back, ' + name);
  setTxt('overviewPublicUrlText', pubUrl.replace(/^https?:\/\//, ''));
  setHref('overviewOpenLiveBtn', pubUrl);
  setHref('headerPublicProfileBtn', pubUrl);
  setHref('previewOpenLiveBtn', pubUrl);

  const qrImg = document.getElementById('overviewQrImg');
  if (qrImg) qrImg.src = 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=' + encodeURIComponent(getMobileScanUrl(handle));

  const views = Number(currentProfile.views || 0);
  const totalClicks = currentLinks.reduce(function (s, l) { return s + Number(l.clicks || 0); }, 0);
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
  const barEl = document.getElementById('completionBar');
  if (barEl) barEl.style.width = pct + '%';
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
    listEl.innerHTML = '<div class="glass-panel rounded-2xl p-8 text-center"><p class="text-sm font-semibold text-white mb-1">No links added yet</p><p class="text-xs text-slate-400">Click "Add New Link" and paste any URL — we auto-detect the icon, title & cover.</p></div>';
    return;
  }

  const linkImages = getLinkImagesMap(currentProfile);
  listEl.innerHTML = currentLinks.map(function (link) {
    const imgUrl = linkImages[link.id] || '';
    const isActive = link.active !== false;
    return (
      '<div class="link-row glass-panel rounded-2xl p-4 flex items-center gap-3.5 transition" draggable="true" data-link-id="' + escapeHtml(link.id) + '">' +
      '<div class="cursor-grab text-slate-500 hover:text-slate-300 shrink-0"><i data-lucide="grip-vertical" class="w-4 h-4"></i></div>' +
      (imgUrl ? '<img src="' + escapeHtml(imgUrl) + '" alt="" class="w-11 h-11 rounded-xl object-cover shrink-0 border border-white/15" />'
        : '<div class="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center shrink-0 text-violet-300"><i data-lucide="' + escapeHtml(link.icon || 'link') + '" class="w-5 h-5"></i></div>') +
      '<div class="flex-1 min-w-0"><div class="flex items-center gap-2"><p class="text-sm font-semibold text-white truncate">' + escapeHtml(link.title) + '</p>' +
      (link.featured ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-400/20 text-amber-300 border border-amber-400/30">FEATURED</span>' : '') +
      '</div><p class="text-xs text-slate-400 truncate mt-0.5">' + escapeHtml(link.url) + '</p>' +
      '<p class="text-[11px] text-slate-500 mt-1">' + Number(link.clicks || 0) + ' clicks</p></div>' +
      '<div class="flex items-center gap-2 shrink-0">' +
      '<button type="button" data-toggle-link="' + escapeHtml(link.id) + '" class="toggle-pill ' + (isActive ? 'active' : '') + '"></button>' +
      '<button type="button" data-edit-link="' + escapeHtml(link.id) + '" class="p-2 rounded-xl bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white transition"><i data-lucide="pencil" class="w-4 h-4"></i></button>' +
      '<button type="button" data-delete-link="' + escapeHtml(link.id) + '" class="p-2 rounded-xl bg-white/5 hover:bg-rose-500/20 text-slate-300 hover:text-rose-300 transition"><i data-lucide="trash-2" class="w-4 h-4"></i></button>' +
      '</div></div>'
    );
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
      e.preventDefault(); row.classList.remove('drag-over');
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
  const moved = currentLinks.splice(fromIdx, 1)[0];
  currentLinks.splice(toIdx, 0, moved);
  renderLinksList(); renderLivePreview();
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
  const formTitle = document.getElementById('linkFormTitle');
  if (formTitle) formTitle.textContent = 'Add New Link';
  const submitBtn = document.getElementById('saveLinkSubmitBtn');
  if (submitBtn) submitBtn.textContent = 'Save Link';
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
  if (error) { showToast('Error deleting link'); return; }
  currentLinks = currentLinks.filter(function (l) { return String(l.id) !== String(linkId); });
  await saveLinkImageMeta(linkId, '');
  renderLinksList(); renderOverview(); renderLivePreview();
  showToast('Link deleted');
}

function populateProfileForm() {
  if (!currentProfile) return;
  const socials = getSocialsObj(currentProfile);
  const avatarPreview = document.getElementById('editorAvatarPreview');
  if (avatarPreview) avatarPreview.src = currentProfile.avatar_url || getDefaultAvatar(currentProfile.name);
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
    grid.innerHTML = '<p class="col-span-2 text-xs text-slate-400">No showcase photos added yet (optional — up to 4 photos).</p>';
    return;
  }
  grid.innerHTML = photos.map(function (src, idx) {
    return '<div class="relative rounded-xl overflow-hidden aspect-square border border-white/15 group">' +
      '<img src="' + escapeHtml(src) + '" alt="" class="w-full h-full object-cover" />' +
      '<button type="button" data-del-gallery="' + idx + '" class="absolute top-1.5 right-1.5 w-7 h-7 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-rose-500 transition"><i data-lucide="x" class="w-3.5 h-3.5"></i></button></div>';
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
}

async function updateAppearance(patch) {
  const socials = Object.assign({}, getSocialsObj(currentProfile));
  const st = Object.assign({}, getStyleConfig(currentProfile), patch);
  const nextTheme = patch.theme || currentProfile.theme || 'blush';
  socials._style = { accent: st.accent, btnStyle: st.btnStyle, font: st.font };
  currentProfile.theme = nextTheme;
  currentProfile.socials = socials;
  renderAppearanceControls(); renderLivePreview();
  const { error } = await sb.from('profiles').update({ theme: nextTheme, socials: socials, updated_at: new Date().toISOString() }).eq('id', currentUser.id);
  if (!error) showToast('Appearance updated!');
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
  const initSocials = { _usernameClaimed: false, _style: { accent: '#8B5CF6', btnStyle: 'pill', font: 'serif' } };

  const { data: created, error } = await sb.from('profiles').insert({
    id: user.id, handle: baseHandle, name: defaultName, bio: '', avatar_url: defaultAvatar,
    theme: 'blush', verified: false, plan: 'free', socials: initSocials, views: 0
  }).select().single();

  if (error) {
    const retry = await sb.from('profiles').insert({
      id: user.id, handle: baseHandle + Math.floor(100 + Math.random() * 899),
      name: defaultName, bio: '', avatar_url: defaultAvatar,
      theme: 'blush', verified: false, plan: 'free', socials: initSocials, views: 0
    }).select().single();
    return retry.data;
  }
  return created;
}

function waitForAuthSession() {
  return new Promise(async function (resolve) {
    try {
      const { data } = await sb.auth.getSession();
      if (data && data.session && data.session.user) { resolve(data.session); return; }
    } catch (e) {}

    const hasOAuthParams = window.location.hash.includes('access_token') || window.location.search.includes('code=');
    let settled = false;
    const finish = function (sess) {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (sub && sub.data && sub.data.subscription) sub.data.subscription.unsubscribe();
      resolve(sess || null);
    };

    const sub = sb.auth.onAuthStateChange(function (event, sess) {
      if (sess && sess.user) finish(sess);
    });

    const timer = setTimeout(async function () {
      try {
        const { data } = await sb.auth.getSession();
        finish(data && data.session ? data.session : null);
      } catch (e) { finish(null); }
    }, hasOAuthParams ? 4500 : 900);
  });
}

async function initDashboard() {
  const loader = document.getElementById('dashboardLoader');
  if (!document.getElementById('sec-overview')) return;

  const session = await waitForAuthSession();
  if (!session || !session.user) {
    window.location.replace('index.html');
    return;
  }

  if (window.location.hash.includes('access_token') || window.location.search.includes('code=')) {
    try { window.history.replaceState({}, document.title, window.location.pathname); } catch (e) {}
  }

  currentUser = session.user;
  currentProfile = await ensureUserProfile(currentUser);

  const { data: linksData } = await sb.from('links').select('*').eq('user_id', currentUser.id).order('position', { ascending: true });
  currentLinks = linksData || [];
  if (loader) loader.classList.add('hidden');

  renderOverview();
  renderLinksList();
  populateProfileForm();
  renderAppearanceControls();
  renderSettings();
  renderLivePreview();
  bindDashboardEvents();

  const socials = getSocialsObj(currentProfile);
  if (!currentProfile.handle || socials._usernameClaimed === false) {
    const modal = document.getElementById('setupUsernameModal');
    const inp = document.getElementById('setupHandleInput');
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
  document.querySelectorAll('.sidebar-link, .mobile-nav-btn, .jump-section-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const sec = btn.getAttribute('data-section');
      if (sec) switchSection(sec);
    });
  });

  const toggleBtn = document.getElementById('toggleSidebarBtn');
  const sidebar = document.getElementById('dashboardSidebar');
  if (toggleBtn && sidebar) toggleBtn.addEventListener('click', function () { sidebar.classList.toggle('collapsed'); });

  const accBtn = document.getElementById('accountMenuBtn');
  const accDrop = document.getElementById('accountDropdown');
  if (accBtn && accDrop) {
    accBtn.addEventListener('click', function (e) { e.stopPropagation(); accDrop.classList.toggle('hidden'); });
    document.addEventListener('click', function () { accDrop.classList.add('hidden'); });
  }

  const notifBtn = document.getElementById('notifBtn');
  if (notifBtn) notifBtn.addEventListener('click', function () { showToast('All synced & live with Supabase!'); });

  const copyTop = document.getElementById('copyUrlTopBtn');
  if (copyTop) copyTop.addEventListener('click', function () { copyText(getPublicProfileUrl(currentProfile.handle)); });
  const previewCopy = document.getElementById('previewCopyBtn');
  if (previewCopy) previewCopy.addEventListener('click', function () { copyText(getPublicProfileUrl(currentProfile.handle)); });

  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) logoutBtn.addEventListener('click', handleLogout);
  const settingsLogoutBtn = document.getElementById('settingsLogoutBtn');
  if (settingsLogoutBtn) settingsLogoutBtn.addEventListener('click', handleLogout);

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
      if (!title || !url) { showToast('Please enter both title and URL'); return; }

      if (editId) {
        const { data, error } = await sb.from('links').update({ title: title, url: url, icon: icon, featured: featured }).eq('id', editId).select().single();
        if (error) { showToast('Error updating link'); return; }
        const idx = currentLinks.findIndex(function (l) { return String(l.id) === String(editId); });
        if (idx >= 0) currentLinks[idx] = data;
        await saveLinkImageMeta(editId, imgUrl);
        showToast('Link updated!');
      } else {
        const { data, error } = await sb.from('links').insert({
          user_id: currentUser.id, title: title, url: url, icon: icon, featured: featured,
          active: true, clicks: 0, position: currentLinks.length
        }).select().single();
        if (error) { showToast('Error adding link'); return; }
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
      const existing = getGalleryList(currentProfile);
      const slots = Math.max(0, 4 - existing.length);
      if (slots === 0) { showToast('Maximum 4 showcase photos allowed'); return; }
      const next = existing.slice();
      for (let i = 0; i < Math.min(slots, files.length); i++) next.push(await compressImageFile(files[i], 720, 0.78));
      const socials = Object.assign({}, getSocialsObj(currentProfile), { _gallery: next });
      currentProfile.socials = socials;
      await sb.from('profiles').update({ socials: socials, updated_at: new Date().toISOString() }).eq('id', currentUser.id);
      galleryFile.value = ''; renderGalleryEditor(); renderLivePreview(); showToast('Showcase photo added!');
    });
  }

  const profileForm = document.getElementById('profileForm');
  if (profileForm) {
    profileForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      const name = document.getElementById('inpName').value.trim();
      const handle = sanitizeHandle(document.getElementById('inpHandle').value);
      const bio = document.getElementById('inpBio').value.trim();
      if (!handle) { showToast('Please enter a valid username'); return; }
      const socials = Object.assign({}, getSocialsObj(currentProfile), {
        instagram: document.getElementById('inpInsta').value.trim(),
        youtube: document.getElementById('inpYt').value.trim(),
        tiktok: document.getElementById('inpTiktok').value.trim(),
        whatsapp: document.getElementById('inpWa').value.trim(),
        email: document.getElementById('inpEmail').value.trim()
      });
      const { data, error } = await sb.from('profiles').update({ name: name, handle: handle, bio: bio, socials: socials, updated_at: new Date().toISOString() }).eq('id', currentUser.id).select().single();
      if (error) { showToast(error.code === '23505' ? 'Username already taken!' : 'Error saving profile'); return; }
      currentProfile = data; renderOverview(); renderSettings(); renderLivePreview();
      const pubDisp = document.getElementById('profilePublicUrlDisplay');
      if (pubDisp) pubDisp.textContent = getPublicProfileUrl(currentProfile.handle).replace(/^https?:\/\//, '');
      showToast('Profile saved!');
    });
  }

  document.querySelectorAll('.theme-opt').forEach(function (b) { b.addEventListener('click', function () { updateAppearance({ theme: b.getAttribute('data-theme') }); }); });
  document.querySelectorAll('.accent-opt').forEach(function (b) { b.addEventListener('click', function () { updateAppearance({ accent: b.getAttribute('data-accent') }); }); });
  document.querySelectorAll('.btn-style-opt').forEach(function (b) { b.addEventListener('click', function () { updateAppearance({ btnStyle: b.getAttribute('data-btn-style') }); }); });
  const fontSel = document.getElementById('appearanceFontSelect');
  if (fontSel) fontSel.addEventListener('change', function () { updateAppearance({ font: fontSel.value }); });

  const inpVerified = document.getElementById('inpVerified');
  if (inpVerified) {
    inpVerified.addEventListener('change', async function () {
      currentProfile.verified = inpVerified.checked;
      await sb.from('profiles').update({ verified: inpVerified.checked, updated_at: new Date().toISOString() }).eq('id', currentUser.id);
      renderSettings(); renderLivePreview(); showToast(inpVerified.checked ? 'Verified badge enabled' : 'Verified badge hidden');
    });
  }

  const setupForm = document.getElementById('setupUsernameForm');
  if (setupForm) {
    setupForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      const inp = document.getElementById('setupHandleInput');
      const errEl = document.getElementById('setupUsernameError');
      const handle = sanitizeHandle(inp && inp.value);
      if (!handle || handle.length < 3) {
        if (errEl) { errEl.textContent = 'Username must be at least 3 characters.'; errEl.classList.remove('hidden'); }
        return;
      }
      const btn = document.getElementById('setupUsernameBtn');
      if (btn) { btn.disabled = true; btn.textContent = 'Claiming...'; }
      const nextSocials = Object.assign({}, getSocialsObj(currentProfile), { _usernameClaimed: true });
      const { data, error } = await sb.from('profiles').update({ handle: handle, socials: nextSocials, updated_at: new Date().toISOString() }).eq('id', currentUser.id).select().single();
      if (error) {
        if (btn) { btn.disabled = false; btn.textContent = 'Claim & Open Dashboard'; }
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