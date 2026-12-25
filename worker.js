// Beeasy.bio — Cloudflare Worker API (/api/scrape) + Static Assets
// Expands amzn.in / amzn.to / dl.flipkart.com short links & extracts Product Title, Photo, Description & Price

function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'public, max-age=300'
  };
}

function decodeEntities(str) {
  return String(str || '')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanTitle(raw) {
  const s = decodeEntities(raw)
    .replace(/\s*[-|:•—]\s*(Amazon\.in|Amazon\.com|Amazon|Flipkart\.com|Flipkart|Myntra|Meesho|Ajio|Nykaa|Gumroad|Etsy|Shopify|Topmate|Cosmofeed|Buy Online.*|Online Shopping.*)$/gi, '')
    .replace(/^Buy\s+/i, '')
    .replace(/\s+Online at Best Price.*$/i, '')
    .replace(/\s+at Amazon\.in.*$/i, '')
    .trim();
  if (/^(amazon\.in|amazon\.com|amazon|flipkart|robot check|sorry! something went wrong|access denied|just a moment|attention required|403|404|error)$/i.test(s)) {
    return '';
  }
  return s.slice(0, 82);
}

function extractTitleFromUrl(urlStr) {
  try {
    const u = new URL(urlStr);
    const segs = u.pathname.split('/').filter(Boolean);
    const skip = new Set(['dp', 'gp', 'product', 'products', 'p', 'item', 'items', 'buy', 'shop', 'l', 's', 'b', 'ref', 'itm', 'd']);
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
      .replace(/\b\w/g, (c) => c.toUpperCase())
      .trim()
      .slice(0, 78);
  } catch (e) {
    return '';
  }
}

function getMeta(html, attrName, attrVal) {
  const re1 = new RegExp(`<meta[^>]+${attrName}=["']${attrVal}["'][^>]+content=["']([^"']+)["']`, 'i');
  const m1 = html.match(re1);
  if (m1 && m1[1]) return decodeEntities(m1[1]);
  const re2 = new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+${attrName}=["']${attrVal}["']`, 'i');
  const m2 = html.match(re2);
  if (m2 && m2[1]) return decodeEntities(m2[1]);
  return '';
}

function parsePriceText(text) {
  const s = String(text || '');
  const out = { inr: '', usd: '' };
  const inrM = s.match(/(?:₹|Rs\.?|INR)\s*([0-9][0-9,]*(?:\.[0-9]{1,2})?)/i);
  if (inrM) {
    const n = Math.round(parseFloat(inrM[1].replace(/,/g, '')));
    if (!isNaN(n) && n > 0 && n < 10000000) out.inr = String(n);
  }
  const usdM = s.match(/(?:US\$|\$|USD)\s*([0-9][0-9,]*(?:\.[0-9]{1,2})?)/i);
  if (usdM) {
    const n = parseFloat(usdM[1].replace(/,/g, ''));
    if (!isNaN(n) && n > 0 && n < 100000) out.usd = String(n);
  }
  return out;
}

function extractFromHtml(html, finalUrl) {
  const res = { title: '', description: '', image: '', inr: '', usd: '', finalUrl };

  // 1. JSON-LD Product Schema
  const ldRegex = /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let ldMatch;
  while ((ldMatch = ldRegex.exec(html)) !== null) {
    try {
      const parsed = JSON.parse(ldMatch[1].trim());
      const items = Array.isArray(parsed) ? parsed : (parsed['@graph'] ? parsed['@graph'] : [parsed]);
      for (const item of items) {
        if (!item || typeof item !== 'object') continue;
        const t = String(item['@type'] || '').toLowerCase();
        if (t.includes('product') || item.offers) {
          if (!res.title && item.name) res.title = cleanTitle(item.name);
          if (!res.description && item.description) res.description = decodeEntities(item.description).slice(0, 120);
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
                else if (cur === 'USD' && !res.usd) res.usd = String(n);
                else if (!cur && !res.inr) res.inr = String(Math.round(n));
              }
            }
          }
        }
      }
    } catch (e) {}
  }

  // 2. Amazon-specific HTML extractors
  if (!res.title) {
    const amzTitle = html.match(/id=["']productTitle["'][^>]*>([\s\S]*?)<\/span>/i);
    if (amzTitle && amzTitle[1]) res.title = cleanTitle(amzTitle[1]);
  }
  if (!res.image) {
    const imgPatterns = [
      /data-old-hires=["'](https:\/\/[^"']+)["']/i,
      /"hiRes"\s*:\s*"(https:\/\/[^"]+)"/i,
      /"large"\s*:\s*"(https:\/\/[^"]+)"/i,
      /id=["']landingImage["'][^>]+src=["'](https:\/\/[^"']+)["']/i
    ];
    for (const pat of imgPatterns) {
      const m = html.match(pat);
      if (m && m[1] && !m[1].includes('sprite') && !m[1].includes('transparent')) {
        res.image = m[1].replace(/\\u002F/g, '/');
        break;
      }
    }
  }
  if (!res.inr && !res.usd) {
    const isIndia = /\.in\b|flipkart|myntra|meesho|nykaa|ajio/i.test(finalUrl);
    const amzPrice = html.match(/class=["'][^"']*a-price-whole[^"']*["'][^>]*>([0-9,]+)/i) ||
                     html.match(/"priceAmount"\s*:\s*([0-9]+(?:\.[0-9]{1,2})?)/i) ||
                     html.match(/class=["'][^"']*(?:Nx9bqj|_30jeq3)[^"']*["'][^>]*>[^0-9]*([0-9,]+)/i);
    if (amzPrice && amzPrice[1]) {
      const n = parseFloat(amzPrice[1].replace(/,/g, ''));
      if (!isNaN(n) && n > 0) {
        if (isIndia) res.inr = String(Math.round(n));
        else res.usd = String(n);
      }
    }
  }

  // 3. OpenGraph / Twitter / Standard Meta tags
  if (!res.title) {
    const ogT = getMeta(html, 'property', 'og:title') || getMeta(html, 'name', 'twitter:title');
    if (ogT) res.title = cleanTitle(ogT);
  }
  if (!res.title) {
    const tTag = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    if (tTag && tTag[1]) res.title = cleanTitle(tTag[1]);
  }
  if (!res.description) {
    const ogD = getMeta(html, 'property', 'og:description') || getMeta(html, 'name', 'description');
    if (ogD) res.description = ogD.slice(0, 120);
  }
  if (!res.image) {
    const ogI = getMeta(html, 'property', 'og:image') || getMeta(html, 'name', 'twitter:image');
    if (ogI && /^https?:\/\//i.test(ogI)) res.image = ogI;
  }
  if (!res.inr && !res.usd) {
    const mp = getMeta(html, 'property', 'product:price:amount') || getMeta(html, 'property', 'og:price:amount');
    const mc = (getMeta(html, 'property', 'product:price:currency') || getMeta(html, 'property', 'og:price:currency')).toUpperCase();
    if (mp) {
      const n = parseFloat(mp.replace(/,/g, ''));
      if (!isNaN(n) && n > 0) {
        if (mc === 'INR') res.inr = String(Math.round(n));
        else if (mc === 'USD') res.usd = String(n);
      }
    }
  }

  // 4. Fallback price scan from title/description + expanded URL title fallback
  if (!res.inr && !res.usd) {
    const pr = parsePriceText(res.title + ' ' + res.description);
    res.inr = pr.inr;
    res.usd = pr.usd;
  }
  if (!res.title) {
    res.title = extractTitleFromUrl(finalUrl);
  }

  return res;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/scrape') {
      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: corsHeaders() });
      }
      const target = url.searchParams.get('url') || '';
      if (!target || !/^https?:\/\//i.test(target)) {
        return new Response(JSON.stringify({ ok: false, error: 'Valid http/https URL required' }), {
          status: 400,
          headers: corsHeaders()
        });
      }

      try {
        const resp = await fetch(target, {
          method: 'GET',
          redirect: 'follow',
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
            'Accept-Language': 'en-IN,en-US;q=0.9,en;q=0.8',
            'Upgrade-Insecure-Requests': '1'
          }
        });

        const finalUrl = resp.url || target;
        const html = await resp.text();
        const data = extractFromHtml(html, finalUrl);

        return new Response(JSON.stringify({ ok: true, data }), {
          status: 200,
          headers: corsHeaders()
        });
      } catch (err) {
        return new Response(JSON.stringify({
          ok: false,
          error: err.message || 'Fetch failed',
          data: { title: extractTitleFromUrl(target), description: '', image: '', inr: '', usd: '', finalUrl: target }
        }), {
          status: 200,
          headers: corsHeaders()
        });
      }
    }

    // Serve all normal site files (index.html, editor.html, bio.html, etc.)
    return env.ASSETS.fetch(request);
  }
};