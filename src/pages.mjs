// Core pages: home, services, about, FAQ, contact, guides index, 404.
import { esc, waLink, ICON_WA, SERVICES, PHONES, EMAIL, WA, CAC, NAME, SITE, phead, ctaBand, quoteForm, faqHtml, faqSchema, dims, crumbsHtml } from './lib.mjs';
const ICON_WA_SMALL = ICON_WA;

const img = (src, alt, extra = '') => `<img src="${src}" alt="${esc(alt)}" ${dims(src)} loading="lazy" decoding="async"${extra}>`;
const relList = (guides, slugs) => `<div class="box"><h2>Related guides</h2><ul>${slugs.map(s => guides.find(g => g.slug === s)).filter(Boolean).map(g => `<li><a href="/guides/${g.slug}">${esc(g.nav || g.h1)}</a></li>`).join('')}</ul></div>`;
const quoteBox = (svc, wa) => `<div class="box"><h2>Get a quote</h2><p>Tell us what you need and we reply with a price in naira.</p><a class="btn solid" href="/contact?service=${svc}#quote">Request a quote</a><a class="btn" href="${waLink(wa)}" target="_blank" rel="noopener">${ICON_WA}WhatsApp us</a></div>`;
const serviceSchema = (s, desc) => ({ '@type': 'Service', name: s.n, serviceType: s.short, description: desc, provider: { '@id': SITE + '/#org' }, areaServed: { '@type': 'Country', name: 'Nigeria' }, url: SITE + '/services/' + s.slug });

export const HOME_FAQ = [
  ['Can Dancorp buy from China for me?', 'Yes. Send us the product link or a photo. We find the supplier, buy the goods and ship them to Lagos. You get one quote in naira.'],
  ['How long does shipping from China to Lagos take?', 'Express air arrives in under 48 hours, standard air in about 7 days, and sea freight in about 2 months.'],
  ['When do I pay for freight?', 'Freight is billed after your goods arrive in Lagos.'],
  ['Do you only source from China?', 'No. We source from every country, across Africa, Europe, Asia and beyond. China is our main market and the source of most of our volume.'],
];

