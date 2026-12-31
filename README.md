# Dancorp Global Cycle Network website

Static multi-page site (DancorpNetwork.com), built by a small Node script.

## Build
    BUILD_DATE=YYYY-MM-DD node src/build.mjs

This writes the .html pages, sitemap.xml, robots.txt, llms.txt and assets/site.css + site.js to the repo root.

- src/lib.mjs: contact details, services list, layout, header, footer, schema
- src/pages.mjs: home, services, about, FAQ, contact, guides index, 404
- src/guides.mjs: the 21 guide pages
- api/quote.js: photo price search (needs TMAPI_KEY, NGN_PER_CNY, MARKUP_PERCENT in Vercel)

## Deploy
Vercel, framework "Other", no build command, output ".". The built files are committed, so Vercel serves them as they are. src/, README.md and GAPS.md are excluded by .vercelignore.

Open questions are listed in GAPS.md.
