// Vercel serverless function: one product's details for the product page.
// GET /api/product?t=<encrypted reference from /api/quote>
// Returns only what a customer needs: photos, English title, options, minimum order,
// package size and naira estimates. No yuan, no rate, no supplier, no 1688 link or number.
const BASE = process.env.TMAPI_BASE_URL || 'https://api.tmapi.top';
const { decId, pricer, httpsImg, clean, placeEn } = require('./_lib');

async function detail(key, id) {
  const q = new URLSearchParams({ item_id: id, language: 'en' });
  for (const path of ['/1688/item_detail', '/1688/global/item_detail']) {
    try {
      const r = await fetch(BASE + path + '?' + q, { headers: { apikey: key } });
      const j = await r.json();
      if (j && j.code === 200 && j.data) return j.data;
      console.error('tmapi detail', path, r.status, j && j.code, j && j.msg);
    } catch (e) { console.error('tmapi detail error', path, e && e.message); }
  }
  return null;
}

module.exports = async (req, res) => {
  if (req.method !== 'GET') { res.status(405).json({ error: 'GET only' }); return; }
  const key = process.env.TMAPI_KEY;
  if (!key) { res.status(503).json({ error: 'not configured' }); return; }
  const id = decId(req.query && req.query.t);
  if (!id) { res.status(400).json({ error: 'bad reference' }); return; }
  const d = await detail(key, id);
  if (!d) { res.status(502).json({ error: 'not available' }); return; }
  const { priced, ngn } = pricer();
  const pi = d.price_info || {};
  const tiers = ((d.tiered_price_info && d.tiered_price_info.prices) || (d.sku_price_range && d.sku_price_range.sku_param) || [])
    .map(p => ({ from: parseInt(p.beginAmount, 10) || null, ngn: ngn(p.price) }))
    .filter(p => p.from && p.ngn).slice(0, 5);
  const options = (d.sku_props || []).slice(0, 4).map(p => ({
    name: clean(p.prop_name, 40),
    values: (p.values || []).slice(0, 40).map(v => ({ k: String(p.pid) + ':' + String(v.vid), name: clean(v.name, 60), img: httpsImg(v.imageUrl) })).filter(v => v.name)
  })).filter(p => p.name && p.values.length);
  const props = [];
  for (const o of (d.product_props || [])) {
    for (const [k, v] of Object.entries(o || {})) {
      const kk = clean(k, 40), vv = clean(v, 120);
      if (kk && vv && !/brand|origin|place|产地|品牌|货号|code|item\s*(no|number)|model\s*(no|number)|article|supplier|factory|shop|source/i.test(kk)) props.push([kk, vv]);
    }
  }
  const packOf = pi => pi && (pi.weight > 0 || pi.length > 0) ? { kg: pi.weight || null, l: pi.length || null, w: pi.width || null, h: pi.height || null } : null;
  const skus = (d.skus || []).slice(0, 300).map(x => ({ k: String(x.props_ids || ''), ngn: ngn(x.sale_price), pack: packOf(x.package_info) })).filter(x => x.k);
  const sku = (d.skus || []).find(x => packOf(x.package_info));
  const pk = sku ? sku.package_info : null;
  const origin = placeEn(d.delivery_info && d.delivery_info.location);
  const out = {
    priced,
    title: clean(d.title, 200),
    imgs: (d.main_imgs || []).map(httpsImg).filter(Boolean).slice(0, 12),
    ngnMin: ngn(pi.price_min || pi.price), ngnMax: ngn(pi.price_max || pi.price),
    moq: (d.tiered_price_info && d.tiered_price_info.begin_num) || (d.sku_price_range && d.sku_price_range.begin_num) || null,
    unit: clean(d.offer_unit, 10),
    tiers, options, props: props.slice(0, 14),
    pack: packOf(pk), skus, origin
  };
  if (!out.title || !out.imgs.length) { res.status(502).json({ error: 'not available' }); return; }
  res.setHeader('Cache-Control', 'public, s-maxage=3600, max-age=0');
  res.status(200).json(out);
};