export function home(guides) {
  const DIVS = [
    { s: SERVICES[0], i: '/assets/phfactory.jpg', a: 'Workers checking products on a factory floor', tag: 'Our flagship business', h: 'Factory prices, without the risk.', p: 'We find, buy and quality-check products from manufacturers and wholesalers worldwide, mainly in China, for Nigerian retailers. Send a product link or just a photo; we find the best supplier, negotiate, pay them in their own currency and manage the order to delivery.', l: ['Consumer electronics', 'Pro-audio equipment', 'Toys and plush goods', 'Gift packaging', 'Industrial machinery'] },
    { s: SERVICES[1], i: '/assets/phcrew.jpg', a: 'Team member in a Dancorp polo checking a delivery list beside stacked cartons', tag: 'Cargo and freight logistics', h: 'From China to your door.', p: 'We ship goods from China to Lagos by express air, standard air or sea, and deliver them to your door. Small orders from many suppliers can travel together.', l: ['Express air in under 48 hours', 'Standard air in about 7 days', 'Sea freight in about 2 months', 'Small orders welcome', 'Door delivery in Lagos'] },
    { s: SERVICES[2], i: '/assets/phcode.jpg', a: 'Developer writing code on a monitor', tag: 'Dancorp Tech', h: 'Software for growing companies.', p: 'We build web apps, business tools and workflow automations, using the same skills that power our own platforms, such as the photo price search on this site.', l: ['Custom dashboards', 'Order and inventory systems', 'WhatsApp and Google Sheets automations', 'AI-assisted workflows', 'Security testing of existing apps'] },
    { s: SERVICES[3], i: '/assets/phcattle.jpg', a: 'Herder standing with white cattle in a green field', tag: 'Perishables and cold storage', h: 'Fresh imports, kept fresh.', p: 'We import fresh and agricultural produce, botanicals and flowers for retail and wholesale buyers in Lagos, and we also import livestock. Our own cold rooms keep every perishable at its right temperature.', l: ['Fresh and agricultural produce', 'Botanicals and flowers', 'Livestock', 'Cold rooms at the right temperature for each product'] },
    { s: SERVICES[4], i: '/assets/phcars.jpg', a: 'Rows of new cars lined up at a port for shipping', tag: 'Vehicles from the US, with VIN checks', h: 'Know the car before you ship it.', p: 'We ship vehicles from the US to Nigeria. Before you buy, our VIN check reviews the car\u2019s history and we work out its full landed cost from US auctions such as Copart, including buyer premiums and Nigerian import levies.', l: ['Vehicle shipping from the US', 'VIN history check before purchase', 'Landed-cost estimate with Nigerian levies'] },
  ];
  const STEPS = [['Request', 'Send a product link or photo, the quantity and your target price.'], ['Source', 'We find the best supplier for price and quality, then send a quote in naira.'], ['Confirm', 'You approve the quote and pay us in naira.'], ['Ship', 'Your goods leave by express air, standard air or sea, based on your budget and timeline.'], ['Deliver', 'Your goods arrive in Lagos and come to your door.']];
  const WHY = [['Source prices', 'We buy directly from factories and wholesalers, so you pay close to what local buyers pay.'], ['No language or payment barrier', 'You deal with us in English and pay in naira. We handle the supplier.'], ['One partner, end to end', 'Sourcing, payment, shipping and delivery sit with one team and one point of contact.'], ['Flexible shipping', 'Express in under 48 hours, standard air in about 7 days, or sea freight for bulk at the lowest cost.'], ['Small orders welcome', 'You can mix items from many suppliers in one shipment.'], ['Pay freight on arrival', 'Freight is billed only after your goods land in Lagos.']];
  const CAPS = [['China trade', 'Buying from Chinese marketplaces and factories on your behalf.'], ['Logistics', 'Air and sea freight to Lagos, with tracking from order to delivery.'], ['Software and automation', 'Web apps, workflow automation and security testing.'], ['Supplier payments', 'Paying overseas suppliers for you, so you only pay in naira.'], ['Cost modelling', 'Landed-cost models for goods, machinery and vehicles, including Nigerian duties and levies.'], ['Cold chain', 'Cold rooms and storage that keep fresh produce, flowers and other perishables at the right temperature for each product.']];
  const SECTORS = [['Gifts and toys', 'Plush toys, dolls, gift packaging and gift items'], ['Consumer electronics', 'Smartphones and accessories'], ['Pro audio', 'Speakers, amplifiers and event sound equipment'], ['Industrial equipment', 'Packaging and processing machinery'], ['Agriculture and perishables', 'Fresh and agricultural produce, botanicals and flowers, and livestock'], ['Automotive', 'Used-car buyers and dealers']];
  const AHEAD = [['Wider reach', 'Serving more buyers across Lagos and online.'], ['Trade finance', 'Helping larger buyers fund bigger orders from overseas.'], ['Supply-chain intelligence', 'Using pricing, demand and shipping data from our network to help African businesses buy smarter.']];
  const TILES = [['5', 'Business divisions'], ['6', 'Sourcing platforms we buy on'], ['3', 'Shipping options to Lagos'], ['48h', 'Fastest air delivery'], ['27,000+', 'Kg of cargo shipped in 2026'], ['¥1.35M+', 'Worth of goods sourced since 2025', '≈ ₦317M+ at ₦235 to ¥1']];
  const top = ['china-sourcing-agent-nigeria', 'china-to-lagos-air-cargo-cost', 'import-from-china-to-nigeria', 'china-to-nigeria-sea-freight', 'pay-chinese-suppliers-from-nigeria', 'china-to-nigeria-shipping-time'].map(s => guides.find(g => g.slug === s)).filter(Boolean);

  return `
<div class="hero" id="top">
 <figure class="hbg"><img src="/assets/phhero.jpg" alt="Smiling man with arms crossed, wearing a white T-shirt with the Dancorp logo" ${dims('/assets/phhero.jpg')} fetchpriority="high" decoding="async"></figure>
 <div class="copy">
  <div class="meta"><span>Lagos, Nigeria</span><span>Founded 2025</span><span>CAC ${CAC}</span></div>
  <h1>The world's factories, <i>delivered</i> to Nigerian business.</h1>
  <p>We source, pay, ship and deliver, so you buy at source prices without the risk of dealing with overseas suppliers yourself.</p>
  <div class="cta"><a class="btn solid" href="/contact#quote">Request a quote <span class="arrow">→</span></a><a class="btn" href="${waLink('Hello Dancorp, I would like a quote.')}" target="_blank" rel="noopener">${ICON_WA}Chat on WhatsApp</a></div>
 </div>
</div>

<section class="trust" aria-label="Dancorp in numbers">
 <ul class="w">
  <li><b>5</b><span>Business divisions</span></li>
  <li><b>48h</b><span>Fastest air delivery</span></li>
  <li><b>27,000+</b><span>Kg of cargo shipped in 2026</span></li>
  <li><b>¥1.35M+</b><span>Worth of goods sourced since 2025</span></li>
 </ul>
</section>

<section id="divisions" aria-labelledby="h-div">
 <div class="w">
  <span class="lbl">What we do</span>
  <h2 id="h-div">Five businesses under one roof.</h2>
  <div class="idx">
   <ol id="divlist" role="tablist" aria-label="Divisions">
    ${DIVS.map((d, i) => `<li><button type="button" role="tab" id="dv${i}" aria-controls="dp${i}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ''}><small>${i + 1}</small><span>${esc(d.s.short)}</span><span class="arrow">→</span></button></li>`).join('')}
   </ol>
   <div class="det">
    ${DIVS.map((d, i) => `<div role="tabpanel" id="dp${i}" aria-labelledby="dv${i}"${i ? ' hidden' : ''}><figure class="dimg">${img(d.i, d.a)}</figure><span class="tag">${esc(d.tag)}</span><h3>${esc(d.h)}</h3><p>${esc(d.p)}</p><ul>${d.l.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p style="margin-top:22px"><a class="btn" href="/services/${d.s.slug}">More on ${esc(d.s.short.toLowerCase())} <span class="arrow">→</span></a></p></div>`).join('')}
   </div>
  </div>
 </div>
</section>

<section class="flow" aria-labelledby="h-flow">
 <div class="w flowg">
  <div class="rv">
   <span class="lbl">How an order moves</span>
   <h2 id="h-flow">China to Lagos, one tracked route.</h2>
   <p class="lead" style="font:500 clamp(19px,1.8vw,22px)/1.45 var(--sans);margin:22px 0 0;color:var(--mute);max-width:44ch">You always know where your order is, from request to delivery.</p>
  </div>
 <div class="viz" role="img" aria-label="Illustration of how an order moves from a supplier in China to a business in Lagos">
  <img class="vbg" src="/assets/phship.jpg" alt="" ${dims('/assets/phship.jpg')} loading="lazy" decoding="async">
  <div class="card">
   <div class="ch"><span class="dt"></span>Consignment route<span class="pill">Illustration</span></div>
   <div class="route">
    <div><b>CAN</b><span>Guangzhou, China</span></div>
    <svg viewBox="0 0 200 46" preserveAspectRatio="none" aria-hidden="true"><path class="ln" d="M6 38 Q100 -10 194 38"/><circle class="pt" cx="6" cy="38" r="4"/><circle class="pt" cx="194" cy="38" r="4"/><path class="pl" d="M96 10l10 4-10 4 2-4z"/></svg>
    <div class="end"><b>LOS</b><span>Lagos, Nigeria</span></div>
   </div>
   <ol class="steps">
    <li class="done"><i></i><b>Request</b><span>Link or photo</span></li>
    <li class="done"><i></i><b>Sourced</b><span>Supplier found</span></li>
    <li class="now"><i></i><b>Shipped</b><span>Air or sea</span></li>
    <li><i></i><b>Delivered</b><span>To your door in Lagos</span></li>
   </ol>
  </div>
  <div class="modes">
   <div><b>48h</b><span>Express air</span></div>
   <div><b>7 days</b><span>Standard air</span></div>
   <div><b>2 months</b><span>Sea freight</span></div>
  </div>
 </div>
 </div>
</section>

<section class="tcb reach" aria-label="Where we source">
 <div class="w">
  <p class="big">We source from every country, across Africa, Europe, Asia and beyond. China is our main market and the source of most of our volume.</p>
  <ul>
   <li>Where<span>Every country, mainly China</span></li>
   <li>Payments<span>You pay in naira</span></li>
   <li>Delivery<span>To your door in Lagos</span></li>
  </ul>
 </div>
</section>

<section id="photos" aria-label="What we move">
 <div class="w"><p class="lbl">What we move</p></div>
 <div class="ph">
  <figure>${img('/assets/phport.jpg', 'Shipping containers stacked at a port under a blue sky')}<figcaption><b>Sea freight</b><span>Full and shared containers, about 2 months to Lagos</span></figcaption></figure>
  <figure>${img('/assets/phair.jpg', 'Ground crew loading cargo onto a passenger jet')}<figcaption><b>Air freight</b><span>Express in under 48 hours or standard in about 7 days</span></figcaption></figure>
  <figure>${img('/assets/phwarehouse.jpg', 'Cartons stacked high in a warehouse')}<figcaption><b>Mixed orders</b><span>Items from many suppliers in one shipment</span></figcaption></figure>
  <figure>${img('/assets/phproduce.jpg', 'Crates of strawberries, berries and mushrooms')}<figcaption><b>Fresh produce</b><span>Perishables kept at the right temperature in cold rooms</span></figcaption></figure>
 </div>
</section>

<section id="pq" aria-labelledby="h-pq">
 <div class="w pq">
  <div class="rv">
   <span class="lbl">Price from a photo</span>
   <h2 id="h-pq">Snap it. We'll find it.</h2>
   <p class="lead" style="font:500 clamp(19px,1.8vw,22px)/1.45 var(--sans);margin:22px 0 0;color:var(--mute);max-width:42ch">Upload a photo of any product. We open the closest factory matches on their own page, each with photos, options and an estimated price in naira.</p>
   <p class="pqnote">Estimates cover the product only. Shipping is quoted separately.</p>
  </div>
  <div>
   <label class="drop" id="pqdrop">
    <input type="file" id="pqfile" accept="image/*" aria-label="Upload a product photo">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 8h3l1.6-2.4h6.8L17 8h3v11H4z"/><circle cx="12" cy="13.2" r="3.6"/></svg>
    <b>Upload a product photo</b><span>Take a picture or choose one from your phone. JPG or PNG.</span>
   </label>
   <div class="pqbar"><button class="btn solid" type="button" id="pqgo" disabled>Find matching products <span class="arrow">&rarr;</span></button><a class="btn" id="pqwa" href="https://wa.me/${WA}" target="_blank" rel="noopener">Get an exact quote on WhatsApp</a></div>
   <p class="pqmsg" id="pqmsg" role="status" aria-live="polite"></p>
  </div>
 </div>
</section>

<section id="numbers" aria-labelledby="h-num">
 <div class="w">
  <span class="lbl">By the numbers</span>
  <h2 id="h-num">How Dancorp works, in figures.</h2>
  <div class="tiles">${TILES.map(([v, l, x]) => `<div class="tile"><b data-v="${esc(v)}">${esc(v)}</b><span>${esc(l)}</span>${x ? `<small class="tsub">${esc(x)}</small>` : ''}</div>`).join('')}</div>
  <div class="charts">
   <div class="chart" data-eta>
    <h3>Time to Lagos</h3>
    <p class="sub">Days from China to Lagos. Tap a bar to compare.</p>
    <div class="bars"></div>
    <div class="est"><label>If your goods leave China on<input type="date"></label><ul aria-live="polite"></ul></div>
   </div>
   <div class="chart cbm" data-cbm>
    <h3>Carton volume calculator</h3>
    <p class="sub">Sea freight is priced by volume, in cubic metres (CBM). Enter your carton size to see how much space it takes.</p>
    <div class="in">
     <label>Length, cm<input type="number" inputmode="decimal" min="0" value="60"></label>
     <label>Width, cm<input type="number" inputmode="decimal" min="0" value="40"></label>
     <label>Height, cm<input type="number" inputmode="decimal" min="0" value="40"></label>
     <label>Cartons<input type="number" inputmode="numeric" min="0" value="10"></label>
    </div>
    <div class="out" aria-live="polite"><b data-out>0.96</b><span>CBM in total</span></div>
    <div class="gauges"></div>
    <p class="fine">Container sizes are typical usable volumes. Send us your carton sizes and we'll quote the exact freight.</p>
   </div>
  </div>
 </div>
</section>

<section class="band" aria-label="From any factory to Lagos">
 ${img('/assets/phband.jpg', 'Container ship stacked with cargo, sailing at sunset')}
 <div class="w bandin">
  <p class="bq">From any factory in the world to your shop in Lagos.</p>
  <a class="btn solid" href="/contact#quote">Start an order <span class="arrow">→</span></a>
 </div>
</section>

<section class="ink" id="shipping" aria-labelledby="h-ship">
 <div class="w">
  <span class="lbl">Shipping to Lagos</span>
  <h2 id="h-ship">Choose how fast it arrives.</h2>
  <div class="ruler" id="ruler"><div class="axis"></div></div>
  <div class="shipinfo" id="shipinfo" aria-live="polite"></div>
 </div>
</section>

<section id="process" aria-labelledby="h-proc">
 <div class="w proc">
  <div class="stick">
   <span class="lbl">How we work</span>
   <h2 id="h-proc">From a photo on your phone to cartons at your door.</h2>
   <p class="mute" style="margin-top:22px;max-width:40ch">One point of contact handles every step, from product request to doorstep delivery.</p>
  </div>
  <ol id="steps">${STEPS.map(([h, p], i) => `<li><span class="n">${i + 1}</span><div><h3>${esc(h)}</h3><p>${esc(p)}</p></div></li>`).join('')}</ol>
 </div>
</section>

<section id="guides" aria-labelledby="h-gd">
 <div class="w">
  <span class="lbl">Guides for importers</span>
  <h2 id="h-gd">Straight answers on buying from China.</h2>
  <div class="cards">${top.map(g => `<a href="/guides/${g.slug}"><b>${esc(g.h1)}</b><span>${esc(g.card)}</span><em>Read the guide →</em></a>`).join('')}</div>
  <p style="margin-top:28px"><a class="btn" href="/guides">All ${guides.length} guides <span class="arrow">→</span></a></p>
 </div>
</section>

<section class="ink" id="why" aria-labelledby="h-why">
 <div class="w">
  <span class="lbl">Why Dancorp</span>
  <h2 id="h-why">Source prices, not middleman prices.</h2>
  <div class="why">${WHY.map(([h, p]) => `<div><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('')}</div>
 </div>
</section>

<section aria-label="Capabilities and sectors">
 <div class="w split">
  <div>
   <span class="lbl">Core capabilities</span>
   <h2>Trade, logistics and tech, in one team.</h2>
   <div class="caps">${CAPS.map(([h, p], i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(h)}</summary><p>${esc(p)}</p></details>`).join('')}</div>
  </div>
  <div>
   <span class="lbl">Clients and sectors</span>
   <h2>Who we serve.</h2>
   <p class="mute" style="margin-top:18px">Retailers, wholesalers and growing brands across Nigeria.</p>
   <ul class="sec">${SECTORS.map(([h, p]) => `<li><b>${esc(h)}</b><span>${esc(p)}</span></li>`).join('')}</ul>
  </div>
 </div>
</section>

<section id="ahead" aria-labelledby="h-ahead">
 <div class="w">
  <span class="lbl">Looking ahead</span>
  <h2 id="h-ahead">A network that grows from the trade moving through it.</h2>
  <div class="ahead">${AHEAD.map(([h, p]) => `<div><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('')}</div>
  <div class="leader">
   <div class="who"><span class="lbl">Leadership</span><b>Michael Makundi Danladi</b><span class="mute">Founder &amp; CEO</span></div>
   <blockquote>Michael leads Dancorp's sourcing, logistics and technology work. He is also a software developer and penetration tester who builds apps and automations for the group and its clients, and he speaks Mandarin to work directly with Chinese suppliers.</blockquote>
  </div>
 </div>
</section>

<section id="faq-home" aria-labelledby="h-fq">
 <div class="w split">
  <div><span class="lbl">Questions</span><h2 id="h-fq">What importers ask us first.</h2><p class="mute" style="margin-top:18px">More answers on shipping, payment and customs are on our <a href="/faq">FAQ page</a>.</p></div>
  <div>${faqHtml(HOME_FAQ)}</div>
 </div>
</section>

<section class="tcb" id="contact" aria-labelledby="h-ct">
 <div class="w contact">
  <div>
   <span class="lbl">Contact</span>
   <h2 id="h-ct">Tell us what you want to buy.</h2>
   <p style="font-size:18px;max-width:44ch">Send a product link or photo, the quantity and your target price. We'll find the best supplier and quote you in naira.</p>
   <dl class="ci">
    <div><dt>Headquarters</dt><dd>Lagos, Nigeria</dd></div>
    <div><dt>WhatsApp</dt><dd><a href="https://wa.me/${WA}" target="_blank" rel="noopener">+${WA}</a></dd></div>
    <div><dt>Phone</dt><dd>${PHONES.map(p => `<a href="tel:${p}">${p}</a>`).join('<br>')}</dd></div>
    <div><dt>Email</dt><dd><a href="mailto:${EMAIL}">${EMAIL}</a></dd></div>
   </dl>
   <figure class="cimg">${img('/assets/phcall.jpg', 'Woman on a phone call with a laptop on her lap')}<figcaption>Send a photo of what you need on WhatsApp</figcaption></figure>
  </div>
  ${quoteForm()}
 </div>
</section>

<section id="hq" aria-labelledby="h-hq">
 <div class="w hqg">
  <figure class="rv">${img('/assets/hq.jpg', 'The Dancorp headquarters, a modern grey three-storey building behind black gates')}<figcaption>Dancorp headquarters, Lagos</figcaption></figure>
  <div class="rv">
   <span class="lbl">Our headquarters</span>
   <h2 id="h-hq">Based in Lagos, registered in Nigeria.</h2>
   <p class="lead">${NAME} runs from its own headquarters in Lagos, where our team handles sourcing, freight and delivery for every client.</p>
   <dl class="facts">
    <div><dt>Registration</dt><dd>CAC ${CAC}, registered 27 August 2025</dd></div>
    <div><dt>Headquarters</dt><dd>Lagos, Nigeria</dd></div>
    <div><dt>Banking partners</dt><dd>Zenith Bank, Polaris Bank</dd></div>
   </dl>
   <div class="cta" style="display:flex;flex-wrap:wrap;gap:12px;margin-top:28px"><a class="btn solid" href="/about">About Dancorp <span class="arrow">→</span></a></div>
  </div>
 </div>
</section>`;
}

/* ---------------- services ---------------- */
export const SVC_PAGES = {
  sourcing: {
    title: 'Product sourcing agent in China for Nigeria | Dancorp',
    desc: 'Dancorp finds suppliers in China and worldwide, checks quality and ships to Lagos. One quote in naira, for small and bulk orders.',
    h1: 'Product sourcing and procurement, from China and every other market',
    lead: 'Send us a product link or a photo. We find the right supplier, check the goods and bring your order to Lagos.',
    img: '/assets/phfactory.jpg', alt: 'Workers checking products on a factory floor',
    related: ['buy-from-1688-in-nigeria', 'alibaba-vs-1688-nigeria', 'china-sourcing-agent-nigeria', 'pay-chinese-suppliers-from-nigeria', 'quality-check-before-shipping', 'buy-machinery-from-china-nigeria'],
    faq: [
      ['What can you source?', 'Most legal goods that Nigeria allows in. Our clients buy consumer electronics, pro-audio equipment, toys and plush goods, gift packaging and industrial machinery, among others. If a product needs a permit or certificate in Nigeria, we tell you before you pay.'],
      ['Do you only buy from China?', 'No. China is our main market, but we source from every country, across Africa, Europe, Asia and beyond.'],
      ['Can I send a photo instead of a link?', 'Yes. Use the <a href="/#pq">photo price search</a> or send the photo on WhatsApp, and our sourcing desk finds matching factories.'],
      ['Is there a minimum order?', 'Small orders are welcome. Some factories set their own minimum quantity, and we show it in your quote. You can combine items from several suppliers in one shipment.'],
      ['How do I pay?', 'You approve the quote in naira and pay Dancorp. We then pay the supplier directly in yuan or their own currency, so you never handle a foreign payment.'],
    ],
    body: g => `
<h2>What we handle for you</h2>
<div class="feat">
 <div><h3>Supplier search</h3><p>From a product link, a photo or a description, across marketplaces and factories in China and beyond.</p></div>
 <div><h3>Negotiation</h3><p>We speak to suppliers directly, compare prices and minimum order quantities, and agree terms before you pay.</p></div>
 <div><h3>Quality checks</h3><p>We confirm specifications and check goods before they leave China, so problems are caught while the supplier can still fix them.</p></div>
 <div><h3>Supplier payments</h3><p>We pay suppliers for you, so you only pay us in naira.</p></div>
 <div><h3>Industrial equipment</h3><p>Machinery sourcing with full landed-cost estimates, so you know what the machine costs by the time it reaches you.</p></div>
 <div><h3>Retail agency</h3><p>We link Nigerian retailers and wholesalers to factory-level prices for repeat stock.</p></div>
</div>
<h2>Where we buy</h2>
<p>China is our main market and the source of most of our volume. We also source from Africa, Europe, other parts of Asia and beyond when that gets you a better product or price.</p>
<h2>How ordering works for you</h2>
<ol>
 <li><strong>Request.</strong> Send the product link or photo, the quantity and your target price in naira.</li>
 <li><strong>Quote.</strong> We send you a quote in naira.</li>
 <li><strong>Confirm.</strong> You approve the quote and pay us.</li>
 <li><strong>Deliver.</strong> We ship your order to Lagos by the speed you chose and deliver it.</li>
</ol>
<h2>What to send us for a fast quote</h2>
<ul>
 <li>A product link or clear photos, ideally from more than one angle</li>
 <li>The quantity you want, and whether you need several colours or sizes</li>
 <li>Your target price per unit in naira</li>
 <li>How fast you need it: express, standard air or sea</li>
 <li>Any branding, packaging or certificate you need</li>
</ul>
<div class="callout"><p>Not sure what something costs at source? Try the <a href="/#pq">photo price search</a> for an estimate in naira, then send it to us for an exact quote.</p></div>`,
  },
  cargo: {
    title: 'Cargo from China to Nigeria: air, express and sea | Dancorp',
    desc: 'China to Lagos by express air in under 48 hours, standard air in about 7 days or sea in about 2 months. Small orders welcome, with door delivery.',
    h1: 'Cargo and freight from China to Nigeria',
    lead: 'Express air in under 48 hours, standard air in about 7 days, or sea freight in about 2 months, from China to Lagos. Small orders from many suppliers can travel together.',
    img: '/assets/phair.jpg', alt: 'Ground crew loading cargo onto a passenger jet',
    related: ['china-to-lagos-air-cargo-cost', 'china-to-nigeria-sea-freight', 'express-shipping-china-to-nigeria', 'china-to-nigeria-shipping-time', 'consolidated-shipping-china-nigeria', 'guangzhou-to-lagos-cargo'],
    faq: [
      ['When do I pay for freight?', 'After your goods arrive in Lagos.'],
      ['Can you ship goods I bought myself?', 'Yes. Tell us before your supplier ships, and we tell you what to do next.'],
      ['How is air cargo charged?', 'Air cargo is usually charged on chargeable weight, which is the higher of the actual weight and the volume weight of your cartons. Use the calculator on this page to see which applies to you, then ask us for today\u2019s rate.'],
      ['Which goods need special handling?', 'Tell us if your goods contain batteries, liquids, powders, magnets or anything flammable. Airlines treat these as special cargo, and some cannot fly at all.'],
      ['Do you deliver outside Lagos?', 'We deliver to your door in Lagos. If you are in another city, tell us where and we will tell you what is possible.'],
    ],
    body: g => `
<h2>Three ways to ship</h2>
<div class="tblw"><table class="tbl">
 <thead><tr><th>Mode</th><th>Time to Lagos</th><th>Best for</th></tr></thead>
 <tbody>
  <tr><td>Express air</td><td>Under 48 hours</td><td>Urgent stock, samples and items that need to land fast</td></tr>
  <tr><td>Standard air</td><td>About 7 days</td><td>Regular restocks that need a balance of speed and cost</td></tr>
  <tr><td>Sea freight</td><td>About 2 months</td><td>Bulk and heavy cargo at the lowest cost, in shared or full containers</td></tr>
 </tbody>
</table></div>
<p>Times are counted from China to Lagos. Holidays such as Chinese New Year, and busy seasons, can add delays; we tell you when they apply.</p>
<h2>What you get</h2>
<ul>
 <li>Items from several suppliers can travel in one shipment.</li>
 <li>Express air, standard air or sea, by your budget and deadline.</li>
 <li>Delivery to your door in Lagos.</li>
</ul>
<h2>Work out your shipment size</h2>
<p>Air cargo is charged on whichever is higher: the actual weight or the volume weight. Sea freight is charged on volume, in cubic metres (CBM).</p>
${g.calcVol}
${g.calcCbm}
<div class="callout"><p>Want an exact price? Send us your carton sizes, weights and the shipping mode on <a href="${waLink('Hello Dancorp, I need a freight quote. Carton sizes and weights:')}" target="_blank" rel="noopener">WhatsApp</a>, and we quote you in naira.</p></div>`,
  },
  'apps-automation': {
    title: 'Apps and business automation in Nigeria | Dancorp Tech',
    desc: 'Dancorp builds web apps, dashboards, order and inventory systems, and WhatsApp and Google Sheets automations for Nigerian businesses, plus security testing.',
    h1: 'Apps and automation for growing Nigerian businesses',
    lead: 'We build the web apps, dashboards and automations that run a trading business, because we run one ourselves. Tell us what slows your team down and we will show you what can be automated.',
    img: '/assets/phcode.jpg', alt: 'Developer writing code on a monitor',
    related: ['business-automation-nigeria', 'find-products-by-photo'],
    faq: [
      ['How much does an app cost?', 'Every project is quoted on its scope. Tell us what the app must do, who will use it and what it must connect to, and we send a quote.'],
      ['Can you connect WhatsApp to our records?', 'Yes. We build workflows that move orders, payments and customer details between WhatsApp, Google Sheets and your other tools.'],
      ['Do you test the security of existing apps?', 'Yes. We run penetration tests on web apps and systems and report what we find and how to fix it.'],
      
    ],
    body: g => `
<h2>What we build</h2>
<div class="feat">
 <div><h3>Custom dashboards</h3><p>Sales, stock, payments and shipments on one screen, built around how your business actually works.</p></div>
 <div><h3>Order and inventory systems</h3><p>Track orders from request to delivery and know what you have in stock without counting by hand.</p></div>
 <div><h3>WhatsApp and Google Sheets automations</h3><p>Move orders, receipts and customer details between WhatsApp, Sheets and your team automatically.</p></div>
 <div><h3>AI-assisted workflows</h3><p>Use AI to read documents, draft replies and sort requests, with a person checking what matters.</p></div>
 <div><h3>Web apps and websites</h3><p>Full apps, from first version to launch.</p></div>
 <div><h3>Security testing</h3><p>Penetration testing of web apps and systems, with a clear report of what to fix.</p></div>
</div>
<h2>Built by a team that uses its own tools</h2>
<p>Dancorp is a trading and logistics business first. We build software for the same problems we face every day: keeping orders, payments and shipments in sync across WhatsApp, spreadsheets and suppliers. The <a href="/#pq">photo price search</a> on this website, which matches a product photo with factory listings and shows an estimate in naira, is one example.</p>
<h2>How a project runs</h2>
<ol>
 <li><strong>Talk it through.</strong> You tell us what slows your team down and what the tool must do.</li>
 <li><strong>Scope and quote.</strong> We agree what the first version includes, the timeline and the price.</li>
 <li><strong>Build and test.</strong> You see working versions along the way, not only at the end.</li>
 <li><strong>Launch and support.</strong> We help your team start using it and fix what comes up.</li>
</ol>`,
  },
  perishables: {
    title: 'Importing fresh produce, flowers and livestock to Lagos | Dancorp',
    desc: 'Fresh and agricultural produce, botanicals and flowers, and livestock for buyers in Lagos, with perishables kept in our own cold rooms at the right temperature.',
    h1: 'Perishables, kept fresh in our own cold rooms',
    lead: 'We import fresh and agricultural produce, botanicals and flowers for retail and wholesale buyers in Lagos, and we also import livestock. Our own cold rooms keep every perishable at the temperature it needs.',
    img: '/assets/phproduce.jpg', alt: 'Crates of strawberries, berries and mushrooms',
    related: ['import-perishables-nigeria-cold-room', 'import-from-china-to-nigeria', 'china-to-nigeria-shipping-time'],
    faq: [
      ['What perishables do you handle?', 'Fresh and agricultural produce, botanicals and flowers, and livestock.'],
      ['Where are the goods stored?', 'In our own cold rooms and storage in Lagos, kept at the right temperature and humidity for each product.'],
      ['Do perishables need permits?', 'Many do. Plant, food and animal imports into Nigeria can need permits and health certificates from Nigerian agencies before they arrive. Tell us what you want to import and we will tell you what applies before you order.'],
      ['Can I buy for retail and wholesale?', 'Yes. We supply both retail and wholesale buyers in Lagos.'],
    ],
    body: g => `
<h2>What we import</h2>
<div class="feat">
 <div><h3>Fresh and agricultural produce</h3><p>For supermarkets, restaurants, caterers and wholesale buyers.</p></div>
 <div><h3>Botanicals and flowers</h3><p>For florists, gift businesses, events and decorators.</p></div>
 <div><h3>Livestock</h3><p>Sourced and brought in for buyers in Nigeria, with the paperwork it needs.</p></div>
 <div><h3>Cold rooms and storage</h3><p>Our own cold rooms keep each product at its right temperature and humidity, so it stays fresh for longer.</p></div>
</div>
<h2>Why the cold chain matters</h2>
<p>Fresh goods lose value every hour they spend too warm. A short air journey only helps if the goods are kept cold on both sides of it. That is why we hold perishables in our own cold rooms in Lagos instead of leaving them in a general warehouse, and why we plan collection and delivery around the time each product can safely stay out of the cold.</p>
<h2>Plan before you order</h2>
<ul>
 <li>Tell us the product, the quantity and how often you need it.</li>
 <li>We check what permits or certificates apply before anything is bought.</li>
 <li>We agree the shipping mode and timing, usually air for anything that spoils fast.</li>
 <li>Goods go into cold storage on arrival and out to you when you are ready.</li>
</ul>`,
  },
  'us-vehicles': {
    title: 'Ship a car from the USA to Nigeria with a VIN check | Dancorp',
    desc: 'We ship cars from the US to Nigeria. Before you buy, we run a VIN history check and work out the full landed cost from auctions such as Copart, with Nigerian levies.',
    h1: 'Vehicle shipping from the US, with a VIN check first',
    lead: 'We ship cars from the US to Nigeria. Before you buy, we check the car\u2019s history by its VIN and work out what it will really cost by the time it reaches you.',
    img: '/assets/phcars.jpg', alt: 'Rows of new cars lined up at a port for shipping',
    related: ['ship-car-from-usa-to-nigeria'],
    faq: [
      ['What is a VIN check?', 'Every car has a 17-character vehicle identification number (VIN). A VIN check looks up the car\u2019s recorded history, such as accidents, title problems and mileage records, before you pay for it.'],
      ['Which auctions do you work with?', 'We work out landed costs for cars from US auctions such as Copart, including the auction\u2019s buyer premiums.'],
      ['What does the landed cost include?', 'The car price, auction fees, shipping and the Nigerian import duties and levies, so you can compare it with buying locally before you commit.'],
      ['How long does shipping a car take?', 'It depends on where the car is in the US and the sailing schedule. We give you the timeline with your quote.'],
    ],
    body: g => `
<h2>Why check the VIN before you buy</h2>
<p>Many cars sold at US auctions have been in accidents, floods or have title problems. A photo cannot show that, but the vehicle history linked to the VIN often can. Checking it before you bid means you do not ship a car you would not have bought had you known.</p>
<h2>What we do</h2>
<div class="feat">
 <div><h3>VIN history check</h3><p>We look up the car\u2019s recorded history by its VIN before you commit to buy.</p></div>
 <div><h3>Landed-cost estimate</h3><p>Car price, auction buyer premiums, shipping and Nigerian import levies, added up in one figure.</p></div>
 <div><h3>Shipping to Nigeria</h3><p>We arrange shipping of the vehicle from the US to Nigeria.</p></div>
</div>
<h2>How it works</h2>
<ol>
 <li>Send us the auction link or the VIN of the car you like.</li>
 <li>We run the VIN check and send you the history and the full landed cost.</li>
 <li>You decide whether to buy.</li>
 <li>We arrange shipping to Nigeria.</li>
</ol>`,
  },
};

export function servicePage(slug, guides, calcs) {
  const s = SERVICES.find(x => x.slug === slug), P = SVC_PAGES[slug];
  const crumbs = [['/', 'Home'], ['/services', 'Services'], ['/services/' + slug, s.short]];
  const wa = `Hello Dancorp, I would like a quote for ${s.short.toLowerCase()}.`;
  const others = SERVICES.filter(x => x.slug !== slug);
  const body = `
${phead({ crumbs, label: 'Services', h1: P.h1, lead: esc(P.lead), img: P.img, alt: P.alt, wa })}
<section class="doc">
 <div class="w docg">
  <article class="prose">${P.body(calcs)}
   <h2>Questions about ${esc(s.short.toLowerCase())}</h2>
   ${faqHtml(P.faq)}
  </article>
  <aside class="side">${quoteBox(slug, wa)}${relList(guides, P.related)}
   <div class="box"><h2>Other services</h2><ul>${others.map(o => `<li><a href="/services/${o.slug}">${esc(o.short)}</a></li>`).join('')}</ul></div>
  </aside>
 </div>
</section>
${ctaBand('Ready to start?', 'Send what you need and we reply with a quote in naira.', wa)}`;
  return { path: '/services/' + slug, title: P.title, desc: P.desc, body, crumbs, navKey: slug === 'cargo' ? 'cargo' : 'services', wa, og: P.img, schema: [serviceSchema(s, P.desc), faqSchema(P.faq)] };
}

export function servicesIndex(guides) {
  const crumbs = [['/', 'Home'], ['/services', 'Services']];
  const body = `
${phead({ crumbs, label: 'Services', h1: 'Everything between the factory and your shop', lead: 'Five lines of business, run by one team in Lagos. Most clients start with sourcing and freight, and come back for the rest.' })}
<section class="doc" style="padding-top:0;border-top:0">
 <div class="w">
  <div class="srows">${SERVICES.map((s, i) => `<a class="srow" href="/services/${s.slug}"><small>0${i + 1}</small><b>${esc(s.n)}</b><span>${esc(s.blurb)}</span><span class="arrow" aria-hidden="true">→</span></a>`).join('')}</div>
 </div>
</section>
<section class="ink" aria-labelledby="h-why2">
 <div class="w">
  <span class="lbl">How it fits together</span>
  <h2 id="h-why2">One point of contact, end to end.</h2>
  <div class="why">
   <div><h3>Buy</h3><p>We find and pay the supplier, in China or anywhere else.</p></div>
   <div><h3>Ship</h3><p>Express, standard air or sea from China to Lagos.</p></div>
   <div><h3>Store and deliver</h3><p>Cold rooms for perishables, and delivery to your door.</p></div>
   <div><h3>Run it better</h3><p>Apps and automations that keep your orders, stock and payments in order.</p></div>
  </div>
 </div>
</section>
${ctaBand()}`;
  return { path: '/services', title: 'Services: sourcing, cargo, apps and cold rooms | Dancorp', desc: 'Product sourcing, cargo from China to Nigeria by air and sea, apps and automation, cold-room perishables and US vehicle shipping, from one Lagos team.', body, crumbs, navKey: 'services', schema: [{ '@type': 'ItemList', itemListElement: SERVICES.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + '/services/' + s.slug, name: s.n })) }] };
}

