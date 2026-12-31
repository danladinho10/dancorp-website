// Search guides. Facts about Dancorp come from the live site and Michael's own figures.
// Regulatory facts carry a source link. No prices are given: where a figure changes, we explain how it is worked out.
import { waLink } from './lib.mjs';

export const SRC = {
  dhl: ['DHL: Importing from China to Nigeria in 2027', 'https://www.dhl.com/discover/en-ng/logistics-advice/import-export-advice/Importing-from-China-to-Nigeria-in-2027-A-Practical-Guide'],
  formm: ['GTBank: Form M', 'https://gtbank.com/business-banking/international-trade/imports-exports/form-m'],
  soncap: ['Standards Organisation of Nigeria: What is SONCAP?', 'https://son.gov.ng/?p=1000'],
  tradegov: ['US Trade.gov: Nigeria prohibited and restricted imports', 'https://www.trade.gov/country-commercial-guides/nigeria-prohibited-and-restricted-imports'],
};
const sources = keys => `<div class="rel"><h2>Sources</h2><ul>${keys.map(k => `<li><a href="${SRC[k][1]}" target="_blank" rel="noopener">${SRC[k][0]}</a></li>`).join('')}</ul></div>`;

export const CALCS = {
  calcVol: `<div class="calc" data-vol>
 <h3>Chargeable weight calculator (air)</h3>
 <p class="sub">Enter one carton's size and weight, and how many cartons you have.</p>
 <div class="in">
  <label>Length, cm<input type="number" inputmode="decimal" min="0" value="50"></label>
  <label>Width, cm<input type="number" inputmode="decimal" min="0" value="40"></label>
  <label>Height, cm<input type="number" inputmode="decimal" min="0" value="40"></label>
  <label>Weight per carton, kg<input type="number" inputmode="decimal" min="0" value="8"></label>
  <label>Cartons<input type="number" inputmode="numeric" min="0" value="5"></label>
 </div>
 <div class="res" aria-live="polite">
  <div><b data-o>40</b><span>Actual weight, kg</span></div>
  <div><b data-o>66.7</b><span>Volume weight, kg</span></div>
  <div><b data-o>66.7</b><span>Chargeable weight, kg</span></div>
 </div>
 <p class="fine" data-which></p>
 <p class="fine">Volume weight uses length × width × height in cm ÷ 6,000, a common divisor for air freight. Express couriers often use 5,000. We confirm the figure for your shipment in your quote.</p>
</div>`,
  calcCbm: `<div class="calc cbm" data-cbm>
 <h3>Carton volume calculator (sea)</h3>
 <p class="sub">Sea freight is priced by volume in cubic metres (CBM).</p>
 <div class="in">
  <label>Length, cm<input type="number" inputmode="decimal" min="0" value="60"></label>
  <label>Width, cm<input type="number" inputmode="decimal" min="0" value="40"></label>
  <label>Height, cm<input type="number" inputmode="decimal" min="0" value="40"></label>
  <label>Cartons<input type="number" inputmode="numeric" min="0" value="10"></label>
 </div>
 <div class="out" aria-live="polite"><b data-out>0.96</b><span>CBM in total</span></div>
 <div class="gauges"></div>
 <p class="fine">Container sizes are typical usable volumes: about 33 CBM for a 20ft container and 67 CBM for a 40ft container.</p>
</div>`,
  calcEta: `<div class="calc" data-eta>
 <h3>When will it arrive?</h3>
 <p class="sub">Pick the day your goods leave our Guangzhou warehouse.</p>
 <div class="bars"></div>
 <div class="est"><label>Leaves China on<input type="date"></label><ul aria-live="polite"></ul></div>
</div>`,
};

const wa = t => waLink(t);

