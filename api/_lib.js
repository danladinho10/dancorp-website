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

// Where the product ships from, as "City, Province" in English. Only the city and province:
// never the factory's name or street address.
const PROV = { 广东: 'Guangdong', 浙江: 'Zhejiang', 江苏: 'Jiangsu', 福建: 'Fujian', 山东: 'Shandong', 河北: 'Hebei', 河南: 'Henan', 上海: 'Shanghai', 北京: 'Beijing', 天津: 'Tianjin', 重庆: 'Chongqing', 安徽: 'Anhui', 江西: 'Jiangxi', 湖南: 'Hunan', 湖北: 'Hubei', 四川: 'Sichuan', 广西: 'Guangxi', 辽宁: 'Liaoning', 吉林: 'Jilin', 黑龙江: 'Heilongjiang', 陕西: 'Shaanxi', 山西: 'Shanxi', 云南: 'Yunnan', 贵州: 'Guizhou', 海南: 'Hainan', 甘肃: 'Gansu', 内蒙古: 'Inner Mongolia', 新疆: 'Xinjiang', 宁夏: 'Ningxia', 青海: 'Qinghai', 西藏: 'Tibet' };
const CITY = { 广州: 'Guangzhou', 深圳: 'Shenzhen', 东莞: 'Dongguan', 佛山: 'Foshan', 汕头: 'Shantou', 中山: 'Zhongshan', 揭阳: 'Jieyang', 潮州: 'Chaozhou', 江门: 'Jiangmen', 惠州: 'Huizhou', 珠海: 'Zhuhai', 义乌: 'Yiwu', 金华: 'Jinhua', 杭州: 'Hangzhou', 宁波: 'Ningbo', 温州: 'Wenzhou', 台州: 'Taizhou', 绍兴: 'Shaoxing', 湖州: 'Huzhou', 嘉兴: 'Jiaxing', 苏州: 'Suzhou', 南通: 'Nantong', 无锡: 'Wuxi', 常州: 'Changzhou', 连云港: 'Lianyungang', 徐州: 'Xuzhou', 扬州: 'Yangzhou', 南京: 'Nanjing', 泉州: 'Quanzhou', 厦门: 'Xiamen', 莆田: 'Putian', 福州: 'Fuzhou', 青岛: 'Qingdao', 临沂: 'Linyi', 潍坊: 'Weifang', 济南: 'Jinan', 保定: 'Baoding', 石家庄: 'Shijiazhuang', 沧州: 'Cangzhou', 郑州: 'Zhengzhou', 合肥: 'Hefei', 武汉: 'Wuhan', 长沙: 'Changsha', 成都: 'Chengdu' };
function placeEn(loc) {
  const s = String(loc || '').trim();
  if (!s) return null;
  if (/^[A-Za-z ,.-]{2,60}$/.test(s)) return s.replace(/\s+/g, ' ');
  let prov = null, city = null;
  for (const k of Object.keys(PROV)) if (s.startsWith(k)) { prov = PROV[k]; break; }
  for (const k of Object.keys(CITY)) if (s.includes(k)) { city = CITY[k]; break; }
  if (city && prov && city !== prov) return city + ', ' + prov;
  return prov || city || null;
}

module.exports = { encId, decId, pricer, httpsImg, clean, placeEn };