/* ---------------- about ---------------- */
export function about(guides) {
  const crumbs = [['/', 'Home'], ['/about', 'About']];
  const facts = [['Legal name', NAME], ['Headquarters', 'Lagos, Nigeria'], ['Founder & CEO', 'Michael Makundi Danladi'], ['Founded', '2025'], ['CAC registration', CAC + ', registered 27 August 2025'], ['Core corridor', 'Worldwide to Nigeria, with China as the main corridor'], ['Shipping', 'Express air, standard air and sea freight'], ['Banking partners', 'Zenith Bank, Polaris Bank']];
  const body = `
${phead({ crumbs, label: 'About Dancorp', h1: 'A Lagos trade and logistics group', lead: `${NAME} connects Nigerian businesses directly to factory-level supply in every country, so they buy at source prices without the risk of dealing with overseas suppliers alone.`, img: '/assets/phteam.jpg', alt: 'Smiling man in a white shirt with the Dancorp logo', cta: false })}
<section class="doc">
 <div class="w split">
  <div class="prose">
   <h2 style="margin-top:0">What we do</h2>
   <p>The group runs five lines of business: <a href="/services/sourcing">product sourcing and procurement</a>, <a href="/services/cargo">cargo and freight logistics</a>, <a href="/services/apps-automation">app development and automation</a>, <a href="/services/perishables">imports of fresh and agricultural produce, botanicals and flowers, and livestock</a>, backed by our own cold rooms, and <a href="/services/us-vehicles">vehicle shipping from the US</a>.</p>
   <p>China is our main market and the source of most of our volume. We handle the supplier and deliver in Lagos.</p>
   <div class="mv">
    <div><b>Mission</b><span class="mute">Give African retailers and businesses direct, reliable access to global supply at the best possible landed cost.</span></div>
    <div><b>Vision</b><span class="mute">Become Africa's most trusted supply-chain network, built on the trade data that flows through it.</span></div>
   </div>
  </div>
  <div><span class="lbl">At a glance</span><dl class="facts">${facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div>
 </div>
</section>
<section class="trust" aria-label="Dancorp in numbers" style="border-top:1px solid var(--rule)">
 <ul class="w">
  <li><b>5</b><span>Business divisions</span></li>
  <li><b>48h</b><span>Fastest air delivery</span></li>
  <li><b>27,000+</b><span>Kg of cargo shipped in 2026</span></li>
  <li><b>¥1.35M+</b><span>Worth of goods sourced since 2025</span></li>
 </ul>
</section>
<section class="crew" aria-labelledby="h-team">
 <div class="w crewg">
  <figure class="rv cphoto">${img('/assets/phcrew.jpg', 'Team member in a Dancorp polo checking a delivery list beside stacked cartons')}</figure>
  <div class="rv ctext">
   <span class="lbl">Our team</span>
   <h2 id="h-team">One team, from the first message to your door.</h2>
   <p class="lead">The same Dancorp team finds your supplier, pays them, books the freight and delivers in Lagos, so you always know who to ask.</p>
   <ol class="roles">
    <li><b>01</b><span>Sourcing desk</span><em>Finds and checks suppliers</em></li>
    <li><b>02</b><span>Freight desk</span><em>Ships and tracks every order</em></li>
    <li><b>03</b><span>Lagos desk</span><em>Weighs, bills and delivers to your door</em></li>
   </ol>
  </div>
 </div>
</section>
<section aria-labelledby="h-lead">
 <div class="w">
  <div class="leader" style="border-top:0;padding-top:0">
   <div class="who"><span class="lbl">Leadership</span><b>Michael Makundi Danladi</b><span class="mute">Founder &amp; CEO</span></div>
   <blockquote id="h-lead">Michael leads Dancorp's sourcing, logistics and technology work. He is also a software developer and penetration tester who builds apps and automations for the group and its clients, and he speaks Mandarin to work directly with Chinese suppliers.</blockquote>
  </div>
 </div>
</section>
<section id="hq" aria-labelledby="h-hq">
 <div class="w hqg">
  <figure class="rv">${img('/assets/hq.jpg', 'The Dancorp headquarters, a modern grey three-storey building behind black gates')}<figcaption>Dancorp headquarters, Lagos</figcaption></figure>
  <div class="rv">
   <span class="lbl">Our headquarters</span>
   <h2 id="h-hq">Based in Lagos, registered in Nigeria.</h2>
   <p class="lead">We run from our own headquarters in Lagos, where our team handles sourcing, freight and delivery for every client.</p>
   <dl class="facts">
    <div><dt>Registration</dt><dd>CAC ${CAC}, registered 27 August 2025</dd></div>
    <div><dt>Banking partners</dt><dd>Zenith Bank, Polaris Bank</dd></div>
   </dl>
  </div>
 </div>
</section>
${ctaBand('Work with Dancorp.', 'Tell us what you want to buy or ship, and we reply with a quote in naira.')}`;
  return { path: '/about', title: 'About Dancorp Global Cycle Network, Lagos', desc: 'Dancorp Global Cycle Network is a Lagos trade and logistics group, CAC BN 8750856, founded 2025. Sourcing, freight, apps, cold rooms and US vehicle shipping.', body, crumbs, navKey: 'about', og: '/assets/hq.jpg', schema: [{ '@type': 'AboutPage', url: SITE + '/about', name: 'About ' + NAME }] };
}