export const GUIDES = [
/* ---------------- Buying from China ---------------- */
{
  slug: 'buy-from-1688-in-nigeria', group: 'Buying from China', nav: 'Buy from 1688 in Nigeria',
  h1: 'How to buy from 1688 in Nigeria',
  title: 'How to buy from 1688 in Nigeria (and ship to Lagos) | Dancorp',
  desc: 'Why 1688 is cheaper than Alibaba, why most Nigerian buyers use an agent, and how Dancorp buys on 1688, pays in yuan and ships to Lagos with one naira quote.',
  card: 'Why 1688 prices are lower, why you usually need an agent, and how an order reaches Lagos.',
  service: 'sourcing', wa: 'Hello Dancorp, I want to buy from 1688. Product link:',
  related: ['alibaba-vs-1688-nigeria', 'pay-chinese-suppliers-from-nigeria', 'china-to-lagos-air-cargo-cost', 'find-products-by-photo'],
  body: `
<p>1688.com is China's domestic wholesale marketplace, owned by Alibaba Group. Chinese shops, market traders and small brands buy their stock there, so prices are often lower than on sites built for foreign buyers. For a Nigerian business, that can mean factory prices on electronics, gift items, toys, packaging and more.</p>
<h2>Why 1688 is hard to use from Nigeria</h2>
<ul>
 <li><strong>It is in Chinese.</strong> Listings, chat with suppliers and order pages are in Chinese.</li>
 <li><strong>It is priced and paid in yuan.</strong> Payment is usually through Alipay, which most Nigerian businesses cannot use directly.</li>
 <li><strong>Sellers ship inside China.</strong> Most 1688 suppliers deliver to an address in China, not to Lagos.</li>
</ul>
<p>That is why most international buyers use a sourcing agent, as DHL's own import guide for Nigeria points out.</p>
<h2>How Dancorp buys on 1688 for you</h2>
<ol>
 <li><strong>Send the link or a photo.</strong> Share the 1688 product link, or a photo if you only have one.</li>
 <li><strong>We check the supplier.</strong> We compare sellers, check the listing details and ask the supplier the questions that matter, in Mandarin.</li>
 <li><strong>You get one quote in naira.</strong> You approve and pay Dancorp; we pay the supplier in yuan.</li>
 <li><strong>The supplier delivers to our Guangzhou warehouse.</strong> We match the tracking number to your order and consolidate it with your other items.</li>
 <li><strong>We ship to Lagos.</strong> Express air in under 48 hours, standard air in about 7 days, or sea freight in about 2 months.</li>
 <li><strong>You receive and pay freight.</strong> Cartons are weighed per client in Lagos and freight is billed after they land.</li>
</ol>
<h2>Tips before you order from 1688</h2>
<ul>
 <li><strong>Check the minimum order.</strong> Many 1688 listings show a price for a minimum quantity. Smaller orders may cost more per piece.</li>
 <li><strong>Ask for the weight and carton size.</strong> Shipping often costs more than you expect on light, bulky goods. Our <a href="/guides/china-to-lagos-air-cargo-cost">air cargo guide</a> explains why.</li>
 <li><strong>Check that Nigeria allows the product in.</strong> Some goods are prohibited or need approval. See <a href="/guides/import-from-china-to-nigeria">how importing works</a>.</li>
 <li><strong>Plan around Chinese holidays.</strong> Suppliers close for several weeks around <a href="/guides/chinese-new-year-shipping-nigeria">Chinese New Year</a>.</li>
</ul>
<div class="callout"><p>Only have a picture? Our <a href="/#pq">photo price search</a> matches it with 1688 listings and shows an estimated price in naira.</p></div>`,
  faq: [
    ['Can I pay a 1688 supplier from Nigeria?', '1688 suppliers are usually paid in yuan through Alipay. Dancorp pays the supplier for you after you pay us in naira.'],
    ['Is 1688 cheaper than Alibaba?', 'Often, because 1688 is built for buyers inside China. Alibaba.com is built for foreign buyers and its prices usually reflect that.'],
    ['Do 1688 sellers ship to Nigeria?', 'Most only deliver inside China. Goods go to a warehouse in China first, such as ours in Guangzhou, and then ship to Lagos.'],
  ],
  sources: ['dhl'],
},
{
  slug: 'alibaba-vs-1688-nigeria', group: 'Buying from China', nav: 'Alibaba vs 1688',
  h1: 'Alibaba or 1688: which should a Nigerian buyer use?',
  title: 'Alibaba vs 1688 for Nigerian buyers: which to use | Dancorp',
  desc: 'The difference between Alibaba.com, 1688 and AliExpress for buyers in Nigeria: language, prices, payment, minimum orders and shipping to Lagos.',
  card: 'Language, price, payment and shipping compared, so you pick the right platform for your order.',
  service: 'sourcing', wa: 'Hello Dancorp, I want help choosing between Alibaba and 1688 for this product:',
  related: ['buy-from-1688-in-nigeria', 'taobao-to-nigeria', 'china-sourcing-agent-nigeria'],
  body: `
<p>Alibaba Group runs several marketplaces, and Nigerian buyers often mix them up. They serve different buyers, and the right one depends on how much you are buying and how much risk you can carry.</p>
<div class="tblw"><table class="tbl">
<thead><tr><th></th><th>Alibaba.com</th><th>1688</th><th>AliExpress</th></tr></thead>
<tbody>
<tr><td>Built for</td><td>Foreign business buyers</td><td>Buyers inside China</td><td>Shoppers worldwide</td></tr>
<tr><td>Language</td><td>English</td><td>Chinese</td><td>English and others</td></tr>
<tr><td>Currency</td><td>US dollars, mostly</td><td>Yuan</td><td>Local currencies</td></tr>
<tr><td>Typical order</td><td>Wholesale</td><td>Wholesale, often small lots</td><td>Single items</td></tr>
<tr><td>Ships abroad</td><td>Often</td><td>Rarely</td><td>Yes</td></tr>
</tbody></table></div>
<h2>When Alibaba.com makes sense</h2>
<p>Alibaba.com is in English and many suppliers are used to exporting. It suits buyers who want to deal with a factory directly and can manage payment and shipping themselves. DHL notes that Alibaba's Trade Assurance only protects you when you pay through the platform.</p>
<h2>When 1688 makes sense</h2>
<p>1688 is where Chinese traders buy, so prices are often lower and there is more choice in small quantities. The catch is that it is in Chinese, paid in yuan through Alipay, and sellers usually deliver only inside China. That is where an agent like Dancorp comes in: we buy, pay, receive the goods at our Guangzhou warehouse and ship them to you. See <a href="/guides/buy-from-1688-in-nigeria">how buying from 1688 works</a>.</p>
<h2>When AliExpress makes sense</h2>
<p>AliExpress is for single items and testing demand. Unit prices are higher, so it rarely makes sense for stock you plan to resell.</p>
<h2>A practical rule</h2>
<ul>
 <li>Testing one or two pieces: AliExpress, or a sample through us.</li>
 <li>Restocking a shop with mixed items: 1688 through an agent, consolidated in one shipment.</li>
 <li>A large order from one factory, with custom branding: either platform, but get the factory checked first.</li>
</ul>`,
  faq: [
    ['Is 1688 the same company as Alibaba?', 'Yes. Both belong to Alibaba Group, but 1688 is the domestic Chinese marketplace and Alibaba.com is the international one.'],
    ['Can Dancorp buy from Alibaba.com too?', 'Yes. Send the link and we compare it with what the same product costs on 1688 and other sources.'],
  ],
  sources: ['dhl'],
},
{
  slug: 'taobao-to-nigeria', group: 'Buying from China', nav: 'Taobao and Tmall to Nigeria',
  h1: 'Buying from Taobao and Tmall and shipping to Nigeria',
  title: 'Buy from Taobao and Tmall, ship to Nigeria | Dancorp',
  desc: 'How to buy from Taobao, Tmall, Xianyu and Pinduoduo from Nigeria: what each platform is for, how payment works, and how goods reach Lagos.',
  card: 'What Taobao, Tmall, Xianyu and Pinduoduo are good for, and how to get the goods to Lagos.',
  service: 'sourcing', wa: 'Hello Dancorp, I want to buy from Taobao. Product link:',
  related: ['buy-from-1688-in-nigeria', 'consolidated-shipping-china-nigeria', 'pay-chinese-suppliers-from-nigeria'],
  body: `
<p>1688 is not the only Chinese marketplace worth knowing. Taobao, Tmall, Xianyu and Pinduoduo each have their strengths, and we buy on all of them.</p>
<h2>Which platform for what</h2>
<ul>
 <li><strong>Taobao</strong> is China's biggest consumer marketplace. It is good for single items, fashion, accessories and products you cannot find on 1688.</li>
 <li><strong>Tmall</strong> holds official brand stores. Use it when you need the genuine branded item.</li>
 <li><strong>Xianyu</strong> is a second-hand marketplace, useful for used equipment and electronics at lower prices.</li>
 <li><strong>Pinduoduo</strong> is a discount marketplace with very low prices on everyday goods.</li>
</ul>
<h2>Why buying directly is difficult</h2>
<p>Like 1688, these sites are in Chinese, priced in yuan, paid with Chinese payment apps, and most sellers deliver only inside China. Sellers also expect you to chat with them in Chinese before a big order.</p>
<h2>How we handle it</h2>
<ol>
 <li>Send us the product links, from one platform or several.</li>
 <li>We check the sellers and confirm sizes, colours and stock in Mandarin.</li>
 <li>You get one quote in naira and pay Dancorp. We pay each seller.</li>
 <li>All your items arrive at our Guangzhou warehouse and are packed into one shipment.</li>
 <li>We ship to Lagos by express air, standard air or sea, and bill freight after the goods land.</li>
</ol>
<div class="callout"><p>Buying from several shops at once is where <a href="/guides/consolidated-shipping-china-nigeria">consolidation</a> saves money: one shipment instead of many small parcels.</p></div>`,
  faq: [
    ['Can I mix Taobao and 1688 items in one shipment?', 'Yes. Everything arrives at our Guangzhou warehouse and ships together.'],
    ['Are Tmall products genuine?', 'Tmall stores are run by brands and authorised sellers, which is why buyers use it for branded goods. We still check the listing before buying.'],
  ],
},
{
  slug: 'china-sourcing-agent-nigeria', group: 'Buying from China', nav: 'Choosing a sourcing agent',
  h1: 'How to choose a China sourcing agent in Nigeria',
  title: 'How to choose a China sourcing agent in Nigeria | Dancorp',
  desc: 'What a China sourcing agent does for Nigerian importers, the questions to ask before you send money, and the warning signs to watch for.',
  card: 'What a good agent does, the questions to ask, and the warning signs before you send money.',
  service: 'sourcing', wa: 'Hello Dancorp, I want to know how your sourcing service works.',
  related: ['buy-from-1688-in-nigeria', 'quality-check-before-shipping', 'pay-chinese-suppliers-from-nigeria'],
  body: `
<p>A sourcing agent stands between you and suppliers in China. A good one saves you money and protects you from bad suppliers. A bad one adds cost and risk. Here is how to tell them apart.</p>
<h2>What a sourcing agent should do</h2>
<ul>
 <li>Find suppliers and compare their prices, minimum orders and delivery times</li>
 <li>Talk to suppliers in Chinese and agree terms in writing</li>
 <li>Pay suppliers in yuan, so you do not have to</li>
 <li>Check goods before they leave China</li>
 <li>Receive goods from several suppliers and ship them to you together</li>
 <li>Tell you before you pay if a product needs a permit or cannot enter Nigeria</li>
</ul>
<h2>Questions to ask any agent</h2>
<ol>
 <li><strong>Are you a registered business?</strong> Ask for the CAC registration number and check it. Dancorp's is BN 8750856.</li>
 <li><strong>Who will I deal with?</strong> You should have one point of contact who can answer for the whole order.</li>
 <li><strong>How is your fee shown?</strong> Ask whether you are getting one all-in product price or a product price plus a service fee.</li>
 <li><strong>When do I pay for freight?</strong> At Dancorp, freight is billed after your goods land and are weighed.</li>
 <li><strong>What happens if goods arrive damaged or wrong?</strong> Ask how they check goods before shipping and what they do when a supplier gets it wrong.</li>
 <li><strong>Where is your warehouse in China?</strong> Ours is in Guangzhou.</li>
</ol>
<h2>Warning signs</h2>
<ul>
 <li>Prices far below everyone else, with pressure to pay quickly</li>
 <li>No registered business name, or a name that changes</li>
 <li>No clear answer on where goods are stored and how they are shipped</li>
 <li>Asking you to pay a personal account abroad</li>
</ul>`,
  faq: [
    ['Is Dancorp a registered company?', 'Yes. Dancorp Global Cycle Network is registered with the Corporate Affairs Commission as BN 8750856, since 27 August 2025, with headquarters in Lagos.'],
    ['Do you speak Chinese?', 'Yes. We work in Mandarin and speak to suppliers directly.'],
  ],
},
{
  slug: 'find-products-by-photo', group: 'Buying from China', nav: 'Find a product from a photo',
  h1: 'How to find a product in China from a photo',
  title: 'Find a product in China from a photo | Dancorp',
  desc: 'Upload a product photo and Dancorp matches it with factory listings in China and shows an estimated price in naira, before you order.',
  card: 'Upload a picture and see matching factory listings with an estimated price in naira.',
  service: 'sourcing', wa: 'Hello Dancorp, I want to find this product from a photo. I will send the photo here.',
  related: ['buy-from-1688-in-nigeria', 'alibaba-vs-1688-nigeria', 'china-sourcing-agent-nigeria'],
  body: `
<p>You saw a product on Instagram, in a shop or in a customer's hand, but you have no link and no name. A photo is often enough to find the factory that makes it.</p>
<h2>Use our photo price search</h2>
<ol>
 <li>Go to the <a href="/#pq">photo price search</a> on our home page.</li>
 <li>Upload a clear photo of the product. A plain background works best.</li>
 <li>We match it with factory listings and show the closest products, each with an estimated price in naira and the minimum order.</li>
 <li>Tap the closest match and send it to us on WhatsApp for an exact quote.</li>
</ol>
<p>Estimates cover the product only. Shipping is added once we know the weight and how fast you want it.</p>
<h2>Tips for a better match</h2>
<ul>
 <li>Photograph the product alone, without other items in the frame.</li>
 <li>Use good light and fill most of the picture with the product.</li>
 <li>Avoid screenshots with heavy text or stickers over the item.</li>
 <li>If the first results are not right, try another angle.</li>
</ul>
<h2>When the photo search is not enough</h2>
<p>Some products are too generic, too new or too custom to match from a picture. Send the photo on WhatsApp instead, with any details you know, such as size, material or brand, and our sourcing desk searches by hand.</p>`,
  faq: [
    ['Is the photo search price final?', 'No. It is an estimate of the product price in naira. We confirm the exact price, and add shipping, in your quote.'],
    ['Does the photo search work for any product?', 'It works best for products sold by many factories, such as electronics accessories, gifts and household goods. For unusual items, send the photo on WhatsApp.'],
  ],
},
{
  slug: 'quality-check-before-shipping', group: 'Buying from China', nav: 'Quality checks in China',
  h1: 'Checking quality before goods leave China',
  title: 'Quality checks before shipping from China to Nigeria | Dancorp',
  desc: 'Why goods should be checked in China before they ship to Nigeria, what to check, and how Dancorp confirms specifications with suppliers.',
  card: 'Why problems must be caught in China, and what to check before goods are shipped.',
  service: 'sourcing', wa: 'Hello Dancorp, I want my order checked before it ships.',
  related: ['china-sourcing-agent-nigeria', 'buy-machinery-from-china-nigeria', 'consolidated-shipping-china-nigeria'],
  body: `
<p>Once goods land in Lagos, sending them back to China is slow and expensive. Problems have to be caught while the supplier can still fix them, which means before the goods leave China.</p>
<h2>What we confirm before you pay</h2>
<ul>
 <li>The exact model, size, colour and material</li>
 <li>What comes in the box: accessories, chargers, manuals, packaging</li>
 <li>The plug type and voltage for electrical goods, so they work in Nigeria</li>
 <li>Carton size and weight, so the shipping cost is not a surprise</li>
 <li>Any branding or packaging changes you asked for</li>
</ul>
<h2>What we check when goods arrive at our warehouse</h2>
<ul>
 <li>That the quantity matches the order</li>
 <li>That the goods match what was agreed, with no obvious damage</li>
 <li>That cartons are packed well enough for the journey</li>
</ul>
<h2>What you can do</h2>
<ul>
 <li>Send clear photos or a sample of exactly what you want.</li>
 <li>Write down what matters most to you, such as colour or finish, so we check it first.</li>
 <li>For a large order, start with a sample and approve it before full production.</li>
</ul>`,
  faq: [
    ['Can I see photos before my goods ship?', 'Ask us when you order, and tell us what you want photographed.'],
    ['What if a supplier sends the wrong goods?', 'Because goods arrive at our warehouse in China first, we can raise the problem with the supplier before anything is shipped.'],
  ],
},
{
  slug: 'small-business-importing-china-nigeria', group: 'Buying from China', nav: 'Importing in small quantities',
  h1: 'Importing small quantities from China for a Nigerian business',
  title: 'Import small quantities from China to Nigeria | Dancorp',
  desc: 'How small Nigerian businesses can buy from China without big minimum orders: mixing suppliers, consolidation, choosing air or sea, and testing products first.',
  card: 'How to start small: mix suppliers, consolidate, and test products before you buy in bulk.',
  service: 'sourcing', wa: 'Hello Dancorp, I run a small business and want to start importing from China.',
  related: ['consolidated-shipping-china-nigeria', 'buy-from-1688-in-nigeria', 'china-to-lagos-air-cargo-cost'],
  body: `
<p>You do not need to fill a container to buy from China. Many of our clients are shops and online sellers buying a few cartons at a time.</p>
<h2>Start with what sells</h2>
<p>Pick a few products you already know your customers want. Buy a small quantity of each, see what sells, then reorder more of the winners.</p>
<h2>Mix suppliers in one shipment</h2>
<p>Buying ten products from ten different shops on 1688 or Taobao is normal. Each supplier sends to our Guangzhou warehouse, and everything ships to Lagos together. That is called <a href="/guides/consolidated-shipping-china-nigeria">consolidation</a>, and it is what makes small orders affordable.</p>
<h2>Choose the right shipping</h2>
<ul>
 <li><strong>Express air</strong>, under 48 hours, for samples and urgent restocks.</li>
 <li><strong>Standard air</strong>, about 7 days, for most small orders.</li>
 <li><strong>Sea freight</strong>, about 2 months, once your orders are big enough for the saving to matter.</li>
</ul>
<h2>Watch the hidden costs</h2>
<ul>
 <li>Light but bulky goods cost more to fly than their weight suggests. See <a href="/guides/china-to-lagos-air-cargo-cost">how air cargo is charged</a>.</li>
 <li>Some products are cheaper per piece only above a minimum quantity.</li>
 <li>Work out the full <a href="/guides/landed-cost-china-to-nigeria">landed cost</a> before you set your selling price.</li>
</ul>`,
  faq: [
    ['Is there a minimum order with Dancorp?', 'Small orders are welcome. Some factories set their own minimum quantity, which we show in your quote.'],
    ['Can I order samples first?', 'Yes. Samples usually fly by express air so you can decide quickly.'],
  ],
},
{
  slug: 'buy-machinery-from-china-nigeria', group: 'Buying from China', nav: 'Buying machinery from China',
  h1: 'Buying industrial machinery from China for Nigeria',
  title: 'Buy industrial machinery from China for Nigeria | Dancorp',
  desc: 'How to buy packaging, processing and other machinery from China for Nigeria: specifications, power supply, landed cost, Form M and shipping by sea.',
  card: 'Specifications, power supply, Form M and landed cost for packaging and processing machines.',
  service: 'sourcing', wa: 'Hello Dancorp, I want to buy a machine from China. Details:',
  related: ['landed-cost-china-to-nigeria', 'import-from-china-to-nigeria', 'china-to-nigeria-sea-freight', 'quality-check-before-shipping'],
  body: `
<p>Packaging, filling, processing and production machines from China can cost far less than the same machines bought locally. They are also expensive mistakes if the specification is wrong. Plan carefully.</p>
<h2>Get the specification right</h2>
<ul>
 <li><strong>Output.</strong> How many units per hour or per day do you need?</li>
 <li><strong>Power.</strong> Confirm the voltage, phase and frequency match your site in Nigeria, and how much power the machine draws.</li>
 <li><strong>Materials.</strong> What will the machine process or pack, and in what sizes?</li>
 <li><strong>Spare parts and training.</strong> Ask which parts wear out, and whether manuals and videos are in English.</li>
</ul>
<h2>Work out the full landed cost</h2>
<p>The factory price is only the start. Add delivery to the port in China, sea freight, insurance, Nigerian duties and levies, clearing and transport to your site. We prepare <a href="/guides/landed-cost-china-to-nigeria">landed-cost estimates</a> for machinery so you can compare options properly.</p>
<h2>Paperwork</h2>
<p>Formal imports through Nigerian banks start with a Form M registered with your bank. For plant and machinery, a Form M is valid for 365 days, compared with 180 days for general goods, according to GTBank. Some machinery may also fall under SONCAP certification rules. See <a href="/guides/import-from-china-to-nigeria">how importing works</a>.</p>
<h2>Shipping</h2>
<p>Most machines are heavy and travel by sea freight, which takes about 2 months to Lagos. Smaller machines and spare parts can fly.</p>`,
  faq: [
    ['Can you check a machine before it ships?', 'Yes. We confirm the specification with the factory and ask for photos or videos of the machine running before it is packed.'],
    ['Do you source spare parts?', 'Yes. Spare parts and consumables can be sourced and sent by air when you need them quickly.'],
  ],
  sources: ['formm', 'soncap'],
},
/* ---------------- Shipping and cost ---------------- */
{
  slug: 'china-to-lagos-air-cargo-cost', group: 'Shipping and cost', nav: 'China to Lagos air cargo cost',
  h1: 'China to Lagos air cargo cost: how it is worked out',
  title: 'China to Lagos air cargo cost per kg, explained | Dancorp',
  desc: 'How air cargo from China to Lagos is priced: chargeable weight, volume weight, what makes it cost more, and a free calculator. Ask Dancorp for today\u2019s rate.',
  card: 'Chargeable weight, volume weight and what pushes the price up, with a free calculator.',
  service: 'cargo', wa: 'Hello Dancorp, I need an air cargo quote from China to Lagos. Carton sizes and weights:',
  related: ['china-to-nigeria-sea-freight', 'express-shipping-china-to-nigeria', 'consolidated-shipping-china-nigeria', 'landed-cost-china-to-nigeria'],
  body: `
<p>Air cargo rates from China to Lagos change with fuel prices, the season and airline space, so any price you see online is soon out of date. What does not change is how the price is worked out. Once you understand that, you can cut your costs before you ship.</p>
<h2>Chargeable weight</h2>
<p>Airlines charge on the <strong>chargeable weight</strong>: the higher of the actual weight and the volume weight of your cartons.</p>
<ul>
 <li><strong>Actual weight</strong> is what the cartons weigh on a scale.</li>
 <li><strong>Volume weight</strong> is length × width × height in centimetres, divided by 6,000, a common divisor for air freight. Express couriers often divide by 5,000.</li>
</ul>
<p>A carton of 50 × 40 × 40 cm has a volume weight of about 13.3 kg, even if it only weighs 8 kg. You pay for 13.3 kg.</p>
${CALCS.calcVol}
<h2>What makes air cargo cost more</h2>
<ul>
 <li><strong>Light, bulky goods</strong> such as plush toys, pillows and empty boxes are charged on volume.</li>
 <li><strong>Special cargo</strong> such as batteries, liquids, powders, magnets and anything flammable needs special handling, and some cannot fly at all.</li>
 <li><strong>Busy seasons</strong>, such as the weeks before Chinese New Year and the end of the year, push rates up and space down.</li>
 <li><strong>Speed.</strong> Express air, under 48 hours, costs more than standard air, about 7 days.</li>
</ul>
<h2>How to pay less</h2>
<ul>
 <li>Ask suppliers to pack tightly and remove empty space and extra packaging.</li>
 <li>Combine orders from several suppliers, so they share cartons. See <a href="/guides/consolidated-shipping-china-nigeria">consolidation</a>.</li>
 <li>Send heavy, bulky or non-urgent goods by <a href="/guides/china-to-nigeria-sea-freight">sea</a>.</li>
</ul>
<h2>How Dancorp bills air cargo</h2>
<p>Your cartons are weighed per client when they land in Lagos, and freight is billed after arrival. You do not pay freight before your goods arrive.</p>
<div class="callout"><p>For today's rate, send us your carton sizes and weights on <a href="${wa('Hello Dancorp, I need an air cargo quote from China to Lagos. Carton sizes and weights:')}" target="_blank" rel="noopener">WhatsApp</a>.</p></div>`,
  faq: [
    ['What is the price per kg from China to Lagos?', 'Rates change often with fuel, season and airline space, so we quote the current rate for your shipment. Send your carton sizes and weights for a quote in naira.'],
    ['Why am I charged more than the weight of my goods?', 'Because your cartons are light for their size. Airlines charge the higher of actual weight and volume weight.'],
    ['When do I pay?', 'After your goods land in Lagos and are weighed.'],
  ],
  sources: ['dhl'],
},
{
  slug: 'china-to-nigeria-sea-freight', group: 'Shipping and cost', nav: 'Sea freight China to Nigeria',
  h1: 'Sea freight from China to Nigeria: CBM, shared and full containers',
  title: 'Sea freight from China to Nigeria: CBM and containers | Dancorp',
  desc: 'How sea freight from China to Lagos works: CBM pricing, shared (LCL) versus full containers, transit time of about 2 months, and a free CBM calculator.',
  card: 'How CBM pricing works, shared versus full containers, and a free CBM calculator.',
  service: 'cargo', wa: 'Hello Dancorp, I need a sea freight quote from China to Lagos. Carton sizes:',
  related: ['china-to-lagos-air-cargo-cost', 'china-to-nigeria-shipping-time', 'buy-machinery-from-china-nigeria', 'landed-cost-china-to-nigeria'],
  body: `
<p>Sea freight is the cheapest way to move large or heavy orders from China to Nigeria. It takes longer, about 2 months from our Guangzhou warehouse to Lagos, so it suits stock you can plan ahead for.</p>
<h2>How sea freight is priced</h2>
<p>Shared sea freight is priced by volume, in <strong>cubic metres (CBM)</strong>. To find the CBM of a carton, multiply length × width × height in metres. A carton of 60 × 40 × 40 cm is 0.096 CBM, so ten of them make 0.96 CBM.</p>
${CALCS.calcCbm}
<h2>Shared container or full container?</h2>
<div class="tblw"><table class="tbl">
<thead><tr><th></th><th>Shared container (LCL)</th><th>Full container (FCL)</th></tr></thead>
<tbody>
<tr><td>You pay for</td><td>The CBM you use</td><td>The whole container</td></tr>
<tr><td>Suits</td><td>A few cubic metres to well under a container</td><td>Enough goods to fill most of a container</td></tr>
<tr><td>Typical usable space</td><td>Your share</td><td>About 33 CBM (20ft) or 67 CBM (40ft)</td></tr>
</tbody></table></div>
<p>As a rough guide, once your goods would fill most of a 20ft container, a full container can work out cheaper than paying per CBM. We compare both for you.</p>
<h2>What to plan for</h2>
<ul>
 <li><strong>Time.</strong> About 2 months door to door from our warehouse. Port congestion and holidays can add delays.</li>
 <li><strong>Packing.</strong> Cartons travel a long way and are handled many times. Strong cartons and good packing matter.</li>
 <li><strong>Paperwork.</strong> Formal imports need a Form M and, for regulated products, SONCAP certificates. See <a href="/guides/import-from-china-to-nigeria">how importing works</a>.</li>
</ul>`,
  faq: [
    ['How long does sea freight from China to Lagos take?', 'About 2 months from our Guangzhou warehouse to Lagos.'],
    ['What is CBM?', 'A cubic metre: a space 1 metre long, 1 metre wide and 1 metre high. Shared sea freight is priced per CBM.'],
    ['Is there a minimum for sea freight?', 'Ask us for your shipment. For very small volumes, standard air can be the better choice.'],
  ],
  sources: ['dhl'],
},
{
  slug: 'express-shipping-china-to-nigeria', group: 'Shipping and cost', nav: 'Express shipping in 48 hours',
  h1: 'Express shipping from China to Lagos in under 48 hours',
  title: 'Express shipping from China to Lagos in under 48 hours | Dancorp',
  desc: 'When express air from China to Lagos is worth paying for, how it is charged, and how Dancorp delivers urgent stock and samples in under 48 hours.',
  card: 'When paying for speed makes sense, and what you need to send for urgent stock and samples.',
  service: 'cargo', wa: 'Hello Dancorp, I need express shipping from China to Lagos. Details:',
  related: ['china-to-lagos-air-cargo-cost', 'china-to-nigeria-shipping-time', 'small-business-importing-china-nigeria'],
  body: `
<p>Our express air service moves goods from Guangzhou to Lagos in <strong>under 48 hours</strong>. It costs more than standard air, so it is worth knowing when it pays for itself.</p>
<h2>When express makes sense</h2>
<ul>
 <li><strong>Samples.</strong> Approve a product in days, not weeks, before you place a big order.</li>
 <li><strong>Urgent stock.</strong> A best-seller has run out, or a customer order has a deadline.</li>
 <li><strong>High-value, light items.</strong> Phones, accessories and small electronics, where the shipping cost is small next to the value.</li>
 <li><strong>Seasonal goods.</strong> Items that must arrive before a holiday, event or sale.</li>
</ul>
<h2>When it does not</h2>
<p>Bulky or heavy goods, and anything you can plan for, are usually better on standard air, about 7 days, or sea freight, about 2 months.</p>
<h2>How express is charged</h2>
<p>Like other air cargo, express is charged on chargeable weight, the higher of actual and volume weight. Express couriers often use a smaller volume divisor, 5,000 instead of 6,000, which makes bulky parcels cost more. See the <a href="/guides/china-to-lagos-air-cargo-cost">air cargo cost guide</a> for a calculator.</p>
<h2>Getting it there on time</h2>
<ul>
 <li>Make sure your supplier delivers to our Guangzhou warehouse quickly. The 48 hours start from there.</li>
 <li>Tell us what is in the parcel. Batteries, liquids and powders can need special handling.</li>
 <li>Plan around Chinese public holidays, when suppliers and warehouses slow down.</li>
</ul>`,
  faq: [
    ['How fast is express from China to Lagos?', 'Under 48 hours from our Guangzhou warehouse.'],
    ['Can I send a single sample by express?', 'Yes. Express is often used for samples.'],
  ],
},
{
  slug: 'china-to-nigeria-shipping-time', group: 'Shipping and cost', nav: 'Shipping time to Nigeria',
  h1: 'How long shipping from China to Nigeria takes',
  title: 'Shipping time from China to Nigeria by air and sea | Dancorp',
  desc: 'China to Lagos: express air under 48 hours, standard air about 7 days, sea freight about 2 months. What causes delays, plus an arrival-date estimator.',
  card: 'Express, air and sea times compared, what causes delays, and an arrival-date estimator.',
  service: 'cargo', wa: 'Hello Dancorp, how long would my shipment take to Lagos?',
  related: ['express-shipping-china-to-nigeria', 'china-to-nigeria-sea-freight', 'chinese-new-year-shipping-nigeria', 'guangzhou-to-lagos-cargo'],
  body: `
<p>How long your goods take depends on the shipping mode, and on how long they take to reach our warehouse in China first.</p>
<div class="tblw"><table class="tbl">
<thead><tr><th>Mode</th><th>Guangzhou warehouse to Lagos</th></tr></thead>
<tbody>
<tr><td>Express air</td><td>Under 48 hours</td></tr>
<tr><td>Standard air</td><td>About 7 days</td></tr>
<tr><td>Sea freight</td><td>About 2 months</td></tr>
</tbody></table></div>
${CALCS.calcEta}
<h2>Add the time before shipping</h2>
<p>The times above start when goods leave our Guangzhou warehouse. Before that:</p>
<ul>
 <li><strong>The supplier prepares the order.</strong> Items in stock can ship in a day or two. Made-to-order goods can take weeks.</li>
 <li><strong>Delivery to our warehouse.</strong> Usually a few days inside China.</li>
 <li><strong>Consolidation.</strong> If several suppliers are involved, we wait until everything has arrived, unless you ask us to ship in parts.</li>
</ul>
<h2>What causes delays</h2>
<ul>
 <li><strong>Chinese New Year.</strong> Factories close for weeks. See <a href="/guides/chinese-new-year-shipping-nigeria">when to order</a>.</li>
 <li><strong>Busy seasons.</strong> Airline space fills up before major holidays.</li>
 <li><strong>Special cargo.</strong> Batteries and liquids can wait for a flight that accepts them.</li>
 <li><strong>Missing paperwork</strong> for regulated goods.</li>
</ul>`,
  faq: [
    ['What is the fastest way to ship from China to Nigeria?', 'Express air, which takes under 48 hours from our Guangzhou warehouse to Lagos.'],
    ['Why is my order taking longer than the shipping time?', 'The shipping time starts at our warehouse. Supplier preparation and delivery inside China come first.'],
  ],
},
{
  slug: 'consolidated-shipping-china-nigeria', group: 'Shipping and cost', nav: 'Consolidated shipping',
  h1: 'Consolidated shipping: many suppliers, one shipment to Lagos',
  title: 'Consolidated shipping from China to Nigeria | Dancorp',
  desc: 'How consolidation works: your orders from many Chinese suppliers are received at our Guangzhou warehouse, packed together and shipped to Lagos as one shipment.',
  card: 'How orders from many suppliers are received, packed together and shipped as one.',
  service: 'cargo', wa: 'Hello Dancorp, I want to consolidate orders from several suppliers.',
  related: ['guangzhou-to-lagos-cargo', 'small-business-importing-china-nigeria', 'china-to-lagos-air-cargo-cost'],
  body: `
<p>Consolidation means collecting goods from several suppliers in one place and shipping them together. It is the main reason small orders from China can be affordable.</p>
<h2>How it works at Dancorp</h2>
<ol>
 <li>You buy from several suppliers, or we buy for you.</li>
 <li>Each supplier delivers to our <strong>Guangzhou consolidation warehouse</strong>.</li>
 <li>We match each tracking number to your order, so nothing gets lost.</li>
 <li>When everything has arrived, your goods are packed into one shipment.</li>
 <li>The shipment travels to Lagos by express air, standard air or sea.</li>
 <li>In Lagos, cartons are weighed per client, freight is billed, and your goods go out for delivery.</li>
</ol>
<h2>Why it saves money</h2>
<ul>
 <li>One shipment instead of many small parcels, each with its own minimum charge.</li>
 <li>Better packing: empty space in many half-full cartons is removed.</li>
 <li>One delivery to your door in Lagos.</li>
</ul>
<h2>Tips</h2>
<ul>
 <li>Tell us which orders belong together and when the last one should arrive.</li>
 <li>Ask suppliers to write your order reference on the parcel.</li>
 <li>If one supplier is late, you can ship what has arrived and send the rest later.</li>
</ul>`,
  faq: [
    ['Can goods I bought myself be consolidated?', 'Yes. Have your suppliers deliver to our Guangzhou warehouse and send us the tracking numbers.'],
    ['How is freight split when goods are shared?', 'Each client\u2019s cartons are weighed separately on arrival in Lagos, and each client is billed for their own goods.'],
  ],
},
{
  slug: 'guangzhou-to-lagos-cargo', group: 'Shipping and cost', nav: 'Guangzhou to Lagos cargo',
  h1: 'Guangzhou to Lagos cargo: how our route works',
  title: 'Guangzhou to Lagos cargo by air and sea | Dancorp',
  desc: 'How cargo moves from Dancorp\u2019s Guangzhou warehouse to Lagos: receiving, tracking numbers, consolidation, air or sea, per-client weighing and door delivery.',
  card: 'Why Guangzhou, how goods are received and tracked, and what happens when they land.',
  service: 'cargo', wa: 'Hello Dancorp, I want to ship from Guangzhou to Lagos.',
  related: ['consolidated-shipping-china-nigeria', 'china-to-nigeria-shipping-time', 'china-to-lagos-air-cargo-cost'],
  body: `
<p>Guangzhou, in southern China, is one of the country's biggest trading and manufacturing centres, and it is where our consolidation warehouse is. Most of our cargo to Nigeria starts there.</p>
<h2>The route, step by step</h2>
<ol>
 <li><strong>Receiving.</strong> Suppliers across China deliver to our Guangzhou warehouse.</li>
 <li><strong>Tracking.</strong> Each parcel's tracking number is matched to your order.</li>
 <li><strong>Consolidation.</strong> Your goods are packed together into one shipment.</li>
 <li><strong>Shipping.</strong> Express air in under 48 hours, standard air in about 7 days, or sea in about 2 months.</li>
 <li><strong>Arrival.</strong> In Lagos, cartons are weighed per client and freight is billed.</li>
 <li><strong>Delivery.</strong> Goods go out for delivery to your door in Lagos.</li>
</ol>
<h2>Why Guangzhou</h2>
<ul>
 <li>Many suppliers in electronics, clothing, gifts and household goods are in or near Guangzhou, so goods reach us quickly.</li>
 <li>It has a major international airport and nearby seaports, which gives more flight and sailing options.</li>
</ul>
<h2>Before your suppliers ship</h2>
<p>Message us before your supplier sends goods. We give you the warehouse details and tell you how to label the parcels so we can match them to you.</p>`,
  faq: [
    ['What is the airport code for Guangzhou?', 'CAN, for Guangzhou Baiyun International Airport. Lagos is LOS, for Murtala Muhammed International Airport.'],
    ['Can I visit the warehouse?', 'Ask us on WhatsApp before you travel.'],
  ],
},
{
  slug: 'chinese-new-year-shipping-nigeria', group: 'Shipping and cost', nav: 'Chinese New Year 2027',
  h1: 'Chinese New Year 2027: when to order for Nigeria',
  title: 'Chinese New Year 2027 shipping deadlines for Nigeria | Dancorp',
  desc: 'Chinese New Year 2027 falls in early February. When Nigerian importers should place orders, pay deposits and book freight so stock is not stuck in China.',
  card: 'When factories close in February 2027, and when to order and book freight.',
  service: 'cargo', wa: 'Hello Dancorp, I want to get my order out before Chinese New Year.',
  related: ['china-to-nigeria-shipping-time', 'express-shipping-china-to-nigeria', 'buy-from-1688-in-nigeria'],
  body: `
<p>Chinese New Year is the biggest holiday in China. Factories, suppliers and many logistics companies close or slow down for weeks, and orders placed too late can be stuck in China until March.</p>
<h2>Key dates for 2027</h2>
<p>According to DHL's Nigeria import guide, the official holiday runs from <strong>5 to 13 February 2027</strong>, and the Lantern Festival is on 20 February. Many factories close before the official holiday and some stay short-staffed into March.</p>
<h2>A timeline that works</h2>
<ul>
 <li><strong>Early to mid-January:</strong> place orders and pay deposits so suppliers reserve production.</li>
 <li><strong>About three weeks before goods are ready:</strong> book freight.</li>
 <li><strong>Late January:</strong> make sure goods are on their way to our Guangzhou warehouse.</li>
 <li><strong>Early February:</strong> expect suppliers and transport inside China to stop.</li>
</ul>
<h2>If you are running late</h2>
<ul>
 <li>Split the order: send best-sellers by <a href="/guides/express-shipping-china-to-nigeria">express</a> or standard air, and the rest by sea.</li>
 <li>Ask suppliers in writing for their last shipping date and the date they return to full production.</li>
 <li>Expect airline space to fill up and rates to rise in the weeks before the holiday.</li>
</ul>`,
  faq: [
    ['When is Chinese New Year 2027?', 'In early February. DHL gives the official holiday as 5 to 13 February 2027.'],
    ['Will my goods still move during the holiday?', 'Very little moves inside China during the holiday. Goods already at our warehouse or in transit are less affected than goods still at the factory.'],
  ],
  sources: ['dhl'],
},
/* ---------------- Paying and importing ---------------- */
{
  slug: 'pay-chinese-suppliers-from-nigeria', group: 'Paying and importing', nav: 'Pay Chinese suppliers',
  h1: 'How to pay Chinese suppliers in yuan from Nigeria',
  title: 'How to pay Chinese suppliers in yuan from Nigeria | Dancorp',
  desc: 'Your options for paying suppliers in China from Nigeria: bank transfers with Form M, payment platforms, or paying in naira and letting Dancorp pay in yuan.',
  card: 'Bank transfers, payment platforms, or paying in naira and letting us pay in yuan.',
  service: 'sourcing', wa: 'Hello Dancorp, I need to pay a supplier in China.',
  related: ['import-from-china-to-nigeria', 'buy-from-1688-in-nigeria', 'china-sourcing-agent-nigeria'],
  body: `
<p>Most suppliers in China want to be paid in yuan (RMB), and many only accept Chinese payment apps such as Alipay or WeChat Pay. For a business in Nigeria, that is often the hardest part of buying from China.</p>
<h2>Your options</h2>
<h3>1. Bank transfer through a Nigerian bank</h3>
<p>For formal imports, your bank can send payment abroad against a Form M, which must be registered when you place the order. This route suits larger orders from suppliers who accept international transfers. See <a href="/guides/import-from-china-to-nigeria">how importing works</a>.</p>
<h3>2. Cross-border payment platforms</h3>
<p>Some platforms let businesses pay Chinese suppliers, and some are linked to 1688. Check their fees, exchange rates and which suppliers accept them.</p>
<h3>3. Pay in naira, and let us pay in yuan</h3>
<p>With Dancorp, you approve a quote in naira and pay us. We pay the supplier directly in yuan or their own currency, using channels such as Alipay and XTransfer. You never handle the foreign payment, and the supplier is paid by someone who can check the order before money leaves.</p>
<h2>Protect yourself</h2>
<ul>
 <li>Never pay a personal account you cannot verify, especially after a "change of bank details" message.</li>
 <li>Confirm the supplier's company name matches the payee.</li>
 <li>For new suppliers, start with a smaller order or a sample.</li>
 <li>Keep the order details, quote and payment receipt together.</li>
</ul>`,
  faq: [
    ['Can I pay a 1688 supplier with a Nigerian card?', 'Usually not. 1688 suppliers are mostly paid through Alipay in yuan. Dancorp pays them for you.'],
    ['In which currency does Dancorp quote?', 'In naira.'],
  ],
  sources: ['formm'],
},
{
  slug: 'import-from-china-to-nigeria', group: 'Paying and importing', nav: 'Import from China, step by step',
  h1: 'How to import from China to Nigeria, step by step',
  title: 'How to import goods from China to Nigeria: step by step | Dancorp',
  desc: 'A step-by-step guide to importing from China to Nigeria: choosing products, prohibited items, Form M, SONCAP, NAFDAC, shipping, duties and delivery.',
  card: 'Products, prohibited items, Form M, SONCAP, NAFDAC, shipping and duties in one place.',
  service: 'sourcing', wa: 'Hello Dancorp, I want to import from China. Can you guide me?',
  related: ['landed-cost-china-to-nigeria', 'pay-chinese-suppliers-from-nigeria', 'china-to-nigeria-sea-freight', 'buy-machinery-from-china-nigeria'],
  body: `
<p>Importing from China is easier when you know the steps in order. This guide covers what Nigerian importers need to know. Rules change, so check the current position for your product before you pay a supplier.</p>
<h2>1. Check that the product can come in</h2>
<p>Nigeria keeps an import prohibition list. DHL's Nigeria guide notes that most footwear, bags and suitcases are on it, with some exceptions. Regulated goods such as food, cosmetics and medicines may need approval from NAFDAC before they can be cleared. Ask us before you buy anything you are unsure about.</p>
<h2>2. Find the supplier and agree the price</h2>
<p>Use 1688, Alibaba, Taobao or a sourcing agent. See <a href="/guides/alibaba-vs-1688-nigeria">which platform to use</a>.</p>
<h2>3. Register a Form M (formal imports)</h2>
<p>A Form M is required for imports into Nigeria, whether or not you need foreign exchange from the bank. It is filed with your bank, an authorised dealer, through the CBN and Nigeria Customs trade portal, when you place the order. According to GTBank, it is valid for 180 days for general goods and 365 days for plant and machinery.</p>
<h2>4. SONCAP for regulated products</h2>
<p>SONCAP is the Standards Organisation of Nigeria's certification for regulated products. A <strong>Product Certificate</strong> is used to open the Form M, and a <strong>SONCAP Certificate</strong> is issued for each consignment and used for clearing at the port. Food and medicines are handled under other rules.</p>
<h2>5. Choose how to ship</h2>
<p>Express air (under 48 hours), standard air (about 7 days) or sea freight (about 2 months). See <a href="/guides/china-to-nigeria-shipping-time">shipping times</a>.</p>
<h2>6. Duties, taxes and clearing</h2>
<p>Duties depend on the product's tariff code and value. DHL reports that since 8 September 2025, express consignments worth US$300 or less enter duty and tax free, up to four times per person per year. Larger shipments pay duty, VAT and other levies. Work out the <a href="/guides/landed-cost-china-to-nigeria">landed cost</a> before you set your selling price.</p>
<h2>7. Delivery</h2>
<p>With Dancorp, cartons are weighed per client in Lagos, freight is billed after arrival, and goods go out for delivery to your door.</p>
<div class="callout"><p>This guide is general information, not legal advice. Rules and rates change; ask us, your bank or a licensed customs agent about your shipment.</p></div>`,
  faq: [
    ['Do I need a Form M for every import?', 'Form M is required for imports into Nigeria through the formal banking and port system, registered when the order is placed. Small express parcels follow simpler rules. Ask us which applies to your order.'],
    ['What is the difference between the SONCAP Product Certificate and the SONCAP Certificate?', 'The Product Certificate shows the product conforms and is used to open the Form M. The SONCAP Certificate is issued for each consignment and used to clear it at the port.'],
    ['Are bags and shoes banned?', 'Most footwear, bags and suitcases are on Nigeria\u2019s import prohibition list, with some exceptions, according to DHL. Check before you buy.'],
  ],
  sources: ['formm', 'soncap', 'dhl', 'tradegov'],
},
{
  slug: 'landed-cost-china-to-nigeria', group: 'Paying and importing', nav: 'Work out your landed cost',
  h1: 'How to work out the landed cost of goods from China',
  title: 'Landed cost from China to Nigeria: how to calculate it | Dancorp',
  desc: 'What goes into the landed cost of goods from China to Nigeria: product price, payment, freight, duties, levies and delivery, with a simple method.',
  card: 'Everything between the factory price and your shelf price, so you set prices that make money.',
  service: 'sourcing', wa: 'Hello Dancorp, I want a landed-cost estimate for a product.',
  related: ['import-from-china-to-nigeria', 'china-to-lagos-air-cargo-cost', 'china-to-nigeria-sea-freight', 'buy-machinery-from-china-nigeria'],
  body: `
<p>The landed cost is what a product really costs you by the time it reaches your shop or warehouse. Setting your price from the factory price alone is the most common way importers lose money.</p>
<h2>What goes into landed cost</h2>
<ol>
 <li><strong>Product price</strong>, at the quantity you are buying.</li>
 <li><strong>Delivery inside China</strong>, from the supplier to the warehouse or port.</li>
 <li><strong>Payment costs</strong>: exchange rate and any transfer or service fees.</li>
 <li><strong>Freight</strong>: by chargeable weight for air, or by CBM for sea.</li>
 <li><strong>Duties, VAT and levies</strong> in Nigeria, depending on the product's tariff code and value.</li>
 <li><strong>Clearing and handling</strong> charges at the airport or port.</li>
 <li><strong>Delivery</strong> to your shop or warehouse.</li>
</ol>
<h2>Work it out per unit</h2>
<p>Add up the total cost of the shipment and divide by the number of units. When one shipment holds different products, split the freight by each product's share of the weight or volume, not by its share of the value.</p>
<h2>Example method</h2>
<ul>
 <li>Product cost for 200 units, converted to naira</li>
 <li>+ freight for the cartons those 200 units fill</li>
 <li>+ that product's share of duties, levies and clearing</li>
 <li>+ delivery in Lagos</li>
 <li>÷ 200 = landed cost per unit</li>
</ul>
<p>Then add your margin, and check the selling price against what customers pay today.</p>
<h2>Where Dancorp helps</h2>
<p>We quote products in naira and bill freight after your goods are weighed in Lagos, so the two largest parts of your landed cost are clear. For machinery and vehicles, we prepare full landed-cost estimates including Nigerian duties and levies.</p>`,
  faq: [
    ['Why is my landed cost so much higher than the factory price?', 'Freight on bulky goods, duties and exchange rates often add more than buyers expect. Work out the landed cost per unit before you order.'],
    ['Can Dancorp give me a landed-cost estimate?', 'Yes. Send the product, quantity and shipping mode.'],
  ],
},
/* ---------------- Other services ---------------- */
{
  slug: 'import-perishables-nigeria-cold-room', group: 'Other services', nav: 'Importing perishables',
  h1: 'Importing fresh produce and flowers into Lagos, with cold storage',
  title: 'Import fresh produce and flowers to Lagos | Dancorp',
  desc: 'How to import fresh and agricultural produce, botanicals, flowers and livestock into Lagos, why the cold chain matters, and how Dancorp\u2019s own cold rooms help.',
  card: 'Why the cold chain matters, the permits to plan for, and how our cold rooms help.',
  service: 'perishables', wa: 'Hello Dancorp, I want to import perishables. Product and quantity:',
  related: ['import-from-china-to-nigeria', 'express-shipping-china-to-nigeria'],
  body: `
<p>Perishables are some of the hardest goods to import. They lose value every hour they are kept too warm, and many need permits before they arrive. Here is how to plan.</p>
<h2>What we import</h2>
<ul>
 <li>Fresh and agricultural produce</li>
 <li>Botanicals and flowers</li>
 <li>Livestock</li>
</ul>
<h2>Keep the cold chain unbroken</h2>
<p>Fast shipping only helps if the goods stay cold on both sides of the journey. That is why we keep perishables in our <strong>own cold rooms</strong> in Lagos, at the right temperature and humidity for each product, rather than in a general warehouse.</p>
<ul>
 <li>Most perishables travel by air, because they cannot wait two months at sea.</li>
 <li>Collection and delivery are planned around how long each product can safely stay out of the cold.</li>
 <li>Goods are held in cold storage until you are ready to receive them.</li>
</ul>
<h2>Permits and checks</h2>
<p>Food, plant and animal imports into Nigeria can need permits, health certificates or inspection from Nigerian agencies before they can be cleared. Regulated foods may need NAFDAC approval. Tell us what you want to import, and we tell you what applies before anything is bought.</p>
<h2>Who we supply</h2>
<p>Retail and wholesale buyers in Lagos: florists, gift businesses, supermarkets, restaurants, caterers and events.</p>`,
  faq: [
    ['Do you have your own cold rooms?', 'Yes. We keep perishables in our own cold rooms and storage, at the right temperature for each product.'],
    ['Can you import livestock?', 'Yes. We import livestock for buyers in Nigeria.'],
  ],
  sources: ['dhl'],
},
{
  slug: 'ship-car-from-usa-to-nigeria', group: 'Other services', nav: 'Ship a car from the USA',
  h1: 'Shipping a car from the USA to Nigeria, with a VIN check first',
  title: 'Ship a car from the USA to Nigeria with a VIN check | Dancorp',
  desc: 'How to buy and ship a used car from US auctions such as Copart to Nigeria: why to check the VIN first, what the landed cost includes, and how Dancorp helps.',
  card: 'Why to check the VIN before you bid, and what the landed cost of a US car includes.',
  service: 'us-vehicles', wa: 'Hello Dancorp, I want to ship a car from the US. VIN or auction link:',
  related: ['landed-cost-china-to-nigeria'],
  body: `
<p>Buying a car at a US auction and shipping it to Nigeria can save money compared with buying a tokunbo car locally. It can also go badly if the car has a history you did not know about.</p>
<h2>Check the VIN before you bid</h2>
<p>Every car has a 17-character <strong>vehicle identification number (VIN)</strong>. Its recorded history can show past accidents, flood damage, title problems and mileage records. Auction photos often cannot. We run a VIN history check before you commit, so you do not pay to ship a car you would not have bought.</p>
<h2>Know the full landed cost</h2>
<p>The winning bid is only part of the price. We work out the landed cost from auctions such as Copart, including:</p>
<ul>
 <li>The car price and the auction's buyer premiums and fees</li>
 <li>Transport to the US port and shipping to Nigeria</li>
 <li>Nigerian import duties and levies</li>
</ul>
<p>With one total figure, you can compare the car with what the same model costs locally.</p>
<h2>How it works</h2>
<ol>
 <li>Send the auction link or the VIN.</li>
 <li>We run the VIN check and send the history and landed cost.</li>
 <li>You decide whether to buy.</li>
 <li>We arrange shipping to Nigeria.</li>
</ol>`,
  faq: [
    ['What does a VIN check show?', 'The car\u2019s recorded history, such as accidents, title problems and mileage records.'],
    ['Do you handle Copart cars?', 'Yes. We work out landed costs for cars from US auctions such as Copart, including buyer premiums.'],
  ],
},
{
  slug: 'business-automation-nigeria', group: 'Other services', nav: 'WhatsApp and Sheets automation',
  h1: 'WhatsApp and Google Sheets automation for Nigerian businesses',
  title: 'WhatsApp and Google Sheets automation in Nigeria | Dancorp Tech',
  desc: 'How Nigerian businesses can automate orders, receipts and customer records across WhatsApp and Google Sheets, and when a custom app makes more sense.',
  card: 'Automate orders, receipts and records across WhatsApp and Sheets, and when to build an app.',
  service: 'apps-automation', wa: 'Hello Dancorp, I want to automate part of my business.',
  related: ['find-products-by-photo'],
  body: `
<p>Many Nigerian businesses run on WhatsApp and spreadsheets. That works until orders are missed, payments are hard to match and staff spend hours copying the same details from chats into sheets.</p>
<h2>What can be automated</h2>
<ul>
 <li><strong>Order capture.</strong> Orders from WhatsApp go into one sheet or system, with a reference number.</li>
 <li><strong>Payment matching.</strong> Bank alerts or receipts are matched to the right order.</li>
 <li><strong>Customer updates.</strong> Status messages go out when an order ships or arrives.</li>
 <li><strong>Stock tracking.</strong> Stock levels update as orders come in.</li>
 <li><strong>Reports.</strong> Daily or weekly summaries of sales and payments, without anyone building them by hand.</li>
</ul>
<h2>When a spreadsheet is enough, and when it is not</h2>
<p>A well-built Google Sheet with automations is often all a small team needs. When several people edit the same records, when you need permissions, or when customers or agents need their own logins, a custom web app is usually better.</p>
<h2>How we work</h2>
<p>We run a trading and logistics business ourselves, so we build for the same problems: keeping orders, payments and shipments in sync. Tell us what slows your team down, and we will show you what can be automated and what it would take.</p>`,
  faq: [
    ['Can you build a custom app instead?', 'Yes. We build web apps, dashboards and order and inventory systems. See <a href="/services/apps-automation">apps and automation</a>.'],
    ['Do I need to change how my team works?', 'Usually as little as possible. We start from how you work today and automate the slowest steps first.'],
  ],
},
];
