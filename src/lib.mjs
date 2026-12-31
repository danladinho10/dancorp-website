// Shared layout and helpers for the Dancorp static site build.
import { readFileSync } from 'node:fs';
const SIZES = JSON.parse(readFileSync(new URL('./imgsizes.json', import.meta.url)));
export const dims = src => { const d = SIZES[src] || [1200, 800]; return `width="${d[0]}" height="${d[1]}"`; };
export const SITE = 'https://dancorpnetwork.com';
export const NAME = 'Dancorp Global Cycle Network';
export const WA = '8617098929646';
export const PHONES = ['+2349117650342', '+8617098929646'];
export const EMAIL = 'dancorpnetwork@gmail.com';
export const CAC = 'BN 8750856';
export const BUILD_DATE = process.env.BUILD_DATE || new Date().toISOString().slice(0, 10);

export const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const waLink = text => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
export const url = p => SITE + (p === '/' ? '/' : p);

export const ICON_WA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3.9 2.5c.1.2 1.6 2.5 4 3.5 1.5.6 2.1.7 2.8.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3z"/></svg>';

export const SERVICES = [
  { slug: 'sourcing', n: 'Product sourcing and procurement', short: 'Sourcing and procurement', blurb: 'We find, check and buy products from factories and wholesalers in any country, mainly China, and pay suppliers in their own currency.' },
  { slug: 'cargo', n: 'Cargo and freight to Nigeria', short: 'Cargo and freight', blurb: 'Express air in under 48 hours, standard air in about 7 days, or sea freight in about 2 months, from our Guangzhou warehouse to Lagos.' },
  { slug: 'apps-automation', n: 'Apps and automation', short: 'Apps and automation', blurb: 'Web apps, dashboards and WhatsApp and Google Sheets automations for Nigerian businesses.' },
  { slug: 'perishables', n: 'Perishables and cold rooms', short: 'Perishables and cold rooms', blurb: 'Fresh and agricultural produce, botanicals and flowers, and livestock, with perishables kept in our own cold rooms.' },
  { slug: 'us-vehicles', n: 'Vehicle shipping from the US', short: 'US vehicle shipping', blurb: 'Cars shipped from the US to Nigeria, with a VIN history check and a landed-cost estimate before you buy.' },
];

const NAV = [['/services', 'Services', 'services'], ['/services/cargo', 'Shipping', 'cargo'], ['/guides', 'Guides', 'guides'], ['/about', 'About', 'about'], ['/faq', 'FAQ', 'faq'], ['/contact', 'Contact', 'contact']];

export const orgSchema = () => ({
  '@type': ['Organization', 'LocalBusiness'], '@id': SITE + '/#org', name: NAME, alternateName: 'Dancorp', url: SITE + '/',
  logo: SITE + '/assets/logo.png', image: SITE + '/assets/hq.jpg', email: EMAIL, telephone: PHONES[0],
  foundingDate: '2025-08-27', identifier: { '@type': 'PropertyValue', propertyID: 'CAC', value: CAC },
  address: { '@type': 'PostalAddress', addressLocality: 'Lagos', addressRegion: 'Lagos', addressCountry: 'NG' },
  areaServed: { '@type': 'Country', name: 'Nigeria' },
  contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', telephone: PHONES[0], email: EMAIL, availableLanguage: ['English', 'Chinese'] }],
  sameAs: [],
  knowsLanguage: ['en', 'zh'],
  makesOffer: SERVICES.map(s => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.n, url: SITE + '/services/' + s.slug } })),
});