/* ---------------- FAQ ---------------- */
export const FAQ_GROUPS = [
  ['Ordering and sourcing', [
    ['How do I start an order?', 'Send a product link or photo, the quantity and your target price, through the <a href="/contact#quote">quote form</a> or on WhatsApp. We reply with a quote in naira.'],
    ['Can you buy from Chinese marketplaces for me?', 'Yes. Send us a product link or a photo and we reply with a quote in naira.'],
    ['Can I find a product from a photo?', 'Yes. The <a href="/#pq">photo price search</a> matches your photo with factory listings and shows an estimated price in naira. Our sourcing desk can also search from a photo you send on WhatsApp.'],
    ['Do you source outside China?', 'Yes. We source from every country, across Africa, Europe, Asia and beyond. China is our main market.'],
    ['Do you accept small orders?', 'Yes. Small orders are welcome, and you can combine items from several suppliers in one shipment. Some factories set a minimum quantity, which we show in your quote.'],
    ['Do you check quality?', 'Yes. We confirm specifications with the supplier and check goods before they leave China. See <a href="/guides/quality-check-before-shipping">how we check quality</a>.'],
  ]],
  ['Payments', [
    ['Which currency do you quote in?', 'In naira.'],
    ['How are suppliers paid?', 'You pay Dancorp, and we pay the supplier directly in yuan or their own currency, so you never handle a foreign payment yourself.'],
    ['Can the price change after I pay?', 'The product price is agreed with the supplier before you pay. Freight is billed separately once your goods arrive in Lagos.'],
    ['Do I need a Form M?', 'For formal imports through Nigerian banks and ports, a Form M is registered with your bank when the order is placed. Read <a href="/guides/import-from-china-to-nigeria">how importing works</a>, and ask us which route suits your order.'],
  ]],
  ['Shipping', [
    ['How long does shipping take?', 'From China to Lagos: express air in under 48 hours, standard air in about 7 days, and sea freight in about 2 months.'],
    ['How is freight charged?', 'Air cargo is usually charged on chargeable weight, the higher of actual weight and volume weight. Sea freight is charged on volume in cubic metres (CBM). Our <a href="/guides/china-to-lagos-air-cargo-cost">air cargo guide</a> has a calculator.'],
    ['When do I pay for freight?', 'After your goods arrive in Lagos.'],
    ['Can I ship goods I already bought?', 'Yes. Tell us before your supplier ships, and we tell you what to do next.'],
    ['What can\u2019t be shipped by air?', 'Batteries, liquids, powders, magnets and flammable goods need special handling, and some cannot fly at all. Tell us what your goods contain before they ship.'],
    ['Does Chinese New Year affect shipping?', 'Yes. Factories and logistics in China slow down or stop for several weeks around the holiday. See <a href="/guides/chinese-new-year-shipping-nigeria">when to order before Chinese New Year</a>.'],
  ]],
  ['Delivery and customs', [
    ['Where do you deliver?', 'We deliver to your door in Lagos. For other cities, ask us.'],
    ['Are some goods banned from import into Nigeria?', 'Yes. Nigeria keeps an import prohibition list, and food, drugs, cosmetics and some other goods need approval from agencies such as NAFDAC. Ask us before you buy anything regulated.'],
    ['What is SONCAP?', 'SONCAP is the Standards Organisation of Nigeria\u2019s certification for regulated products. It involves a Product Certificate before shipping and a SONCAP Certificate for clearing each consignment. See <a href="/guides/import-from-china-to-nigeria">our import guide</a>.'],
  ]],
  ['Other services', [
    ['Do you build apps for other businesses?', 'Yes. We build web apps, dashboards, order and inventory systems and WhatsApp and Google Sheets automations. See <a href="/services/apps-automation">apps and automation</a>.'],
    ['Do you import fresh produce and flowers?', 'Yes. We import fresh and agricultural produce, botanicals and flowers, and livestock, with perishables kept in our own cold rooms. See <a href="/services/perishables">perishables</a>.'],
    ['Can you ship a car from the US?', 'Yes, with a VIN history check and a landed-cost estimate before you buy. See <a href="/services/us-vehicles">US vehicle shipping</a>.'],
  ]],
];

