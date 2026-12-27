# Monti Korea — English B2B Sourcing & Export website

Static, dependency-free website for **Monti Korea** (Korean B2B Sourcing & Export Desk).
Built 2026-12-27. Deployed to GitHub Pages: `https://gr0790.github.io/monti-korea/` (repo `GR0790/monti-korea`, branch `main`, `/ (root)`).

- Live URL assumed by `canonical` / Open Graph / `sitemap.xml` / JSON-LD:
  `https://gr0790.github.io/monti-korea/`
- Suggested repo name: `monti-korea` (GitHub Pages from the folder root).

---

## 1. What is in this folder

| Path | What it is |
| --- | --- |
| `index.html` | Landing page: hero, trust facts, 4 sourcing pillars, 6 featured verified SKUs, 4-step two-stage model, inspection & documents, guides, **RFQ builder** (`#rfq`), **Export FAQ** (`#faq`, 9 Q&As) |
| `catalog.html` | Filterable / searchable **Reference Catalog** — 16 verified SKUs + "Custom Sourcing" card, quote list drawer (localStorage) |
| `guides/korean-appliance-filters-b2b-sourcing.html` | Guide: Samsung CFX air-purifier filters & LG DIOS water filters (860 vs 870 series, set counts, sizes, packing weight, checklist) |
| `guides/eu-small-batch-korea-b2b-import-guide.html` | Guide: EU import rules in 2026 (€3 duty per item from 1 Jul 2026, €2 handling fee from 1 Nov 2026, IOSS, EORI, GPSR, EU–Korea FTA origin declaration) |
| `guides/korean-auto-parts-oem-sourcing-guide.html` | Guide: Hyundai Mobis part numbers (LH/RH), VIN / build-date checks, freight, paperwork |
| `robots.txt`, `sitemap.xml` | Crawl rules + 5-URL sitemap (base URL is configurable, see §3) |
| `assets/css/style.css` | Design system (navy / slate / emerald light-mode B2B), responsive breakpoints at 1040 / 920 / 680 / 560 px |
| `assets/js/main.js` | Mobile nav, quote list (localStorage), RFQ builder (mailto / WhatsApp / copy), catalog filter + search — no external JS libraries |
| `assets/img/` | `logo.svg`, `favicon.svg` (custom monogram), `hero-illustration.webp`, `inspection-illustration.webp` (original artwork generated for this site with the `images` command), `og-image.png` (1200×630, rendered from `_source/og-template.html`) |
| `_source/build.py` | Static site generator: product data, FAQ, page templates, JSON-LD, sitemap, robots |
| `_source/content/*.html` | Guide article bodies (edit here, then rebuild) |
| `_source/verify_site.py` | Automated verification + screenshot script (Playwright + local HTTP server) |
| `_source/verify-report.txt` | Output of the last verification run (0 errors, 0 warnings) |
| `_source/make_og.py`, `_source/og-template.html` | Re-render `assets/img/og-image.png` |
| `preview-*.png` | Screenshots produced by `verify_site.py` (see §6) |

## 2. Local preview

```bash
cd work/monti-korea-b2b
python3 -m http.server 8000
# open http://localhost:8000/
```

No build step is needed to view the site — `index.html`, `catalog.html` and `guides/*.html` are plain static files.

## 3. Base URL / custom domain

Everything that needs an absolute URL (canonical, `og:url`, `og:image`, JSON-LD, `sitemap.xml`, `robots.txt`) is generated from one setting:

```bash
python3 _source/build.py                 # default: https://gr0790.github.io/monti-korea/
python3 _source/build.py --base-url https://montikorea.com/
```

After changing the base URL:

1. Re-run `_source/build.py --base-url …`
2. Update the expected host in `_source/verify_site.py` (two places: the `robots.txt` Sitemap check and the `sitemap.xml` path check) and re-run it.
3. If a custom domain is attached in GitHub Pages → Settings → Pages, add a `CNAME` file with the bare domain and enable “Enforce HTTPS”.

## 4. Publishing (live on GitHub Pages)

Live at **https://gr0790.github.io/monti-korea/** from `GR0790/monti-korea` (`main` branch, `/ (root)`, Public).

