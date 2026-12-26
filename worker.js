// Beeasy.bio — Cloudflare Worker (/api/scrape v10 — Clean URL + Deep Short-Link Unshortener + Safe Anti-Block Engine)
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'public, max-age=300'
};

const DESKTOP_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const BAD_TITLE_RE = /(server busy|robot check|are you a robot|something went wrong|access denied|just a moment|attention required|service unavailable|page not found|continue shopping|security check|verify you are human|captcha|too many requests|403 forbidden|404 not found|500 internal|502 bad gateway|503 service|please wait|checking your browser|enable javascript|blocked|pardon our interruption|request blocked|unusual traffic|online shopping site|shop online in india|lowest prices|sign in|login|my account|shopping cart|welcome to|redirecting|open in app|microsoft community)/i;
const BARE_SITE_RE = /^(amazon\.in|amazon\.com|amazon\.co\.uk|amazon|amzn|flipkart\.com|flipkart|myntra|meesho|ajio|nykaa|gumroad|etsy|shopify|ebay|walmart|target|aliexpress|bing|duckduckgo|google|error|loading|home)$/i;
const STORE_CDN_RE = /m\.media-amazon\.com\/images\/I\/|ssl-images-amazon\.com\/images\/I\/|rukminim[0-9]*\.flixcart\.com\/image\/|assets\.myntassets\.com\/|images\.meesho\.com\/images\/products\/|assets\.ajio\.com\/|images-static\.nykaa\.com\/|cdn\.shopify\.com|gumroad\.com|etsystatic\.com|ebayimg\.com|walmartimages\.com|alicdn\.com|static\.nike\.com/i;

function sanitizeTargetUrl(raw) {
  let s = String(raw || '').trim();
  const m = s.match(/https?:\/\/[^\s"'<>\]\)]+/i);
  if (m) s = m[0];
  return s.replace(/[.,;!?\]\)]+$/, '');
}

function fetchT(url, opts, ms = 3000) {
  const c = new AbortController();
  const t = setTimeout(() => { try { c.abort(); } catch (e) {} }, ms);
  return fetch(url, Object.assign({}, opts || {}, { signal: c.signal })).finally(() => clearTimeout(t));
}

function dec(s) {
  return String(s || '')
    .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&#x27;|&apos;/g, "'")
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ')
    .replace(/\\u002F/gi, '/').replace(/\\u0026/gi, '&').replace(/\\\//g, '/')
    .replace(/\s+/g, ' ').trim();
}

function cleanTitle(raw) {
  const s = dec(String(raw || '')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\.?[a-z0-9_-]+\s*\{[^}]*\}/gi, ' ')
    .replace(/^\s*\.[a-z0-9_-]+\s*\{[^};]*;?\s*/i, ' '))
    .replace(/\s*[-|:•—]\s*(Amazon\.in|Amazon\.com|Amazon\.co\.uk|Amazon|Flipkart\.com|Flipkart|Myntra|Meesho|Ajio|Nykaa|Gumroad|Etsy|Shopify|eBay|Walmart|Target|AliExpress|Buy Online.*|Online Shopping.*)$/gi, '')
    .replace(/^Buy\s+/i, '').replace(/\s+Online at Best Price.*$/i, '').replace(/\s+at Amazon\.(in|com|co\.uk).*$/i, '').trim();
  return (!s || s.length < 3 || BAD_TITLE_RE.test(s) || BARE_SITE_RE.test(s)) ? '' : s.slice(0, 86);
}