export function faqPage(guides) {
  const crumbs = [['/', 'Home'], ['/faq', 'FAQ']];
  const all = FAQ_GROUPS.flatMap(g => g[1]);
  const body = `
${phead({ crumbs, label: 'FAQ', h1: 'Questions importers ask us', lead: 'Short answers on sourcing, payment, shipping and customs. If yours is not here, ask us on WhatsApp.' })}
<section class="doc">
 <div class="w docg">
  <div>${FAQ_GROUPS.map(([h, qs], i) => `<div class="faqgroup"><h2 style="font-size:clamp(26px,3vw,36px)" id="g${i}">${esc(h)}</h2>${faqHtml(qs)}</div>`).join('')}</div>
  <aside class="side"><div class="box"><h2>Jump to</h2><ul>${FAQ_GROUPS.map(([h], i) => `<li><a href="#g${i}">${esc(h)}</a></li>`).join('')}</ul></div>${quoteBox('sourcing', 'Hello Dancorp, I have a question.')}</aside>
 </div>
</section>
${ctaBand()}`;
  return { path: '/faq', title: 'FAQ: buying and shipping from China to Nigeria | Dancorp', desc: 'Answers on buying from China, paying suppliers in yuan, shipping times to Lagos, how freight is charged, Form M, SONCAP and delivery in Lagos.', body, crumbs, navKey: 'faq', schema: [faqSchema(all)] };
}

