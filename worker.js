// Beeasy.bio — Cloudflare Worker (/api/scrape v14 + /api/geo + /api/shop-ai + /api/bio-ai — Zero-Random Strict Product Extractor)
// Extracts ONLY verified Title, Photo & Price from the actual product URL (never guesses from random search results).
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'public, max-age=180'
};

const DESKTOP_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const MOBILE_UA = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';

const BAD_TITLE_RE = /(server busy|robot check|are you a robot|something went wrong|access denied|just a moment|attention required|service unavailable|page not found|continue shopping|security check|verify you are human|captcha|too many requests|403 forbidden|404 not found|500 internal|502 bad gateway|503 service|please wait|checking your browser|enable javascript|blocked|pardon our interruption|request blocked|unusual traffic|online shopping site|shop online in india|lowest prices|sign in|log in|login|my account|shopping cart|welcome to|redirecting|open in app|microsoft community|page couldn.?t be found|oops!|error 40|error 50|bot detection|human verification)/i;
const BARE_SITE_RE = /^(amazon\.in|amazon\.com|amazon\.co\.uk|amazon|amzn|flipkart\.com|flipkart|myntra|meesho|ajio|nykaa|gumroad|etsy|shopify|ebay|walmart|target|aliexpress|bing|duckduckgo|google|error|loading|home|shop|store|product)$/i;
const STORE_CDN_RE = /m\.media-amazon\.com\/images\/I\/|ssl-images-amazon\.com\/images\/I\/|rukminim[0-9]*\.flixcart\.com\/image\/|assets\.myntassets\.com\/|images\.meesho\.com\/images\/products\/|assets\.ajio\.com\/|images-static\.nykaa\.com\/|cdn\.shopify\.com\/s\/files\/|public-files\.gumroad\.com\/|i\.etsystatic\.com\/|i\.ebayimg\.com\/|i5\.walmartimages\.com\/|ae01\.alicdn\.com\/|static\.nike\.com\//i;

function sanitizeTargetUrl(raw) {
  let s = String(raw || '').trim();
  const m = s.match(/https?:\/\/[^\s"'<>\]\)]+/i);
  if (m) s = m[0];
  return s.replace(/[.,;!?\]\)]+$/, '');
}

function fetchT(url, opts, ms = 5000) {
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
    .replace(/^Buy\s+/i, '')
    .replace(/\s+Online at Best Price.*$/i, '')
    .replace(/\s+at Amazon\.(in|com|co\.uk).*$/i, '')
    .trim();
  return (!s || s.length < 3 || BAD_TITLE_RE.test(s) || BARE_SITE_RE.test(s)) ? '' : s.slice(0, 96);
}

