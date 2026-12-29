// Beeasy.bio — Cloudflare Worker (/api/scrape v24 (Strict Public AI Email Privacy + Clean /@username + OG) (its bee Multilingual Clay AI) + /api/geo + /api/shop-ai + /api/bio-ai — Zero-Random Strict Product Extractor)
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


// ==================== ITS BEE GLOBAL AUTO-LANG AI HELPERS (v18) ====================
const AI_MODEL_PRIMARY = '@cf/meta/llama-3.1-8b-instruct-fp8';
const AI_MODEL_BACKUP = '@cf/meta/llama-3-8b-instruct';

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

const LANG_NAMES = {
  en: 'English',
  pa: 'Punjabi (natural Roman Punjabi)',
  hi: 'Hindi',
  ur: 'Urdu',
  bn: 'Bengali',
  ar: 'Arabic',
  de: 'German',
  fr: 'French',
  es: 'Spanish',
  pt: 'Portuguese',
  it: 'Italian',
  ja: 'Japanese',
  ko: 'Korean',
  zh: 'Chinese (Simplified)',
  ru: 'Russian',
  tr: 'Turkish',
  id: 'Indonesian',
  th: 'Thai',
  vi: 'Vietnamese'
};

function langFromGeo(countryCode, regionName, cityName) {
  const c = String(countryCode || '').toUpperCase();
  const reg = String(regionName || '').toLowerCase();
  const city = String(cityName || '').toLowerCase();
  const punjabCities = ['jalandhar', 'ludhiana', 'amritsar', 'patiala', 'mohali', 'bathinda', 'pathankot', 'hoshiarpur', 'moga', 'phagwara', 'kapurthala', 'firozpur', 'sangrur', 'barnala', 'batala', 'chandigarh', 'zirakpur', 'kharar', 'rupnagar', 'nawanshahr'];
  if (c === 'IN') {
    if (reg.includes('punjab') || reg.includes('chandigarh') || punjabCities.some((k) => city.includes(k))) return 'pa';
    if (reg.includes('bengal') || reg.includes('tripura') || city.includes('kolkata')) return 'bn';
    return 'hi';
  }
  if (c === 'PK') return reg.includes('punjab') ? 'pa' : 'ur';
  if (c === 'BD') return 'bn';
  if (['AE', 'SA', 'QA', 'KW', 'OM', 'BH', 'EG', 'JO', 'LB', 'IQ', 'MA', 'DZ', 'TN', 'YE', 'LY'].includes(c)) return 'ar';
  if (['DE', 'AT', 'CH', 'LI'].includes(c)) return 'de';
  if (['FR', 'BE', 'MC', 'SN', 'CI', 'LU', 'CM'].includes(c)) return 'fr';
  if (['ES', 'MX', 'AR', 'CO', 'CL', 'PE', 'VE', 'EC', 'GT', 'CU', 'BO', 'DO', 'UY', 'PY', 'CR', 'PA', 'SV', 'HN', 'NI'].includes(c)) return 'es';
  if (['BR', 'PT', 'AO', 'MZ'].includes(c)) return 'pt';
  if (['IT', 'SM', 'VA'].includes(c)) return 'it';
  if (c === 'JP') return 'ja';
  if (c === 'KR') return 'ko';
  if (['CN', 'TW', 'HK', 'MO'].includes(c)) return 'zh';
  if (['RU', 'BY', 'KZ', 'KG', 'UA'].includes(c)) return 'ru';
  if (['TR', 'CY'].includes(c)) return 'tr';
  if (['ID', 'MY'].includes(c)) return 'id';
  if (c === 'TH') return 'th';
  if (c === 'VN') return 'vi';
  return 'en';
}

function detectLanguage(text, requestedLang, geoLang) {
  const req = String(requestedLang || '').toLowerCase().trim();
  if (req && req !== 'auto' && LANG_NAMES[req]) return req;
  const s = String(text || '');
  if (/[\u0E00-\u0E7F]/.test(s)) return 'th';
  if (/[\u3040-\u30FF]/.test(s)) return 'ja';
  if (/[\uAC00-\uD7AF]/.test(s)) return 'ko';
  if (/[\u4E00-\u9FFF]/.test(s)) return 'zh';
  if (/[\u0400-\u04FF]/.test(s)) return 'ru';
  if (/[\u0980-\u09FF]/.test(s)) return 'bn';
  if (/[\u0A00-\u0A7F]/.test(s)) return 'pa';
  if (/[\u0900-\u097F]/.test(s)) return 'hi';
  if (/[\u0600-\u06FF]/.test(s)) {
    return (geoLang === 'ur' || /[ٹڈڑںےپچژگ]/.test(s)) ? 'ur' : 'ar';
  }
  if (/[ăâđêôơưàáạảãèéẹẻẽìíịỉĩòóọỏõùúụủũỳýỵỷỹ]/i.test(s)) return 'vi';
  const low = s.toLowerCase();
  if (/\b(bonjour|salut|merci|produits|prix|liens|montre|tous|réduction|achat|catégorie)\b/.test(low)) return 'fr';
  if (/\b(hallo|danke|produkte|preis|rabatt|kaufen|kategorie|hilfe|zeig)\b/.test(low)) return 'de';
  if (/\b(ciao|grazie|prodotti|prezzo|sconto|acquista|categoria|mostra)\b/.test(low)) return 'it';
  if (/\b(olá|ola|obrigado|produtos|preço|preco|desconto|categoria|você|voce)\b/.test(low)) return 'pt';
  if (/\b(hola|gracias|productos|precio|enlaces|mostrar|todos|descuento|comprar|categoría)\b/.test(low)) return 'es';
  if (/\b(merhaba|teşekkür|ürün|fiyat|indirim|satın|kategori)\b/.test(low)) return 'tr';
  if (/\b(halo|terima|produk|harga|diskon|beli|tautan)\b/.test(low)) return 'id';
  if (/\b(kive|tusi|kehre|kede|kinne|saare|dikha|baare|vich|haan|sasta|paise|yaar|das|dso|menu|mainu|sat sri akal)\b/.test(low)) return 'pa';
  if (/\b(kaise|kya|kitna|kitne|dikhao|sabhi|batao|bataiye|chahiye|kaun|kaha|sasta|namaste)\b/.test(low)) return 'hi';
  // Auto-Country priority: always reply in the creator/visitor's detected country language!
  if (geoLang && LANG_NAMES[geoLang]) return geoLang;
  return 'en';
}

function localizedText(lang, key, vars) {
  const v = vars || {};
  const c = v.creator || 'this creator';
  const n = v.count || 0;
  const t = {
    en: {
      guard: `I'm its bee 🐝 — I only help with ${c}'s Beeasy.bio profile, links, socials, and shop products. Ask me about any link, product, price, or category!`,
      empty: `${c} hasn't added shop products yet, but you can explore their live links below!`,
      all: `${c} has ${n} product(s) in their shop — tap any card below to buy directly!`,
      found: `Found ${n} matching product(s) from ${c}'s shop — tap any card below to open the buy link!`,
      none: `No exact product matched that filter, but ${c} has ${n} item(s) available. Tap "All Products" to see the full catalog!`,
      about: `${c} (@${v.handle || 'creator'}): ${v.bio || 'Official Beeasy.bio creator hub.'}\n• ${v.links || 0} live links & ${v.prods || 0} shop products available below!`,
      links: `Here are ${c}'s ${n} active link(s) — tap any link below to open directly:`,
      noLinks: `${c} hasn't added links yet. Check their Shop products below!`
    },
    pa: {
      guard: `Main its bee 🐝 haan — main sirf ${c} de Beeasy.bio profile, links, socials te shop products baare hi jawab dinda haan. Kise link, product, price ya category baare puchho!`,
      empty: `${c} ne aje shop vich product nahi paaya, par tusi ohde live links thalle dekh sakde ho!`,
      all: `${c} de shop vich total ${n} product(s) uploaded ne — thalle kisi vi card te tap karke seedha buy kar lao!`,
      found: `${c} de shop vichon ${n} matching product(s) mil gaye ne — thalle Buy button te tap karo!`,
      none: `Is filter naal exact product nahi milya, par ${c} kol total ${n} products available ne. "All Products" dab ke saare dekho!`,
      about: `${c} (@${v.handle || 'creator'}): ${v.bio || 'Official Beeasy.bio creator profile.'}\n• Total ${v.links || 0} live links te ${v.prods || 0} shop products available ne — thalle tap karke dekho!`,
      links: `${c} de ${n} live link(s) eh ne — kisi te vi tap karke seedha khol lao:`,
      noLinks: `${c} ne aje koi link add nahi kita. Thalle Shop products dekho!`
    },
    hi: {
      guard: `मैं its bee 🐝 हूँ — मैं केवल ${c} के Beeasy.bio प्रोफ़ाइल, लिंक और शॉप प्रोडक्ट्स के बारे में मदद करता हूँ।`,
      empty: `${c} ने अभी शॉप में प्रोडक्ट नहीं जोड़े हैं — आप नीचे उनके लिंक देख सकते हैं!`,
      all: `${c} की शॉप में कुल ${n} प्रोडक्ट उपलब्ध हैं — खरीदने के लिए नीचे किसी भी कार्ड पर टैप करें!`,
      found: `${c} की शॉप से ${n} मिलते-जुलते प्रोडक्ट मिले — सीधे खरीदने के लिए नीचे टैप करें!`,
      none: `इस फ़िल्टर से कोई प्रोडक्ट नहीं मिला, पर ${c} के पास कुल ${n} प्रोडक्ट हैं।`,
      about: `${c} (@${v.handle || 'creator'}): ${v.bio || 'ऑफ़िशियल Beeasy.bio क्रिएटर हब।'} • ${v.links || 0} लिंक और ${v.prods || 0} शॉप प्रोडक्ट उपलब्ध हैं!`,
      links: `${c} के ${n} लाइव लिंक नीचे दिए गए हैं — खोलने के लिए किसी पर भी टैप करें:`,
      noLinks: `${c} ने अभी कोई लिंक नहीं जोड़ा है।`
    },
    fr: {
      guard: `Je suis its bee 🐝 — j'aide uniquement pour le profil, les liens et la boutique de ${c} sur Beeasy.bio.`,
      empty: `${c} n'a pas encore ajouté de produits. Consultez ses liens ci-dessous !`,
      all: `Voici les ${n} produits de ${c} — appuyez sur une carte pour acheter directement !`,
      found: `Voici ${n} produit(s) correspondant(s) dans la boutique de ${c} !`,
      none: `Aucun produit exact trouvé, mais ${c} propose ${n} articles.`,
      about: `${c} (@${v.handle || 'creator'}) : ${v.bio || 'Hub Beeasy.bio officiel.'} • ${v.links || 0} liens et ${v.prods || 0} produits.`,
      links: `Voici les ${n} lien(s) actif(s) de ${c} — appuyez pour ouvrir :`,
      noLinks: `${c} n'a pas encore ajouté de liens.`
    },
    es: {
      guard: `Soy its bee 🐝 — solo ayudo con el perfil, enlaces y tienda de ${c} en Beeasy.bio.`,
      empty: `${c} aún no ha subido productos. ¡Revisa sus enlaces abajo!`,
      all: `Aquí tienes los ${n} productos de ${c} — toca cualquier tarjeta para comprar directamente.`,
      found: `Encontré ${n} producto(s) en la tienda de ${c} — toca cualquiera para comprar.`,
      none: `No encontré coincidencias exactas, pero ${c} tiene ${n} productos disponibles.`,
      about: `${c} (@${v.handle || 'creator'}): ${v.bio || 'Perfil oficial en Beeasy.bio.'} • ${v.links || 0} enlaces y ${v.prods || 0} productos.`,
      links: `Aquí tienes los ${n} enlace(s) de ${c} — toca cualquiera para abrir:`,
      noLinks: `${c} aún no ha añadido enlaces.`
    },
    pt: {
      guard: `Sou o its bee 🐝 — ajudo apenas com o perfil, links e loja de ${c} no Beeasy.bio.`,
      empty: `${c} ainda não adicionou produtos na loja. Confira os links abaixo!`,
      all: `Aqui estão todos os ${n} produtos de ${c} — toque em qualquer cartão para comprar!`,
      found: `Encontrei ${n} produto(s) na loja de ${c} — toque abaixo para comprar!`,
      none: `Nenhum item exato encontrado, mas ${c} tem ${n} produtos disponíveis.`,
      about: `${c} (@${v.handle || 'creator'}): ${v.bio || 'Hub oficial no Beeasy.bio.'} • ${v.links || 0} links e ${v.prods || 0} produtos.`,
      links: `Aqui estão os ${n} link(s) de ${c} — toque para abrir:`,
      noLinks: `${c} ainda não adicionou links.`
    },
    ru: {
      guard: `Я its bee 🐝 — помогаю только по профилю, ссылкам и магазину ${c} на Beeasy.bio.`,
      empty: `${c} пока не добавил(а) товары. Посмотрите ссылки ниже!`,
      all: `Вот все ${n} товаров от ${c} — нажмите на любую карточку для покупки!`,
      found: `Найдено ${n} подходящих товаров в магазине ${c} — нажмите для покупки!`,
      none: `Точных совпадений нет, но у ${c} доступно ${n} товаров.`,
      about: `${c} (@${v.handle || 'creator'}): ${v.bio || 'Официальная страница Beeasy.bio.'} • ${v.links || 0} ссылок и ${v.prods || 0} товаров.`,
      links: `Вот ${n} активных ссылок ${c} — нажмите, чтобы открыть:`,
      noLinks: `${c} пока не добавил(а) ссылки.`
    },
    th: {
      guard: `ฉันคือ its bee 🐝 — ช่วยตอบเฉพาะข้อมูลโปรไฟล์ ลิงก์ และสินค้าของ ${c} บน Beeasy.bio เท่านั้น`,
      empty: `${c} ยังไม่ได้เพิ่มสินค้าในร้าน ดูลิงก์ด้านล่างได้เลย!`,
      all: `นี่คือสินค้าทั้งหมด ${n} รายการของ ${c} — แตะการ์ดด้านล่างเพื่อสั่งซื้อได้เลย!`,
      found: `พบสินค้าที่ตรงกัน ${n} รายการในร้านของ ${c} — แตะเพื่อซื้อได้เลย!`,
      none: `ไม่พบสินค้าที่ตรงเป๊ะ แต่ ${c} มีสินค้าทั้งหมด ${n} รายการ`,
      about: `${c} (@${v.handle || 'creator'}): ${v.bio || 'หน้า Beeasy.bio อย่างเป็นทางการ'} • มี ${v.links || 0} ลิงก์ และ ${v.prods || 0} สินค้า`,
      links: `นี่คือ ${n} ลิงก์ของ ${c} — แตะเพื่อเปิดได้เลย:`,
      noLinks: `${c} ยังไม่ได้เพิ่มลิงก์`
    },
    zh: {
      guard: `我是 its bee 🐝 — 我仅回答关于 ${c} 在 Beeasy.bio 上的资料、链接和商品问题。`,
      empty: `${c} 暂未上传店铺商品，请查看下方链接！`,
      all: `以下是 ${c} 店铺的全部 ${n} 件商品 — 点击卡片即可直接购买！`,
      found: `为您找到 ${n} 件匹配商品 — 点击卡片即可购买！`,
      none: `未找到完全匹配的商品，但 ${c} 共有 ${n} 件商品。`,
      about: `${c} (@${v.handle || 'creator'})：${v.bio || 'Beeasy.bio 官方主页'} • 共有 ${v.links || 0} 个链接和 ${v.prods || 0} 件商品。`,
      links: `以下是 ${c} 的 ${n} 个有效链接 — 点击即可打开：`,
      noLinks: `${c} 暂未添加链接。`
    },
    ur: {
      guard: `میں its bee 🐝 ہوں — میں صرف ${c} کے Beeasy.bio پروفائل، لنکس اور شاپ پروڈکٹس کے بارے میں مدد کرتا ہوں۔`,
      empty: `${c} نے ابھی کوئی پروڈکٹ اپ لوڈ نہیں کی۔ نیچے لنکس چیک کریں!`,
      all: `${c} کی شاپ میں کل ${n} پروڈکٹس موجود ہیں — خریدنے کے لیے کسی بھی کارڈ پر کلک کریں!`,
      found: `${c} کی شاپ سے ${n} ملتی جلتی پروڈکٹس مل گئی ہیں — نیچے بٹن پر کلک کریں!`,
      none: `اس فلٹر کے مطابق پروڈکٹ نہیں ملی، لیکن ${c} کے پاس کل ${n} پروڈکٹس موجود ہیں۔`,
      about: `${c} (@${v.handle || 'creator'}): ${v.bio || 'آفیشل Beeasy.bio پروفائل'} • ${v.links || 0} لنکس اور ${v.prods || 0} پروڈکٹس۔`,
      links: `${c} کے ${n} لنکس یہ ہیں — کھولنے کے لیے کلک کریں:`,
      noLinks: `${c} نے ابھی کوئی لنک شامل نہیں کیا۔`
    },
    de: {
      guard: `Ich bin its bee 🐝 — ich helfe nur beim Beeasy.bio-Profil, Links und Shop von ${c}. Frag mich nach Links, Produkten oder Preisen!`,
      empty: `${c} hat noch keine Shop-Produkte hinzugefügt — schau dir unten die Live-Links an!`,
      all: `${c} hat ${n} Produkt(e) im Shop — tippe unten auf eine Karte zum Kaufen!`,
      found: `${n} passende(s) Produkt(e) im Shop von ${c} gefunden — tippe unten zum Öffnen!`,
      none: `Kein exakter Treffer, aber ${c} hat ${n} Produkt(e) im Shop.`,
      about: `${c} (@${v.handle || 'creator'}): ${v.bio || 'Offizieller Beeasy.bio Creator-Hub.'} • ${v.links || 0} Links & ${v.prods || 0} Shop-Produkte!`,
      links: `Hier sind ${c}s ${n} aktive(r) Link(s) — zum Öffnen antippen:`,
      noLinks: `${c} hat noch keine Links hinzugefügt.`
    },
    it: {
      guard: `Sono its bee 🐝 — aiuto solo per il profilo, i link e lo shop di ${c} su Beeasy.bio.`,
      empty: `${c} non ha ancora aggiunto prodotti — scopri i link attivi qui sotto!`,
      all: `${c} ha ${n} prodotti nello shop — tocca una scheda qui sotto per acquistare!`,
      found: `Trovati ${n} prodotti nello shop di ${c} — tocca qui sotto per aprire!`,
      none: `Nessun risultato esatto, ma ${c} ha ${n} articoli disponibili.`,
      about: `${c} (@${v.handle || 'creator'}): ${v.bio || 'Hub ufficiale Beeasy.bio.'} • ${v.links || 0} link e ${v.prods || 0} prodotti.`,
      links: `Ecco i ${n} link attivi di ${c} — tocca per aprire:`,
      noLinks: `${c} non ha ancora aggiunto link.`
    },
    ar: {
      guard: `أنا its bee 🐝 — أساعد فقط في ملف ${c} وروابطه ومتجره على Beeasy.bio.`,
      empty: `لم يضف ${c} منتجات بعد — تصفح الروابط النشطة أدناه!`,
      all: `لدى ${c} عدد ${n} منتج في المتجر — اضغط على أي بطاقة للشراء مباشرة!`,
      found: `تم العثور على ${n} منتج في متجر ${c} — اضغط أدناه للفتح!`,
      none: `لا يوجد تطابق دقيق، لكن لدى ${c} عدد ${n} منتج متاح.`,
      about: `${c} (@${v.handle || 'creator'}): ${v.bio || 'صفحة Beeasy.bio الرسمية.'} • ${v.links || 0} روابط و ${v.prods || 0} منتجات.`,
      links: `إليك ${n} رابط نشط من ${c} — اضغط للفتح:`,
      noLinks: `لم يضف ${c} روابط بعد.`
    },
    ja: {
      guard: `私は its bee 🐝 です。${c} の Beeasy.bio プロフィール・リンク・ショップについてご案内します！`,
      empty: `${c} はまだ商品を登録していません。下のリンクをチェックしてみてください！`,
      all: `${c} のショップには ${n} 件の商品があります。下のカードをタップしてチェック！`,
      found: `${c} のショップで ${n} 件の商品が見つかりました。下から開けます！`,
      none: `完全一致はありませんでしたが、${c} には ${n} 件の商品があります。`,
      about: `${c} (@${v.handle || 'creator'}): ${v.bio || '公式 Beeasy.bio ハブ'} • リンク ${v.links || 0} 件・商品 ${v.prods || 0} 件`,
      links: `${c} のリンク ${n} 件はこちらです：`,
      noLinks: `${c} はまだリンクを追加していません。`
    },
    ko: {
      guard: `저는 its bee 🐝 입니다. ${c}님의 Beeasy.bio 프로필, 링크, 샵 상품에 대해서만 안내해 드려요!`,
      empty: `${c}님이 아직 상품을 등록하지 않았어요. 아래 링크를 확인해 보세요!`,
      all: `${c}님의 샵에 ${n}개의 상품이 있어요 — 아래 카드를 눌러 바로 확인하세요!`,
      found: `${c}님의 샵에서 ${n}개의 상품을 찾았어요!`,
      none: `정확히 일치하는 상품은 없지만 ${c}님 샵에 ${n}개의 상품이 있어요.`,
      about: `${c} (@${v.handle || 'creator'}): ${v.bio || '공식 Beeasy.bio 허브'} • 링크 ${v.links || 0}개 · 상품 ${v.prods || 0}개`,
      links: `${c}님의 활성 링크 ${n}개입니다:`,
      noLinks: `${c}님이 아직 링크를 추가하지 않았어요.`
    },
    tr: {
      guard: `Ben its bee 🐝 — sadece ${c} kullanıcısının Beeasy.bio profili, bağlantıları ve mağazası hakkında yardımcı oluyorum.`,
      empty: `${c} henüz ürün eklemedi — aşağıdaki bağlantılara göz atın!`,
      all: `${c} mağazasında ${n} ürün var — satın almak için aşağıdan dokunun!`,
      found: `${c} mağazasında ${n} eşleşen ürün bulundu!`,
      none: `Tam eşleşme yok ama ${c} mağazasında ${n} ürün mevcut.`,
      about: `${c} (@${v.handle || 'creator'}): ${v.bio || 'Resmi Beeasy.bio sayfası.'} • ${v.links || 0} bağlantı ve ${v.prods || 0} ürün.`,
      links: `${c} için ${n} aktif bağlantı:`,
      noLinks: `${c} henüz bağlantı eklemedi.`
    },
    id: {
      guard: `Saya its bee 🐝 — saya hanya membantu tentang profil, tautan, dan toko ${c} di Beeasy.bio.`,
      empty: `${c} belum menambahkan produk — cek tautan aktif di bawah ini!`,
      all: `${c} punya ${n} produk di toko — ketuk kartu di bawah untuk beli langsung!`,
      found: `Ditemukan ${n} produk cocok di toko ${c}!`,
      none: `Tidak ada hasil persis, tapi ${c} punya ${n} produk tersedia.`,
      about: `${c} (@${v.handle || 'creator'}): ${v.bio || 'Hub resmi Beeasy.bio.'} • ${v.links || 0} tautan & ${v.prods || 0} produk.`,
      links: `Ini ${n} tautan aktif milik ${c}:`,
      noLinks: `${c} belum menambahkan tautan.`
    },
    bn: {
      guard: `আমি its bee 🐝 — আমি শুধু ${c}-এর Beeasy.bio প্রোফাইল, লিংক ও শপ প্রোডাক্ট নিয়ে সাহায্য করি।`,
      empty: `${c} এখনো শপে প্রোডাক্ট যোগ করেননি — নিচের লিংকগুলো দেখুন!`,
      all: `${c}-এর শপে মোট ${n}টি প্রোডাক্ট আছে — কিনতে নিচের কার্ডে ট্যাপ করুন!`,
      found: `${c}-এর শপে ${n}টি মিল থাকা প্রোডাক্ট পাওয়া গেছে!`,
      none: `সঠিক মিল পাওয়া যায়নি, তবে ${c}-এর ${n}টি প্রোডাক্ট রয়েছে।`,
      about: `${c} (@${v.handle || 'creator'}): ${v.bio || 'অফিশিয়াল Beeasy.bio হাব।'} • ${v.links || 0} লিংক ও ${v.prods || 0} প্রোডাক্ট।`,
      links: `${c}-এর ${n}টি অ্যাক্টিভ লিংক নিচে দেওয়া হলো:`,
      noLinks: `${c} এখনো কোনো লিংক যোগ করেননি।`
    },
    vi: {
      guard: `Tôi là its bee 🐝 — tôi chỉ hỗ trợ về hồ sơ, liên kết và cửa hàng của ${c} trên Beeasy.bio.`,
      empty: `${c} chưa thêm sản phẩm — hãy xem các liên kết bên dưới!`,
      all: `${c} có ${n} sản phẩm trong cửa hàng — nhấn vào thẻ bên dưới để mua ngay!`,
      found: `Tìm thấy ${n} sản phẩm phù hợp trong cửa hàng của ${c}!`,
      none: `Không có kết quả chính xác, nhưng ${c} có ${n} sản phẩm đang bán.`,
      about: `${c} (@${v.handle || 'creator'}): ${v.bio || 'Trang Beeasy.bio chính thức.'} • ${v.links || 0} liên kết & ${v.prods || 0} sản phẩm.`,
      links: `Đây là ${n} liên kết hoạt động của ${c}:`,
      noLinks: `${c} chưa thêm liên kết nào.`
    }
  };
  return (t[lang] || t.en)[key] || t.en[key];
}