/* ---------------- contact ---------------- */
export function contact(guides) {
  const crumbs = [['/', 'Home'], ['/contact', 'Contact']];
  const body = `
${phead({ crumbs, label: 'Contact', h1: 'Tell us what you want to buy or ship', lead: 'The fastest way to reach us is WhatsApp. You can also call, email, or fill in the quote form and send it in one tap.', cta: false })}
<section class="doc" style="padding-top:0;border-top:0">
 <div class="w cgrid">
  <div>
   <dl class="clist">
    <div><dt>WhatsApp</dt><dd><a href="${waLink('Hello Dancorp, I would like a quote.')}" target="_blank" rel="noopener">+${WA}</a></dd></div>
    <div><dt>Phone</dt><dd>${PHONES.map(p => `<a href="tel:${p}">${p}</a>`).join('<br>')}</dd></div>
    <div><dt>Email</dt><dd><a href="mailto:${EMAIL}">${EMAIL}</a></dd></div>
    <div><dt>Headquarters</dt><dd>Lagos, Nigeria</dd></div>
    <div><dt>Registration</dt><dd>CAC ${CAC}</dd></div>
   </dl>
   <div class="prose" style="margin-top:32px">
    <h2 style="font-size:24px;margin-top:0">What to include</h2>
    <ul>
     <li>A product link or clear photos</li>
     <li>The quantity and your target price in naira</li>
     <li>How fast you need it: express, standard air or sea</li>
     <li>For freight only: carton sizes and weights</li>
    </ul>
    <p>Not sure of the price yet? Try the <a href="/#pq">photo price search</a> first.</p>
    <h2 style="font-size:24px">What happens next</h2>
    <ol>
     <li>We confirm the product, quantity and shipping speed with you.</li>
     <li>We send you a quote in naira.</li>
     <li>Once you agree, we pay the supplier, check the goods and ship them to Lagos.</li>
    </ol>
   </div>
  </div>
  <div id="quote-wrap">${quoteForm()}</div>
 </div>
</section>`;
  return { path: '/contact', title: 'Contact Dancorp: WhatsApp, phone and quote request', desc: 'Contact Dancorp Global Cycle Network in Lagos. WhatsApp +8617098929646, phone +2349117650342, email dancorpnetwork@gmail.com, or send a quote request.', body, crumbs, navKey: 'contact', schema: [{ '@type': 'ContactPage', url: SITE + '/contact', name: 'Contact ' + NAME }] };
}

