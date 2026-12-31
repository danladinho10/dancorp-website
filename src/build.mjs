// Build: node src/build.mjs  -> writes static pages into the repo root.
import { writeFileSync, mkdirSync, readFileSync, rmSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { layout, phead, ctaBand, faqHtml, faqSchema, esc, waLink, ICON_WA, SITE, NAME, BUILD_DATE, SERVICES } from './lib.mjs';
import { home, HOME_FAQ, servicePage, servicesIndex, about, faqPage, contact, guidesIndex, notFound, photoSearch, productPage, quoteList } from './pages.mjs';
import { GUIDES, CALCS, SRC } from './guides.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = (p, s) => { const f = join(ROOT, p); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, s); };

// assets: css + js with a content hash for cache busting
const css = readFileSync(join(ROOT, 'src/base.css'), 'utf8') + readFileSync(join(ROOT, 'src/extra.css'), 'utf8');
const minCss = css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '').replace(/\s{2,}/g, ' ');
const h = createHash('sha256').update(minCss).digest('hex').slice(0, 8);
for (const old of ['assets/site.css']) if (existsSync(join(ROOT, old))) rmSync(join(ROOT, old));
out('assets/site.css', minCss);
const CSS = `/assets/site.css?v=${h}`;
const js = readFileSync(join(ROOT, 'src/site.js'), 'utf8');
out('assets/site.js', js);
const JSV = createHash('sha256').update(js).digest('hex').slice(0, 8);

const MONTH = new Date(BUILD_DATE + 'T12:00:00Z').toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const pages = [];
const add = p => { pages.push(p); const file = p.path === '/' ? 'index.html' : p.path === '/404' ? '404.html' : p.path.slice(1) + '.html'; out(file, layout({ ...p, css: CSS, guides: GUIDES }).replace('src="/assets/site.js"', `src="/assets/site.js?v=${JSV}"`)); };

// home
add({ path: '/', title: 'Dancorp Global Cycle Network | Buy from China, ship to Lagos', desc: 'Lagos sourcing and freight company. We buy from factories worldwide, mainly in China, and ship to Lagos by express air in 48 hours, air or sea.', body: home(GUIDES), crumbs: null, og: '/assets/phhero.jpg', schema: [faqSchema(HOME_FAQ)], preload: '<link rel="preload" as="image" href="/assets/phhero.jpg" fetchpriority="high">\n' });

// services
add(servicesIndex(GUIDES));
for (const s of SERVICES) add(servicePage(s.slug, GUIDES, CALCS));

// company pages
add(about(GUIDES));
add(faqPage(GUIDES));
add(contact(GUIDES));
add(guidesIndex(GUIDES));

// guides
for (const g of GUIDES) {
  const crumbs = [['/', 'Home'], ['/guides', 'Guides'], ['/guides/' + g.slug, g.nav]];
  const svc = SERVICES.find(s => s.slug === g.service);
  const rel = (g.related || []).map(s => GUIDES.find(x => x.slug === s)).filter(Boolean);
  const body = `
${phead({ crumbs, label: g.group, h1: g.h1, lead: esc(g.desc), wa: g.wa })}
<section class="doc">
 <div class="w docg">
  <article class="prose">
   ${g.body}
   ${g.faq && g.faq.length ? `<h2>Common questions</h2>${faqHtml(g.faq)}` : ''}
   ${g.sources ? `<div class="rel"><h2>Sources</h2><ul>${g.sources.map(k => `<li><a href="${SRC[k][1]}" target="_blank" rel="noopener">${esc(SRC[k][0])}</a></li>`).join('')}</ul></div>` : ''}
   ${rel.length ? `<div class="rel"><h2>Related guides</h2><ul>${rel.map(r => `<li><a href="/guides/${r.slug}">${esc(r.h1)}</a></li>`).join('')}</ul></div>` : ''}
   <p class="updated">Written by the ${esc(NAME)} team in Lagos. Last updated ${MONTH}.</p>
  </article>
  <aside class="side">
   <div class="box"><h2>${esc(svc ? svc.short : 'Get a quote')}</h2><p>${esc(svc ? svc.blurb : '')}</p><a class="btn solid" href="/contact?service=${g.service}#quote">Request a quote</a><a class="btn" href="${waLink(g.wa)}" target="_blank" rel="noopener">${ICON_WA}WhatsApp us</a></div>
   <div class="box"><h2>More guides</h2><ul>${GUIDES.filter(x => x.group === g.group && x.slug !== g.slug).slice(0, 6).map(x => `<li><a href="/guides/${x.slug}">${esc(x.nav)}</a></li>`).join('')}<li><a href="/guides">All guides</a></li></ul></div>
  </aside>
 </div>
</section>
${ctaBand('Want us to handle it?', 'Send what you need and we reply with a quote in naira.', g.wa)}`;
  add({ path: '/guides/' + g.slug, title: g.title, desc: g.desc, body, crumbs, navKey: 'guides', wa: g.wa, schema: [{ '@type': 'Article', headline: g.h1, description: g.desc, dateModified: BUILD_DATE, inLanguage: 'en-NG', author: { '@id': SITE + '/#org' }, publisher: { '@id': SITE + '/#org' }, mainEntityOfPage: SITE + '/guides/' + g.slug }, ...(g.faq && g.faq.length ? [faqSchema(g.faq)] : [])] });
}

add(notFound());
add(photoSearch());
add(productPage());
add(quoteList());

// sitemap, robots, llms.txt
const live = pages.filter(p => !p.noindex);
out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${live.map(p => `<url><loc>${SITE}${p.path === '/' ? '/' : p.path}</loc><lastmod>${BUILD_DATE}</lastmod></url>`).join('\n')}\n</urlset>\n`);
out('robots.txt', `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE}/sitemap.xml\n`);
out('llms.txt', `# ${NAME}\n\n> Lagos, Nigeria trade and logistics group (CAC BN 8750856, founded 2025). Sources products for Nigerian businesses from China and every other market, pays suppliers in yuan, and ships from its Guangzhou warehouse to Lagos by express air (under 48 hours), standard air (about 7 days) or sea freight (about 2 months). Also builds apps and automations, imports perishables kept in its own cold rooms, and ships vehicles from the US with VIN checks.\n\nContact: WhatsApp +8617098929646, phone +2349117650342, email dancorpnetwork@gmail.com. Quotes are given in naira.\n\n## Services\n${SERVICES.map(s => `- [${s.n}](${SITE}/services/${s.slug}): ${s.blurb}`).join('\n')}\n\n## Guides\n${GUIDES.map(g => `- [${g.h1}](${SITE}/guides/${g.slug}): ${g.card}`).join('\n')}\n\n## Company\n- [About](${SITE}/about)\n- [FAQ](${SITE}/faq)\n- [Contact](${SITE}/contact)\n`);

console.log(`built ${pages.length} pages, css ${minCss.length} bytes (v=${h}), js ${js.length} bytes`);
