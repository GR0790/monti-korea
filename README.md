# Monti Korea — English B2B Sourcing & Export website

Static, dependency-free website for **Monti Korea** (Korean B2B Sourcing & Export Desk).
Category-based since 27 Dec 2026: the site describes **five core sourcing categories** instead of a fixed SKU list.
Deployed to GitHub Pages with the custom domain **https://montikorea.com/** (repo `GR0790/monti-korea`, branch `main`, `/ (root)`).

- Live URL assumed by `canonical` / Open Graph / `sitemap.xml` / JSON-LD: `https://montikorea.com/`
- DNS: Cloudflare (free plan) — A `@` ×4 → GitHub Pages IPs, CNAME `www` → `gr0790.github.io`, DNS only; Email Routing forwards `sales@montikorea.com` → `benzman0790@gmail.com`.
- `CNAME` at the repo root contains `montikorea.com` (required by GitHub Pages for the custom domain).

---

## 1. What is in this folder

| Path | What it is |
| --- | --- |
| `index.html` | Landing page: hero, trust facts, **Core Sourcing Categories** (5 category cards), How It Works (4-step two-stage model), inspection & documents, guides, **RFQ builder** (`#rfq`), **Export FAQ** (`#faq`, 10 Q&As) |
| `catalog.html` | **Sourcing Categories & Capabilities** (path kept for link compatibility): 5 detailed category cards (What we handle / Typical buyers / MOQ & Consolidation / Request Quote), capabilities, **Dedicated B2B sourcing pages** cards, guides, CTA |
| `hyundai-kia-genesis-parts-exporter.html` | **B2B landing page** — Hyundai, Kia & Genesis Genuine OEM Parts Exporter from South Korea (fitment checks, genuine/OEM-supplier/aftermarket, freight, RFQ form pre-set to `auto`, 6 Q&As) |
| `korean-appliance-filters-wholesale.html` | **B2B landing page** — Korean Appliance Filters Wholesale — LG, Samsung & Coway Genuine Filters (860/870 table, sets per unit, volumetric weight, RFQ pre-set to `appliance`, 6 Q&As) |
| `k-beauty-clinic-wholesale-korea.html` | **B2B landing page** — K-Beauty & Aesthetic Clinic Wholesale Sourcing from Korea (MOQ, batch/expiry, notification routes by market, RFQ pre-set to `beauty`, 6 Q&As) |
| `korean-power-tools-industrial-sourcing.html` | **B2B landing page** — Korean Power Tools & Industrial Equipment B2B Sourcing (Korea-spec 220V/60Hz, model codes, UN3480/UN3481, RFQ pre-set to `tools`, 6 Q&As) |
| `korea-purchasing-consolidation-agent.html` | **B2B landing page** — Korea Purchasing & Consolidation Agent — Any Product, BOM or URL (BOM/URL RFQ fields, two-stage quote, consolidation, RFQ pre-set to `custom`, 7 Q&As) |
| `guides/korean-appliance-filters-b2b-sourcing.html` | Guide: Samsung air-purifier filters & LG DIOS water filters (860 vs 870 series, set quantities, sizes, packing weight, checklist) |
| `guides/eu-small-batch-korea-b2b-import-guide.html` | Guide: EU import rules in 2026 (€3 duty per item from 1 Jul 2026, €2 handling fee from 1 Nov 2026, IOSS, EORI, GPSR, EU–Korea FTA origin declaration) |
| `guides/korean-auto-parts-oem-sourcing-guide.html` | Guide: Hyundai Mobis part numbers (LH/RH), VIN / build-date checks, freight, paperwork |
| `guides/korean-cosmetics-kbeauty-b2b-wholesale-guide.html` | Guide: K-beauty & clinic skincare wholesale (MOQ, batch/expiry, CPNP/EU, UK SCPN, GCC/AU/NA notifications, consolidation) + FAQ |
| `guides/korea-power-tools-industrial-b2b-sourcing.html` | Guide: Korea-spec power tools & industrial equipment (220V/60Hz, model-code checks, chargers & lithium batteries, packing, HS codes) + FAQ |
| `guides/korea-product-sourcing-agent-b2b-guide.html` | Guide: independent Korea B2B sourcing agent for any Korean-made product (RFQ fields, two-stage fees, inspection, consolidation, export documents) + FAQ |
| `llms.txt` | AI-crawler site summary (llmstxt.org format): 5 categories, custom sourcing, **5 dedicated B2B landing page URLs**, 6 guide URLs, shipping/regions, contact facts |
| `robots.txt`, `sitemap.xml` | Crawl rules + **13-URL** sitemap on `https://montikorea.com/` (home, catalog, 5 landing pages, 6 guides) |
| `CNAME` | `montikorea.com` — GitHub Pages custom domain |
| `assets/css/style.css` | Design system (navy / slate / emerald light-mode B2B), responsive breakpoints at 1040 / 920 / 680 / 560 px |
| `assets/js/main.js` | Mobile nav, category → RFQ category pre-selection, RFQ builder (mailto / copy) — no external JS libraries |
| `assets/img/` | `logo.svg`, `favicon.svg` (custom monogram), `hero-illustration.webp`, `inspection-illustration.webp` (original artwork generated for this site), `og-image.png` (1200×630, rendered from `_source/og-template.html`) |
| `_source/build.py` | Static site generator: categories, FAQ, page templates, JSON-LD, sitemap, robots, CNAME |
| `_source/content/*.html` | Guide article bodies (`guide-*.html`) and landing page bodies (`landing-*.html`) — edit here, then rebuild |
| `_source/verify_site.py` | Automated verification + screenshot script (Playwright + local HTTP server) |
| `_source/verify-report.txt` | Output of the last verification run (0 errors, 0 warnings) |
| `_source/make_og.py`, `_source/og-template.html` | Re-render `assets/img/og-image.png` |
| `preview-*.png` | Screenshots produced by `verify_site.py` (local only, gitignored) |