function normImg(u) {
  let s = dec(u);
  if (!s) return '';
  if (s.startsWith('//')) s = 'https:' + s;
  return s.replace(/^http:\/\//i, 'https://')
    .replace(/\{@width\}|%7B@width%7D/gi, '600')
    .replace(/\{@height\}|%7B@height%7D/gi, '600')
    .replace(/\{@quality\}|%7B@quality%7D/gi, '80')
    .replace(/\/image\/(?:128|180|200|312)\/(?:128|180|200|312)\//i, '/image/600/600/');
}

function validImg(u) {
  const s = normImg(u);
  if (!/^https?:\/\//i.test(s) || /\.svg(\?|$)/i.test(s)) return false;
  if (/(sprite|icon|logo|favicon|badge|prime|rating|star|arrow|banner|pixel|1x1|blank|transparent|avatar|flag|captcha|sorry|dog|nav-logo|play-button|\/G\/01\/|\/G\/31\/|\/G\/02\/|grey-pixel|flipkart-logo|fk-p-linchpin|\/www\/linchpin|\/promos\/|flixcart\.com\/www\/|bing\.com|microsoft\.com|static-assets-web\.flixcart\.com|images-eu\.ssl-images-amazon\.com\/images\/G\/|m\.media-amazon\.com\/images\/G\/|placeholder|no-image|default-og)/i.test(s)) {
    return false;
  }
  return true;
}

function isShortUrl(urlStr) {
  try {
    const u = new URL(urlStr);
    const h = u.hostname.toLowerCase();
    return /^(amzn\.|dl\.|bit\.ly|tinyurl\.com|t\.co|goo\.gl|rb\.gy|cutt\.ly|pin\.it|fkrt\.|myntr\.|ajiio\.|nyk\.|msho\.|wishlink\.com|linktr\.ee)/.test(h) ||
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

function slugTitle(urlStr) {
  try {
    const segs = new URL(urlStr).pathname.split('/').filter(Boolean);
    const skip = new Set(['dp', 'gp', 'aw', 'product', 'products', 'p', 'item', 'items', 'buy', 'shop', 'l', 's', 'b', 'ref', 'itm', 'd', 'in', 'en', 'us', 'collections']);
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

function stripPromoPrices(text) {
  return String(text || '')
    .replace(/(?:free delivery|free shipping|orders?\s+(?:over|above)|cashback|emi|per month|\/mo|save|flat|extra|off|discount|coupon|voucher|bank offer|exchange|up\s+to|starting|under|below|delivery\s+charge|shipping\s+fee)(?:\s+(?:on|orders?|over|above|starts?|at|from|of|up|to|with|for)){0,4}\s*[:\-]?\s*(?:₹|Rs\.?|INR|US\$|\$|USD|€|£)?\s*[0-9][0-9,]*(?:\.[0-9]{1,2})?(?:\s*\/\s*mo(?:nth)?)?/gi, ' ');
}


function calcDiscountTag(sale, mrp) {
  const s = parseFloat(String(sale || '').replace(/,/g, ''));
  const m = parseFloat(String(mrp || '').replace(/,/g, ''));
  if (!isFinite(s) || !isFinite(m) || s <= 0 || m <= s) return '';
  const pct = Math.round(((m - s) / m) * 100);
  if (pct >= 5 && pct <= 92) return pct + '% OFF';
  return '';
}

function extractDiscountFromText(text) {
  const s = String(text || '');
  const m =
    s.match(/(?:savingPercentage|savingsPercentage|discount_percentage|discountPercent)["']?\s*[:=]\s*["']?-?([1-8]\d|9[0-2]|[5-9])\b/i) ||
    s.match(/-\s*([1-8]\d|9[0-2]|[5-9])\s*%/i) ||
    s.match(/\b([1-8]\d|9[0-2]|[5-9])\s*%\s*(?:off|discount|save)\b/i) ||
    s.match(/(?:save|flat|extra)\s*([1-8]\d|9[0-2]|[5-9])\s*%/i);
  if (m && m[1]) return m[1] + '% OFF';
  return '';
}

function detectCategoryFromData(title, desc, urlStr, rawCat) {
  const text = [rawCat, title, desc, urlStr].filter(Boolean).join(' ').toLowerCase();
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

function parsePrice(text) {
  const s = stripPromoPrices(text), out = { inr: '', usd: '' };
  const im = s.match(/(?:₹|Rs\.?|INR)\s*([0-9][0-9,]*(?:\.[0-9]{1,2})?)/i);
  if (im) {
    const n = Math.round(parseFloat(im[1].replace(/,/g, '')));
    if (n >= 10 && n < 10000000) out.inr = String(n);
  }
  const um = s.match(/(?:US\$|\$|USD|€|EUR|£|GBP)\s*([0-9][0-9,]*(?:\.[0-9]{1,2})?)/i);
  if (um) {
    const n = parseFloat(um[1].replace(/,/g, ''));
    if (n >= 0.5 && n < 100000) out.usd = String(n);
  }
  return out;
}

function bestStoreImgFromText(text) {
  const s = String(text || ''), urls = [];
  let m;
  const r2 = /(https?:\/\/(?:m\.media-amazon\.com\/images\/I\/|images-[a-z]+\.ssl-images-amazon\.com\/images\/I\/|rukminim[0-9]*\.flixcart\.com\/image\/|assets\.myntassets\.com\/|images\.meesho\.com\/images\/products\/|assets\.ajio\.com\/|images-static\.nykaa\.com\/|cdn\.shopify\.com\/s\/files\/|public-files\.gumroad\.com\/|i\.etsystatic\.com\/|i\.ebayimg\.com\/|i5\.walmartimages\.com\/|ae01\.alicdn\.com\/|static\.nike\.com\/)[^\s"'()<>\\]+\.(?:jpg|jpeg|png|webp)[^\s"'()<>\\]*)/gi;
  while ((m = r2.exec(s)) !== null) urls.push(m[1].replace(/\\u002F/g, '/'));
  const ok = urls.filter(validImg);
  return normImg(ok[0] || '');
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
  const res = { title: '', description: '', image: '', inr: '', usd: '', discount: '', category: '', finalUrl, quality: 0 };
  if (!html || html.length < 200) return res;

  // Reject captcha / block pages immediately
  const rawTitleTag = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || '';
  if (BAD_TITLE_RE.test(rawTitleTag) && !html.includes('application/ld+json') && !html.includes('productTitle')) {
    return res;
  }

  const isIn = /\.in\b|flipkart|myntra|meesho|nykaa|ajio/i.test(String(finalUrl || ''));
  let hasStructured = false;

  // 1. JSON-LD Product schema (highest confidence)
  const ldRe = /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = ldRe.exec(html)) !== null) {
    try {
      const p = JSON.parse(m[1].trim());
      const items = Array.isArray(p) ? p : (p['@graph'] || [p]);
      for (const it of items) {
        if (!it || typeof it !== 'object') continue;
        if (!String(it['@type'] || '').toLowerCase().includes('product') && !it.offers) continue;
        hasStructured = true;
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

  // 2. Meesho __NEXT_DATA__
  if (/meesho\.com/i.test(finalUrl)) {
    const nd = html.match(/<script[^>]+id=["']__NEXT_DATA__["'][^>]*>([\s\S]*?)<\/script>/i);
    if (nd && nd[1]) {
      try {
        const j = JSON.parse(nd[1]);
        const prod = j?.props?.pageProps?.initialState?.product?.details?.data ||
                     j?.props?.pageProps?.productData ||
                     j?.props?.pageProps?.product;
        if (prod) {
          hasStructured = true;
          if (!res.title && prod.name) res.title = cleanTitle(prod.name);
          if (!res.description && prod.description) res.description = dec(prod.description).slice(0, 120);
          const pImg = (Array.isArray(prod.images) && prod.images[0]) || prod.hero_image || '';
          if (!res.image && validImg(pImg)) res.image = normImg(pImg);
          const pVal = prod.min_product_price || prod.discounted_price || prod.price;
          if (!res.inr && pVal && Number(pVal) > 0) res.inr = String(Math.round(Number(pVal)));
          const mMrp = prod.mrp || prod.original_price || prod.max_product_price;
          if (!res.discount && prod.discount_percentage) res.discount = Math.round(Number(prod.discount_percentage)) + '% OFF';
          if (!res.discount && pVal && mMrp) res.discount = calcDiscountTag(pVal, mMrp);
          if (!res.category && (prod.category_name || prod.sub_category_name)) res.category = detectCategoryFromData(res.title, res.description, finalUrl, (prod.category_name || '') + ' ' + (prod.sub_category_name || ''));
        }
      } catch (e) {}
    }
  }

  // 3. Myntra window.__myx
  if (/myntra\.com/i.test(finalUrl)) {
    const myx = html.match(/window\.__myx\s*=\s*(\{[\s\S]*?\})\s*<\/script>/i);
    if (myx && myx[1]) {
      try {
        const j = JSON.parse(myx[1]);
        const pdp = j?.pdpData;
        if (pdp) {
          hasStructured = true;
          const fullName = [pdp.brand?.name, pdp.name].filter(Boolean).join(' ');
          if (!res.title && fullName) res.title = cleanTitle(fullName);
          const img = pdp.media?.albums?.[0]?.images?.[0]?.src || pdp.media?.albums?.[0]?.images?.[0]?.imageURL || '';
          if (!res.image && validImg(img)) res.image = normImg(img);
          const pVal = pdp.price?.discounted || pdp.price?.mrp;
          if (!res.inr && pVal && Number(pVal) > 0) res.inr = String(Math.round(Number(pVal)));
          if (!res.discount && pdp.price?.discounted && pdp.price?.mrp) res.discount = calcDiscountTag(pdp.price.discounted, pdp.price.mrp);
          if (!res.category) res.category = detectCategoryFromData(res.title, res.description, finalUrl, (pdp.analytics?.masterCategory || '') + ' ' + (pdp.analytics?.subCategory || ''));
        }
      } catch (e) {}
    }
  }

  // 4. Amazon DOM & JSON fields
  if (/amazon\./i.test(finalUrl)) {
    if (!res.title) {
      const amzT = html.match(/id=["']productTitle["'][^>]*>([\s\S]*?)<\/span>/i) ||
                   html.match(/id=["']title["'][^>]*>([\s\S]*?)<\/(?:span|h1)>/i);
      if (amzT) { res.title = cleanTitle(amzT[1]); hasStructured = true; }
    }
    if (!res.image) {
      for (const pat of [/data-old-hires=["'](https:\/\/[^"']+)["']/i, /"hiRes"\s*:\s*"(https:\/\/[^"]+)"/i, /"large"\s*:\s*"(https:\/\/[^"]+)"/i, /"mainUrl"\s*:\s*"(https:\/\/[^"]+)"/i]) {
        const im = html.match(pat);
        if (im && validImg(im[1])) { res.image = normImg(im[1]); hasStructured = true; break; }
      }
    }
    if (!res.inr && !res.usd) {
      const priceBlock = html.match(/id=["']corePriceDisplay[^"']*["'][\s\S]{0,2500}/i)?.[0] ||
                         html.match(/class=["'][^"']*priceToPay[^"']*["'][\s\S]{0,600}/i)?.[0] || '';
      const targetBlock = priceBlock || html;
      const pm = targetBlock.match(/class=["'][^"']*a-price-whole[^"']*["'][^>]*>([0-9,]+)/i) ||
                 targetBlock.match(/"priceAmount"\s*:\s*([0-9]+(?:\.[0-9]{1,2})?)/i);
      if (pm) {
        const n = parseFloat(pm[1].replace(/,/g, ''));
        if (n > 0 && n < 10000000) {
          if (isIn) res.inr = String(Math.round(n));
          else res.usd = String(n);
          hasStructured = true;
        }
      }
    }
    if (!res.discount) {
      const pBlock = html.match(/id=["']corePriceDisplay[^"']*["'][\s\S]{0,3000}/i)?.[0] || html.slice(0, 60000);
      const sp = pBlock.match(/class=["'][^"']*savingsPercentage[^"']*["'][^>]*>[^0-9]*([0-9]{1,2})%/i) ||
                 pBlock.match(/"savingsPercentage"\s*:\s*([0-9]{1,2})/i);
      if (sp && Number(sp[1]) >= 5 && Number(sp[1]) <= 92) {
        res.discount = sp[1] + '% OFF';
      } else {
        const mrpM = pBlock.match(/basisPrice[\s\S]{0,300}a-offscreen[^>]*>[^0-9]*([0-9,]+(?:\.[0-9]{1,2})?)/i);
        if (mrpM && (res.inr || res.usd)) res.discount = calcDiscountTag(res.inr || res.usd, mrpM[1]);
      }
    }
  }

  // 5. Flipkart JSON/DOM fields
  if (/flipkart\.com/i.test(finalUrl)) {
    if (!res.inr) {
      const fp = html.match(/"finalPrice"\s*:\s*\{[^}]*"value"\s*:\s*([0-9]+)/i) ||
                 html.match(/"sellingPrice"\s*:\s*\{\s*"value"\s*:\s*([0-9]+)/i) ||
                 html.match(/class=["'][^"']*(?:Nx9bqj|_30jeq3)[^"']*["'][^>]*>[^0-9]*([0-9,]+)/i);
      if (fp) {
        const n = parseInt(fp[1].replace(/,/g, ''), 10);
        if (n >= 10 && n < 10000000) { res.inr = String(n); hasStructured = true; }
      }
    }
    if (!res.discount) {
      const fd = html.match(/"totalDiscount"\s*:\s*([0-9]{1,2})\b/i) ||
                 html.match(/"discount"\s*:\s*([0-9]{1,2})\b/i) ||
                 html.match(/class=["'][^"']*(?:UkUFwK|_3Ay6Sb)[^"']*["'][^>]*>[^0-9]*([0-9]{1,2})%/i);
      if (fd && Number(fd[1]) >= 5 && Number(fd[1]) <= 92) {
        res.discount = fd[1] + '% OFF';
      } else {
        const fmrp = html.match(/"mrp"\s*:\s*\{[^}]*"value"\s*:\s*([0-9]+)/i);
        if (fmrp && res.inr) res.discount = calcDiscountTag(res.inr, fmrp[1]);
      }
    }
  }

  // 6. Standard OpenGraph / Twitter / Meta tags
  if (!res.title) res.title = cleanTitle(meta(html, 'property', 'og:title') || meta(html, 'name', 'twitter:title') || rawTitleTag);
  if (!res.description) {
    const d = meta(html, 'property', 'og:description') || meta(html, 'name', 'description');
    if (d && !BAD_TITLE_RE.test(d)) res.description = d.slice(0, 120);
  }
  if (!res.image) {
    const i = meta(html, 'property', 'og:image:secure_url') || meta(html, 'property', 'og:image') || meta(html, 'name', 'twitter:image');
    if (validImg(i)) res.image = normImg(i);
  }
  if (!res.image && hasStructured) {
    res.image = bestStoreImgFromText(html);
  }
  if (!res.inr && !res.usd) {
    const mp = meta(html, 'property', 'product:price:amount') || meta(html, 'property', 'og:price:amount') || meta(html, 'itemprop', 'price');
    const mc = (meta(html, 'property', 'product:price:currency') || meta(html, 'property', 'og:price:currency')).toUpperCase();
    if (mp) {
      const n = parseFloat(mp.replace(/,/g, ''));
      if (n > 0) {
        if (mc === 'INR' || (!mc && isIn)) res.inr = String(Math.round(n));
        else res.usd = String(n);
      }
    }
  }
  if (!res.inr && !res.usd) {
    const pm = html.match(/itemprop=["']price["'][^>]+content=["']([0-9.,]+)["']/i) ||
               html.match(/class=["'][^"']*(?:woocommerce-Price-amount|price-item--sale|price-item--regular)[^"']*["'][^>]*>[^0-9]*([0-9,]+(?:\.[0-9]{1,2})?)/i);
    if (pm) {
      const n = parseFloat(pm[1].replace(/,/g, ''));
      if (n > 0 && n < 10000000) {
        if (isIn) res.inr = String(Math.round(n));
        else res.usd = String(n);
      }
    }
  }
  if (!res.inr && !res.usd && (res.title || res.description)) {
    const pr = parsePrice(res.title + ' ' + res.description);
    res.inr = pr.inr; res.usd = pr.usd;
  }

  if (!res.discount) {
    res.discount = extractDiscountFromText(res.title + ' ' + res.description + ' ' + html.slice(0, 35000));
  }
  if (!res.category || res.category === 'General') {
    res.category = detectCategoryFromData(res.title, res.description, finalUrl, '');
  }
  res.quality = hasStructured ? 95 : ((res.title || res.image || res.inr || res.usd) ? 75 : 0);
  return res;
}

async function followUA(targetUrl, ua) {
  let cur = targetUrl, data = null;
  for (let hop = 0; hop < 5; hop++) {
    try {
      const r = await fetchT(cur, {
        method: 'GET',
        redirect: 'manual',
        headers: {
          'User-Agent': ua,
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
          'Accept-Language': 'en-IN,en-US;q=0.9,en;q=0.8'
        }
      }, 3200);
      const loc = r.headers.get('location');
      if (loc && r.status >= 300 && r.status < 400) {
        cur = new URL(loc, cur).toString();
        continue;
      }
      if (r.status >= 200 && r.status < 300) {
        const html = await r.text();
        const next = extractRedirectFromHtml(html, cur);
        if (next && next !== cur) { cur = next; continue; }
        const p = parseHtml(html, cur);
        if (p.quality > 0) data = p;
      }
      break;
    } catch (e) { break; }
  }
  return { url: cur, data };
}

async function fetchJina(targetUrl, ms = 4800) {
  try {
    const r = await fetchT('https://r.jina.ai/' + targetUrl, { headers: { 'Accept': 'text/plain' } }, ms);
    if (!r.ok) return null;
    const text = await r.text();
    if (!text || text.length < 60) return null;
    const tm = text.match(/^Title:\s*(.+)$/m);
    const um = text.match(/^URL Source:\s*(https?:\/\/\S+)$/m);
    const rawTitle = tm ? tm[1].trim() : '';
    const finalUrl = um ? um[1].trim() : '';

    // Reject blocked / login / captcha Jina snapshots
    if (BAD_TITLE_RE.test(rawTitle) || /\/login|\/signin|\/ap\/signin|captcha|robot/i.test(finalUrl)) return null;

    const body = text.includes('Markdown Content:') ? text.slice(text.indexOf('Markdown Content:') + 17) : text;
    if (BAD_TITLE_RE.test(body.slice(0, 600)) && body.length < 1500) return null;

    const cleanT = cleanTitle(rawTitle);
    const pr = parsePrice(cleanT + ' ' + body.slice(0, 3500));
    return {
      title: cleanT,
      description: '',
      image: bestStoreImgFromText(body),
      inr: pr.inr,
      usd: pr.usd,
      discount: extractDiscountFromText(cleanT + ' ' + body.slice(0, 3500)),
      category: detectCategoryFromData(cleanT, '', finalUrl || targetUrl, ''),
      finalUrl,
      quality: 55
    };
  } catch (e) { return null; }
}

async function expandShort(targetUrl) {
  const jobs = await Promise.all([
    followUA(targetUrl, DESKTOP_UA),
    followUA(targetUrl, MOBILE_UA),
    followUA(targetUrl, 'WhatsApp/2.23.20.0'),
    fetchT('https://unshorten.me/json/' + encodeURIComponent(targetUrl), { headers: { 'Accept': 'application/json' } }, 3000)
      .then((r) => r.ok ? r.json() : null)
      .then((j) => (j && j.success && j.resolved_url) ? { url: j.resolved_url, data: null } : null)
      .catch(() => null),
    fetchT('https://api.microlink.io/?url=' + encodeURIComponent(targetUrl), { headers: { 'Accept': 'application/json' } }, 3500)
      .then((r) => r.ok ? r.json() : null)
      .then((j) => {
        const d = j && j.data; if (!d) return null;
        const resolved = d.url || targetUrl;
        const desc = d.description && !BAD_TITLE_RE.test(d.description) ? d.description.slice(0, 120) : '';
        const pr = parsePrice((d.title || '') + ' ' + desc);
        return {
          url: resolved,
          data: { title: cleanTitle(d.title), description: desc, image: validImg(d.image?.url) ? normImg(d.image.url) : '', inr: pr.inr, usd: pr.usd, finalUrl: resolved, quality: 75 }
        };
      }).catch(() => null),
    fetchJina(targetUrl, 3500).then((d) => d ? { url: d.finalUrl || targetUrl, data: d } : null)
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
  const r = await fetchT(targetUrl, {
    redirect: 'follow',
    headers: {
      'User-Agent': ua,
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      'Accept-Language': 'en-IN,en-US;q=0.9,en;q=0.8',
      'Cache-Control': 'no-cache'
    }
  }, 5000);
  if (!r.ok) return null;
  const finalUrl = r.url || targetUrl;
  return parseHtml(await r.text(), finalUrl);
}

async function fetchShopify(targetUrl) {
  try {
    const u = new URL(targetUrl), m = u.pathname.match(/\/products\/([^/?#]+)/i);
    if (!m) return null;
    const r = await fetchT(`${u.origin}/products/${m[1]}.json`, { headers: { 'Accept': 'application/json', 'User-Agent': DESKTOP_UA } }, 4000);
    if (!r.ok) return null;
    const p = (await r.json())?.product;
    if (!p) return null;
    const img = p.image?.src || p.images?.[0]?.src || '';
    const price = p.variants?.[0]?.price || '';
    const compareAt = p.variants?.[0]?.compare_at_price || '';
    const isIn = /\.in$/i.test(u.hostname);
    const shopDesc = dec(String(p.body_html || '').replace(/<[^>]+>/g, ' ')).slice(0, 120);
    return {
      title: cleanTitle(p.title),
      description: shopDesc,
      image: validImg(img) ? normImg(img) : '',
      inr: isIn && price ? String(Math.round(parseFloat(price))) : '',
      usd: !isIn && price ? String(parseFloat(price)) : '',
      discount: calcDiscountTag(price, compareAt),
      category: detectCategoryFromData(p.title, shopDesc, targetUrl, p.product_type || (Array.isArray(p.tags) ? p.tags.join(' ') : String(p.tags || ''))),
      finalUrl: targetUrl,
      quality: 100
    };
  } catch (e) { return null; }
}

function mergeByQuality(sources, initialUrl) {
  const sorted = sources.filter(Boolean).sort((a, b) => (b.quality || 0) - (a.quality || 0));
  const dst = { title: '', description: '', image: '', inr: '', usd: '', discount: '', category: '', finalUrl: initialUrl };
  for (const src of sorted) {
    if (!dst.title && src.title) dst.title = src.title;
    if (!dst.description && src.description) dst.description = src.description;
    if (!dst.image && src.image && validImg(src.image)) dst.image = normImg(src.image);
    if (!dst.inr && src.inr) dst.inr = src.inr;
    if (!dst.usd && src.usd) dst.usd = src.usd;
    if (!dst.discount && src.discount) dst.discount = src.discount;
    if ((!dst.category || dst.category === 'General') && src.category && src.category !== 'General') dst.category = src.category;
    if (src.finalUrl && src.finalUrl.length > dst.finalUrl.length && !isShortUrl(src.finalUrl)) dst.finalUrl = src.finalUrl;
  }
  return dst;
}


// ==================== BEEASY AI HELPERS (env.AI + Smart Strict Fallback) ====================
const AI_MODEL = '@cf/meta/llama-3.1-8b-instruct-fp8';

function jsonRes(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    }
  });
}

function isClearlyOffTopic(query) {
  const q = String(query || '').toLowerCase().trim();
  if (!q) return false;
  if (/product|item|shop|store|buy|price|cost|inr|rs|₹|\$|usd|under|below|budget|cheap|best|deal|discount|offer|sale|off|featured|category|link|channel|youtube|insta|instagram|tiktok|whatsapp|email|contact|collab|bio|profile|creator|who|all|list|full|dikha|saare|sara|sare|kehre|kede|kya|kitne|kinne|paise|sasta|mehenga|recommend|suggest/.test(q)) {
    return false;
  }
  return /(weather|mausam|joke|chutkula|recipe|cook|biryani|python|javascript|code|coding|html|css|homework|math|algebra|equation|solve|capital of|president|prime minister|election|politics|cricket score|ipl|movie review|song lyrics|translate|essay|poem|story|news|bitcoin|crypto|stock market|medical|medicine|doctor|fever|symptom)/.test(q);
}

function matchProductsForQuery(products, query) {
  const list = Array.isArray(products) ? products : [];
  if (list.length === 0) return [];
  const q = String(query || '').toLowerCase();

  const wantsAll = /\b(all|list|full|everything|catalog|catalogue|show all|saare|sare|sara|puri|pure|poore)\b/.test(q);
  const wantsDiscount = /\b(discount|offer|sale|deal|off|sasta|cheap|saving)\b/.test(q);
  const wantsFeatured = /\b(featured|top|best|pick|favorite|favourite|recommend|suggest)\b/.test(q);

  let maxPrice = null;
  const bm = q.match(/(?:under|below|less than|within|upto|up to|max|budget)\s*(?:₹|rs\.?|inr|\$)?\s*([0-9][0-9,]*)/i) ||
             q.match(/([0-9][0-9,]*)\s*(?:ton thalle|se kam|ke neeche|tak|or less|under)/i);
  if (bm && bm[1]) {
    const n = parseInt(bm[1].replace(/,/g, ''), 10);
    if (n > 0) maxPrice = n;
  }

  let filtered = list.slice();
  if (maxPrice !== null) {
    filtered = filtered.filter((p) => {
      const price = Number(p.price_inr || p.price_usd || 0);
      return price > 0 && price <= maxPrice;
    });
  }
  if (wantsDiscount) {
    const disc = filtered.filter((p) => p.discount && String(p.discount).trim().length > 0);
    if (disc.length > 0) filtered = disc;
  }
  if (wantsFeatured && !wantsAll) {
    const feat = filtered.filter((p) => p.featured);
    if (feat.length > 0) filtered = feat;
  }

  if (wantsAll && maxPrice === null && !wantsDiscount) {
    return filtered.slice(0, 12);
  }

  const tokens = q.replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter((t) =>
    t.length >= 2 && !/^(the|and|for|with|are|you|your|can|show|me|my|find|give|have|any|hai|ka|ki|ke|ko|de|di|da|nu|te|ch|vich|menu|mainu|plz|please|want|need|buy|get|list|all|under|below|from|this|that|what|which|is|in|on|of|to)$/.test(t)
  );

  if (tokens.length > 0) {
    const scored = filtered.map((p) => {
      const hay = [p.title, p.category, p.description, p.discount].filter(Boolean).join(' ').toLowerCase();
      let sc = p.featured ? 0.5 : 0;
      for (const tok of tokens) {
        if (hay.includes(tok)) sc += 2;
      }
      return { p, sc };
    }).sort((a, b) => b.sc - a.sc);
    const hits = scored.filter((x) => x.sc >= 2).map((x) => x.p);
    if (hits.length > 0) return hits.slice(0, 6);
  }

  return filtered.slice(0, 6);
}

function buildFallbackShopReply(creatorName, handle, query, links, products, matchedProducts) {
  const cName = creatorName || ('@' + (handle || 'creator'));
  if (isClearlyOffTopic(query)) {
    return `Main sirf ${cName} de Beeasy.bio profile, links te uploaded shop products baare hi jawab de sakda haan. Koi product, price, discount ya link baare puchho!`;
  }
  const q = String(query || '').toLowerCase();
  if (/link|channel|youtube|insta|instagram|tiktok|whatsapp|email|contact|social/.test(q) && Array.isArray(links) && links.length > 0) {
    const topL = links.slice(0, 5).map((l) => `• ${l.title}`).join('\n');
    return `${cName} de live links eh ne:\n${topL}\nThalle tap karke seedha khol sakde ho!`;
  }
  if (!Array.isArray(products) || products.length === 0) {
    return `${cName} ne aje koi shop product upload nahi kita hai. Tusi upar Links tab check kar sakde ho!`;
  }
  if (matchedProducts.length === 0) {
    return `Is search/budget de hisaab naal koi exact product nahi milya, par ${cName} kol total ${products.length} products available ne. "Show all products" likh ke puri list dekho!`;
  }
  const isAll = /\b(all|list|full|saare|sare|sara|puri|poore)\b/.test(q);
  if (isAll) {
    return `${cName} de shop vich total ${products.length} products uploaded ne — main saare ready cards thalle rakh ditte ne!`;
  }
  return `Tere sawal de hisaab naal ${cName} de shop vichon ${matchedProducts.length} best matching item(s) mil gaye ne — thalle direct Buy button te tap kar!`;
}

function buildFallbackBioReply(payload) {
  const name = (payload.name || 'Creator').trim();
  const handle = (payload.handle || 'creator').trim();
  const bio = (payload.bio || '').trim();
  const niche = (payload.niche || bio || 'Digital Creator').trim();
  const mode = payload.mode || 'bio';
  const linksCount = Number(payload.linksCount) || 0;
  const prodCount = Number(payload.productsCount) || 0;
  const views = Number(payload.views) || 0;
  const theme = payload.theme || 'clay-peach';

  if (mode === 'bio') {
    return {
      reply: `Eh 3 ready-to-use bios ${name} (@${handle}) layi design kitte ne — kisi te vi click karke sidha save kar:`,
      suggestions: [
        `${niche} • Sharing daily tips, honest picks & curated links ↓`,
        `Hey, I'm ${name} ✨ Explore my favorite finds, resources & shop below`,
        `${niche} creator helping you level up — links, deals & direct contact inside`
      ]
    };
  }
  if (mode === 'cta') {
    return {
      reply: `High-click banner & CTA hooks ${name} de profile layi:`,
      suggestions: [
        `🔥 Top picks & limited deals live in my Shop — tap now!`,
        `✨ New drop just added! Check my latest link below`,
        `💌 Want to collab or need help? Message me directly on WhatsApp`
      ]
    };
  }
  if (mode === 'titles') {
    return {
      reply: `Scroll-stopping link & product title ideas (better CTR):`,
      suggestions: [
        `⚡ Watch My Latest Video (Must-See)`,
        `🛍️ My #1 Favorite Pick — Best Value Deal`,
        `📩 Work With Me / Brand Collaborations`
      ]
    };
  }
  const tips = [];
  if (!bio) tips.push(`Bio add kar — visitors 3 second vich decide karde ne ki click karna hai ya nahi.`);
  if (linksCount < 3) tips.push(`Ghatto-ghat 3 active links add kar (e.g. YouTube, Instagram, Top Resource) taaki profile full lage.`);
  if (prodCount === 0) tips.push(`Mini-Shop vich 1–3 affiliate ya digital products add kar — Category & Discount tag apne-aap detect ho jaange.`);
  if (prodCount > 0) tips.push(`Apne sab ton zyada click hone wale product nu ★ Featured Product mark kar taaki oh Shop de top te chamke.`);
  tips.push(`Current theme (${theme}) vdia aa — Smart QR code nu apni Reels/YouTube banner te lagaa ke free traffic lao (${views} total visits so far).`);
  return {
    reply: `${name} de Beeasy.bio page layi live improvement checklist:`,
    suggestions: tips.slice(0, 4)
  };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/scrape') {
      if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
      const target = sanitizeTargetUrl(url.searchParams.get('url') || '');
      if (!target || !/^https?:\/\//i.test(target)) {
        return new Response(JSON.stringify({ ok: false, error: 'Valid http/https URL required' }), { status: 400, headers: CORS });
      }

      const collected = [];
      let can = target;
      if (isShortUrl(target)) {
        const exp = await expandShort(target);
        if (exp.finalUrl && exp.finalUrl !== target) can = exp.finalUrl;
        for (const p of exp.prefetched) collected.push(p);
      }

      const quick = mergeByQuality(collected, can);
      if (quick.title && quick.image && (quick.inr || quick.usd)) {
        return new Response(JSON.stringify({ ok: true, data: quick, version: 'v13' }), { status: 200, headers: CORS });
      }

      const amz = amazonInfo(can);
      const primary = amz ? `${amz.origin}/gp/aw/d/${amz.asin}` : can;

      const jobs = await Promise.all([
        fetchShopify(can),
        fetchDirectUA(primary, DESKTOP_UA).catch(() => null),
        fetchDirectUA(primary, 'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)').catch(() => null),
        fetchDirectUA(primary, 'WhatsApp/2.23.20.0').catch(() => null),
        fetchT('https://api.dub.co/metatags?url=' + encodeURIComponent(primary), {}, 4000)
          .then((r) => r.ok ? r.json() : null)
          .then((d) => {
            if (!d) return null;
            const desc = d.description && !BAD_TITLE_RE.test(d.description) ? d.description.slice(0, 120) : '';
            const pr = parsePrice((d.title || '') + ' ' + desc);
            return { title: cleanTitle(d.title), description: desc, image: validImg(d.image) ? normImg(d.image) : '', inr: pr.inr, usd: pr.usd, quality: 75 };
          }).catch(() => null),
        fetchT('https://api.microlink.io/?url=' + encodeURIComponent(primary), {}, 4200)
          .then((r) => r.ok ? r.json() : null)
          .then((j) => {
            const d = j && j.data; if (!d) return null;
            const desc = d.description && !BAD_TITLE_RE.test(d.description) ? d.description.slice(0, 120) : '';
            const pr = parsePrice((d.title || '') + ' ' + desc);
            return { title: cleanTitle(d.title), description: desc, image: validImg(d.image?.url) ? normImg(d.image.url) : '', inr: pr.inr, usd: pr.usd, finalUrl: d.url || '', quality: 75 };
          }).catch(() => null),
        fetchJina(primary, 4800)
      ]);

      for (const r of jobs) collected.push(r);
      const merged = mergeByQuality(collected, can);
      if (!merged.title) merged.title = slugTitle(merged.finalUrl);

      return new Response(JSON.stringify({ ok: true, data: merged, version: 'v13' }), { status: 200, headers: CORS });
    }
    return env.ASSETS.fetch(request);
  }
};