export const crumbSchema = crumbs => ({ '@type': 'BreadcrumbList', itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c[1], item: url(c[0]) })) });
export const faqSchema = faqs => ({ '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })) });

export const crumbsHtml = crumbs => crumbs && crumbs.length > 1 ? `<nav aria-label="Breadcrumb"><ol class="crumbs">${crumbs.map((c, i) => i === crumbs.length - 1 ? `<li aria-current="page">${esc(c[1])}</li>` : `<li><a href="${c[0]}">${esc(c[1])}</a></li>`).join('')}</ol></nav>` : '';

export const faqHtml = faqs => `<div class="faq">${faqs.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(q)}</summary>${/^<(p|ul|ol)/.test(a) ? a : `<p>${a}</p>`}</details>`).join('')}</div>`;

export const ctaBand = (h = 'Tell us what you want to buy.', p = 'Send a product link or photo, the quantity and your target price. We reply with a quote in naira.', wa = 'Hello Dancorp, I would like a quote.') => `
<section class="tcb ctab" aria-label="Request a quote">
 <div class="w">
  <div><h2>${esc(h)}</h2><p>${esc(p)}</p></div>
  <div class="cta"><a class="btn solid" href="/contact#quote">Request a quote <span class="arrow">→</span></a><a class="btn" href="${waLink(wa)}" target="_blank" rel="noopener">${ICON_WA}Chat on WhatsApp</a></div>
 </div>
</section>`;

export const quoteForm = (id = 'quote') => `
<form id="${id}" novalidate aria-label="Quote request">
 <h3>Request a quote</h3>
 <label>Your name<input id="f-name" required autocomplete="name"><span class="err">Please add your name.</span></label>
 <label>Business name<input id="f-biz" autocomplete="organization"></label>
 <label>WhatsApp or phone number<input id="f-phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+234"><span class="err">Please check the number.</span></label>
 <label>Service
  <select id="f-svc"><option>Not sure yet</option>${SERVICES.map(s => `<option value="${s.slug}">${esc(s.short)}</option>`).join('')}</select>
 </label>
 <label class="full">Product link, or what you need<input id="f-prod" required><span class="err">Please tell us what you need.</span></label>
 <label>Quantity<input id="f-qty" inputmode="numeric"></label>
 <label>Target price in naira<input id="f-price" inputmode="numeric"></label>
 <label>Shipping
  <select id="f-ship"><option>Not sure yet</option><option>Express air, under 48 hours</option><option>Standard air, about 7 days</option><option>Sea freight, about 2 months</option></select>
 </label>
 <label>Delivery city<input id="f-city" autocomplete="address-level2" placeholder="Lagos"></label>
 <label class="full">Anything else<textarea id="f-note"></textarea></label>
 <p class="hint">Your request opens in WhatsApp or your email app, ready to send. Nothing is sent until you press send there.</p>
 <button class="btn solid" type="submit">Prepare my request <span class="arrow">→</span></button>
 <div id="out" role="status" aria-live="polite"></div>
</form>`;

const footer = (guides) => `
<footer>
 <div class="w">
  <div class="fcols">
   <div class="about">
    <h2>${esc(NAME)}</h2>
    <p>Sourcing, freight and delivery from factories worldwide to businesses in Nigeria. Headquartered in Lagos.</p>
    <ul>
     <li><a href="${waLink('Hello Dancorp')}" target="_blank" rel="noopener">WhatsApp +${WA}</a></li>
     ${PHONES.map(p => `<li><a href="tel:${p}">${p}</a></li>`).join('')}
     <li><a href="mailto:${EMAIL}">${EMAIL}</a></li>
    </ul>
   </div>
   <div><h2>Services</h2><ul>${SERVICES.map(s => `<li><a href="/services/${s.slug}">${esc(s.short)}</a></li>`).join('')}</ul></div>
   <div><h2>Guides</h2><ul>${guides.slice(0, 6).map(g => `<li><a href="/guides/${g.slug}">${esc(g.nav || g.h1)}</a></li>`).join('')}<li><a href="/guides">All guides</a></li></ul></div>
   <div><h2>Company</h2><ul><li><a href="/about">About us</a></li><li><a href="/faq">FAQ</a></li><li><a href="/contact">Contact</a></li><li><a href="/#pq">Price from a photo</a></li><li><a href="/contact#quote">Request a quote</a></li></ul></div>
  </div>
  <div class="word" aria-hidden="true">Dancorp</div>
  <div class="row"><span>${esc(NAME)} · CAC ${CAC} · Lagos, Nigeria</span><span>© <span data-yr>2026</span> All rights reserved</span></div>
 </div>
