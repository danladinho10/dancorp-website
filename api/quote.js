// Vercel serverless function: photo to price estimate via TMAPI (1688 image search).
// Set these in Vercel > Project > Settings > Environment Variables:
//   TMAPI_KEY        your TMAPI key (never put it in the website code)
//   NGN_PER_CNY      optional, naira per yuan (default 240, set Dec 17)
//   MARKUP_PERCENT   optional, percent added (default 5, set Dec 17)
//   PRICE_MULTIPLIER optional alternative, e.g. 1.15. Defaults to 1.
// Defaults: ₦240 to ¥1 plus 5%. TMAPI accepts JPEG base64 up to 100KB (about 136000 chars).
const BASE = process.env.TMAPI_BASE_URL || 'https://api.tmapi.top';

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.status(405).json({ error: 'POST only' }); return; }
  const key = process.env.TMAPI_KEY;
  if (!key) { res.status(503).json({ error: 'not configured' }); return; }
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  const img = body && typeof body.image === 'string' ? body.image.replace(/^data:image\/\w+;base64,/, '') : '';
  if (!img || img.length > 136000 || !/^[A-Za-z0-9+/=]+$/.test(img)) { res.status(400).json({ error: 'bad image' }); return; }
  const headers = { apikey: key, 'Content-Type': 'application/json' };
  try {
    const c = await fetch(BASE + '/1688/tools/image/convert_url', {
      method: 'POST', headers,
      body: JSON.stringify({ img_base64: img, search_api_endpoint: '/search/image' })
    });
    const cj = await c.json();
    const url = cj && cj.data && cj.data.image_url;
    if (!url) { console.error('tmapi convert', c.status, cj && cj.code, cj && (cj.msg || cj.message)); res.status(502).json({ error: 'convert failed' }); return; }
    const q = new URLSearchParams({ img_url: url, page: '1', page_size: '12', sort: 'default' });
    const s = await fetch(BASE + '/1688/search/image?' + q, { headers: { apikey: key } });
    const sj = await s.json();
    if (!sj || sj.code !== 200) console.error('tmapi search', s.status, sj && sj.code, sj && (sj.msg || sj.message));
    const items = (sj && sj.data && sj.data.items) || [];
    const rate = parseFloat(process.env.NGN_PER_CNY || '240');
    const mp = parseFloat(process.env.MARKUP_PERCENT || '5');
    const mult = mp > 0 ? 1 + mp / 100 : (parseFloat(process.env.PRICE_MULTIPLIER || '1') || 1);
    const priced = rate > 0;
    const out = items.slice(0, 6).map(it => {
      const pi = it.price_info || {};
      const cny = parseFloat(it.price || pi.sale_price || pi.wholesale_price || pi.origin_price || '');
      let ngn = null;
      if (priced && cny > 0) ngn = Math.ceil((cny * rate * mult) / 100) * 100;
      // Only safe fields go to the browser: no yuan price, no rate, no supplier or 1688 link.
      return { title: String(it.title || '').slice(0, 140), img: String(it.img || ''), moq: it.moq || it.quantity_begin || null, ngn };
    }).filter(x => x.title && /^https:\/\//.test(x.img));
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({ priced, items: out });
  } catch (e) {
    console.error('tmapi error', e && e.message);
    res.status(502).json({ error: 'search failed' });
  }
};