## 2. Five core sourcing categories (single source of truth: `CATEGORIES` in `_source/build.py`)

| # | Key | Category | What we handle (summary) | Typical buyers |
| --- | --- | --- | --- | --- |
| 01 | `auto` | Automotive OEM & Aftermarket Parts | Hyundai · Kia · Genesis — Genuine MOBIS parts, sensors, modules, exterior/interior components; VIN-verified compatibility | Workshops, parts distributors, collision shops, online parts sellers |
| 02 | `appliance` | Home Appliance Genuine Filters & Parts | Samsung (BESPOKE Cube Air etc.), LG (DIOS/PuriCare water & air filters), genuine OEM consumables | Appliance parts resellers, e-commerce sellers, property managers |
| 03 | `tools` | Power Tools & Industrial Supplies | Milwaukee, Makita, DeWalt Korea-spec tools, replacement parts, workshop consumables | Tool distributors, workshops, construction suppliers |
| 04 | `beauty` | K-Beauty & Clinic Wholesale | Korean dermatology/aesthetic clinic skincare & salon lines; export-ready HS code & commercial invoice | Clinic/spa suppliers, cosmetics distributors, salon chains |
| 05 | `custom` | Custom Korean Brand & B2B Sourcing | Any Korea-based manufacturer/distributor item via part number, URL or BOM list | Brand owners, importers, procurement teams |

Each card renders: **What we handle** (bullets), **Typical buyers**, **MOQ & Consolidation**, and a **Request Quote** link that pre-selects the category in the RFQ form (`index.html?cat=<key>#rfq`).

No individual SKU/product list is published — trade prices, stock and compatibility are confirmed in the written quotation.

## 3. Required trust / contact facts (rendered on every page)

- Official email: **sales@montikorea.com** (topbar, footer, RFQ mailto, Organization JSON-LD)
- Business: **Monti Korea** · Business Reg. No. **203-25-41656** · **South Korea** (no city/region, no unit/floor detail shown)
- B2B trust points only: Korean business registration no. 203-25-41656, Korea-based desk, unit-by-unit inspection in Korea, full export documentation — no marketplace store link or sales-count figures (eBay store removed 27 Dec 2026)
- Published contact channels: official email **sales@montikorea.com** and the 24h RFQ form only — no phone number and no messaging-app link are published on the site

## 4. Build

```bash
cd work/monti-korea-b2b
python3 _source/build.py                                   # default base URL: https://montikorea.com/
python3 _source/build.py --base-url https://montikorea.com/
```

Everything that needs an absolute URL (canonical, `og:url`, `og:image`, JSON-LD, `sitemap.xml`, `robots.txt`) is generated from the one `--base-url` setting; `CNAME` is written from the same host. A rebuild also resets `CNAME` to the host in `--base-url`, so always build with the custom-domain URL for deployment.

## 5. JSON-LD structure

