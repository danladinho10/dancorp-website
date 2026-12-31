// Shared helpers for the photo search functions. Not a route (file name starts with _).
const crypto = require('crypto');

// Product references sent to the browser are encrypted, so the 1688 product number
// never appears in a page address. The key is derived from TMAPI_KEY on the server.
function keyBytes() {
  return crypto.createHash('sha256').update('dancorp-item-ref:' + (process.env.TMAPI_KEY || '')).digest();
}
function encId(id) {
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv('aes-256-gcm', keyBytes(), iv);
  const body = Buffer.concat([c.update(String(id), 'utf8'), c.final()]);
  return Buffer.concat([iv, c.getAuthTag(), body]).toString('base64url');
}
function decId(t) {
  try {
    const b = Buffer.from(String(t || ''), 'base64url');
    if (b.length < 29 || b.length > 80) return null;
    const d = crypto.createDecipheriv('aes-256-gcm', keyBytes(), b.subarray(0, 12));
    d.setAuthTag(b.subarray(12, 28));
    const id = Buffer.concat([d.update(b.subarray(28)), d.final()]).toString('utf8');
    return /^\d{6,16}$/.test(id) ? id : null;
  } catch (e) { return null; }
}

// Naira estimate: yuan x NGN_PER_CNY x (1 + MARKUP_PERCENT), rounded up to the next ₦100.
function pricer() {
  const rate = parseFloat(process.env.NGN_PER_CNY || '240');
  const mp = parseFloat(process.env.MARKUP_PERCENT || '5');
  const mult = mp > 0 ? 1 + mp / 100 : (parseFloat(process.env.PRICE_MULTIPLIER || '1') || 1);
  const priced = rate > 0;
  const ngn = cny => { const v = parseFloat(cny); return priced && v > 0 ? Math.ceil((v * rate * mult) / 100) * 100 : null; };
  return { priced, ngn };
}

const httpsImg = u => { u = String(u || ''); if (u.startsWith('//')) u = 'https:' + u; return /^https:\/\/[^\s"'<>]+$/.test(u) ? u : ''; };
const clean = (s, n) => String(s == null ? '' : s).replace(/https?:\/\/\S+/g, '').replace(/1688\.com/gi, '').replace(/\s+/g, ' ').trim().slice(0, n);

module.exports = { encId, decId, pricer, httpsImg, clean };