function normImg(u) {
  let s = dec(u);
  if (!s) return '';
  if (s.startsWith('//')) s = 'https:' + s;
  return s.replace(/^http:\/\//i, 'https://')
    .replace(/\{@width\}|%7B@width%7D/gi, '600').replace(/\{@height\}|%7B@height%7D/gi, '600').replace(/\{@quality\}|%7B@quality%7D/gi, '80')
    .replace(/\/image\/(?:128|180|200|312)\/(?:128|180|200|312)\//i, '/image/600/600/');
}

function validImg(u) {
  const s = normImg(u);
  if (!/^https?:\/\//i.test(s) || /\.svg(\?|$)/i.test(s)) return false;
  return !/(sprite|icon|logo|favicon|badge|prime|rating|star|arrow|banner|pixel|1x1|blank|transparent|avatar|flag|captcha|sorry|dog|nav-logo|play-button|\/G\/01\/|\/G\/31\/|\/G\/02\/|grey-pixel|flipkart-logo|fk-p-linchpin|\/www\/linchpin|\/promos\/|flixcart\.com\/www\/|bing\.com\/rp\/|bing\.com\/sa\/|microsoft\.com\/)/i.test(s);
}

function isShortUrl(urlStr) {
  try {
    const u = new URL(urlStr);
    return /^(amzn\.|dl\.|bit\.ly|tinyurl\.com|t\.co|goo\.gl|rb\.gy|cutt\.ly|pin\.it|fkrt\.|myntr\.|ajiio\.|nyk\.|msho\.)/.test(u.hostname.toLowerCase()) ||
      /\/s\/[a-z0-9_-]{4,20}\/?$/i.test(u.pathname) || /\/s\/p\//i.test(u.pathname) || /\/d\/[a-z0-9]+$/i.test(u.pathname);
  } catch (e) { return false; }
}

function amazonInfo(urlStr) {
  try {
    const u = new URL(urlStr);
    if (!/amazon\./i.test(u.hostname)) return null;
    const m = u.pathname.match(/\/(?:dp|gp\/product|gp\/aw\/d|exec\/obidos\/ASIN)\/([A-Z0-9]{10})/i);
    return m ? { origin: u.origin, asin: m[1].toUpperCase() } : null;
  } catch (e) { return null; }
}

function productId(urlStr) {
  try {
    const u = new URL(urlStr);
    const amz = amazonInfo(urlStr);
    if (amz) return amz.asin;
    const m = u.pathname.match(/\/p\/(itm[a-z0-9]+)/i) || u.pathname.match(/\/(?:s\/)?p\/([a-z0-9]{5,12})/i) || u.pathname.match(/\/(\d{6,10})\/buy/i);
    if (m) return m[1];
    const pid = u.searchParams.get('pid') || u.searchParams.get('id');
    return (pid && pid.length >= 5) ? pid : '';
  } catch (e) { return ''; }
}

function slugTitle(urlStr) {
  try {
    const segs = new URL(urlStr).pathname.split('/').filter(Boolean);
    const skip = new Set(['dp', 'gp', 'aw', 'product', 'products', 'p', 'item', 'items', 'buy', 'shop', 'l', 's', 'b', 'ref', 'itm', 'd', 'in', 'en', 'us']);
    let best = '';
    for (const seg of segs) {
      const s = decodeURIComponent(seg).replace(/\.html?$/i, '');
      if (skip.has(s.toLowerCase()) || (/^[a-z0-9]{6,16}$/i.test(s) && !s.includes('-'))) continue;
      if (s.includes('-') && s.length > best.length) best = s;
    }
    return best ? best.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()).trim().slice(0, 78) : '';
  } catch (e) { return ''; }
}

function meta(html, attr, val) {
  const m = html.match(new RegExp(`<meta[^>]+${attr}=["']${val}["'][^>]+content=["']([^"']+)["']`, 'i')) ||
            html.match(new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+${attr}=["']${val}["']`, 'i'));
  return m && m[1] ? dec(m[1]) : '';
}

function parsePrice(text) {
  const s = String(text || ''), out = { inr: '', usd: '' };
  const im = s.match(/(?:₹|Rs\.?|INR)\s*([0-9][0-9,]*(?:\.[0-9]{1,2})?)/i);
  if (im) { const n = Math.round(parseFloat(im[1].replace(/,/g, ''))); if (n > 0 && n < 10000000) out.inr = String(n); }
  const um = s.match(/(?:US\$|\$|USD|€|EUR|£|GBP)\s*([0-9][0-9,]*(?:\.[0-9]{1,2})?)/i);
  if (um) { const n = parseFloat(um[1].replace(/,/g, '')); if (n > 0 && n < 100000) out.usd = String(n); }
  return out;
}

function bestImgFromText(text) {
  const s = String(text || ''), urls = [];
  let m;
  const r1 = /!\[[^\]]*\]\((https?:\/\/[^)\s"']+)\)/gi;
  while ((m = r1.exec(s)) !== null) urls.push(m[1]);
  const r2 = /(https?:\/\/(?:m\.media-amazon\.com\/images\/I\/|images-[a-z]+\.ssl-images-amazon\.com\/images\/I\/|rukminim[0-9]*\.flixcart\.com\/image\/|assets\.myntassets\.com\/|images\.meesho\.com\/images\/products\/|assets\.ajio\.com\/|images-static\.nykaa\.com\/|cdn\.shopify\.com\/s\/files\/|public-files\.gumroad\.com\/|i\.etsystatic\.com\/|i\.ebayimg\.com\/|i5\.walmartimages\.com\/|ae01\.alicdn\.com\/|static\.nike\.com\/)[^\s"'()<>\\]+\.(?:jpg|jpeg|png|webp)[^\s"'()<>\\]*)/gi;
  while ((m = r2.exec(s)) !== null) urls.push(m[1].replace(/\\u002F/g, '/'));
  const ok = urls.filter(validImg);
  return normImg(ok.find((u) => STORE_CDN_RE.test(u)) || ok[0] || '');
}

function extractRedirectFromHtml(html, baseUrl) {
  if (!html) return '';
  const cands = [];
  const intent = html.match(/S\.browser_fallback_url=([^;'"\s<>]+)/i);
  if (intent && intent[1]) { try { cands.push(decodeURIComponent(intent[1])); } catch (e) {} }
  const mr = html.match(/<meta[^>]+http-equiv=["']?refresh["']?[^>]+content=["'][^"']*url=([^"'\s;>]+)/i);
  if (mr && mr[1]) cands.push(dec(mr[1]));
  const can = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i) || html.match(/<link[^>]+href=["']([^"']+)["'][^>]+rel=["']canonical["']/i);
  if (can && can[1]) cands.push(dec(can[1]));
  const ogu = meta(html, 'property', 'og:url');
  if (ogu) cands.push(ogu);
  const jsRe = /(?:window\.)?location(?:\.href|\.replace|\.assign)?\s*(?:=|\()\s*["'](https?:\/\/[^"'\s<>]+)["']/gi;
  let m;
  while ((m = jsRe.exec(html)) !== null) cands.push(dec(m[1]));
  const clean = html.replace(/\\u002F/gi, '/').replace(/\\\//g, '/').replace(/\\u0026/gi, '&');
  const prodRe = /(https?:\/\/(?:www\.|m\.)?(?:flipkart\.com\/[^"'\s<>\\]+\/p\/itm[a-z0-9]+[^"'\s<>\\]*|amazon\.[a-z.]+\/[^"'\s<>\\]*(?:dp|gp\/product|gp\/aw\/d)\/[A-Z0-9]{10}[^"'\s<>\\]*|meesho\.com\/[^"'\s<>\\]+\/p\/[a-z0-9]+[^"'\s<>\\]*|myntra\.com\/[^"'\s<>\\]+\/\d{6,10}\/buy[^"'\s<>\\]*|ajio\.com\/[^"'\s<>\\]+\/p\/[^"'\s<>\\]*|nykaa\.com\/[^"'\s<>\\]+\/p\/[^"'\s<>\\]*))/gi;
  while ((m = prodRe.exec(clean)) !== null) cands.push(dec(m[1]));
  for (const raw of cands) {
    try {
      const u = new URL(raw, baseUrl).toString();
      if (/^https?:\/\//i.test(u) && u !== baseUrl && !isShortUrl(u)) return u;
    } catch (e) {}
  }
  return '';
}

function parseHtml(html, finalUrl) {
  const res = { title: '', description: '', image: '', inr: '', usd: '', finalUrl };
  if (!html) return res;
  const isIn = /\.in\b|flipkart|myntra|meesho|nykaa|ajio/i.test(String(finalUrl || ''));
  const ldRe = /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = ldRe.exec(html)) !== null) {
    try {
      const p = JSON.parse(m[1].trim());
      const items = Array.isArray(p) ? p : (p['@graph'] || [p]);
      for (const it of items) {
        if (!it || typeof it !== 'object') continue;
        if (!String(it['@type'] || '').toLowerCase().includes('product') && !it.offers) continue;
        if (!res.title && it.name) res.title = cleanTitle(it.name);
        if (!res.description && it.description) res.description = dec(it.description).slice(0, 120);
        if (!res.image && it.image) {
          const c = typeof it.image === 'string' ? it.image : (Array.isArray(it.image) ? (typeof it.image[0] === 'string' ? it.image[0] : it.image[0]?.url) : it.image.url);
          if (validImg(c)) res.image = normImg(c);
        }
        const off = Array.isArray(it.offers) ? it.offers[0] : it.offers;
        if (off && (off.price != null || off.lowPrice != null)) {
          const n = parseFloat(String(off.price ?? off.lowPrice).replace(/,/g, ''));
          const cur = String(off.priceCurrency || '').toUpperCase();
          if (n > 0) {
            if (cur === 'INR' || (!cur && isIn)) res.inr = res.inr || String(Math.round(n));
            else res.usd = res.usd || String(n);
          }
        }
      }
    } catch (e) {}
  }
  if (!res.title) {
    const amzT = html.match(/id=["']productTitle["'][^>]*>([\s\S]*?)<\/span>/i) ||
                 html.match(/id=["']title["'][^>]*>([\s\S]*?)<\/(?:span|h1)>/i);
    if (amzT) res.title = cleanTitle(amzT[1]);
  }
  if (!res.image) {
    for (const pat of [/data-old-hires=["'](https:\/\/[^"']+)["']/i, /"hiRes"\s*:\s*"(https:\/\/[^"]+)"/i, /"large"\s*:\s*"(https:\/\/[^"]+)"/i, /"mainUrl"\s*:\s*"(https:\/\/[^"]+)"/i]) {
      const im = html.match(pat);
      if (im && validImg(im[1])) { res.image = normImg(im[1]); break; }
    }
  }
  if (!res.image) res.image = bestImgFromText(html);
  if (!res.inr && !res.usd) {
    const pm = html.match(/class=["'][^"']*a-price-whole[^"']*["'][^>]*>([0-9,]+)/i) ||
               html.match(/"priceAmount"\s*:\s*([0-9]+(?:\.[0-9]{1,2})?)/i) ||
               html.match(/itemprop=["']price["'][^>]+content=["']([0-9.,]+)["']/i) ||
               html.match(/class=["'][^"']*(?:Nx9bqj|_30jeq3|woocommerce-Price-amount|price-item)[^"']*["'][^>]*>[^0-9]*([0-9,]+(?:\.[0-9]{1,2})?)/i);
    if (pm) { const n = parseFloat(pm[1].replace(/,/g, '')); if (n > 0 && n < 10000000) { if (isIn) res.inr = String(Math.round(n)); else res.usd = String(n); } }
  }
  if (!res.title) res.title = cleanTitle(meta(html, 'property', 'og:title') || meta(html, 'name', 'twitter:title') || (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || ''));
  if (!res.description) { const d = meta(html, 'property', 'og:description') || meta(html, 'name', 'description'); if (d && !BAD_TITLE_RE.test(d)) res.description = d.slice(0, 120); }
  if (!res.image) { const i = meta(html, 'property', 'og:image:secure_url') || meta(html, 'property', 'og:image') || meta(html, 'name', 'twitter:image'); if (validImg(i)) res.image = normImg(i); }
  if (!res.inr && !res.usd) {
    const mp = meta(html, 'property', 'product:price:amount') || meta(html, 'property', 'og:price:amount');
    const mc = (meta(html, 'property', 'product:price:currency') || meta(html, 'property', 'og:price:currency')).toUpperCase();
    if (mp) { const n = parseFloat(mp.replace(/,/g, '')); if (n > 0) { if (mc === 'INR' || (!mc && isIn)) res.inr = String(Math.round(n)); else res.usd = String(n); } }
  }
  if (!res.inr && !res.usd) { const pr = parsePrice(res.title + ' ' + res.description); res.inr = pr.inr; res.usd = pr.usd; }
  return res;
}

async function followUA(targetUrl, ua) {
  let cur = targetUrl, data = null;
  for (let hop = 0; hop < 3; hop++) {
    try {
      const r = await fetchT(cur, { method: 'GET', redirect: 'manual', headers: { 'User-Agent': ua, 'Accept': 'text/html,*/*;q=0.8', 'Accept-Language': 'en-US,en;q=0.9' } }, 1500);
      const loc = r.headers.get('location');
      if (loc && r.status >= 300 && r.status < 400) { cur = new URL(loc, cur).toString(); continue; }
      if (r.status >= 200 && r.status < 300) {
        const html = await r.text();
        const next = extractRedirectFromHtml(html, cur);
        if (next && next !== cur) { cur = next; continue; }
        const p = parseHtml(html, cur);
        if (p.title || p.image || p.inr || p.usd) data = p;
      }
      break;
    } catch (e) { break; }
  }
  return { url: cur, data };
}

async function fetchJina(targetUrl, ms = 2500) {
  try {
    const r = await fetchT('https://r.jina.ai/' + targetUrl, { headers: { 'Accept': 'text/plain' } }, ms);
    if (!r.ok) return null;
    const text = await r.text();
    if (!text || text.length < 40) return null;
    const tm = text.match(/^Title:\s*(.+)$/m), um = text.match(/^URL Source:\s*(https?:\/\/\S+)$/m);
    const body = text.includes('Markdown Content:') ? text.slice(text.indexOf('Markdown Content:') + 17) : text;
    const pr = parsePrice((tm ? tm[1] : '') + ' ' + body.slice(0, 5000));
    return { title: tm ? cleanTitle(tm[1]) : '', description: '', image: bestImgFromText(body), inr: pr.inr, usd: pr.usd, finalUrl: um ? um[1].trim() : '' };
  } catch (e) { return null; }
}

async function expandShort(targetUrl) {
  const jobs = await Promise.all([
    followUA(targetUrl, DESKTOP_UA),
    followUA(targetUrl, 'curl/8.7.1'),
    followUA(targetUrl, 'Twitterbot/1.0'),
    fetchT('https://unshorten.me/json/' + encodeURIComponent(targetUrl), { headers: { 'Accept': 'application/json' } }, 2000)
      .then((r) => r.ok ? r.json() : null).then((j) => (j && j.success && j.resolved_url) ? { url: j.resolved_url, data: null } : null).catch(() => null),
    fetchT('https://api.microlink.io/?url=' + encodeURIComponent(targetUrl), { headers: { 'Accept': 'application/json' } }, 2200)
      .then((r) => r.ok ? r.json() : null).then((j) => {
        const d = j && j.data; if (!d) return null;
        const resolved = d.url || targetUrl, desc = d.description && !BAD_TITLE_RE.test(d.description) ? d.description.slice(0, 120) : '';
        const pr = parsePrice((d.title || '') + ' ' + desc);
        return { url: resolved, data: { title: cleanTitle(d.title), description: desc, image: validImg(d.image?.url) ? normImg(d.image.url) : '', inr: pr.inr, usd: pr.usd, finalUrl: resolved } };
      }).catch(() => null),
    fetchJina(targetUrl, 2300).then((d) => d ? { url: d.finalUrl || targetUrl, data: d } : null)
  ]);
  let bestUrl = targetUrl, bestScore = 0;
  const prefetched = [];
  for (const r of jobs) {
    if (!r) continue;
    if (r.data) prefetched.push(r.data);
    if (r.url && r.url !== targetUrl) {
      let sc = 1 + (isShortUrl(r.url) ? 0 : 10) + (/\/(?:p|dp|gp\/product|products)\//i.test(r.url) ? 10 : 0) + (slugTitle(r.url) ? 5 : 0) + Math.min(r.url.length / 50, 3);
      if (sc > bestScore) { bestScore = sc; bestUrl = r.url; }
    }
  }
  return { finalUrl: bestUrl, prefetched };
}

async function fetchDirectUA(targetUrl, ua) {
  const r = await fetchT(targetUrl, { redirect: 'follow', headers: { 'User-Agent': ua, 'Accept': 'text/html,*/*;q=0.8', 'Accept-Language': 'en-US,en;q=0.9' } }, 3000);
  const finalUrl = r.url || targetUrl;
  return parseHtml(await r.text(), finalUrl);
}

async function fetchShopify(targetUrl) {
  try {
    const u = new URL(targetUrl), m = u.pathname.match(/\/products\/([^/?#]+)/i);
    if (!m) return null;
    const r = await fetchT(`${u.origin}/products/${m[1]}.json`, { headers: { 'Accept': 'application/json', 'User-Agent': 'Mozilla/5.0' } }, 2800);
    if (!r.ok) return null;
    const p = (await r.json())?.product;
    if (!p) return null;
    const img = p.image?.src || p.images?.[0]?.src || '', price = p.variants?.[0]?.price || '', isIn = /\.in$/i.test(u.hostname);
    return { title: cleanTitle(p.title), description: dec(String(p.body_html || '').replace(/<[^>]+>/g, ' ')).slice(0, 120), image: validImg(img) ? normImg(img) : '', inr: isIn && price ? String(Math.round(parseFloat(price))) : '', usd: !isIn && price ? String(parseFloat(price)) : '', finalUrl: targetUrl };
  } catch (e) { return null; }
}

async function fetchBingWeb(q) {
  if (!q) return null;
  try {
    const r = await fetchT('https://www.bing.com/search?q=' + encodeURIComponent(q) + '&cc=IN&setlang=en', { headers: { 'User-Agent': DESKTOP_UA, 'Accept-Language': 'en-US,en;q=0.9' } }, 3000);
    if (!r.ok) return null;
    const html = await r.text(), out = { title: '', description: '', image: '', inr: '', usd: '' };
    const re = /<li[^>]+class=["'][^"']*b_algo[^"']*["'][^>]*>[\s\S]*?<h2[^>]*>([\s\S]*?)<\/h2>([\s\S]*?)<\/li>/gi;
    let m, txt = '';
    while ((m = re.exec(html)) !== null) {
      const t = cleanTitle(m[1]), b = dec(m[2].replace(/<[^>]+>/g, ' '));
      if (!out.title && t) out.title = t;
      if (!out.description && b.length >= 20 && !BAD_TITLE_RE.test(b)) out.description = b.slice(0, 120);
      txt += ' ' + t + ' ' + b;
      if (out.title && (parsePrice(txt).inr || parsePrice(txt).usd)) break;
    }
    const pr = parsePrice(txt || html.slice(0, 25000));
    out.inr = pr.inr; out.usd = pr.usd;
    return out;
  } catch (e) { return null; }
}

async function fetchDdg(q) {
  if (!q) return null;
  try {
    const r = await fetchT('https://html.duckduckgo.com/html/?q=' + encodeURIComponent(q), { headers: { 'User-Agent': DESKTOP_UA, 'Accept-Language': 'en-US,en;q=0.9' } }, 3000);
    if (!r.ok) return null;
    const html = await r.text(), out = { title: '', description: '', image: '', inr: '', usd: '' };
    const tm = html.match(/class=["']result__a["'][^>]*>([\s\S]*?)<\/a>/i);
    if (tm) out.title = cleanTitle(tm[1]);
    let sm, snips = '';
    const re = /class=["']result__snippet["'][^>]*>([\s\S]*?)<\/(?:a|div)>/gi;
    while ((sm = re.exec(html)) !== null) {
      const s = dec(sm[1].replace(/<[^>]+>/g, ' '));
      if (!out.description && s.length >= 20 && !BAD_TITLE_RE.test(s)) out.description = s.slice(0, 120);
      snips += ' ' + s;
    }
    const pr = parsePrice(out.title + ' ' + snips);
    out.inr = pr.inr; out.usd = pr.usd;
    return out;
  } catch (e) { return null; }
}

async function fetchBingImg(q) {
  if (!q) return null;
  try {
    const r = await fetchT('https://www.bing.com/images/search?q=' + encodeURIComponent(q) + '&form=HDRSC2&first=1', { headers: { 'User-Agent': DESKTOP_UA, 'Accept-Language': 'en-US,en;q=0.9' } }, 3000);
    if (!r.ok) return null;
    const html = await r.text(), murls = [], turls = [];
    let m;
    for (const re of [/murl&quot;:&quot;(https?:\/\/[^&"]+)&quot;/gi, /"murl"\s*:\s*"(https?:\/\/[^"]+)"/gi]) while ((m = re.exec(html)) !== null) murls.push(dec(m[1]));
    const rt = /turl&quot;:&quot;(https?:\/\/[^&"]+)&quot;/gi;
    while ((m = rt.exec(html)) !== null) turls.push(dec(m[1]));
    const ok = murls.filter(validImg);
    const chosen = ok.find((u) => STORE_CDN_RE.test(u)) || ok[0] || turls.find((u) => /^https?:\/\//i.test(u)) || '';
    return chosen ? { title: '', description: '', image: normImg(chosen), inr: '', usd: '' } : null;
  } catch (e) { return null; }
}

function buildQueries(finalUrl, knownTitle) {
  let store = '';
  try { store = new URL(finalUrl).hostname.replace(/^(?:www|m|dl|shop|store)\./i, '').toLowerCase().split('.')[0] || ''; } catch (e) {}
  const pid = productId(finalUrl), label = knownTitle || slugTitle(finalUrl);
  if (!label && !pid) return { webQ: '', imgQ: '' };
  const webQ = (label && label.split(/\s+/).length >= 2 && store) ? `${label} ${store} price`
    : (pid && store) ? `${pid} ${store} price` : (label ? `${label} price` : '');
  const imgQ = (label && store) ? `${label} ${store}` : (pid && store) ? `${pid} ${store}` : label;
  return { webQ: webQ.trim(), imgQ: imgQ.trim() };
}

function mergeInto(dst, src) {
  if (!src) return;
  if (!dst.title && src.title) dst.title = src.title;
  if (!dst.description && src.description) dst.description = src.description;
  if (!dst.image && src.image && validImg(src.image)) dst.image = normImg(src.image);
  if (!dst.inr && src.inr) dst.inr = src.inr;
  if (!dst.usd && src.usd) dst.usd = src.usd;
  if (src.finalUrl && src.finalUrl.length > dst.finalUrl.length && !isShortUrl(src.finalUrl)) dst.finalUrl = src.finalUrl;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/scrape') {
      if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
      const target = sanitizeTargetUrl(url.searchParams.get('url') || '');
      const hint = (url.searchParams.get('q') || '').trim();
      if (!target || !/^https?:\/\//i.test(target)) {
        return new Response(JSON.stringify({ ok: false, error: 'Valid http/https URL required' }), { status: 400, headers: CORS });
      }
      const merged = { title: '', description: '', image: '', inr: '', usd: '', finalUrl: target };
      if (isShortUrl(target)) {
        const exp = await expandShort(target);
        if (exp.finalUrl && exp.finalUrl !== target) merged.finalUrl = exp.finalUrl;
        for (const p of exp.prefetched) mergeInto(merged, p);
      }
      if (merged.title && merged.image && (merged.inr || merged.usd)) {
        return new Response(JSON.stringify({ ok: true, data: merged, version: 'v10' }), { status: 200, headers: CORS });
      }
      const can = merged.finalUrl, amz = amazonInfo(can), primary = amz ? `${amz.origin}/gp/aw/d/${amz.asin}` : can;
      const q = buildQueries(can, merged.title || hint);
      const jobs = await Promise.all([
        fetchShopify(can),
        fetchDirectUA(primary, 'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)').catch(() => null),
        fetchDirectUA(primary, 'WhatsApp/2.23.20.0').catch(() => null),
        fetchT('https://api.dub.co/metatags?url=' + encodeURIComponent(primary), {}, 2800).then((r) => r.ok ? r.json() : null).then((d) => {
          if (!d) return null;
          const desc = d.description && !BAD_TITLE_RE.test(d.description) ? d.description.slice(0, 120) : '';
          const pr = parsePrice((d.title || '') + ' ' + desc);
          return { title: cleanTitle(d.title), description: desc, image: validImg(d.image) ? normImg(d.image) : '', inr: pr.inr, usd: pr.usd };
        }).catch(() => null),
        fetchJina(primary, 3000),
        fetchBingWeb(q.webQ),
        fetchDdg(q.webQ),
        fetchBingImg(q.imgQ)
      ]);
      for (const r of jobs) mergeInto(merged, r);
      if (!merged.title) merged.title = slugTitle(merged.finalUrl);
      return new Response(JSON.stringify({ ok: true, data: merged, version: 'v10', debug: { q } }), { status: 200, headers: CORS });
    }
    return env.ASSETS.fetch(request);
  }
};