Only the static web assets are in the repo. `_source/` (build scripts / guide sources / verification script) and `preview-*.png` stay local and are listed in `.gitignore` — they are not deployed.

To update the live site after a change:

```bash
# from work/monti-korea-b2b/
python3 _source/build.py      # only if you edited _source/
git add -A && git commit -m "…" && git push
# GitHub Pages rebuilds automatically within ~1 minute
```

Next: submit `https://gr0790.github.io/monti-korea/sitemap.xml` in Google Search Console (and Bing Webmaster Tools). No analytics or tracking scripts are included — add one deliberately if wanted.

## 5. Verified product data (the catalog's single source of truth)

All 16 SKUs live in `PRODUCTS` inside `_source/build.py`. They were extracted **only** from the verified eBay sourcing notes:

- `ebay/오늘의-리스팅-추천-2026-12-25.md`
- `ebay/오늘의-리스팅-추천-2026-12-26.md`
- `ebay/오늘의-리스팅-추천-2026-12-27.md`

| # | SKU / Part No. | Item | Category | Origin | Specs checked |
| --- | --- | --- | --- | --- | --- |
| 1 | `CFX-J170D` | Samsung BESPOKE Cube 67/114㎡ Lower Filter Set (16 models) | Air purifier filter | **Confirm at quote** | 25 Dec 2026 |
| 2 | `DCL180Z` | Makita 18V LXT Cordless Vacuum — bare tool | Power tool | China | 25 Dec 2026 |
| 3 | `CFX-F100D` | Samsung BlueSky 4000 All-in-One Filter (4 models) | Air purifier filter | **Confirm at quote** | 25 Dec 2026 |
| 4 | `CFX-A100D` | Samsung BlueSky 1000/3000 (20㎡) All-in-One Filter (4 models) | Air purifier filter | **Confirm at quote** | 25 Dec 2026 |
| 5 | `82481L1000` | Hyundai Sonata DN8 Front Door Module RH (power window regulator) | Auto OEM (Hyundai Mobis) | **Confirm at quote** | 25 Dec 2026 |
| 6 | `CFX-J1705D` | Samsung BESPOKE Cube Air 123㎡ Lower Filter Set — 870 series (6 models) | Air purifier filter | Korea | 26 Dec 2026 |
| 7 | `DPJ180Z` | Makita 18V LXT Biscuit Joiner — bare tool | Power tool | China | 26 Dec 2026 |
| 8 | `CFX-H1705D` | Samsung BESPOKE Cube Air 123㎡ Upper / 106㎡ / 53㎡ Filter Set — 870 series (11 models) | Air purifier filter | Korea | 26 Dec 2026 |
| 9 | `ADQ73753310` | LG DIOS Refrigerator Water Filter — 1st Stage Pre-Carbon Block (24 models) | Refrigerator filter | Korea | 26 Dec 2026 |
| 10 | `82471L1000` | Hyundai Sonata DN8 Front Door Module LH | Auto OEM (Hyundai Mobis) | **Confirm at quote** | 26 Dec 2026 |
| 11 | `CFX-J1605D` | Samsung BESPOKE Cube Air 123㎡ Lower Filter Set — 860 series (10 models) | Air purifier filter | Korea | 27 Dec 2026 |
| 12 | `M12 FIW2F12-0X` | Milwaukee M12 FUEL 1/2″ Impact Wrench III — bare tool | Power tool | China | 27 Dec 2026 |
| 13 | `CFX-H1005D` | Samsung BESPOKE Cube Air 106/53㎡ Antibacterial Filter Set — 860 series (14 models) | Air purifier filter | Korea | 27 Dec 2026 |
| 14 | `ADQ73753311` | LG DIOS Refrigerator Water Filter — 2nd Stage UF Membrane | Refrigerator filter | Korea | 27 Dec 2026 |
| 15 | `ADQ73753312` | LG DIOS Refrigerator Water Filter — 3rd Stage Post-Carbon | Refrigerator filter | Korea | 27 Dec 2026 |
| 16 | `99140GI500` | Hyundai Ioniq 5 Rear Corner Radar Unit LH (built from 5 Mar 2024, excl. Ioniq 5 N) | Auto OEM (Hyundai Mobis) | Korea (Aptiv SRR5) | 27 Dec 2026 |