function isClearlyOffTopic(query) {
  const q = String(query || '').toLowerCase().trim();
  if (!q) return false;
  if (/product|item|shop|store|buy|price|cost|inr|rs|₹|\$|usd|under|below|budget|cheap|best|deal|discount|offer|sale|off|featured|category|link|channel|youtube|insta|instagram|snap|snapchat|tiktok|whatsapp|email|contact|collab|bio|profile|creator|who|about|all|list|full|dikha|saare|sara|sare|kehre|kede|kya|kitne|kinne|paise|sasta|produit|precio|producto|produto|товар|สินค้า|商品|پروڈکٹ|social|handle|video|website/.test(q)) {
    return false;
  }
  return /(weather|mausam|joke|chutkula|recipe|cook|biryani|python|javascript|code|coding|html|css|homework|math|algebra|equation|solve|capital of|president|prime minister|election|politics|cricket score|ipl|movie review|song lyrics|essay|poem|story|news|bitcoin|crypto|stock market|medical|medicine|doctor|fever|symptom)/.test(q);
}

function matchProductsForQuery(products, query) {
  const list = Array.isArray(products) ? products : [];
  if (list.length === 0) return [];
  const q = String(query || '').toLowerCase();

  const catHits = list.filter((p) => {
    const c = String(p.category || '').toLowerCase().trim();
    return c && c !== 'general' && (q === c || q === ('category: ' + c) || q.includes(c));
  });
  if (catHits.length > 0 && !/\b(under|below|less than|discount|offer|sale)\b/.test(q)) {
    return catHits.slice(0, 12);
  }
  const wantsAll = /\b(all|list|full|everything|catalog|catalogue|show all|saare|sare|sara|puri|pure|poore|tous|todos|все|ทั้งหมด|全部|تمام)\b/.test(q);
  const wantsDiscount = /\b(discount|offer|sale|deal|off|sasta|cheap|saving|réduction|descuento|desconto|скидк|ส่วนลด|折扣)\b/.test(q);
  const wantsCheapest = /\b(cheapest|lowest|sasta|sab ton sasta|sabse sasta|budget)\b/.test(q);
  const wantsFeatured = /\b(featured|top|best|pick|favorite|favourite|recommend|suggest)\b/.test(q);

  let maxPrice = null;
  const bm = q.match(/(?:under|below|less than|within|upto|up to|max|budget|moins de|menos de|до)\s*(?:₹|rs\.?|inr|\$)?\s*([0-9][0-9,]*)/i) ||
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
  if (wantsCheapest) {
    filtered.sort((a, b) => (Number(a.price_inr || a.price_usd || 999999) - Number(b.price_inr || b.price_usd || 999999)));
    return filtered.slice(0, 6);
  }
  if (wantsFeatured && !wantsAll) {
    const feat = filtered.filter((p) => p.featured);
    if (feat.length > 0) filtered = feat;
  }
  if (wantsAll && maxPrice === null && !wantsDiscount) {
    return filtered.slice(0, 12);
  }

  const tokens = q.replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter((t) =>
    t.length >= 2 && !/^(hi|hey|hello|ok|no|yes|yo|the|and|for|with|are|you|your|can|show|me|my|find|give|have|any|hai|ka|ki|ke|ko|de|di|da|nu|te|ch|vich|menu|mainu|plz|please|want|need|buy|get|list|all|under|below|from|this|that|what|which|is|in|on|of|to)$/.test(t)
  );
  if (tokens.length > 0) {
    const scored = filtered.map((p) => {
      const hay = [p.title, p.category, p.description, p.discount].filter(Boolean).join(' ').toLowerCase();
      let sc = p.featured ? 0.5 : 0;
      for (const tok of tokens) {
        if (tok.length <= 3) {
          const rx = new RegExp('\\b' + tok.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b');
          if (rx.test(hay)) sc += 2;
        } else if (hay.includes(tok)) {
          sc += 2;
        }
      }
      return { p, sc };
    }).sort((a, b) => b.sc - a.sc);
    const hits = scored.filter((x) => x.sc >= 2).map((x) => x.p);
    if (hits.length > 0) return hits.slice(0, 6);
  }
  const hasShopIntent = /product|item|shop|store|buy|price|deal|discount|offer|sale|under|below|budget|cheap|featured|best|recommend|suggest|catalog|sasta|khareed|kharid/.test(q);
  return hasShopIntent ? filtered.slice(0, 6) : [];
}

function matchLinksForQuery(links, socials, query) {
  const list = Array.isArray(links) ? links.filter((l) => !/^mailto:/i.test(String(l.url || ''))).slice() : [];
  const soc = (socials && typeof socials === 'object') ? socials : {};
  const socialLinks = [];
  if (soc.instagram) socialLinks.push({ id: 'soc-ig', title: 'Instagram', url: /^https?:\/\//i.test(soc.instagram) ? soc.instagram : 'https://instagram.com/' + String(soc.instagram).replace(/^@/, '') });
  if (soc.snapchat) socialLinks.push({ id: 'soc-sc', title: 'Snapchat', url: /^https?:\/\//i.test(soc.snapchat) ? soc.snapchat : 'https://snapchat.com/add/' + String(soc.snapchat).replace(/^@/, '') });
  if (soc.youtube) socialLinks.push({ id: 'soc-yt', title: 'YouTube', url: /^https?:\/\//i.test(soc.youtube) ? soc.youtube : 'https://youtube.com/' + String(soc.youtube).replace(/^@/, '') });
  if (soc.tiktok) socialLinks.push({ id: 'soc-tt', title: 'TikTok', url: /^https?:\/\//i.test(soc.tiktok) ? soc.tiktok : 'https://tiktok.com/@' + String(soc.tiktok).replace(/^@/, '') });
  if (soc.whatsapp) socialLinks.push({ id: 'soc-wa', title: 'WhatsApp', url: /^https?:\/\//i.test(soc.whatsapp) ? soc.whatsapp : 'https://wa.me/' + String(soc.whatsapp).replace(/[^0-9]/g, '') });

  const allLinks = list.concat(socialLinks);
  const q = String(query || '').toLowerCase();
  const wantsLinks = /link|channel|youtube|insta|instagram|snap|snapchat|tiktok|whatsapp|email|contact|social|website|video|lien|enlace|ссылк|ลิงก์|链接|لنک|collab|dm|message/.test(q);
  if (!wantsLinks) {
    // Still check if any specific link title matches query directly
    const direct = allLinks.filter((l) => l.title && q.includes(String(l.title).toLowerCase()));
    return direct.slice(0, 6);
  }
  const specific = allLinks.filter((l) => {
    const t = String(l.title || '').toLowerCase();
    const u = String(l.url || '').toLowerCase();
    return (q.includes('insta') && (t.includes('insta') || u.includes('insta'))) ||
           (q.includes('youtube') && (t.includes('youtube') || u.includes('youtu'))) ||
           (q.includes('whatsapp') && (t.includes('whatsapp') || u.includes('wa.me'))) ||
           (q.includes('email') && (t.includes('email') || u.includes('mailto'))) ||
           (q.includes('snap') && (t.includes('snap') || u.includes('snapchat'))) ||
           (q.includes('tiktok') && (t.includes('tiktok') || u.includes('tiktok')));
  });
  return (specific.length > 0 ? specific : allLinks).slice(0, 8);
}



function isGreetingOrSmallTalk(query) {
  const q = String(query || '').toLowerCase().replace(/[!?.।,¿¡]+/g, '').trim();
  if (!q) return false;
  return /^(hi+|hii+|hey+|hello+|hlo|yo|sup|heyy+|hola|buenas|que tal|bonjour|bonsoir|salut|coucou|ca va|ça va|comment ca va|comment ça va|hallo|guten tag|wie gehts|ciao|buongiorno|ol[aá]|oi|tudo bem|merhaba|selam|halo|konnichiwa|こんにちは|안녕하세요|привет|здравствуйте|สวัสดี|你好|嗨|سلام|مرحبا|السلام علیکم|namaste|namaskar|sat sri akal|ssa|ki haal|ki haal aa|kive ho|kive aa|kidaan|kida|kiddan|kaise ho|kya haal hai|how are you|whats up|what's up|who are you|what is your name|tu kon aa|aap kaun ho|good morning|good afternoon|good evening|thanks|thank you|thx|shukriya|dhanwad|dhanyawad|merci|gracias|danke|grazie|obrigado|спасибо|ขอบคุณ|谢谢|شکریہ|ok|okay|nice|cool|great|awesome|bye|goodbye|see ya)$/.test(q);
}

function buildGreetingReply(creator, query, lang) {
  const c = (creator && creator.name) || 'this creator';
  const q = String(query || '').toLowerCase();
  const isThanks = /(thank|thx|shukriya|dhanwad|dhanyawad|merci|gracias|obrigado|спасибо|ขอบคุณ|谢谢|شکریہ)/.test(q);
  const isBye = /(bye|goodbye|see ya)/.test(q);
  const l = lang || 'en';

  if (isThanks) {
    const map = {
      pa: `Welcome ji! 🐝 Je ${c} de links, profile ya shop baare hor kujh puchhna hove taan dasna!`,
      hi: `आपका स्वागत है! 🐝 ${c} के लिंक, प्रोफ़ाइल या शॉप के बारे में कुछ भी पूछें!`,
      en: `You're welcome! 🐝 Ask me anytime about ${c}'s profile, links, or shop!`
    };
    return map[l] || map.en;
  }
  if (isBye) {
    const map = {
      pa: `Bye! 👋 Fer milange — ${c} da page visit karan layi shukriya 🐝`,
      hi: `अलविदा! 👋 ${c} के पेज पर आने के लिए धन्यवाद 🐝`,
      en: `See you soon! 👋 Thanks for visiting ${c}'s page 🐝`
    };
    return map[l] || map.en;
  }
  const map = {
    en: `Hi there! 👋 I'm its bee 🐝 — ${c}'s assistant. Ask me about ${c}, their social links, or any shop product!`,
    pa: `Sat Sri Akal! 👋 Main its bee 🐝 haan — ${c} da assistant. Tusi ${c} baare, ohna de links, ya shop products baare kujh vi puchh sakde ho!`,
    hi: `नमस्ते! 👋 मैं its bee 🐝 हूँ — ${c} का असिस्टेंट। आप ${c} के बारे में, उनके लिंक या शॉप प्रोडक्ट्स के बारे में कुछ भी पूछ सकते हैं!`,
    fr: `Bonjour ! 👋 Je suis its bee 🐝, l'assistant de ${c}. Demandez-moi son profil, ses liens ou sa boutique !`,
    es: `¡Hola! 👋 Soy its bee 🐝, el asistente de ${c}. ¡Pregúntame sobre su perfil, enlaces o tienda!`,
    pt: `Olá! 👋 Sou o its bee 🐝, assistente de ${c}. Pergunte sobre o perfil, links ou loja!`,
    ru: `Привет! 👋 Я its bee 🐝 — помощник ${c}. Спросите о профиле, ссылках или магазине!`,
    th: `สวัสดี! 👋 ฉันคือ its bee 🐝 ผู้ช่วยของ ${c} ถามเกี่ยวกับโปรไฟล์ ลิงก์ หรือสินค้าได้เลย!`,
    zh: `你好！👋 我是 its bee 🐝，${c} 的助手。你可以问我关于主页、链接或商品的任何问题！`,
    ur: `السلام علیکم! 👋 میں its bee 🐝 ہوں — ${c} کا اسسٹنٹ۔ پروفائل، لنکس یا شاپ کے بارے میں کچھ بھی پوچھیں!`
  };
  return map[l] || map.en;
}

function isAboutCreatorQuery(query) {
  const q = String(query || '').toLowerCase().trim();
  if (!q) return false;
  const asksAbout = /(\babout\b|who is|who's|tell me about|\bbio\b|\bintro\b|introduction|\bprofile\b|baare|bare|kon aa|kaun hai|ke baare|dasso|batao|qui est|à propos|quién es|\bsobre\b|quem é|кто|о авторе|เกี่ยวกับ|关于|کون ہے|تعارف)/.test(q);
  if (!asksAbout) return false;
  // If visitor explicitly asks to buy/list links or products in the same sentence, let cards show
  const explicitlyWantsCards = /(\bshow all\b|\ball links\b|\ball products\b|\bbuy\b|\bprice\b|\bdiscount\b|\bunder\b|\bcategory:\b|link de|link do|link bhej|product list)/.test(q);
  return !explicitlyWantsCards;
}

function extractHandleFromUrl(urlStr) {
  try {
    const u = new URL(urlStr);
    const parts = u.pathname.split('/').filter(Boolean);
    if (!parts.length) return '';
    const first = parts[0].toLowerCase();
    if (['add', 'u', 'in', 'c', 'channel', 'user'].includes(first) && parts[1]) {
      return '@' + parts[1].replace(/^@/, '');
    }
    return '@' + parts[0].replace(/^@/, '');
  } catch (e) {
    return '';
  }
}

function analyzeCreatorProfile(creator, socials, links, products) {
  const name = (creator && creator.name) || ('@' + ((creator && creator.handle) || 'creator'));
  const handle = (creator && creator.handle) || 'creator';
  const bio = String((creator && creator.bio) || '').trim();
  const announcement = String((creator && creator.announcement) || '').trim();
  const soc = (socials && typeof socials === 'object') ? socials : {};
  const listLinks = Array.isArray(links) ? links : [];
  const listProds = Array.isArray(products) ? products : [];

  const platforms = new Map();
  const addPlatform = (plat, h) => {
    const cleanH = String(h || '').trim();
    if (!platforms.has(plat) || (cleanH && !platforms.get(plat))) {
      platforms.set(plat, cleanH);
    }
  };

  if (soc.instagram) addPlatform('Instagram', soc.instagram.startsWith('http') ? extractHandleFromUrl(soc.instagram) : '@' + String(soc.instagram).replace(/^@/, ''));
  if (soc.snapchat) addPlatform('Snapchat', soc.snapchat.startsWith('http') ? extractHandleFromUrl(soc.snapchat) : '@' + String(soc.snapchat).replace(/^@/, ''));
  if (soc.youtube) addPlatform('YouTube', soc.youtube.startsWith('http') ? extractHandleFromUrl(soc.youtube) : '@' + String(soc.youtube).replace(/^@/, ''));
  if (soc.tiktok) addPlatform('TikTok', soc.tiktok.startsWith('http') ? extractHandleFromUrl(soc.tiktok) : '@' + String(soc.tiktok).replace(/^@/, ''));
  if (soc.whatsapp) addPlatform('WhatsApp', '');

  const nonSocialTopics = [];
  for (const l of listLinks) {
    const title = String(l.title || '').trim();
    const u = String(l.url || '').toLowerCase();
    const t = title.toLowerCase();
    if (u.includes('instagram.com') || t.includes('instagram') || t.includes('insta')) addPlatform('Instagram', extractHandleFromUrl(l.url));
    else if (u.includes('snapchat.com') || t.includes('snapchat') || t.includes('snap')) addPlatform('Snapchat', extractHandleFromUrl(l.url));
    else if (u.includes('youtube.com') || u.includes('youtu.be') || t.includes('youtube')) addPlatform('YouTube', extractHandleFromUrl(l.url));
    else if (u.includes('tiktok.com') || t.includes('tiktok')) addPlatform('TikTok', extractHandleFromUrl(l.url));
    else if (u.includes('x.com') || u.includes('twitter.com') || t.includes('twitter')) addPlatform('X (Twitter)', extractHandleFromUrl(l.url));
    else if (u.includes('facebook.com') || t.includes('facebook')) addPlatform('Facebook', extractHandleFromUrl(l.url));
    else if (u.includes('linkedin.com') || t.includes('linkedin')) addPlatform('LinkedIn', extractHandleFromUrl(l.url));
    else if (u.includes('t.me') || t.includes('telegram')) addPlatform('Telegram', extractHandleFromUrl(l.url));
    else if (u.includes('threads.net') || t.includes('threads')) addPlatform('Threads', extractHandleFromUrl(l.url));
    else if (u.includes('wa.me') || t.includes('whatsapp')) addPlatform('WhatsApp', '');
    else if (title) nonSocialTopics.push(title);
  }

  const platformList = Array.from(platforms.entries()).map(([p, h]) => h ? `${p} (${h})` : p);
  const categories = Array.from(new Set(listProds.map((p) => String(p.category || '').trim()).filter((c) => c && c !== 'General')));
  const hasDeals = listProds.some((p) => p.discount && String(p.discount).trim());

  return {
    name, handle, bio, announcement,
    platformList,
    nonSocialTopics: nonSocialTopics.slice(0, 5),
    categories,
    hasDeals,
    linksCount: listLinks.length,
    productsCount: listProds.length
  };
}

function buildAboutFallbackReply(analysis, lang) {
  const l = lang || 'en';
  const a = analysis;
  const platText = a.platformList.length ? a.platformList.join(', ') : '';
  const catText = a.categories.length ? a.categories.join(', ') : '';
  const topicText = a.nonSocialTopics.length ? a.nonSocialTopics.slice(0, 3).join(', ') : '';

  if (l === 'pa') {
    const lines = [
      `✨ ${a.name} (@${a.handle}) ek Beeasy.bio creator ne.${a.bio ? ' ' + a.bio : ''}`
    ];
    if (platText) lines.push(`📱 Active Platforms: ${platText}.`);
    if (topicText) lines.push(`🎯 Content & Focus: ${topicText}.`);
    if (a.productsCount > 0) {
      lines.push(`🛍️ Shop Vibe: ${a.productsCount} curated items${catText ? ' (' + catText + ')' : ''}${a.hasDeals ? ' special deals de naal' : ''}.`);
    }
    return lines.join('\n');
  }
  if (l === 'hi') {
    const lines = [
      `✨ ${a.name} (@${a.handle}) एक Beeasy.bio क्रिएटर हैं।${a.bio ? ' ' + a.bio : ''}`
    ];
    if (platText) lines.push(`📱 सोशल प्लेटफॉर्म: ${platText}।`);
    if (topicText) lines.push(`🎯 कंटेंट और हाइलाइट्स: ${topicText}।`);
    if (a.productsCount > 0) {
      lines.push(`🛍️ शॉप कलेक्शन: ${a.productsCount} क्यूरेटेड प्रोडक्ट्स${catText ? ' (' + catText + ')' : ''}।`);
    }
    return lines.join('\n');
  }
  const lines = [
    `✨ ${a.name} (@${a.handle}) is a creator on Beeasy.bio.${a.bio ? ' ' + a.bio : ''}`
  ];
  if (platText) lines.push(`📱 Active on: ${platText}.`);
  if (topicText) lines.push(`🎯 Highlights & Focus: ${topicText}.`);
  if (a.productsCount > 0) {
    lines.push(`🛍️ Curated Shop: ${a.productsCount} handpicked item(s)${catText ? ' across ' + catText : ''}${a.hasDeals ? ' with special deals' : ''}.`);
  }
  if (a.announcement) lines.push(`📣 Latest update: ${a.announcement}`);
  return lines.join('\n');
}

async function runCloudflareAi(env, messages, maxTokens, temp) {
  if (!env || !env.AI || typeof env.AI.run !== 'function') return '';
  for (const model of [AI_MODEL_PRIMARY, AI_MODEL_BACKUP]) {
    try {
      const out = await env.AI.run(model, { messages, max_tokens: maxTokens || 320, temperature: temp != null ? temp : 0.3 });
      const txt = out && (out.response || (out.result && out.result.response) || '');
      if (txt && String(txt).trim().length > 4) return String(txt).trim();
    } catch (e) {}
  }
  return '';
}

function buildFallbackShopReply(creator, query, links, socials, products, matchedProducts, matchedLinks, lang) {
  const cName = (creator && creator.name) || ('@' + ((creator && creator.handle) || 'creator'));
  const l = lang || 'en';
  if (isClearlyOffTopic(query)) return localizedText(l, 'guard', { creator: cName });
  const q = String(query || '').toLowerCase();
  if (/\b(about|who is|bio|intro|baare|bare|profile|kon aa|kaun hai)\b/.test(q)) {
    return localizedText(l, 'about', { creator: cName, handle: creator.handle, bio: creator.bio, links: (links || []).length, prods: (products || []).length });
  }
  if (matchedLinks.length > 0 && !/product|shop|store|buy|price|discount|category|item/.test(q)) {
    return localizedText(l, 'links', { creator: cName, count: matchedLinks.length });
  }
  if (!Array.isArray(products) || products.length === 0) {
    return matchedLinks.length > 0 ? localizedText(l, 'links', { creator: cName, count: matchedLinks.length }) : localizedText(l, 'empty', { creator: cName });
  }
  if (matchedProducts.length === 0) {
    return localizedText(l, 'none', { creator: cName, count: products.length });
  }
  const isAll = /\b(all|list|full|saare|sare|sara|puri|poore|tous|todos|все|ทั้งหมด|全部|تمام)\b/.test(q);
  const head = isAll ? localizedText(l, 'all', { creator: cName, count: products.length }) : localizedText(l, 'found', { creator: cName, count: matchedProducts.length });
  const summary = matchedProducts.slice(0, 4).map((p) => {
    const pr = p.price_inr ? ('₹' + p.price_inr) : (p.price_usd ? ('$' + p.price_usd) : '');
    return '• ' + p.title + (pr ? ' (' + pr + (p.discount ? ', ' + p.discount : '') + ')' : '');
  }).join('\n');
  return head + (summary ? '\n' + summary : '');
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

  if (mode === 'stats') {
    const lClicks = Number(payload.linkClicks) || 0;
    const sClicks = Number(payload.shopClicks) || 0;
    const totClicks = lClicks + sClicks;
    const ctr = views > 0 ? Math.min(100, Math.round((totClicks / views) * 1000) / 10) : 0;
    return {
      reply: `🐝 its bee live report for ${name} (@${handle}):`,
      suggestions: [
        `📊 Traffic: ${views} visitors · ${totClicks} clicks (${lClicks} Links, ${sClicks} Shop) · ${ctr}% CTR`,
        `🌍 Audience: Top country ${payload.topCountry || 'No visits yet'} · Device ${payload.topDevice || 'No visits yet'} · Source ${payload.topReferrer || 'Direct'}`,
        `🏆 Top Winners: #1 Link "${payload.topLink || 'No clicks yet'}" · #1 Product "${payload.topProduct || 'No clicks yet'}"`,
        `📦 Live Hub: ${linksCount} active links · ${prodCount} shop items · ${Number(payload.qrScans) || 0} QR scans · ${Number(payload.leadsCount) || 0} leads`
      ]
    };
  }
  if (mode === 'bio') {
    return {
      reply: `🐝 its bee crafted 3 bios for ${name} (@${handle}) — tap any to apply:`,
      suggestions: [
        `${niche} • Sharing daily tips, honest picks & curated links ↓`,
        `Hey, I'm ${name} ✨ Explore my favorite finds, resources & shop below`,
        `${niche} creator — links, deals & direct contact all in one hub`
      ]
    };
  }
  if (mode === 'cta') {
    return {
      reply: `🐝 High-converting banner CTAs for ${name}:`,
      suggestions: [
        `🔥 Top picks & limited deals live in my Shop — tap now!`,
        `✨ New drop just added! Check my latest link below`,
        `💌 Collaborations or questions? Message me directly on WhatsApp`
      ]
    };
  }
  if (mode === 'titles') {
    return {
      reply: `🐝 Scroll-stopping link & product titles for higher CTR:`,
      suggestions: [
        `⚡ Watch My Latest Video (Must-See)`,
        `🛍️ My #1 Favorite Pick — Best Value Deal`,
        `📩 Work With Me / Brand Collaborations`
      ]
    };
  }
  const tips = [];
  if (!bio) tips.push(`Add a crisp 1-line bio so visitors immediately understand what you share.`);
  if (linksCount < 3) tips.push(`Add at least 3 active links (YouTube, Instagram, Top Resource) to maximize clicks.`);
  if (prodCount === 0) tips.push(`Add 1–3 curated products in My Shop — Category & Discount auto-detect automatically.`);
  if (prodCount > 0) tips.push(`Mark your best-selling product as ★ Featured so it highlights at the top of your Shop.`);
  tips.push(`Share your Smart QR code on Reels & YouTube banners to grow beyond ${views} visitors (${theme} theme active).`);
  return { reply: `🐝 its bee live growth checklist for ${name}:`, suggestions: tips.slice(0, 4) };
}


function pricingFromCountry(code) {
  const cc = String(code || '').toUpperCase();
  const TABLE = {
    IN: { currency: 'INR', flag: '🇮🇳', free: '₹0', pro: '₹199' },
    US: { currency: 'USD', flag: '🇺🇸', free: '$0', pro: '$5' },
    GB: { currency: 'GBP', flag: '🇬🇧', free: '£0', pro: '£4' },
    CA: { currency: 'CAD', flag: '🇨🇦', free: 'C$0', pro: 'C$7' },
    AU: { currency: 'AUD', flag: '🇦🇺', free: 'A$0', pro: 'A$8' },
    NZ: { currency: 'NZD', flag: '🇳🇿', free: 'NZ$0', pro: 'NZ$8' },
    AE: { currency: 'AED', flag: '🇦🇪', free: 'AED 0', pro: 'AED 19' },
    SA: { currency: 'SAR', flag: '🇸🇦', free: 'SAR 0', pro: 'SAR 19' },
    SG: { currency: 'SGD', flag: '🇸🇬', free: 'S$0', pro: 'S$7' },
    PK: { currency: 'PKR', flag: '🇵🇰', free: 'Rs 0', pro: 'Rs 599' },
    BD: { currency: 'BDT', flag: '🇧🇩', free: '৳0', pro: '৳299' },
    NP: { currency: 'NPR', flag: '🇳🇵', free: 'NPR 0', pro: 'NPR 299' },
    BR: { currency: 'BRL', flag: '🇧🇷', free: 'R$0', pro: 'R$25' },
    MX: { currency: 'MXN', flag: '🇲🇽', free: 'MX$0', pro: 'MX$99' },
    ID: { currency: 'IDR', flag: '🇮🇩', free: 'Rp 0', pro: 'Rp 49,000' },
    PH: { currency: 'PHP', flag: '🇵🇭', free: '₱0', pro: '₱199' },
    MY: { currency: 'MYR', flag: '🇲🇾', free: 'RM 0', pro: 'RM 19' },
    TH: { currency: 'THB', flag: '🇹🇭', free: '฿0', pro: '฿149' },
    JP: { currency: 'JPY', flag: '🇯🇵', free: '¥0', pro: '¥750' },
    RU: { currency: 'RUB', flag: '🇷🇺', free: '₽0', pro: '₽450' },
    CN: { currency: 'CNY', flag: '🇨🇳', free: '¥0', pro: '¥35' },
    ZA: { currency: 'ZAR', flag: '🇿🇦', free: 'R0', pro: 'R89' }
  };
  if (TABLE[cc]) return TABLE[cc];
  if (['DE', 'FR', 'ES', 'IT', 'NL', 'PT', 'IE', 'BE', 'AT', 'FI', 'GR', 'SE', 'CH'].includes(cc)) {
    return { currency: 'EUR', flag: '🇪🇺', free: '€0', pro: '€5' };
  }
  return { currency: 'USD', flag: '🌍', free: '$0', pro: '$5' };
}


const SUPABASE_REST_URL = 'https://mewtjfwjrwahtxmvzyxg.supabase.co/rest/v1/profiles';
const SUPABASE_PUB_KEY = 'sb_publishable_vDtGKMf4y52Twng9Qqm_5Q_yc6orzd6';

function escAttr(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function extractCleanHandleFromPath(pathname) {
  const cleanPath = String(pathname || '').replace(/\/+$/, '');
  if (!cleanPath || cleanPath === '/') return '';
  // Skip known static/app files and routes
  if (/^\/(api|index\.html|editor\.html|login\.html|pricing\.html|bio\.html|style\.css|script\.js|logo\.svg|favicon\.ico|robots\.txt|sitemap\.xml)/i.test(cleanPath)) {
    return '';
  }
  const m = cleanPath.match(/^\/@?([a-zA-Z0-9._-]{2,32})$/);
  if (!m) return '';
  const seg = m[1];
  // Ignore anything with a file extension like .js, .css, .png, .html
  if (/\.(html|css|js|svg|png|jpg|jpeg|webp|ico|json|xml|txt)$/i.test(seg)) return '';
  return seg.toLowerCase();
}

async function fetchPublicProfileMeta(handle) {
  try {
    const u = `${SUPABASE_REST_URL}?handle=eq.${encodeURIComponent(handle)}&select=name,handle,bio,avatar_url&limit=1`;
    const res = await fetchT(u, {
      headers: {
        apikey: SUPABASE_PUB_KEY,
        Accept: 'application/json'
      }
    }, 2200);
    if (!res.ok) return null;
    const rows = await res.json();
    return (Array.isArray(rows) && rows[0]) ? rows[0] : null;
  } catch (e) {
    return null;
  }
}

async function serveCreatorBioWithOG(request, env, url, handle) {
  const cleanHandle = String(handle || '').toLowerCase().replace(/[^a-z0-9._-]/g, '').slice(0, 32);
  const assetReq = new Request(url.origin + '/bio.html', { method: 'GET' });
  const assetRes = await env.ASSETS.fetch(assetReq);
  if (!assetRes.ok) return assetRes;

  let html = await assetRes.text();
  if (!cleanHandle) {
    return new Response(html, {
      status: 200,
      headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=60' }
    });
  }

  const prof = await fetchPublicProfileMeta(cleanHandle);
  const displayName = (prof && prof.name) ? String(prof.name).trim() : ('@' + cleanHandle);
  const title = `${displayName} (@${cleanHandle}) — Beeasy.bio`;
  const desc = (prof && prof.bio && String(prof.bio).trim())
    ? String(prof.bio).trim().slice(0, 180)
    : `Explore ${displayName}'s links, Mini-Shop & its bee AI assistant on Beeasy.bio.`;
  const rawAvatar = (prof && prof.avatar_url && /^https?:\/\//i.test(prof.avatar_url))
    ? prof.avatar_url
    : (url.origin + '/logo.svg');
  const canonicalUrl = `${url.origin}/@${encodeURIComponent(cleanHandle)}`;

  const ogTags = [
    `<title>${escAttr(title)}</title>`,
    `<meta name="description" content="${escAttr(desc)}" />`,
    `<link rel="canonical" href="${escAttr(canonicalUrl)}" />`,
    `<meta property="og:type" content="profile" />`,
    `<meta property="og:site_name" content="Beeasy.bio" />`,
    `<meta property="og:title" content="${escAttr(title)}" />`,
    `<meta property="og:description" content="${escAttr(desc)}" />`,
    `<meta property="og:url" content="${escAttr(canonicalUrl)}" />`,
    `<meta property="og:image" content="${escAttr(rawAvatar)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escAttr(title)}" />`,
    `<meta name="twitter:description" content="${escAttr(desc)}" />`,
    `<meta name="twitter:image" content="${escAttr(rawAvatar)}" />`
  ].join('\n  ');

  // Replace existing <title> & inject OG tags cleanly + ensure root-relative asset paths
  html = html.replace(/<title>[\s\S]*?<\/title>/i, ogTags);
  html = html.replace(/href="style\.css/g, 'href="/style.css').replace(/src="script\.js/g, 'src="/script.js');
  html = html.replace('</body>', `<script>window.__BEEASY_HANDLE__=${JSON.stringify(cleanHandle)};</script>\n</body>`);

  return new Response(html, {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=120'
    }
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/geo') {
      if (request.method === 'OPTIONS') return jsonRes({}, 204);
      const cf = request.cf || {};
      const code = String(cf.country || 'UNKNOWN').toUpperCase();
      const region = String(cf.region || '');
      const NAMES = {
        IN: 'India', US: 'United States', GB: 'United Kingdom', CA: 'Canada', AU: 'Australia',
        AE: 'UAE', DE: 'Germany', FR: 'France', SG: 'Singapore', NL: 'Netherlands',
        BR: 'Brazil', ID: 'Indonesia', PK: 'Pakistan', BD: 'Bangladesh', NP: 'Nepal',
        SA: 'Saudi Arabia', NZ: 'New Zealand', MY: 'Malaysia', PH: 'Philippines', JP: 'Japan',
        IT: 'Italy', ES: 'Spain', SE: 'Sweden', CH: 'Switzerland', IE: 'Ireland', ZA: 'South Africa',
        RU: 'Russia', TH: 'Thailand', CN: 'China', PT: 'Portugal', MX: 'Mexico',
        KR: 'South Korea', TR: 'Turkey', VN: 'Vietnam', AR: 'Argentina', CO: 'Colombia',
        CL: 'Chile', PE: 'Peru', AT: 'Austria', BE: 'Belgium', QA: 'Qatar', KW: 'Kuwait',
        EG: 'Egypt', MA: 'Morocco', TW: 'Taiwan', HK: 'Hong Kong', UA: 'Ukraine', PL: 'Poland'
      };
      const countryName = NAMES[code] || (code !== 'UNKNOWN' && code.length === 2 ? code : 'Direct / Unknown');
      const autoLang = langFromGeo(code, region, cf.city || '');
      const pricing = pricingFromCountry(code);
      return jsonRes({ ok: true, country: code, countryName, region, city: cf.city || '', autoLang, pricing });
    }

    if (url.pathname === '/api/shop-ai') {
      if (request.method === 'OPTIONS') return jsonRes({}, 204);
      if (request.method !== 'POST') return jsonRes({ ok: false, error: 'POST required' }, 405);
      try {
        const body = await request.json().catch(() => ({}));
        const query = String(body.query || '').trim().slice(0, 300);
        const creator = body.creator || {};
        const socials = body.socials || {};
        const links = Array.isArray(body.links) ? body.links.slice(0, 30) : [];
        const products = Array.isArray(body.products) ? body.products.slice(0, 80) : [];
        const cf = request.cf || {};
        const geoLang = body.geoLang || langFromGeo(cf.country, cf.region, cf.city || '');
        const lang = detectLanguage(query, body.lang, geoLang);
        const langName = LANG_NAMES[lang] || 'English';
        if (!query) return jsonRes({ ok: false, error: 'Query required' }, 400);

        if (isGreetingOrSmallTalk(query)) {
          return jsonRes({
            ok: true, source: 'greeting', lang,
            reply: buildGreetingReply(creator, query, lang),
            products: [], links: []
          });
        }

        if (isClearlyOffTopic(query)) {
          return jsonRes({
            ok: true, source: 'guard', lang,
            reply: localizedText(lang, 'guard', { creator: creator.name || 'this creator' }),
            products: [], links: []
          });
        }

        const aboutQuery = isAboutCreatorQuery(query);
        if (aboutQuery) {
          const analysis = analyzeCreatorProfile(creator, socials, links, products);
          const aboutSys = [
            `You are "its bee" 🐝, the friendly official AI assistant for creator "${analysis.name}" (@${analysis.handle}) on Beeasy.bio.`,
            `CRITICAL LANGUAGE RULE: You MUST write 100% of your entire reply in ${langName}. NEVER reply in English unless ${langName} is English.`,
            `TASK: Give a rich, well-organized introduction about this creator so visitors truly get to know who they are, what kind of content/vibe they create, where they are active (Instagram, Snapchat, YouTube, TikTok, etc.), and what they offer in their hub/shop.`,
            `PRIVACY RULE: NEVER reveal, mention, or guess the creator's email address.`,
            `STRICT FORMAT RULE: Do NOT output raw URLs, do NOT list clickable links, and do NOT dump a product catalog. Write 3 to 5 crisp, human-friendly sentences or short insight bullets based ONLY on the live profile data below. Never invent facts.`,
            `Creator Name & Handle: ${analysis.name} (@${analysis.handle})`,
            `Bio: ${analysis.bio || 'Not written yet'}`,
            `Announcement / Highlight: ${analysis.announcement || 'None'}`,
            `Active Social Platforms Detected (from profile & links): ${analysis.platformList.length ? analysis.platformList.join(', ') : 'Not listed yet'}`,
            `Other Link Topics / Content Themes: ${analysis.nonSocialTopics.length ? analysis.nonSocialTopics.join(', ') : 'None'}`,
            `Shop Summary: ${analysis.productsCount} curated items${analysis.categories.length ? ' in ' + analysis.categories.join(', ') : ''}${analysis.hasDeals ? ' (includes active discounts)' : ''}`
          ].join('\n');

          let aboutReply = await runCloudflareAi(env, [
            { role: 'system', content: aboutSys },
            { role: 'user', content: query }
          ], 340, 0.35);
          const aboutSource = aboutReply ? 'cloudflare-ai' : 'smart';
          if (!aboutReply) aboutReply = buildAboutFallbackReply(analysis, lang);
          aboutReply = String(aboutReply).replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[private]');

          return jsonRes({
            ok: true,
            source: aboutSource,
            lang,
            isAbout: true,
            reply: aboutReply,
            products: [],
            links: []
          });
        }

        const matchedLinks = matchLinksForQuery(links, socials, query);
        const wantsOnlyLinks = matchedLinks.length > 0 && !/product|shop|store|buy|price|discount|category|item|all products/.test(query.toLowerCase());
        const matchedProducts = wantsOnlyLinks ? [] : matchProductsForQuery(products, query);

        const catalogText = products.length
          ? products.map((p, idx) => {
              const price = p.price_inr ? `₹${p.price_inr}` : (p.price_usd ? `$${p.price_usd}` : 'Check link');
              const extras = [p.category, p.discount, p.featured ? 'FEATURED' : ''].filter(Boolean).join(', ');
              return `${idx + 1}. ${p.title} — ${price}${extras ? ` (${extras})` : ''}${p.description ? ' | ' + p.description : ''}`;
            }).join('\n')
          : 'No products uploaded yet.';

        const linksText = links.length
          ? links.map((l, idx) => `${idx + 1}. ${l.title} (${l.url})`).join('\n')
          : 'No active links.';

        const socialsText = Object.entries(socials)
          .filter(([k, v]) => ['instagram', 'snapchat', 'youtube', 'tiktok', 'whatsapp'].includes(k) && v)
          .map(([k, v]) => `${k}: ${v}`).join(', ') || 'None listed';

        const sys = [
          `You are "its bee" 🐝, the helpful, friendly official AI assistant for creator "${creator.name || 'Creator'}" (@${creator.handle || 'creator'}) on Beeasy.bio.`,
          `CRITICAL LANGUAGE RULE: You MUST write 100% of your entire reply in ${langName} (matching the visitor's country/language). NEVER reply in English unless ${langName} is English.`,
          `PRIVACY RULE: NEVER reveal, mention, or share the creator's email address.`,
          `SCOPE RULE: Answer ONLY about this creator's profile, bio, social handles, links, and uploaded shop products below. Politely refuse unrelated topics (weather, coding, math, news, recipes, medical).`,
          `DEEP ANALYSIS & FORMAT RULE: Carefully analyze what the visitor is asking (specific product, budget/price, discount, category, social link, or about the creator) and answer accurately using ONLY the live items below. Start with 1 short friendly intro line, then a blank line, then 2 to 4 clean bullet points (each starting with "• **Item/Point:** short detail") separated by blank lines. NEVER write a cramped wall of text or invent items.`, 
          `Creator Bio: ${creator.bio || 'Not set'}`,
          `Creator Socials: ${socialsText}`,
          `Active Links (${links.length}):\n${linksText}`,
          `Uploaded Shop Products (${products.length}):\n${catalogText}`
        ].join('\n');

        let reply = await runCloudflareAi(env, [
          { role: 'system', content: sys },
          { role: 'user', content: query }
        ], 440, 0.25);
        let source = reply ? 'cloudflare-ai' : 'smart';

        if (!reply) {
          reply = buildFallbackShopReply(creator, query, links, socials, products, matchedProducts, matchedLinks, lang);
        }
        reply = String(reply).replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[private]');

        return jsonRes({
          ok: true, source, lang, reply,
          products: matchedProducts.map((p) => ({
            id: p.id, title: p.title, price_inr: p.price_inr, price_usd: p.price_usd,
            image: p.image || '', payment_url: p.payment_url || '#',
            category: p.category || 'General', discount: p.discount || '', featured: Boolean(p.featured)
          })),
          links: matchedLinks.map((l) => ({ id: l.id, title: l.title, url: l.url }))
        });
      } catch (err) {
        return jsonRes({ ok: true, source: 'smart', reply: 'Tap any category or link chip above to view live items!', products: [], links: [] });
      }
    }

    if (url.pathname === '/api/payment-webhook') {
      if (request.method === 'OPTIONS') return jsonRes({}, 204);
      if (request.method !== 'POST') return jsonRes({ ok: false, error: 'POST required' }, 405);

      const rawBody = await request.text();
      const rzpSig = request.headers.get('x-razorpay-signature') || '';
      const lemonSig = request.headers.get('x-signature') || '';

      async function verifyHmacSha256Hex(secret, payloadText, expectedHex) {
        if (!secret || !expectedHex) return false;
        const enc = new TextEncoder();
        const key = await crypto.subtle.importKey(
          'raw',
          enc.encode(secret),
          { name: 'HMAC', hash: 'SHA-256' },
          false,
          ['sign']
        );
        const sigBuf = await crypto.subtle.sign('HMAC', key, enc.encode(payloadText));
        const computedHex = Array.from(new Uint8Array(sigBuf)).map((b) => b.toString(16).padStart(2, '0')).join('');
        const a = computedHex.toLowerCase();
        const b = String(expectedHex).trim().toLowerCase();
        if (a.length !== b.length) return false;
        let diff = 0;
        for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
        return diff === 0;
      }

      let provider = '';
      let verified = false;

      if (rzpSig) {
        provider = 'razorpay';
        if (!env.RAZORPAY_WEBHOOK_SECRET) {
          return jsonRes({ ok: false, verified: false, error: 'RAZORPAY_WEBHOOK_SECRET not configured in Cloudflare Workers.' }, 501);
        }
        verified = await verifyHmacSha256Hex(env.RAZORPAY_WEBHOOK_SECRET, rawBody, rzpSig);
      } else if (lemonSig) {
        provider = 'lemonsqueezy';
        if (!env.LEMON_WEBHOOK_SECRET) {
          return jsonRes({ ok: false, verified: false, error: 'LEMON_WEBHOOK_SECRET not configured in Cloudflare Workers.' }, 501);
        }
        verified = await verifyHmacSha256Hex(env.LEMON_WEBHOOK_SECRET, rawBody, lemonSig);
      } else {
        if (!env.RAZORPAY_WEBHOOK_SECRET && !env.LEMON_WEBHOOK_SECRET) {
          return jsonRes({
            ok: false,
            verified: false,
            error: 'No payment webhook secret configured yet. Add RAZORPAY_WEBHOOK_SECRET or LEMON_WEBHOOK_SECRET + SUPABASE_SERVICE_ROLE_KEY in Cloudflare Workers to enable 100% automatic unlock.'
          }, 501);
        }
        return jsonRes({ ok: false, verified: false, error: 'Missing payment signature header.' }, 401);
      }

      if (!verified) {
        return jsonRes({ ok: false, verified: false, provider, error: 'Invalid webhook signature — rejected.' }, 401);
      }

      let evt = {};
      try { evt = JSON.parse(rawBody); } catch (_) {
        return jsonRes({ ok: false, verified: true, error: 'Malformed JSON body' }, 400);
      }

      // Extract verified order details from Razorpay or Lemon Squeezy payload
      let isPaidEvent = false;
      let orderCode = '';
      let buyerEmail = '';
      let buyerName = '';
      let paymentRef = '';
      let creatorId = '';
      let productId = '';
      let productTitle = '';
      let amountDisplay = '';

      if (provider === 'razorpay') {
        const eventName = String(evt.event || '');
        isPaidEvent = eventName === 'payment.captured' || eventName === 'payment_link.paid' || eventName === 'order.paid';
        const payObj = (evt.payload && evt.payload.payment && evt.payload.payment.entity) || {};
        const plObj = (evt.payload && evt.payload.payment_link && evt.payload.payment_link.entity) || {};
        const notes = Object.assign({}, plObj.notes || {}, payObj.notes || {});
        orderCode = String(notes.order_code || notes.orderCode || '').trim().toUpperCase();
        creatorId = String(notes.creator_id || notes.creatorId || '').trim();
        productId = String(notes.product_id || notes.productId || '').trim();
        productTitle = String(notes.product_title || plObj.description || 'Digital Product').trim();
        buyerEmail = String(payObj.email || (plObj.customer && plObj.customer.email) || notes.buyer_email || '').trim().toLowerCase();
        buyerName = String((plObj.customer && plObj.customer.name) || notes.buyer_name || 'Verified Buyer').trim();
        paymentRef = String(payObj.id || plObj.id || '').trim();
        if (payObj.amount) amountDisplay = (payObj.currency === 'USD' ? '$' : '₹') + (Number(payObj.amount) / 100);
      } else if (provider === 'lemonsqueezy') {
        const eventName = String((evt.meta && evt.meta.event_name) || '');
        const attrs = (evt.data && evt.data.attributes) || {};
        const custom = (evt.meta && evt.meta.custom_data) || {};
        isPaidEvent = eventName === 'order_created' && String(attrs.status || '').toLowerCase() === 'paid';
        orderCode = String(custom.order_code || custom.orderCode || '').trim().toUpperCase();
        creatorId = String(custom.creator_id || custom.creatorId || '').trim();
        productId = String(custom.product_id || custom.productId || '').trim();
        productTitle = String(custom.product_title || (attrs.first_order_item && attrs.first_order_item.product_name) || 'Digital Product').trim();
        buyerEmail = String(attrs.user_email || custom.buyer_email || '').trim().toLowerCase();
        buyerName = String(attrs.user_name || custom.buyer_name || 'Verified Buyer').trim();
        paymentRef = String((evt.data && evt.data.id) || attrs.order_number || '').trim();
        amountDisplay = String(attrs.total_formatted || '');
      }

      if (!isPaidEvent) {
        return jsonRes({ ok: true, verified: true, provider, ignored: true, reason: 'Non-paid event ignored' }, 200);
      }

      const sbServiceKey = env.SUPABASE_SERVICE_ROLE_KEY || '';
      if (!sbServiceKey) {
        return jsonRes({ ok: false, verified: true, provider, error: 'SUPABASE_SERVICE_ROLE_KEY missing in Cloudflare Workers — cannot auto-unlock in DB.' }, 501);
      }

      const sbHeaders = {
        'apikey': sbServiceKey,
        'Authorization': 'Bearer ' + sbServiceKey,
        'Content-Type': 'application/json',
        'Prefer': 'return=representation'
      };

      try {
        // 1. Find existing pending order by order_code or buyer_email
        let existingOrder = null;
        if (orderCode) {
          const r = await fetch(`${SUPABASE_URL_PUBLIC}/rest/v1/store_orders?order_code=eq.${encodeURIComponent(orderCode)}&limit=1`, { headers: sbHeaders });
          const arr = r.ok ? await r.json() : [];
          if (Array.isArray(arr) && arr[0]) existingOrder = arr[0];
        }
        if (!existingOrder && buyerEmail && creatorId) {
          const r = await fetch(`${SUPABASE_URL_PUBLIC}/rest/v1/store_orders?creator_id=eq.${encodeURIComponent(creatorId)}&buyer_email=eq.${encodeURIComponent(buyerEmail)}&status=eq.pending&order=created_at.desc&limit=1`, { headers: sbHeaders });
          const arr = r.ok ? await r.json() : [];
          if (Array.isArray(arr) && arr[0]) existingOrder = arr[0];
        }

        const targetCreatorId = (existingOrder && existingOrder.creator_id) || creatorId;
        const targetProductId = (existingOrder && existingOrder.product_id) || productId;

        // 2. Look up locked delivery_url from creator's profile._productMeta
        let deliveryUrl = '';
        let deliveryNote = '';
        if (targetCreatorId && targetProductId) {
          const pr = await fetch(`${SUPABASE_URL_PUBLIC}/rest/v1/profiles?id=eq.${encodeURIComponent(targetCreatorId)}&select=socials&limit=1`, { headers: sbHeaders });
          const parr = pr.ok ? await pr.json() : [];
          const pMeta = (parr[0] && parr[0].socials && parr[0].socials._productMeta) || {};
          const itemMeta = pMeta[targetProductId] || {};
          deliveryUrl = String(itemMeta.deliveryUrl || '');
          deliveryNote = String(itemMeta.deliveryNote || '');
        }

        const nowIso = new Date().toISOString();
        if (existingOrder) {
          await fetch(`${SUPABASE_URL_PUBLIC}/rest/v1/store_orders?id=eq.${encodeURIComponent(existingOrder.id)}`, {
            method: 'PATCH',
            headers: sbHeaders,
            body: JSON.stringify({
              status: 'paid',
              payment_ref: paymentRef || existingOrder.payment_ref,
              delivery_url: deliveryUrl || existingOrder.delivery_url,
              delivery_note: deliveryNote || existingOrder.delivery_note,
              verified_at: nowIso,
              verified_by: provider + '-webhook'
            })
          });
          return jsonRes({ ok: true, verified: true, unlocked: true, provider, order_code: existingOrder.order_code }, 200);
        }

        if (targetCreatorId && buyerEmail) {
          const genCode = orderCode || ('BEE-' + Math.random().toString(36).slice(2, 8).toUpperCase());
          await fetch(`${SUPABASE_URL_PUBLIC}/rest/v1/store_orders`, {
            method: 'POST',
            headers: sbHeaders,
            body: JSON.stringify({
              creator_id: targetCreatorId,
              product_id: targetProductId || 'webhook',
              product_title: productTitle,
              product_type: 'digital',
              amount_display: amountDisplay,
              buyer_name: buyerName,
              buyer_email: buyerEmail,
              payment_ref: paymentRef,
              order_code: genCode,
              status: 'paid',
              delivery_url: deliveryUrl,
              delivery_note: deliveryNote,
              verified_at: nowIso,
              verified_by: provider + '-webhook'
            })
          });
          return jsonRes({ ok: true, verified: true, unlocked: true, provider, order_code: genCode }, 200);
        }

        return jsonRes({ ok: true, verified: true, unlocked: false, provider, note: 'Verified payment received; attach creator_id & product_id in payment notes for instant auto-unlock.' }, 200);
      } catch (dbErr) {
        return jsonRes({ ok: false, verified: true, provider, error: 'DB unlock error: ' + String(dbErr && dbErr.message || dbErr) }, 500);
      }
    }

    if (url.pathname === '/api/bio-ai') {
      if (request.method === 'OPTIONS') return jsonRes({}, 204);
      if (request.method !== 'POST') return jsonRes({ ok: false, error: 'POST required' }, 405);
      try {
        const body = await request.json().catch(() => ({}));
        const mode = String(body.mode || 'bio').toLowerCase();
        const name = String(body.name || 'Creator').trim().slice(0, 60);
        const handle = String(body.handle || 'creator').trim().slice(0, 40);
        const niche = String(body.niche || body.bio || '').trim().slice(0, 200);
        const prompt = String(body.prompt || '').trim().slice(0, 300);
        const cf = request.cf || {};
        const geoLang = body.geoLang || langFromGeo(cf.country, cf.region, cf.city || '');
        const lang = detectLanguage(prompt || niche, body.lang, geoLang);
        const langName = LANG_NAMES[lang] || 'English';

        if (mode === 'chat' && prompt && isGreetingOrSmallTalk(prompt)) {
          const gMap = {
            pa: `Sat Sri Akal ${name}! 🐝 Main tuhada Beeasy.bio Creator AI haan. Tusi apni audience, links, My Shop, Digital Drops ya Page Audit baare kujh vi puchh sakde ho!`,
            hi: `नमस्ते ${name}! 🐝 मैं आपका Beeasy.bio क्रिएटर AI हूँ। अपनी ऑडियंस, लिंक, My Shop, Digital Drops या पेज ऑडिट के बारे में कुछ भी पूछें!`,
            es: `¡Hola ${name}! 🐝 Soy tu asistente Beeasy.bio. Pregúntame sobre tu audiencia, enlaces, tienda, Digital Drops o auditoría de tu página.`,
            fr: `Bonjour ${name} ! 🐝 Je suis votre assistant Beeasy.bio. Posez-moi des questions sur votre audience, vos liens, votre boutique ou vos Digital Drops !`,
            de: `Hallo ${name}! 🐝 Ich bin dein Beeasy.bio Creator-Assistent. Frag mich zu deiner Reichweite, Links, Shop, Digital Drops oder deinem Page Audit!`,
            pt: `Olá ${name}! 🐝 Sou seu assistente Beeasy.bio. Pergunte sobre sua audiência, links, loja, Digital Drops ou auditoria da página!`,
            it: `Ciao ${name}! 🐝 Sono il tuo assistente Beeasy.bio. Chiedimi del tuo pubblico, link, shop, Digital Drops o audit della pagina!`,
            ar: `مرحباً ${name}! 🐝 أنا مساعدك في Beeasy.bio. اسألني عن جمهورك وروابطك ومتجرك ومنتجاتك الرقمية!`,
            ja: `こんにちは ${name} さん！🐝 Beeasy.bio クリエイターAIです。アクセス解析、リンク、ショップ、デジタル商品について何でも聞いてください！`,
            ko: `안녕하세요 ${name}님! 🐝 Beeasy.bio 크리에이터 AI입니다. 방문자 통계, 링크, 샵, 디지털 상품에 대해 무엇이든 물어보세요!`,
            zh: `你好 ${name}！🐝 我是你的 Beeasy.bio 创作者 AI 助手。随时询问你的流量、链接、商店或数字商品！`,
            ru: `Привет, ${name}! 🐝 Я твой AI-помощник Beeasy.bio. Спрашивай о статистике, ссылках, магазине или Digital Drops!`,
            tr: `Merhaba ${name}! 🐝 Beeasy.bio Creator AI asistanınım. Kitlen, bağlantıların, mağazan veya Digital Drops hakkında her şeyi sorabilirsin!`,
            id: `Halo ${name}! 🐝 Saya asisten AI Beeasy.bio kamu. Tanyakan tentang audiens, tautan, toko, atau Digital Drops kamu!`,
            ur: `السلام علیکم ${name}! 🐝 میں آپ کا Beeasy.bio کریئیٹر AI ہوں۔ اپنی آڈینس، لنکس، شاپ یا ڈیجیٹل ڈراپس کے بارے میں کچھ بھی پوچھیں!`,
            bn: `নমস্কার ${name}! 🐝 আমি আপনার Beeasy.bio ক্রিয়েটর AI। আপনার অডিয়েন্স, লিংক, শপ বা ডিজিটাল ড্রপস নিয়ে যেকোনো কিছু জিজ্ঞেস করুন!`,
            th: `สวัสดี ${name}! 🐝 ฉันคือผู้ช่วย AI ของ Beeasy.bio ถามเรื่องผู้ชม ลิงก์ ร้านค้า หรือ Digital Drops ได้เลย!`,
            vi: `Xin chào ${name}! 🐝 Tôi là trợ lý AI Beeasy.bio của bạn. Hãy hỏi về lượt truy cập, liên kết, cửa hàng hoặc Digital Drops!`,
            en: `Hey ${name}! 👋 I'm its bee 🐝, your Beeasy.bio Creator Copilot. Ask me about your audience, traffic, CTR, links, My Shop, Digital Drops, or run a Page Audit!`
          };
          return jsonRes({ ok: true, source: 'greeting', lang, reply: gMap[lang] || gMap.en, suggestions: [] });
        }

        if (prompt && isClearlyOffTopic(prompt)) {
          return jsonRes({
            ok: true, source: 'guard', lang,
            reply: localizedText(lang, 'guard', { creator: name }),
            suggestions: []
          });
        }

        let aiData = null;
        let source = 'smart';

        if (mode === 'chat') {
          const qText = prompt || niche || 'Give me a full summary of my audience, links, and shop products.';
          const linksList = Array.isArray(body.links) ? body.links : [];
          const prodsList = Array.isArray(body.products) ? body.products : [];
          const history = Array.isArray(body.history) ? body.history.slice(-4) : [];
          const countriesStr = body.countriesSummary || body.topCountry || 'No visits yet';
          const devicesStr = body.devicesSummary || body.topDevice || 'No visits yet';
          const refsStr = body.referrersSummary || body.topReferrer || 'Direct';
          const socialsStr = body.socialsSummary || 'None linked yet';
          const trendStr = body.recentTrend || 'Not enough daily data yet';

          const vTot = Number(body.views) || 0;
          const lClk = Number(body.linkClicks) || 0;
          const sClk = Number(body.shopClicks) || 0;
          const totClk = lClk + sClk;
          const ctr = vTot > 0 ? Math.min(100, Math.round((totClk / vTot) * 1000) / 10) : 0;

          // Compute real Page Health Score (0-100)
          let score = 15;
          const auditGaps = [];
          if (body.bio && String(body.bio).trim().length >= 12) score += 15; else auditGaps.push('Add a clear 1-line bio explaining what you share');
          if (body.hasAvatar) score += 10; else auditGaps.push('Upload a clear profile photo');
          if (socialsStr !== 'None linked yet') score += 15; else auditGaps.push('Connect Instagram, YouTube, or Snapchat in My Profile');
          if (linksList.length >= 2) score += 15; else auditGaps.push('Add at least 2–3 high-value links');
          if (prodsList.length >= 1) score += 15; else auditGaps.push('Add 1–3 curated products in My Shop');
          if (prodsList.some((p) => p.featured)) score += 5; else if (prodsList.length > 0) auditGaps.push('Mark your #1 product as ★ Featured');
          if (body.announcement) score += 5; else auditGaps.push('Set an Announcement Banner CTA in Growth Tools');
          if (Number(body.qrScans) > 0 || vTot >= 10) score += 5; else auditGaps.push('Share your Smart QR & link in bio to grow traffic');

          const zeroLinks = linksList.filter((l) => !(Number(l.clicks) > 0)).map((l) => l.title);
          const zeroProds = prodsList.filter((p) => !(Number(p.clicks) > 0)).map((p) => p.title);

          const linksSummary = linksList.length
            ? linksList.map((l, i) => `${i + 1}. ${l.title} (${l.clicks || 0} clicks)`).join('\n')
            : 'No links added yet.';
          const prodsSummary = prodsList.length
            ? prodsList.map((p, i) => `${i + 1}. ${p.title} — ${p.price_inr ? '₹' + p.price_inr : (p.price_usd ? '$' + p.price_usd : 'Link')} [${p.category || 'General'}${p.discount ? ', ' + p.discount : ''}${p.featured ? ', FEATURED' : ''}] (${p.clicks || 0} clicks)`).join('\n')
            : 'No shop products added yet.';

          const sysChat = [
            `You are "its bee" 🐝, an elite, warm, data-driven Creator Growth Copilot for "${name}" (@${handle}) inside their Beeasy.bio dashboard.`,
            `CRITICAL LANGUAGE RULE: You MUST write 100% of your entire reply in ${langName} (matching the creator's country/language). NEVER reply in English unless ${langName} is English.`,
            `STRICT SCOPE RULE: Answer ONLY about Beeasy.bio's platform features AND this creator's live Beeasy.bio data below. Politely refuse unrelated topics.`,
            `BEEASY.BIO PLATFORM CAPABILITIES (Explain clearly whenever creator asks what they can do, how features work, or how to earn on Beeasy.bio):
1. 3D Clay Bio Page & My Links Pro: Clean /@username link, 8 Pure 3D Clay Worlds, Cover Banner, YouTube/Shorts/Vimeo embed, Reorderable Sections, ⭐ Pin to Top links, NEW/HOT/FREE/WATCH/SALE clay badges, Pause/Hide toggle & search.
2. My Shop Pro (Affiliate & External Picks): Paste any Amazon, Flipkart, Meesho, Myntra or store link to auto-fill HD photo, price & % OFF. Supports MRP Cut strikethrough, 1-click Brand Coupon Code copy pill, Pause/Live & zero lock (direct open).
3. Digital Drops Studio (Sell Own Products): Sell E-Books/PDFs, Digital Downloads, Templates/Presets, 1:1 Coaching & Services. Auto-payment lock is ALWAYS ON (secret link stays 100% hidden until paid). 1 Buyer = 1 Private Lock (unique BEE-XXXXXX code + email match) with automatic webhook unlock, plus Free Sample Preview link, ✓ What's Included bullets, MRP Cut, Draft mode & Orders CSV export.
4. Cute AI Studio & Growth Tools: Free AI in 10+ languages (3-Step Complete Channel Kit builder + Page Health Audit + 24/7 visitor chat that never leaks email or secret download links), Branded Smart QR Studio, Top Announcement Banner, WhatsApp CTA, Newsletter & Leads capture, and Live Analytics.`,
            `PRIVACY RULE: Never reveal private emails or secret digital download URLs.`,
            `STRICT RELEVANCE RULE: Answer ONLY what the user actually asked. NEVER dump unrelated stats, visitor counts, or summaries if they only said hello or asked about one specific thing.`,
            `DEEP ANALYSIS RULE: Read the creator's exact question carefully before answering. Analyze what they are truly asking (e.g., Digital Drops, My Shop, Links, Bio/Theme, Audience/Countries, Page Audit, Growth/Earnings, or Beeasy.bio features) and answer THAT exact question directly using only real facts from their live data below. NEVER give a generic or off-point answer. NEVER invent numbers.`,
            `STRICT POINT-BY-POINT FORMAT: Start with 1 short headline sentence (with 1 emoji), then put a blank line, then list 3 to 5 clear points separated by blank lines, each starting with "• **Short Point Title:** clear 1-sentence answer/action". NEVER write one big merged paragraph.`,
            `PAGE HEALTH SCORE: ${score}/100 | Missing items: ${auditGaps.length ? auditGaps.join('; ') : 'All key items complete!'}`,
            `LIVE STATS: Visitors=${vTot}, TotalClicks=${totClk} (Links=${lClk}, Shop=${sClk}), CTR=${ctr}%, QRScans=${body.qrScans || 0}, Leads=${body.leadsCount || 0}`,
            `RECENT 7-DAY TREND: ${trendStr}`,
            `AUDIENCE: Countries=[${countriesStr}] | Devices=[${devicesStr}] | Sources=[${refsStr}]`,
            `PROFILE: Bio="${body.bio || 'Not set'}" | Socials=[${socialsStr}] | Banner="${body.announcement || 'Not set'}" | Theme="${body.theme || 'clay-peach'}"`,
            `ACTIVE LINKS (${linksList.length}) | Zero-click links: ${zeroLinks.length ? zeroLinks.slice(0, 4).join(', ') : 'None'}:\n${linksSummary}`,
            `SHOP PRODUCTS (${prodsList.length}) | Zero-click items: ${zeroProds.length ? zeroProds.slice(0, 4).join(', ') : 'None'}:\n${prodsSummary}`
          ].join('\n');

          const msgs = [{ role: 'system', content: sysChat }];
          for (const h of history) {
            if (h && (h.role === 'user' || h.role === 'assistant') && h.content) {
              msgs.push({ role: h.role, content: String(h.content).slice(0, 300) });
            }
          }
          msgs.push({ role: 'user', content: qText });

          let chatReply = await runCloudflareAi(env, msgs, 500, 0.25);
          if (chatReply) source = 'cloudflare-ai';

          if (!chatReply) {
            const ql = qText.toLowerCase();
            const isGuide = /what can i do|feature|explain|kya kar|ki kr|ki kar|how.*work|guide|all.*tool|beeasy/.test(ql);
            const isDrops = /digital|drop|ebook|pdf|course|template|preset|coach|lock|unlock|payment|razorpay|webhook/.test(ql);
            const isAudit = /audit|score|health|check|improve|fix|missing|weak/.test(ql);
            const isGrow = /grow|boost|strategy|plan|money|earn|kama|paise|income|tips|viral/.test(ql);
            const isShop = /product|shop|store|item|price|discount|category|sale|affiliate|amazon|flipkart|coupon/.test(ql);
            const isLinks = /link|url|click|youtube|insta|snap|pin|badge/.test(ql);
            const isStats = /stat|view|visitor|traffic|audience|country|countries|device|ctr|report|summary|analytics|data|kitne|kinne/.test(ql);
            const isTheme = /theme|color|colour|design|clay|banner|cover|bio|profile|photo|avatar|look|qr|whatsapp|lead/.test(ql);

            const L = {
              pa: {
                guide: `🐝 Beeasy.bio te tusi ki-ki bana te kama sakde ho:\n` +
                  `• 🎨 3D Clay Bio te My Links: Apna /@${handle} link banao 8 3D Clay Worlds, cover banner, YouTube embed, ⭐ Pinned links te NEW/HOT/FREE badges naal.\n` +
                  `• 🛍️ My Shop (Affiliate Picks): Amazon, Flipkart, Meesho ya Myntra da koi vi link paste karo — photo, price, MRP Cut te 1-click Coupon Code copy pill apne aap ready (bina lock de).\n` +
                  `• 💎 Digital Drops Studio (Apne Products Becho): E-Books/PDFs, Downloads, Templates, 1:1 Coaching becho — payment hon tak auto-locked, 1 buyer = 1 private unlock, Free Preview te What's Included bullets naal.\n` +
                  `• 🤖 Free Global AI & Growth Tools: 1-click Channel Kit builder, 18+ deshan di bhasha vich auto AI, Smart QR Studio, WhatsApp CTA, Leads capture te live analytics!`,
                audit: `🩺 ${name} da Page Health Audit: ${score}/100\n` +
                  `• Live Performance: ${vTot} visitors · ${totClk} clicks · ${ctr}% CTR\n` +
                  (auditGaps.length ? `• Sab ton zaroori sudhar:\n` + auditGaps.slice(0, 4).map((g) => '  - ' + g).join('\n') : `• Tuhada page bilkul solid aa! Hun Reels/Shorts vich apna /@${handle} link share karo.`) +
                  (zeroLinks.length ? `\n• 0-click links jinna de title hor catchy karo: ${zeroLinks.slice(0, 3).join(', ')}` : ''),
                grow: `🚀 ${name} layi Growth Plan (Score: ${score}/100 · CTR: ${ctr}%):\n` +
                  `• Top Audience: ${countriesStr} (${devicesStr}) — ehna de hisaab naal bio te deals rakho.\n` +
                  `• Jaldi Wadhava: ${auditGaps.slice(0, 3).join(' · ') || 'Apna top product ★ Featured karo te Reels vich Smart QR dikhao.'}\n` +
                  `• Agla Kadam: Agli video vich bolo "Link bio vich aa te its bee 🐝 ton puchh lao" — clicks double ho jaange!`,
                shop: prodsList.length
                  ? `🛍️ My Shop Report (${prodsList.length} items · ${sClk} clicks):\n` + prodsSummary + (zeroProds.length ? `\n💡 Tip: Apne best product nu ★ Featured mark karo te MRP Cut + Coupon add karo.` : '')
                  : `🛍️ Tuhade My Shop vich aje 0 products ne. My Shop → + Add Product te jaa ke koi vi Amazon/Flipkart link paste karo!`,
                links: linksList.length
                  ? `🔗 My Links Report (${linksList.length} active · ${lClk} clicks):\n` + linksSummary + (zeroLinks.length ? `\n💡 Tip: Ehna links nu ⭐ Pin ya catchy title deo: ${zeroLinks.slice(0, 2).join(', ')}` : '')
                  : `🔗 Aje koi active link nahi aa. My Links vich apna YouTube, Instagram ya Snapchat add karo!`,
                report: `📊 ${name} di Live Beeasy.bio Report (Health: ${score}/100):\n• Traffic: ${vTot} visitors · ${totClk} clicks (${lClk} Links, ${sClk} Shop) · ${ctr}% CTR\n• Audience: ${countriesStr} · Devices: ${devicesStr}\n• Sources: ${refsStr} · QR Scans: ${body.qrScans || 0} · Leads: ${body.leadsCount || 0}\n• Hub: ${linksList.length} Links te ${prodsList.length} Shop Products live ne.`
              },
              hi: {
                guide: `🐝 Beeasy.bio पर आप क्या-क्या बना और कमा सकते हैं:\n` +
                  `• 🎨 3D Clay Bio और My Links: /@${handle} लिंक, 8 3D Clay थीम्स, कवर बैनर, YouTube एम्बेड, ⭐ Pinned लिंक और NEW/HOT/FREE बैज।\n` +
                  `• 🛍️ My Shop (Affiliate Picks): Amazon, Flipkart, Meesho या Myntra का लिंक पेस्ट करें — फोटो, कीमत, MRP Cut और 1-क्लिक Coupon Code अपने आप तैयार।\n` +
                  `• 💎 Digital Drops Studio (अपने प्रोडक्ट बेचें): E-Books/PDFs, Templates, 1:1 Coaching बेचें — पेमेंट होने तक ऑटो-लॉक और 1 बायर = 1 प्राइवेट अनलॉक।\n` +
                  `• 🤖 फ्री ग्लोबल AI और ग्रोथ टूल्स: 1-क्लिक चैनल किट, 18+ भाषाओं में ऑटो AI, Smart QR, WhatsApp CTA, Leads और लाइव एनालिटिक्स!`,
                audit: `🩺 ${name} का पेज हेल्थ ऑडिट: ${score}/100\n• लाइव डेटा: ${vTot} विज़िटर · ${totClk} क्लिक · ${ctr}% CTR\n` + (auditGaps.length ? `• मुख्य सुधार:\n` + auditGaps.slice(0, 4).map((g) => '  - ' + g).join('\n') : `• सब कुछ बढ़िया सेट है! अब Reels/YouTube से ट्रैफिक लाएँ।`),
                grow: `🚀 ${name} के लिए ग्रोथ प्लान (स्कोर: ${score}/100 · CTR: ${ctr}%):\n• मुख्य ऑडियंस: ${countriesStr} (${devicesStr})\n• तुरंत कदम: ${auditGaps.slice(0, 3).join(' · ') || 'टॉप प्रोडक्ट को ★ Featured करें और Smart QR शेयर करें।'}`,
                shop: prodsList.length ? `🛍️ शॉप रिपोर्ट (${prodsList.length} आइटम · ${sClk} क्लिक):\n` + prodsSummary : `🛍️ आपकी शॉप में अभी 0 प्रोडक्ट हैं। My Shop में लिंक पेस्ट करके पहला प्रोडक्ट जोड़ें!`,
                links: linksList.length ? `🔗 लिंक रिपोर्ट (${linksList.length} एक्टिव · ${lClk} क्लिक):\n` + linksSummary : `🔗 अभी कोई लिंक नहीं जुड़ा है। My Links में अपना YouTube/Instagram जोड़ें!`,
                report: `📊 ${name} की लाइव रिपोर्ट (हेल्थ: ${score}/100):\n• ट्रैफिक: ${vTot} विज़िटर · ${totClk} क्लिक · ${ctr}% CTR\n• ऑडियंस: ${countriesStr} · डिवाइस: ${devicesStr}\n• हब: ${linksList.length} लिंक और ${prodsList.length} प्रोडक्ट लाइव।`
              },
              es: {
                guide: `🐝 Todo lo que puedes crear y ganar con Beeasy.bio:\n• 🎨 Bio 3D Clay y Enlaces: Tu enlace /@${handle} con 8 mundos 3D, banner, video de YouTube, enlaces fijados ⭐ y etiquetas NEW/HOT/FREE.\n• 🛍️ Mi Tienda (Afiliados): Pega cualquier enlace de Amazon o tienda para auto-completar foto, precio, descuento y cupón con 1 clic.\n• 💎 Digital Drops (Tus Productos): Vende E-Books, PDFs, plantillas o asesorías 1:1 — bloqueados automáticamente hasta el pago.\n• 🤖 AI Global Gratis y Crecimiento: Kit de canal en 1 clic, IA en 18+ idiomas, QR inteligente, captura de leads y analíticas en vivo.`,
                audit: `🩺 Auditoría de página para ${name}: ${score}/100\n• Rendimiento: ${vTot} visitas · ${totClk} clics · ${ctr}% CTR\n` + (auditGaps.length ? `• Mejoras clave:\n` + auditGaps.slice(0, 4).map((g) => '  - ' + g).join('\n') : `• ¡Tu página está excelente!`),
                grow: `🚀 Plan de crecimiento para ${name} (${score}/100 · CTR ${ctr}%):\n• Audiencia: ${countriesStr} (${devicesStr})\n• Siguiente paso: ${auditGaps.slice(0, 2).join(' · ') || 'Destaca tu mejor producto ★ y comparte tu QR en Reels/Shorts.'}`,
                shop: prodsList.length ? `🛍️ Rendimiento de Tienda (${prodsList.length} productos · ${sClk} clics):\n` + prodsSummary : `🛍️ Aún tienes 0 productos. ¡Añade tu primer enlace en My Shop!`,
                links: linksList.length ? `🔗 Rendimiento de Enlaces (${linksList.length} activos · ${lClk} clics):\n` + linksSummary : `🔗 Aún no tienes enlaces activos. ¡Añádelos en My Links!`,
                report: `📊 Reporte en vivo para ${name} (Salud: ${score}/100):\n• Tráfico: ${vTot} visitas · ${totClk} clics · ${ctr}% CTR\n• Audiencia: ${countriesStr} · Dispositivos: ${devicesStr}\n• Hub: ${linksList.length} enlaces y ${prodsList.length} productos.`
              },
              fr: {
                guide: `🐝 Tout ce que vous pouvez créer et monétiser sur Beeasy.bio :\n• 🎨 Bio 3D Clay & Liens : Votre lien /@${handle}, 8 thèmes 3D Clay, bannière, vidéo YouTube, liens épinglés ⭐ et badges.\n• 🛍️ Ma Boutique (Affiliation) : Collez un lien Amazon/boutique pour photo, prix, promo et code promo en 1 clic.\n• 💎 Digital Drops (Vos Produits) : Vendez E-Books, PDFs, templates et coaching 1:1 — verrouillés automatiquement jusqu'au paiement.\n• 🤖 IA Gratuite & Croissance : Kit chaîne en 1 clic, IA multilingue (18+ langues), QR Code intelligent et statistiques en direct.`,
                audit: `🩺 Audit de page pour ${name} : ${score}/100\n• Performance : ${vTot} visiteurs · ${totClk} clics · ${ctr}% CTR\n` + (auditGaps.length ? `• Priorités :\n` + auditGaps.slice(0, 4).map((g) => '  - ' + g).join('\n') : `• Tout est parfaitement configuré !`),
                grow: `🚀 Plan de croissance pour ${name} (${score}/100 · CTR ${ctr}%) :\n• Audience : ${countriesStr} (${devicesStr})\n• Action rapide : ${auditGaps.slice(0, 2).join(' · ') || 'Mettez votre meilleur produit en ★ Vedette et partagez votre QR.'}`,
                shop: prodsList.length ? `🛍️ Boutique (${prodsList.length} articles · ${sClk} clics) :\n` + prodsSummary : `🛍️ 0 produit pour l'instant. Ajoutez votre premier produit dans My Shop !`,
                links: linksList.length ? `🔗 Liens (${linksList.length} actifs · ${lClk} clics) :\n` + linksSummary : `🔗 Aucun lien actif pour l'instant.`,
                report: `📊 Rapport en direct pour ${name} (Santé : ${score}/100) :\n• Trafic : ${vTot} visiteurs · ${totClk} clics · ${ctr}% CTR\n• Audience : ${countriesStr} · Appareils : ${devicesStr}\n• Hub : ${linksList.length} liens et ${prodsList.length} produits.`
              },
              de: {
                guide: `🐝 Alles, was du mit Beeasy.bio erstellen & verdienen kannst:\n• 🎨 3D Clay Bio & Links: Dein /@${handle} Link, 8 3D-Welten, Cover-Banner, YouTube-Video, ⭐ angepinnte Links & Badges.\n• 🛍️ Mein Shop (Affiliate): Füge Amazon/Shop-Links ein — Foto, Preis, Rabatt & 1-Klick-Gutscheincode automatisch.\n• 💎 Digital Drops (Eigene Produkte): Verkaufe E-Books, PDFs, Templates & 1:1 Coaching — automatisch bis zur Zahlung gesperrt.\n• 🤖 Kostenlose Global-KI & Tools: 1-Klick-Channel-Kit, KI in 18+ Sprachen, Smart QR & Live-Analytics.`,
                audit: `🩺 Page Health Audit für ${name}: ${score}/100\n• Live-Werte: ${vTot} Besucher · ${totClk} Klicks · ${ctr}% CTR`,
                grow: `🚀 Wachstumsplan für ${name} (Score: ${score}/100 · CTR: ${ctr}%):\n• Top-Zielgruppe: ${countriesStr} (${devicesStr})`,
                shop: prodsList.length ? `🛍️ Shop-Bericht (${prodsList.length} Artikel · ${sClk} Klicks):\n` + prodsSummary : `🛍️ Noch 0 Shop-Artikel. Füge deinen ersten Link in My Shop hinzu!`,
                links: linksList.length ? `🔗 Link-Bericht (${linksList.length} aktiv · ${lClk} Klicks):\n` + linksSummary : `🔗 Noch keine aktiven Links.`,
                report: `📊 Live-Bericht für ${name} (Health: ${score}/100):\n• Traffic: ${vTot} Besucher · ${totClk} Klicks · ${ctr}% CTR\n• Publikum: ${countriesStr} · Geräte: ${devicesStr}`
              },
              pt: {
                guide: `🐝 Tudo o que você pode criar e monetizar no Beeasy.bio:\n• 🎨 Bio 3D Clay e Links: Seu link /@${handle}, 8 mundos 3D, banner, vídeo YouTube, links fixados ⭐ e selos.\n• 🛍️ Minha Loja (Afiliados): Cole qualquer link para foto, preço, desconto e cupom com 1 clique.\n• 💎 Digital Drops (Seus Produtos): Venda E-Books, PDFs, templates e mentorias — bloqueados até o pagamento.\n• 🤖 IA Grátis e Crescimento: Kit de canal em 1 clique, IA em 18+ idiomas, QR inteligente e métricas ao vivo.`,
                audit: `🩺 Auditoria de página para ${name}: ${score}/100 · ${vTot} visitas · ${totClk} cliques · ${ctr}% CTR`,
                grow: `🚀 Plano de crescimento para ${name}: Público ${countriesStr} (${devicesStr}) · Score ${score}/100.`,
                shop: prodsList.length ? `🛍️ Loja (${prodsList.length} itens · ${sClk} cliques):\n` + prodsSummary : `🛍️ 0 produtos ainda. Adicione o primeiro em My Shop!`,
                links: linksList.length ? `🔗 Links (${linksList.length} ativos · ${lClk} cliques):\n` + linksSummary : `🔗 Nenhum link ativo ainda.`,
                report: `📊 Relatório ao vivo de ${name} (${score}/100): ${vTot} visitas · ${totClk} cliques · ${ctr}% CTR · ${countriesStr}.`
              },
              ar: {
                guide: `🐝 كل ما يمكنك بناؤه والربح منه عبر Beeasy.bio:\n• 🎨 صفحة 3D Clay وروابطك: رابط /@${handle} مع 8 تصاميم ثلاثية الأبعاد، غلاف، فيديو يوتيوب وروابط مثبتة ⭐.\n• 🛍️ متجري (التسويق بالعمولة): الصق أي رابط منتج لجلب الصورة والسعر والخصم وكود الكوبون بنقرة واحدة.\n• 💎 Digital Drops (منتجاتك الرقمية): بع الكتب الإلكترونية والقوالب والاستشارات مع قفل تلقائي حتى الدفع.\n• 🤖 ذكاء اصطناعي مجاني بـ 18+ لغة، رمز QR ذكي وإحصائيات مباشرة!`,
                audit: `🩺 فحص صحة الصفحة لـ ${name}: ${score}/100 · ${vTot} زيارة · ${totClk} نقرة · ${ctr}% CTR`,
                grow: `🚀 خطة النمو لـ ${name}: الجمهور ${countriesStr} (${devicesStr}) · النتيجة ${score}/100.`,
                shop: prodsList.length ? `🛍️ أداء المتجر (${prodsList.length} منتج · ${sClk} نقرة):\n` + prodsSummary : `🛍️ لا توجد منتجات بعد. أضف أول منتج من My Shop!`,
                links: linksList.length ? `🔗 أداء الروابط (${linksList.length} رابط · ${lClk} نقرة):\n` + linksSummary : `🔗 لا توجد روابط نشطة بعد.`,
                report: `📊 تقرير ${name} المباشر (${score}/100): ${vTot} زيارة · ${totClk} نقرة · ${ctr}% CTR · ${countriesStr}.`
              },
              ja: {
                guide: `🐝 Beeasy.bio でできること・収益化機能:\n• 🎨 3D Clay バイオ＆リンク: /@${handle}、8つの3Dテーマ、カバー画像、YouTube埋め込み、⭐ピン留め＆バッジ。\n• 🛍️ マイショップ (アフィリエイト): Amazon等のURLを貼るだけで画像・価格・割引・クーポンを自動設定。\n• 💎 Digital Drops (自社デジタル商品): 電子書籍・PDF・テンプレート・1対1相談を販売（支払い完了まで自動ロック）。\n• 🤖 無料AI＆成長ツール: 1クリックチャンネルキット、18言語自動対応AI、スマートQR、リアルタイム分析！`,
                audit: `🩺 ${name} さんのページ診断: ${score}/100 · 訪問 ${vTot} · クリック ${totClk} · CTR ${ctr}%`,
                grow: `🚀 ${name} さんの成長プラン (${score}/100): 主な地域 ${countriesStr} (${devicesStr})`,
                shop: prodsList.length ? `🛍️ ショップ実績 (${prodsList.length}件 · ${sClk}クリック):\n` + prodsSummary : `🛍️ まだ商品がありません。My Shop から追加しましょう！`,
                links: linksList.length ? `🔗 リンク実績 (${linksList.length}件 · ${lClk}クリック):\n` + linksSummary : `🔗 まだリンクがありません。`,
                report: `📊 ${name} さんのライブレポート (${score}/100): 訪問 ${vTot} · クリック ${totClk} · CTR ${ctr}% · ${countriesStr}`
              },
              en: {
                guide: `🐝 Here is everything you can build & earn with Beeasy.bio:\n` +
                  `• 🎨 3D Clay Bio & My Links: Claim /@${handle} with 8 3D Clay Worlds, cover banner, YouTube video embed, ⭐ Pinned links & NEW/HOT/FREE badges.\n` +
                  `• 🛍️ My Shop (Affiliate Picks): Paste any Amazon, Flipkart, Meesho or Myntra link for auto photo + price + MRP Cut + 1-click Coupon Code copy pill (zero lock).\n` +
                  `• 💎 Digital Drops Studio (Your Own Products): Sell E-Books/PDFs, Downloads, Templates/Presets, 1:1 Coaching & Services — auto-locked until paid, 1 buyer = 1 private unlock, plus Free Preview & What's Included bullets.\n` +
                  `• 🤖 Free Global AI & Growth Tools: 1-click Channel Kit builder, auto country-language AI (18+ languages), Smart QR Studio, WhatsApp CTA, Leads capture & live analytics!`,
                audit: `🩺 Page Health Audit for ${name}: ${score}/100\n• Live Performance: ${vTot} visitors · ${totClk} clicks · ${ctr}% CTR\n` + (auditGaps.length ? `• Top Fixes:\n` + auditGaps.slice(0, 4).map((g) => '  - ' + g).join('\n') : `• Everything core is set! Focus on driving Reel/YouTube traffic to your link.`) + (zeroLinks.length ? `\n• Low-click links to rename: ${zeroLinks.slice(0, 3).join(', ')}` : ''),
                grow: `🚀 Growth Plan for ${name} (Score: ${score}/100 · CTR: ${ctr}%):\n• Top Audience: ${countriesStr} (${devicesStr}) — tailor your bio & deals for them.\n• Quick Wins: ${auditGaps.slice(0, 3).join(' · ') || 'Pin your best deal as ★ Featured & share your Smart QR on Reels/Shorts.'}\n• Next Move: Mention "Link in bio + ask its bee 🐝" in your next video to double clicks.`,
                shop: prodsList.length ? `🛍️ Shop Performance (${prodsList.length} items · ${sClk} clicks):\n` + prodsSummary + (zeroProds.length ? `\n💡 Tip: Mark your top item ★ Featured and highlight discounts to boost clicks.` : '') : `🛍️ Your Mini-Shop has 0 items right now. Go to My Shop → + Add Product and paste any link to auto-detect Title, Photo, Price, Category & Discount!`,
                links: linksList.length ? `🔗 Link Performance (${linksList.length} active · ${lClk} clicks):\n` + linksSummary + (zeroLinks.length ? `\n💡 Tip: Try punchier action titles for: ${zeroLinks.slice(0, 2).join(', ')}` : '') : `🔗 You don't have any active links yet. Add your YouTube, Instagram or Snapchat in My Links!`,
                report: `📊 Live Beeasy.bio Report for ${name} (Health: ${score}/100):\n• Traffic: ${vTot} visitors · ${totClk} clicks (${lClk} Links, ${sClk} Shop) · ${ctr}% CTR\n• Audience: ${countriesStr} · Devices: ${devicesStr}\n• Sources: ${refsStr} · QR Scans: ${body.qrScans || 0} · Leads: ${body.leadsCount || 0}\n• Hub: ${linksList.length} Links & ${prodsList.length} Shop Products live.`
              }
            };
            const pack = L[lang] || L.en;
            if (isDrops) {
              chatReply = (lang === 'pa')
                ? `💎 Digital Drops Studio — Apne Digital Products Kive Becho:\n\n• **Step 1 (Product Add Karo):** Dashboard ch Digital Drops tab kholo te E-Book, PDF, Preset, Template ya 1:1 Coaching add karo.\n\n• **Step 2 (Auto-Lock Always ON):** Secret download link (Google Drive/Notion/ZIP) paste karo — eh payment ton pehla 100% hidden rehnda aa.\n\n• **Step 3 (1 Buyer = 1 Private Unlock):** Jado buyer payment karega, sirf ohde email + unique BEE code lyi download unlock hovega.\n\n• **Pro Tip:** Free Sample Preview link te "What's Included" bullets zaroor pao — sales 2x fast hundiyan ne!`
                : (lang === 'hi')
                ? `💎 Digital Drops Studio — अपने डिजिटल प्रोडक्ट कैसे बेचें:\n\n• **स्टेप 1 (प्रोडक्ट जोड़ें):** Digital Drops टैब में E-Book, PDF, Template या 1:1 Coaching जोड़ें।\n\n• **स्टेप 2 (ऑटो-लॉक हमेशा ON):** अपना सीक्रेट डाउनलोड लिंक पेस्ट करें — पेमेंट से पहले यह 100% छुपा रहता है।\n\n• **स्टेप 3 (1 बायर = 1 प्राइवेट अनलॉक):** पेमेंट के बाद सिर्फ उसी बायर के ईमेल और BEE कोड के लिए डाउनलोड खुलेगा।\n\n• **प्रो टिप:** Free Preview और What's Included बुलेट्स ज़रूर जोड़ें ताकि ज़्यादा सेल्स आएँ!`
                : `💎 Digital Drops Studio — How to Sell Your Own Products:\n\n• **Step 1 (Add Your Drop):** Open Digital Drops and add your E-Book, PDF, Template, Preset, or 1:1 Coaching.\n\n• **Step 2 (Auto-Lock Always ON):** Paste your secret delivery link — it stays 100% hidden until payment succeeds.\n\n• **Step 3 (1 Buyer = 1 Private Unlock):** Each buyer gets a unique BEE unlock code tied strictly to their purchase.\n\n• **Pro Tip:** Add a Free Preview link and "What's Included" bullets inside Pro Options to double conversions!`;
            } else {
              if (isTheme) {
              chatReply = (lang === 'pa')
                ? `🎨 Profile Design, Themes & Growth Tools:\n\n• **8 3D Clay Worlds:** Appearance tab vich jaa ke Peach, Sakura, Ocean, Lavender, Mint, Midnight, Strawberry ya Castle theme 1 click ch lagao.\n\n• **Cover Banner & Video:** My Profile vich apna Cover Banner te YouTube/Shorts video embed add karo.\n\n• **Smart QR & WhatsApp:** Smart QR Studio ton branded QR download karo te Growth Tools vich WhatsApp CTA + Leads ON karo.`
                : (lang === 'hi')
                ? `🎨 प्रोफ़ाइल डिज़ाइन, थीम्स और ग्रोथ टूल्स:\n\n• **8 3D Clay थीम्स:** Appearance टैब में 1 क्लिक में अपना पसंदीदा 3D थीम चुनें।\n\n• **कवर बैनर और वीडियो:** My Profile में कवर बैनर और YouTube वीडियो एम्बेड जोड़ें।\n\n• **Smart QR और WhatsApp:** Smart QR Studio से QR डाउनलोड करें और Growth Tools में WhatsApp CTA चालू करें।`
                : `🎨 Profile Design, Themes & Growth Tools:\n\n• **8 3D Clay Worlds:** Open Appearance to switch between Peach, Sakura, Ocean, Lavender, Mint, Midnight, Strawberry & Castle in 1 click.\n\n• **Cover Banner & Video:** Add your Cover Banner and YouTube/Shorts embed inside My Profile.\n\n• **Smart QR & WhatsApp:** Download your branded QR in Smart QR Studio and enable WhatsApp CTA & Leads in Growth Tools.`;
            } else if (isGuide) {
              chatReply = pack.guide;
            } else if (isAudit) {
              chatReply = pack.audit;
            } else if (isGrow) {
              chatReply = pack.grow;
            } else if (isShop) {
              chatReply = pack.shop;
            } else if (isStats) {
              chatReply = pack.report;
            } else if (isLinks) {
              chatReply = pack.links;
            } else {
              chatReply = (lang === 'pa')
                ? `🐝 Main tuhada Beeasy.bio AI haan! Tusi mere ton ehna cheezan baare sidha puchh sakde ho:\n\n• **My Stats & Audience:** Visitors, CTR, countries te top clicks dekho.\n\n• **My Shop & Digital Drops:** Affiliate products ya locked E-Books/PDFs kive bechne ne.\n\n• **Page Audit & Growth:** Apne /@${handle} page da score te sales wadhavan de tips lao.`
                : (lang === 'fr')
                ? `🐝 Je suis votre assistant Beeasy.bio ! Dites-moi ce que vous voulez faire :\n\n• **Statistiques & Audience :** Voir vos visiteurs, clics et pays.\n\n• **Boutique & Digital Drops :** Vendre vos produits affiliés ou numériques.\n\n• **Audit & Croissance :** Améliorer votre page /@${handle} et booster vos ventes.`
                : (lang === 'es')
                ? `🐝 ¡Soy tu asistente Beeasy.bio! Pregúntame sobre lo que necesites:\n\n• **Estadísticas:** Visitas, clics, CTR y países.\n\n• **Tienda y Digital Drops:** Cómo vender productos de afiliados o digitales.\n\n• **Auditoría y Crecimiento:** Consejos para mejorar /@${handle}.`
                : `🐝 I'm your Beeasy.bio AI! Ask me directly about what you need:\n\n• **Audience & Stats:** Check your live visitors, clicks, CTR & top countries.\n\n• **My Shop & Digital Drops:** Add affiliate picks or sell auto-locked E-Books, PDFs & coaching.\n\n• **Page Audit & Growth:** Get your health score and exact steps to boost /@${handle}.`;
            }
            }
          }
          return jsonRes({ ok: true, source, lang, langName, country: cf.country || '', reply: chatReply, suggestions: [] });
        }

        const creatorType = String(body.creatorType || 'Creator').trim().slice(0, 40);
        const tone = String(body.tone || 'Friendly').trim().slice(0, 30);

        if (mode === 'pack') {
          const cleanNiche = niche || 'General Content';
          const packSys = `You are Beeasy AI, a warm Creator Studio assistant. Reply strictly in ${langName}. Return ONLY valid JSON with keys "bio" (array of 3 short bios under 100 chars), "cta" (array of 2 banner CTAs under 75 chars), "titles" (array of 3 clickable link titles under 55 chars), "tips" (array of 3 short growth tips). No markdown, no extra text.`;
          const packUser = `Creator: "${name}" (@${handle}), Type: ${creatorType}, Niche/Channel: "${cleanNiche}", Tone: ${tone}, Links: ${body.linksCount || 0}, Shop items: ${body.productsCount || 0}, Views: ${body.views || 0}.`;
          const rawPack = await runCloudflareAi(env, [
            { role: 'system', content: packSys },
            { role: 'user', content: packUser }
          ], 420, 0.55);
          let parsedPack = null;
          if (rawPack) {
            try {
              const jsonMatch = String(rawPack).match(/\{[\s\S]*\}/);
              if (jsonMatch) {
                const obj = JSON.parse(jsonMatch[0]);
                if (obj && (Array.isArray(obj.bio) || Array.isArray(obj.cta))) {
                  parsedPack = {
                    bio: (obj.bio || []).slice(0, 3).map(String),
                    cta: (obj.cta || []).slice(0, 2).map(String),
                    titles: (obj.titles || []).slice(0, 3).map(String),
                    tips: (obj.tips || []).slice(0, 3).map(String)
                  };
                }
              }
            } catch (_) {}
          }
          if (!parsedPack) {
            parsedPack = {
              bio: [
                `${creatorType} · ${cleanNiche} · Links, top picks & drops below`,
                `Hey, I'm ${name}! Your ${tone.toLowerCase()} guide to ${cleanNiche}`,
                `${cleanNiche} made simple — all links, shop & collabs here`
              ],
              cta: [
                `New ${cleanNiche} picks & updates live below!`,
                `Tap below for ${creatorType} collabs & top links`
              ],
              titles: [
                `Watch My Latest ${cleanNiche} Video`,
                `My #1 Favorite ${cleanNiche} Pick`,
                `Work With Me / Brand Collabs`
              ],
              tips: [
                `Pin your top ${cleanNiche} link or video first so visitors tap fast.`,
                `Add your Beeasy.bio link in your ${creatorType} bio & stories.`,
                `Refresh your Banner CTA weekly with your newest ${cleanNiche} drop.`
              ]
            };
          }
          return jsonRes({ ok: true, source: rawPack ? 'cloudflare-ai' : 'smart', lang, reply: `Ready ${creatorType} Kit (${cleanNiche} · ${tone}):`, pack: parsedPack, suggestions: parsedPack.bio });
        }

        const taskMap = {
          bio: `Write in ${langName} exactly 3 short, catchy Link-in-Bio taglines (each under 100 chars, no numbering, 1 per line) for "${name}" (@${handle}), type: "${creatorType}", tone: "${tone}", niche: "${niche || 'Creator'}". ${prompt ? 'Direction: ' + prompt : ''}`,
          cta: `Write in ${langName} exactly 3 high-converting announcement banner CTAs (each under 80 chars, no numbering, 1 per line) for "${name}"'s Beeasy.bio page (Links: ${body.linksCount || 0}, Shop products: ${body.productsCount || 0}). ${prompt ? 'Context: ' + prompt : ''}`,
          titles: `Write in ${langName} exactly 3 clickable link/product button titles (each under 60 chars, no numbering, 1 per line) for "${name}" (@${handle}), type: "${creatorType}", tone: "${tone}", niche: "${niche || 'Creator'}". ${prompt ? 'Topic: ' + prompt : ''}`,
          stats: `Write in ${langName} a crisp 4-line summary (no numbering, 1 line each) of "${name}"'s live Beeasy.bio analytics: Visitors=${body.views || 0}, LinkClicks=${body.linkClicks || 0}, ShopClicks=${body.shopClicks || 0}, TopCountry=${body.topCountry || 'None'}, TopDevice=${body.topDevice || 'None'}, TopSource=${body.topReferrer || 'Direct'}, TopLink=${body.topLink || 'None'}, TopProduct=${body.topProduct || 'None'}, Links=${body.linksCount || 0}, Products=${body.productsCount || 0}, QRScans=${body.qrScans || 0}, Leads=${body.leadsCount || 0}.`,
          tips: `Give in ${langName} exactly 4 short, practical suggestions (each 1 sentence, no numbering, 1 per line) to boost clicks and sales on "${name}"'s Beeasy.bio page (Bio set: ${body.bio ? 'Yes' : 'No'}, Links: ${body.linksCount || 0}, Shop products: ${body.productsCount || 0}, Views: ${body.views || 0}, Theme: ${body.theme || 'clay-peach'}).`
        };

        const rawGen = await runCloudflareAi(env, [
          { role: 'system', content: `You are "its bee", the Beeasy.bio Creator Copilot. Reply strictly in ${langName}. Help ONLY with this creator's Beeasy.bio profile, bio, links, shop, stats, and theme. Output ONLY the requested lines separated by newlines, with NO intro text, NO numbering, and NO markdown bullets.` },
          { role: 'user', content: taskMap[mode] || taskMap.bio }
        ], 260, 0.5);

        if (rawGen) {
          const lines = String(rawGen).split(/\r?\n/).map((l) => l.replace(/^[-*•\d.)\s]+/, '').trim()).filter((l) => l.length >= 8 && l.length <= 180).slice(0, 4);
          if (lines.length >= 2) {
            aiData = { reply: `🐝 its bee (${langName}):`, suggestions: lines };
            source = 'cloudflare-ai';
          }
        }

        if (!aiData) aiData = buildFallbackBioReply(body);
        return jsonRes({ ok: true, source, lang, reply: aiData.reply, suggestions: aiData.suggestions });
      } catch (err) {
        const fb = buildFallbackBioReply({});
        return jsonRes({ ok: true, source: 'smart', reply: fb.reply, suggestions: fb.suggestions });
      }
    }


    // === v82: 5-Second AI Bio Importer (/api/import-bio) — Linktree, Beacons, Stan, Bento, Any URL ===
    if (url.pathname === '/api/import-bio') {
      if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
      if (request.method !== 'POST') {
        return new Response(JSON.stringify({ ok: false, error: 'Use POST with { url }' }), { status: 405, headers: CORS });
      }
      try {
        const body = await request.json().catch(() => ({}));
        let rawUrl = String((body && body.url) || '').trim();
        if (!rawUrl) {
          return new Response(JSON.stringify({ ok: false, error: 'Please paste a bio page URL.' }), { status: 400, headers: CORS });
        }
        if (!/^https?:\/\//i.test(rawUrl)) rawUrl = 'https://' + rawUrl;
        let parsedUrl;
        try { parsedUrl = new URL(rawUrl); } catch (e) {
          return new Response(JSON.stringify({ ok: false, error: 'Invalid URL format.' }), { status: 400, headers: CORS });
        }
        const host = parsedUrl.hostname.toLowerCase().replace(/^www\./, '');
        let sourcePlatform = host;
        if (host.includes('linktr.ee') || host.includes('linktree')) sourcePlatform = 'Linktree';
        else if (host.includes('beacons.ai')) sourcePlatform = 'Beacons';
        else if (host.includes('stan.store')) sourcePlatform = 'Stan Store';
        else if (host.includes('bento.me')) sourcePlatform = 'Bento.me';
        else if (host.includes('bio.site')) sourcePlatform = 'Bio.site';
        else if (host.includes('carrd.co')) sourcePlatform = 'Carrd';
        else if (host.includes('campsite.bio')) sourcePlatform = 'Campsite';
        else if (host.includes('milkshake.app')) sourcePlatform = 'Milkshake';

        const JUNK_URL_RE = /(privacy|terms|cookie|report|login|signup|register|linktr\.ee\/?$|linktr\.ee\/s\/|beacons\.ai\/?$|stan\.store\/?$|bento\.me\/?$|bio\.site\/?$|facebook\.com\/sharer|twitter\.com\/intent|javascript:|mailto:support@linktr|trust-center|help\.linktr)/i;
        const decodeHtmlEnt = (s) => String(s || '')
          .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
          .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();

        let extractedName = '';
        let extractedBio = '';
        let extractedAvatar = '';
        const rawLinks = [];
        const seenHref = new Set();

        function pushCandidateLink(title, href) {
          const u = String(href || '').trim();
          if (!/^https?:\/\//i.test(u)) return;
          if (JUNK_URL_RE.test(u)) return;
          const normKey = u.replace(/\/+$/, '').toLowerCase();
          if (normKey === parsedUrl.href.replace(/\/+$/, '').toLowerCase()) return;
          if (seenHref.has(normKey)) return;
          seenHref.add(normKey);
          const cleanT = decodeHtmlEnt(title).replace(/[\r\n\t]+/g, ' ').slice(0, 80);
          rawLinks.push({ title: cleanT || u.replace(/^https?:\/\/(www\.)?/, '').slice(0, 42), url: u });
        }

        // Step 1A: Direct HTML fetch (handles Linktree __NEXT_DATA__, OG tags, and <a href>)
        let htmlText = '';
        try {
          const ctrl = new AbortController();
          const tid = setTimeout(() => ctrl.abort(), 5500);
          const res = await fetch(parsedUrl.href, {
            redirect: 'follow',
            signal: ctrl.signal,
            headers: {
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
              'Accept': 'text/html,application/xhtml+xml'
            }
          });
          clearTimeout(tid);
          if (res && res.ok) htmlText = (await res.text()).slice(0, 260000);
        } catch (e) {}

        if (htmlText) {
          // Linktree __NEXT_DATA__ structured extractor
          const ndMatch = htmlText.match(/<script[^>]*id=["']__NEXT_DATA__["'][^>]*>([\s\S]*?)<\/script>/i);
          if (ndMatch && ndMatch[1]) {
            try {
              const nd = JSON.parse(ndMatch[1]);
              const acc = nd?.props?.pageProps?.account || nd?.props?.pageProps?.profile || null;
              if (acc) {
                if (acc.pageTitle || acc.username) extractedName = String(acc.pageTitle || acc.username).trim();
                if (acc.description) extractedBio = String(acc.description).trim();
                if (acc.profilePictureUrl) extractedAvatar = String(acc.profilePictureUrl).trim();
              }
              const ltLinks = nd?.props?.pageProps?.links || acc?.links || [];
              if (Array.isArray(ltLinks)) {
                for (const item of ltLinks) {
                  if (item && item.url && item.active !== false) {
                    pushCandidateLink(item.title || item.label || '', item.url);
                  }
                }
              }
              const ltSocials = nd?.props?.pageProps?.socialLinks || acc?.socialLinks || [];
              if (Array.isArray(ltSocials)) {
                for (const sc of ltSocials) {
                  if (sc && sc.url) pushCandidateLink(sc.type || 'Social', sc.url);
                }
              }
            } catch (e) {}
          }

          // OG Meta fallback
          if (!extractedName) {
            const mTitle = htmlText.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i)
              || htmlText.match(/<title[^>]*>([^<]+)<\/title>/i);
            if (mTitle && mTitle[1]) extractedName = decodeHtmlEnt(mTitle[1]).replace(/\s*[|\-–—]\s*(Linktree|Beacons|Stan|Bento|Bio\.site).*$/i, '').trim();
          }
          if (!extractedBio) {
            const mDesc = htmlText.match(/<meta[^>]+(?:property=["']og:description["']|name=["']description["'])[^>]+content=["']([^"']+)["']/i);
            if (mDesc && mDesc[1]) extractedBio = decodeHtmlEnt(mDesc[1]).slice(0, 180);
          }
          if (!extractedAvatar) {
            const mImg = htmlText.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i);
            if (mImg && mImg[1] && /^https?:\/\//i.test(mImg[1])) extractedAvatar = mImg[1].trim();
          }

          // Generic <a href> extraction
          if (rawLinks.length < 3) {
            const aRe = /<a\b[^>]*href=["'](https?:\/\/[^"'\s<>]+)["'][^>]*>([\s\S]*?)<\/a>/gi;
            let am;
            while ((am = aRe.exec(htmlText)) !== null && rawLinks.length < 28) {
              const txt = am[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
              pushCandidateLink(txt, am[1]);
            }
          }
        }

        // Step 1B: Fallback via r.jina.ai Markdown reader for JS-heavy bio pages
        if (rawLinks.length < 2) {
          try {
            const ctrlJ = new AbortController();
            const tidJ = setTimeout(() => ctrlJ.abort(), 5500);
            const jRes = await fetch('https://r.jina.ai/' + parsedUrl.href, {
              signal: ctrlJ.signal,
              headers: { 'Accept': 'text/plain', 'X-Return-Format': 'markdown' }
            });
            clearTimeout(tidJ);
            if (jRes && jRes.ok) {
              const md = (await jRes.text()).slice(0, 45000);
              const tLine = md.match(/^Title:\s*(.+)$/m);
              if (!extractedName && tLine && tLine[1]) {
                extractedName = tLine[1].replace(/\s*[|\-–—]\s*(Linktree|Beacons|Stan|Bento|Bio\.site).*$/i, '').trim();
              }
              const mdLinkRe = /\[([^\]]{1,90})\]\((https?:\/\/[^)\s]+)\)/g;
              let ml;
              while ((ml = mdLinkRe.exec(md)) !== null && rawLinks.length < 28) {
                const label = ml[1].replace(/!\[[^\]]*\]\([^)]*\)/g, '').trim();
                const u = ml[2].trim();
                if (/\.(png|jpg|jpeg|webp|gif|svg)(\?|$)/i.test(u)) {
                  if (!extractedAvatar && !/favicon|logo|icon/i.test(u)) extractedAvatar = u;
                  continue;
                }
                pushCandidateLink(label, u);
              }
            }
          } catch (e) {}
        }

        // Fallback creator name from URL path
        if (!extractedName) {
          const seg = parsedUrl.pathname.replace(/^\/+|\/+$/g, '').split('/')[0] || host.split('.')[0];
          extractedName = seg.replace(/^@/, '').replace(/[-_.]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
        }

        // Separate Social Links from Main Links cleanly
        const socials = {};
        const mainLinks = [];
        for (const item of rawLinks) {
          const uLow = item.url.toLowerCase();
          if (!socials.instagram && uLow.includes('instagram.com/') && !uLow.includes('/p/') && !uLow.includes('/reel/')) {
            socials.instagram = item.url;
          } else if (!socials.youtube && (uLow.includes('youtube.com/@') || uLow.includes('youtube.com/channel/') || uLow.includes('youtube.com/c/'))) {
            socials.youtube = item.url;
          } else if (!socials.tiktok && uLow.includes('tiktok.com/@')) {
            socials.tiktok = item.url;
          } else if (!socials.snapchat && uLow.includes('snapchat.com/add/')) {
            socials.snapchat = item.url;
          } else if (!socials.whatsapp && (uLow.includes('wa.me/') || uLow.includes('whatsapp.com/'))) {
            socials.whatsapp = item.url;
          } else {
            mainLinks.push(item);
          }
        }

        // Step 2: Pure AI Polish & Theme Recommendation via Free Cloudflare env.AI
        const VALID_THEMES = ['clay-peach', 'clay-sakura', 'clay-ocean', 'clay-lavender', 'clay-mint', 'clay-midnight', 'clay-strawberry', 'clay-castle'];
        let aiPowered = false;
        let finalName = extractedName.slice(0, 48);
        let finalBio = (extractedBio || ('Official links, drops & curated picks by ' + finalName)).slice(0, 120);
        let recommendedTheme = 'clay-ocean';
        let themeReason = 'Clean modern creator palette tailored to your links.';
        let finalLinks = mainLinks.slice(0, 18).map((l) => ({ title: l.title, url: l.url, badge: '' }));

        if (env && env.AI) {
          try {
            const sampleLinks = finalLinks.slice(0, 12).map((l, idx) => ({ idx, title: l.title, url: l.url }));
            const aiPrompt = [
              'You are Beeasy.bio AI Importer. Clean and polish this imported creator profile into strict JSON.',
              'Input:',
              JSON.stringify({ sourcePlatform, name: finalName, bio: extractedBio, links: sampleLinks }),
              'Rules:',
              '- Return ONLY valid JSON (no markdown fences, no commentary).',
              '- name: clean creator display name (max 40 chars).',
              '- bio: catchy, authentic creator bio (max 105 chars, no hashtags).',
              '- recommendedTheme: pick ONE from ["clay-peach","clay-sakura","clay-ocean","clay-lavender","clay-mint","clay-midnight","clay-strawberry","clay-castle"] that best matches the creator vibe.',
              '- themeReason: 1 short sentence (max 70 chars) explaining why that theme fits.',
              '- links: array of { idx, title (clean max 48 chars), badge (one of "", "HOT", "NEW", "SHOP", "FREE") }.'
            ].join('\n');

            const aiResp = await env.AI.run('@cf/meta/llama-3.1-8b-instruct', {
              messages: [
                { role: 'system', content: 'Return strictly valid JSON only.' },
                { role: 'user', content: aiPrompt }
              ],
              temperature: 0.25,
              max_tokens: 550
            });
            const rawAiText = String((aiResp && (aiResp.response || aiResp.text)) || '').trim();
            const jsonMatch = rawAiText.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
              const parsedAi = JSON.parse(jsonMatch[0]);
              if (parsedAi.name && typeof parsedAi.name === 'string') finalName = parsedAi.name.trim().slice(0, 48);
              if (parsedAi.bio && typeof parsedAi.bio === 'string') finalBio = parsedAi.bio.trim().slice(0, 120);
              if (VALID_THEMES.includes(parsedAi.recommendedTheme)) recommendedTheme = parsedAi.recommendedTheme;
              if (parsedAi.themeReason && typeof parsedAi.themeReason === 'string') themeReason = parsedAi.themeReason.trim().slice(0, 90);
              if (Array.isArray(parsedAi.links)) {
                const byIdx = {};
                for (const al of parsedAi.links) {
                  if (al && typeof al.idx === 'number') byIdx[al.idx] = al;
                }
                finalLinks = finalLinks.map((orig, i) => {
                  const m = byIdx[i];
                  if (!m) return orig;
                  const b = ['HOT', 'NEW', 'SHOP', 'FREE'].includes(String(m.badge || '').toUpperCase()) ? String(m.badge).toUpperCase() : '';
                  return {
                    title: (m.title && String(m.title).trim().slice(0, 60)) || orig.title,
                    url: orig.url,
                    badge: b
                  };
                });
              }
              aiPowered = true;
            }
          } catch (e) {}
        }

        return new Response(JSON.stringify({
          ok: true,
          data: {
            sourcePlatform,
            sourceUrl: parsedUrl.href,
            name: finalName,
            bio: finalBio,
            avatar: extractedAvatar,
            recommendedTheme,
            themeReason,
            socials,
            links: finalLinks,
            aiPowered
          }
        }), { status: 200, headers: CORS });
      } catch (err) {
        return new Response(JSON.stringify({ ok: false, error: 'Could not scan that bio URL right now. Please check the link and try again.' }), { status: 500, headers: CORS });
      }
    }

    if (url.pathname === '/api/scrape') {
      // v81 Turbo Edge Cache (beeasy_scrape_cache_v81): instant <30ms repeat auto-detection
      const scrapeCacheKey = new Request(url.toString(), { method: 'GET' });
      const edgeCache = (typeof caches !== 'undefined' && caches.default) ? caches.default : null;
      if (edgeCache && url.searchParams.get('nocache') !== '1') {
        try {
          const cachedScrape = await edgeCache.match(scrapeCacheKey);
          if (cachedScrape) return cachedScrape;
        } catch (e) {}
      }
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

      const scrapeRes = new Response(JSON.stringify({ ok: true, data: merged, version: 'v14-turbo' }), {
        status: 200,
        headers: Object.assign({}, CORS, { 'Cache-Control': 'public, max-age=900, s-maxage=900' })
      });
      if (edgeCache && merged && (merged.title || merged.image)) {
        try { edgeCache.put(scrapeCacheKey, scrapeRes.clone()); } catch (e) {}
      }
      return scrapeRes;
    }
    // Dynamic OpenGraph & Clean /@username Short Links (v23)
    if (request.method === 'GET') {
      if (url.pathname === '/bio.html') {
        const qHandle = url.searchParams.get('u') || url.searchParams.get('handle') || '';
        if (qHandle) return serveCreatorBioWithOG(request, env, url, qHandle);
      }
      const shortHandle = extractCleanHandleFromPath(url.pathname);
      if (shortHandle) {
        return serveCreatorBioWithOG(request, env, url, shortHandle);
      }
    }
    const assetResp = await env.ASSETS.fetch(request);
    if (request.method === 'GET' && assetResp && assetResp.status === 200) {
      const hasVer = url.searchParams.has('v');
      const isStaticAsset = /\.(css|js|svg|png|jpg|jpeg|webp|woff2?)$/i.test(url.pathname);
      if (isStaticAsset) {
        const hdrs = new Headers(assetResp.headers);
        hdrs.set('Cache-Control', hasVer ? 'public, max-age=31536000, immutable' : 'public, max-age=3600, stale-while-revalidate=86400');
        return new Response(assetResp.body, { status: assetResp.status, statusText: assetResp.statusText, headers: hdrs });
      }
    }
    return assetResp;
  }
};