- `index.html` — `Organization` (name, logo, email `sales@montikorea.com`, addressCountry `KR`, Business Registration No. 203-25-41656, contactPoint — no phone number, no `sameAs`), `WebSite`, `Service` (provider, areaServed, availableChannel, `hasOfferCatalog` → `OfferCatalog` with 5 `Offer` → `Service` categories), `FAQPage` (10 Q&As — text identical to the visible accordion), `BreadcrumbList`
- `catalog.html` — `Service` (same OfferCatalog) + `BreadcrumbList`
- each landing page — `Organization`, `Service` (landing-specific name/serviceType/description; same OfferCatalog of 5 categories; provider email `sales@montikorea.com`), `FAQPage` (6–7 Q&As identical to the visible accordion), `BreadcrumbList` (Home → Sourcing Categories → landing)
- each guide — `Article` (`headline`, `description`, dates, author/publisher Organization, image, mainEntityOfPage) + `BreadcrumbList`; the three new guides add `FAQPage` matching their visible FAQ accordion
- every page also carries a regional export section (EU · UK · Middle East/UAE-GCC · Australia & NZ · North America; documents, preferential origin, FedEx/DHL/EMS/LCL) and a guide/landing cross-link mesh (footer: 5 landing pages + 6 guides; category cards link their landing page; each landing links the other 4 + its guide; each guide links its landing)

## 6. Verification & screenshots

`_source/verify_site.py` starts a local HTTP server and runs headless Chromium (Playwright).

```bash
export LD_LIBRARY_PATH=/workspace/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64:/workspace/.libs/root/usr/lib/x86_64-linux-gnu:$LD_LIBRARY_PATH
python3 _source/verify_site.py
python3 _source/make_og.py     # after editing og-template.html (same LD_LIBRARY_PATH)
```

Last run result: **errors: 0 · warnings: 0 · ALL CHECKS PASSED** (see `_source/verify-report.txt`).

What it checks:

- HTTP 200 for all **13 pages** and every internal link / asset; every `#fragment` anchor exists in its target page
- zero console errors, page errors and failed requests; no duplicate `id`s; all `<img>` have `alt`; all images load
- title / description / canonical uniqueness, `og:url` == canonical, canonical on `https://montikorea.com/`, title ≤ 75 / description ≤ 165 chars
- JSON-LD parses; required types per page; `FAQPage` text equals the visible FAQ; `Service` OfferCatalog lists the 5 categories; Organization carries email / reg no. / `addressCountry: KR` (no locality/region)
- required facts on every page: `sales@montikorea.com`, `203-25-41656`, `South Korea`; zero city/region location wording anywhere (desk introduced simply as South Korea / Korea-based)
- regional section keywords on every page (European Union, United Kingdom, Middle East, Australia, North America; FedEx, DHL, EMS, LCL) and internal link mesh (index/catalog → all 6 guides + all 5 landing pages; each landing → other 4 landings + its guide + index + catalog; each guide → other 5 + index + catalog + its landing)
- `llms.txt` exists with 5 category URLs, 5 landing page URLs, 6 guide URLs, home/catalog URLs, contact facts and 0 forbidden strings
- zero eBay / retail-track wording on every page (visible text + HTML) and in the static assets: `ebay`, `789+`, `Positive Feedback`, `Items Sold` → 0 hits
- category-based site: **0** `.sku-card` elements, no "Reference Catalog / verified SKUs" wording; exactly **5** `.category-card` on index and catalog
- `robots.txt` + `sitemap.xml` on `https://montikorea.com/` (**13 HTML URLs**); `CNAME` == `montikorea.com`
- Zero messaging-app or phone-number strings anywhere on every page or in `assets/js/main.js` + `assets/css/style.css` (checked per page, HTML + visible text; see `_source/verify_site.py` for the forbidden-pattern list)
- Interaction: catalog category cards each carry What we handle (4+ bullets) / Typical buyers / MOQ & Consolidation / Request Quote; jump links; `catalog.html` Request Quote → `index.html?cat=auto#rfq` with category pre-selected; home category click pre-selects and toasts; RFQ fill (category, part/BOM list, quantity, country, terms, buyer) → preview text, `mailto:sales@montikorea.com` href; copy to clipboard; reset
- Landing pages: RFQ category pre-selected on load (`auto` / `appliance` / `beauty` / `tools` / `custom`), live preview shows the category, on-page `#rfq` links present, RFQ fill → preview + mailto built; mobile: no horizontal overflow on all 5 landing pages
- Mobile: menu toggle, no horizontal overflow (0 px) on index, catalog and guide

Screenshots (local only, in this folder):