/* ---------------- guides index ---------------- */
export function guidesIndex(guides) {
  const crumbs = [['/', 'Home'], ['/guides', 'Guides']];
  const groups = [...new Set(guides.map(g => g.group))];
  const body = `
${phead({ crumbs, label: 'Guides', h1: 'Guides for Nigerians buying from China', lead: 'How to buy, pay, ship and clear goods, written by the team that does it every day. No made-up prices: where a figure changes often, we tell you how it is worked out.' })}
${groups.map((gr, i) => `<section class="doc"${i === 0 ? ' style="padding-top:0;border-top:0"' : ''} aria-labelledby="gg${i}"><div class="w"><span class="lbl" id="gg${i}">${esc(gr)}</span><div class="cards" style="margin-top:12px">${guides.filter(g => g.group === gr).map(g => `<a href="/guides/${g.slug}"><b>${esc(g.h1)}</b><span>${esc(g.card)}</span><em>Read the guide →</em></a>`).join('')}</div></div></section>`).join('')}
${ctaBand()}`;
  return { path: '/guides', title: 'Guides: importing from China to Nigeria | Dancorp', desc: 'Practical guides on buying from 1688, Taobao and Alibaba, paying Chinese suppliers, air and sea cargo costs to Lagos, Form M, SONCAP and shipping times.', body, crumbs, navKey: 'guides', schema: [{ '@type': 'CollectionPage', url: SITE + '/guides', name: 'Guides', hasPart: guides.map(g => ({ '@type': 'Article', headline: g.h1, url: SITE + '/guides/' + g.slug })) }] };
}