</footer>`;

export function layout({ path, title, desc, body, crumbs, schema = [], og = '/assets/hq.jpg', wa = 'Hello Dancorp, I would like a quote.', navKey = '', guides = [], noindex = false, css, preload = '' }) {
  const canon = url(path);
  const graph = { '@context': 'https://schema.org', '@graph': [{ '@type': 'WebSite', '@id': SITE + '/#site', url: SITE + '/', name: NAME, publisher: { '@id': SITE + '/#org' } }, orgSchema(), ...(crumbs && crumbs.length > 1 ? [crumbSchema(crumbs)] : []), ...schema] };
  return `<!DOCTYPE html>
<html lang="en-NG">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canon}">
${noindex ? '<meta name="robots" content="noindex">\n' : ''}<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(NAME)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canon}">
<meta property="og:image" content="${SITE}${og}">
<meta property="og:locale" content="en_NG">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#f7f5f1">
<link rel="icon" href="/assets/favicon.png" type="image/png">
<link rel="apple-touch-icon" href="/assets/logo-96.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..800&display=swap">
${preload}<link rel="stylesheet" href="${css}">
<script>(function(){var r=document.documentElement,t=null;try{t=localStorage.getItem('dc-theme')}catch(e){}if(t)r.dataset.theme=t;r.dataset.mode=t||'light'})()</script>
<script type="application/ld+json">${JSON.stringify(graph)}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<div class="ann" role="region" aria-label="Announcements" aria-roledescription="carousel">
 <button class="ann-nav" type="button" data-d="-1" aria-label="Previous message"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M10 3 5 8l5 5"/></svg></button>
 <div class="ann-track" aria-live="polite">
  <div class="ann-slide is-on">Express air from China to Lagos in under 48 hours&nbsp;·&nbsp;<a href="/#pq">Get a price from a photo</a></div>
  <div class="ann-slide">Dancorp Agent is coming soon</div>
 </div>
 <button class="ann-nav" type="button" data-d="1" aria-label="Next message"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m6 3 5 5-5 5"/></svg></button>
</div>
<header>
 <div class="w">
  <a class="brand" href="/" aria-label="${esc(NAME)}, home"><img src="/assets/logo-96.png" alt="" width="34" height="34"><b>Dancorp <span>Global Cycle Network</span></b></a>
  <nav id="nav" aria-label="Main">
   ${NAV.map(([h, l, k]) => `<a href="${h}"${k === navKey ? ' aria-current="page"' : ''}>${l}</a>`).join('')}
  </nav>
  <a class="btn solid" href="/contact#quote">Request a quote</a>
  <button class="tg" id="tg" type="button" aria-label="Switch to dark mode" title="Switch between light and dark mode"><svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg><svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg></button>
  <button id="mb" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
 </div>
</header>
<main id="main">
${body}
</main>
${footer(guides)}
<a class="waf" href="${waLink(wa)}" target="_blank" rel="noopener" aria-label="Chat with Dancorp on WhatsApp">${ICON_WA}<span>WhatsApp</span></a>
<script src="/assets/site.js" defer></script>
</body>
</html>
`;
}

export const phead = ({ crumbs, label, h1, lead, img, alt, cta = true, wa, solo }) => `
<section class="phead${img ? '' : ' solo'}">
 <div class="w">
  <div>
   ${crumbsHtml(crumbs)}
   ${label ? `<span class="lbl">${esc(label)}</span>` : ''}
   <h1>${esc(h1)}</h1>
   <p class="lead">${lead}</p>
   ${cta ? `<div class="cta"><a class="btn solid" href="/contact#quote">Request a quote <span class="arrow">→</span></a><a class="btn" href="${waLink(wa || 'Hello Dancorp, I would like a quote.')}" target="_blank" rel="noopener">${ICON_WA}Chat on WhatsApp</a></div>` : ''}
  </div>
  ${img ? `<figure><img src="${img}" alt="${esc(alt)}" ${dims(img)} fetchpriority="high" decoding="async"></figure>` : ''}
 </div>
</section>`;