| File | View |
| --- | --- |
| `preview-desktop.png` | 1440×900 — home hero (top of page) |
| `preview-desktop-full.png` | full home page |
| `preview-catalog.png` | 1440×900 — Sourcing Categories & Capabilities hero |
| `preview-catalog-full.png` | full catalog page |
| `preview-rfq.png` | RFQ form + live summary panel |
| `preview-guide.png` | appliance filters guide top (article layout + TOC) |
| `preview-mobile.png`, `preview-mobile-full.png` | 390×844 @2x — home hero, stitched full home page |
| `preview-mobile-catalog.png`, `preview-mobile-menu.png`, `preview-mobile-guide.png` | mobile catalog, open nav menu, EU guide |
| `preview-landing-<slug>-desktop.png`, `preview-landing-<slug>-mobile.png` | 1440×900 desktop and 390×844 @2x mobile viewport for each of the 5 landing pages |
| `preview-landing-hyundai-kia-genesis-parts-exporter-full.png` | full-page desktop capture of the first landing page (layout review) |

## 7. RFQ behaviour

The site is fully static; there is **no server-side form handler** and nothing is sent automatically.

- Fields: Sourcing category (select) · Part numbers / model names / BOM list (textarea) · Estimated quantity · Destination country · Incoterms · Shipping method · Company · Contact · Email · Notes
- **Open Email Draft** → `mailto:sales@montikorea.com?subject=RFQ — Monti Korea …&body=…`
- **Copy RFQ Text** → clipboard (with fallback)
- No other send channels: the RFQ panel offers only the mailto email draft and copy-to-clipboard; the site publishes no phone number or messaging-app link.
- Category cards → `Request Quote` link `index.html?cat=<key>#rfq`; on the index page the script pre-selects the category and scrolls to the form.
- Replies: the page states “quote within 24h (KST) on Korean business days”.

## 8. Publishing & custom domain

```bash
cd work/monti-korea-b2b
python3 _source/build.py --base-url https://montikorea.com/
git add -A && git commit -m "…" && git push     # GitHub Pages rebuilds within ~1 minute
```

- Repo: `GR0790/monti-korea` (Public, `main` / `/ (root)`).
- GitHub Pages → Settings → Pages: Custom domain `montikorea.com`; HTTPS enforced after the certificate is issued.
- Cloudflare DNS (zone `montikorea.com`, Free): A `@` 185.199.108.153 · 185.199.109.153 · 185.199.110.153 · 185.199.111.153; CNAME `www` → `gr0790.github.io` (DNS only). Email Routing: MX route1/2/3.mx.cloudflare.net + SPF + DKIM; custom address `sales@montikorea.com` → `benzman0790@gmail.com`.
- Sitemap to submit in Google Search Console / Bing Webmaster Tools: `https://montikorea.com/sitemap.xml`.

## 9. Guide facts and sources (checked 27 Dec 2026)

- **EU low-value parcels**: €150 customs duty exemption removed 1 July 2026; temporary flat customs duty €3 per item (per tariff line/category) for consignments ≤ €150 until 1 July 2028; EU-wide €2-per-item handling fee on distance sales from 1 November 2026; IOSS €150 threshold removal agreed Nov 2026, applies with the EU Customs Data Hub (1 July 2028); GPSR (EU) 2023/988 applicable since 13 Dec 2024. Sources linked in the guide: Council of the EU, European Commission Taxation & Customs Union, Access2Markets.
- **EU–Korea FTA**: proof of origin is an **origin declaration made out by the exporter** (not a chamber-of-commerce certificate); any exporter up to €6,000 consignment value, approved exporter above; no proof required for small packages up to €500; valid 12 months.
- **Volumetric weight**: Korea Post EMS / international parcel post divide by 6,000; DHL/FedEx/UPS by 5,000.
- Guide article copy is in `_source/content/guide-*.html`, landing page bodies in `_source/content/landing-*.html`, and the landing page metadata (`LANDINGS`: title, description, FAQ, highlights, RFQ strings) in `_source/build.py`; edit there and rebuild.

## 10. Open items / sensible next steps

1. ~~Connect the custom domain~~ — done: Cloudflare DNS + GitHub Pages custom domain `montikorea.com`; `CNAME` in repo.
2. Submit `https://montikorea.com/sitemap.xml` in Google Search Console once the domain is live; check indexing after ~1 week.
3. Optional: switch Cloudflare records to Proxied + SSL Full (strict) after GitHub Pages has issued its certificate — verify the site still serves HTTPS before leaving it on.
4. If a real form backend is wanted later (Formspree / Google Apps Script / Cloudflare Worker), replace the `<form id="rfq-form">` action and keep `buildRfqText()` as the payload.