**Accuracy rules applied**

- No price is published (trade prices are quoted per RFQ; sourcing notes' internal buy prices/margins are never shown).
- Fields not printed on the Korean supplier listing are shown as **“Confirm at quote”** (origin for 5 SKUs) rather than guessed.
- No fabricated testimonials, review counts, customer names or “N+ part numbers” statistics.
- No retailer photos, watermarked images or brand logos — only original SVG artwork / generated illustrations created for this site.
- MOQ is shown as *Typical MOQ: 4+ pcs · mixed cartons OK* and labelled indicative; the exact MOQ is confirmed in the quotation.
- Every card shows the date the specs were checked (`Specs checked …`).

**Adding or editing a SKU**: edit the `PRODUCTS` list (or `FAQ`, `GUIDES`) in `_source/build.py`, then run `python3 _source/build.py`. Never add a SKU without a verified source note; use `origin=None` to print “Confirm at quote”.

## 6. SEO implementation

- Semantic HTML5, one `<h1>` per page, skip link, labelled forms, `aria-current` on navigation.
- Unique `<title>` (≤ 65 chars) and meta description (≤ 155 chars) per page; `<link rel="canonical">`; `meta robots` (`index, follow, max-image-preview:large`).
- Open Graph (`og:type`, `og:site_name`, `og:locale`, `og:title`, `og:description`, `og:url`, `og:image` 1200×630 + width/height/alt) and Twitter `summary_large_image` tags.
- JSON-LD (all validated by `verify_site.py`):
  - `index.html` — `Organization` (name, logo, email, telephone, Siheung/Gyeonggi-do address, Business Registration No. 203-25-41656, contactPoint), `WebSite`, `FAQPage` (9 Q&As — text identical to the visible accordion)
  - `catalog.html` — `ItemList` (16 `Product`s with `sku`, `mpn`, `brand`, `category`, `description`, `countryOfOrigin` where verified) + `BreadcrumbList`
  - each guide — `Article` (`headline`, `description`, dates, author/publisher Organization, image, mainEntityOfPage) + `BreadcrumbList`
- `robots.txt` (allows all + Sitemap line) and `sitemap.xml` (5 URLs, lastmod 2026-12-27).
- Internal linking: pillar cards → `catalog.html?cat=…`; SKU anchors `catalog.html#sku-…`; guides cross-link each other and the RFQ.
- Static, fast: 2 WebP illustrations (39 KB + 77 KB), 1 CSS file, 1 JS file (~11 KB), no JS frameworks. Inter + Manrope are loaded from Google Fonts with system-font fallbacks.

## 7. Verification & screenshots

`_source/verify_site.py` starts a local HTTP server and runs headless Chromium (Playwright).

```bash
export LD_LIBRARY_PATH=/workspace/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64:/workspace/.libs/root/usr/lib/x86_64-linux-gnu:$LD_LIBRARY_PATH
python3 _source/verify_site.py
```

Last run result: **errors: 0 · warnings: 0 · ALL CHECKS PASSED**

What it checks:

- HTTP 200 for all 5 pages and every internal link / asset; every `#fragment` anchor exists in its target page
- zero console errors, page errors and failed requests; no duplicate `id`s; all `<img>` have `alt`; all images load
- title / description / canonical uniqueness, `og:url` == canonical, title ≤ 75 / description ≤ 165 chars
- JSON-LD parses; required types per page; `FAQPage` text equals the visible FAQ; `ItemList` has 16 complete Products
- `robots.txt` + `sitemap.xml` complete and consistent with canonicals
- Interaction: exact-SKU search (`cfx-h1005d` → 1 result), model-code search (`AX123B870SSD`), keyword search, multi-token search, category filters, `?cat=auto`, `#sku-…` anchor, empty state + clear
- Quote flow: `+ Add to Quote` ×2 → localStorage `monti_korea_rfq_v1` → quote bar → drawer → qty +1 → persists across reload → “Continue to RFQ” → textarea pre-filled (2 lines) → form fill → preview text + `mailto:` + WhatsApp href updated → copy to clipboard → reset clears form and list
- Home page featured “Add to Quote” → RFQ textarea pre-fill
- Mobile: menu toggle, no horizontal overflow (0 px) on index, catalog and guide

Screenshots (all in this folder):

| File | View |
| --- | --- |
| `preview-desktop.png` | 1440×900 — home hero (top of page) |
| `preview-desktop-full.png` | 1440×9863 — full home page |
| `preview-catalog.png` | 1440×900 — catalog header, toolbar, quote bar (2 items added) |
| `preview-catalog-full.png` | 1440×5823 — full catalog |
| `preview-catalog-drawer.png` | catalog with quote drawer open |
| `preview-rfq.png` | RFQ form + live summary panel |
| `preview-guide.png` | filters guide top (article layout + TOC) |
| `preview-mobile.png` | 390×844 @2x — home hero |
| `preview-mobile-full.png` | 390 px wide, stitched full home page |
| `preview-mobile-catalog.png`, `preview-mobile-menu.png`, `preview-mobile-guide.png` | mobile catalog, open nav menu, EU guide |

(Chromium caps a single screenshot at ~16,384 px, so the long mobile page is stitched from viewport tiles; the header is made `position: static` only inside that stitched capture.)

## 8. RFQ behaviour (important for the user)

The site is fully static; there is **no server-side form handler** and nothing is sent automatically.

- `+ Add to Quote` stores `{sku, name, qty}` in `localStorage` (`monti_korea_rfq_v1`) — per browser, not shared between devices.
- On `index.html#rfq` the textarea is pre-filled with `PART NUMBER / PRODUCT, N qty` lines (editable).
- **Open Email Draft** → `mailto:benzman0790@gmail.com?subject=RFQ — Monti Korea …&body=…`
- **Copy RFQ Text** → clipboard (with fallback)
- **Send on WhatsApp** → `https://wa.me/821020040790?text=…`
- Replies: the page states “quote within 24h (KST) on Korean business days”.

If you later want a real server-side form (e.g. Formspree / Google Apps Script / Cloudflare Worker), replace the `<form id="rfq-form">` action and keep `buildRfqText()` as the payload.

## 9. Guide facts and sources (checked 27 Dec 2026)

- **EU low-value parcels**: €150 customs duty exemption removed 1 July 2026; temporary flat customs duty €3 per item (per tariff line/category) for consignments ≤ €150 until 1 July 2028; EU-wide €2-per-item handling fee on distance sales from 1 November 2026; IOSS €150 threshold removal agreed Nov 2026, applies with the EU Customs Data Hub (1 July 2028); GPSR (EU) 2023/988 applicable since 13 Dec 2024 (EU responsible economic operator). Sources linked in the guide: Council of the EU, European Commission Taxation & Customs Union, Access2Markets.
- **EU–Korea FTA**: proof of origin is an **origin declaration made out by the exporter** (not a chamber-of-commerce certificate); any exporter up to €6,000 consignment value, approved exporter above; no proof required for small packages up to €500; valid 12 months. Source: Access2Markets EU–South Korea FTA page and the Protocol on Rules of Origin.
- **Volumetric weight**: Korea Post EMS / international parcel post divide by 6,000; DHL/FedEx/UPS by 5,000 (guide says to check the carrier’s own divisor).
- Guide article copy is in `_source/content/guide-*.html`; edit there and rebuild.

## 10. Open items / sensible next steps

1. ~~Create the GitHub repo and enable Pages~~ — done: `GR0790/monti-korea`, GitHub Pages `main` / root → https://gr0790.github.io/monti-korea/
2. Optionally connect a custom domain and rebuild with `--base-url` (§3).
3. Submit the sitemap in Google Search Console once live; check indexing after ~1 week.
4. Future catalog additions: add newly verified SKUs from the daily eBay research notes (e.g. the sibling LG `ADQ73753312` is already included; other CFX part numbers need verified specs before adding).
5. Real order photos (owned by Monti Korea, no logos/watermarks from other sellers) could later replace or accompany the catalog cards — only use photos the user holds the rights to.
6. If a real form backend or a “Quote request received” thank-you page is wanted later, it is a small addition on top of the existing RFQ builder.