export function notFound() {
  const body = `<section class="nf"><div class="w"><span class="lbl">Page not found</span><h1 style="font-size:clamp(38px,5vw,64px);margin-bottom:20px">We couldn't find that page.</h1><p class="mute" style="max-width:52ch">It may have moved. Try the links below, or message us on WhatsApp.</p><div class="cta" style="display:flex;flex-wrap:wrap;gap:12px;margin-top:24px"><a class="btn solid" href="/">Go to the home page</a><a class="btn" href="/guides">Read our guides</a><a class="btn" href="/contact">Contact us</a></div></div></section>`;
  return { path: '/404', title: 'Page not found | Dancorp', desc: 'This page could not be found.', body, crumbs: null, noindex: true };
}

/* ---------------- photo search results + product page ---------------- */
export function photoSearch() {
  const crumbs = [['/', 'Home'], ['/photo-search', 'Photo search']];
  const body = `
${phead({ crumbs, label: 'Photo search', h1: 'Find a product from a photo', lead: 'Upload a photo of any product. We show the closest factory matches with an estimated price in naira. Tap one to see its photos, options and details.', cta: false })}
<section class="doc" style="padding-top:0;border-top:0">
 <div class="w psw">
  <div class="pshead">
   <label class="drop pssmall" id="psdrop">
    <input type="file" id="psfile" accept="image/*" aria-label="Upload a product photo">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 8h3l1.6-2.4h6.8L17 8h3v11H4z"/><circle cx="12" cy="13.2" r="3.6"/></svg>
    <b>Upload a product photo</b><span>JPG or PNG from your phone or computer.</span>
   </label>
   <div>
    <p class="pqmsg" id="psmsg" role="status" aria-live="polite">Choose a photo to start.</p>
    <p class="pqnote">Estimates cover the product only. Shipping is quoted separately.</p>
    <a class="btn" id="pswa" href="${waLink('Hello Dancorp, I want a quote for a product from a photo. I will send the photo here.')}" target="_blank" rel="noopener">Send the photo on WhatsApp instead</a>
    <p class="plist"><a href="/quote-list">My quote list <span data-listn>(0)</span></a></p>
   </div>
  </div>
  <div class="psgrid" id="psres" aria-live="polite"></div>
 </div>
</section>`;
  return { path: '/photo-search', title: 'Find a product from a photo | Dancorp', desc: 'Upload a product photo and see the closest factory matches with estimated prices in naira.', body, crumbs, noindex: true };
}

export function productPage() {
  const crumbs = [['/', 'Home'], ['/photo-search', 'Photo search'], ['/product', 'Product']];
  const body = `
<section class="doc prodw" style="border-top:0">
 <div class="w">
  ${crumbsHtml(crumbs)}
  <p class="pqmsg" id="prmsg" role="status" aria-live="polite">Loading the product...</p>
  <div class="prod" id="prod" hidden>
   <div class="pgal">
    <div class="pmain" id="pmain" tabindex="0" aria-label="Product photos"></div>
    <div class="pthumbs" id="pthumbs"></div>
   </div>
   <div class="pinfo">
    <h1 id="ptitle"></h1>
    <div class="pprice" id="pprice"></div>
    <dl class="pdim" id="pdim" hidden></dl>
    <div id="ptiers"></div>
    <div id="popts"></div>
    <div class="pqty"><label for="pqty">Quantity</label><input id="pqty" type="number" inputmode="numeric" min="1" step="1" value="1"></div>
    <div class="pact">
     <a class="btn solid" id="pwa" href="https://wa.me/${WA}" target="_blank" rel="noopener">${ICON_WA_SMALL}Send this product to us on WhatsApp</a>
     <button class="btn" type="button" id="padd">Add to my quote list</button>
    </div>
    <p class="plist"><a href="/quote-list" id="plistlink">My quote list <span data-listn>(0)</span></a> · <a href="/photo-search">Back to results</a></p>
    <p class="pqnote">Prices are estimates for the product only, before shipping. We confirm the final price with you.</p>
   </div>
  </div>
  <div id="pdet"></div>
 </div>
</section>`;
  return { path: '/product', title: 'Product details | Dancorp', desc: 'Product photos, options and an estimated price in naira.', body, crumbs, noindex: true };
}

export function quoteList() {
  const crumbs = [['/', 'Home'], ['/photo-search', 'Photo search'], ['/quote-list', 'My quote list']];
  const body = `
${phead({ crumbs, label: 'Quote list', h1: 'My quote list', lead: 'Products you added from photo search. Send the whole list to us on WhatsApp and we reply with one quote in naira.', cta: false })}
<section class="doc" style="padding-top:0;border-top:0">
 <div class="w">
  <p class="pqmsg" id="qlmsg" role="status" aria-live="polite"></p>
  <div class="ql" id="ql"></div>
  <div class="pact" id="qlact" hidden>
   <a class="btn solid" id="qlwa" href="https://wa.me/${WA}" target="_blank" rel="noopener">${ICON_WA_SMALL}Send my list on WhatsApp</a>
   <button class="btn" type="button" id="qlclear">Clear the list</button>
  </div>
  <p class="pqnote">Prices are estimates for the products only, before shipping. Your list is kept on this phone or computer only.</p>
 </div>
</section>`;
  return { path: '/quote-list', title: 'My quote list | Dancorp', desc: 'Products saved from photo search, ready to send for a quote.', body, crumbs, noindex: true };
}
