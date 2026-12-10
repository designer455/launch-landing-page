# Kairali Ayurvedic Products — 4 New Product Launch Landing Page

A production-ready, conversion-focused landing page built strictly with **HTML5, CSS3, and Vanilla JavaScript** (zero frameworks, zero external JS dependencies) for **Kairali Ayurvedic Products Pvt. Ltd.**, introducing four new Ayurvedic wellness essentials:

1. **Veda Fresh** — Ayurvedic Tablet Toothpaste (60 Tablets · ₹285)
2. **Vaa Oil** — Ayurvedic Oral Care Oil (50 ml · ₹270)
3. **Triphala Tablets** — Ayurvedic Digestive Wellness (60 Tablets · ₹280)
4. **Kizhi Potli with Free Kairtis Oil (10 ml)** — Traditional Ayurvedic Herbal Massage Potli (50 g + 10 ml · ₹210)

---

## Project Structure

```text
product_launch/
├── index.html                  # Semantic HTML5 landing page (SEO + JSON-LD + Open Graph)
├── css/
│   └── style.css               # Mobile-first CSS3 design system (Gelasio + Roboto)
├── js/
│   └── main.js                 # Vanilla JS: Shopify URL config, nav, FAQ, scroll reveal, GA4
├── assets/
│   ├── images/
│   │   ├── logo/               # Official Kairali SVG logos (light & white)
│   │   ├── products/           # Original PNGs + responsive WebP (480w, 800w, full)
│   │   ├── ingredients/
│   │   ├── banners/
│   │   └── icons/
│   └── fonts/
├── Images/                     # Original untouched source assets
├── info.pdf                    # Official product brochure (primary source of truth)
└── README.md
```

---

## Running Locally

The landing page works immediately with no build step:

- **Direct file open:** Double-click `index.html` or open it in any modern browser.
- **Local static server (recommended for testing):**
  ```bash
  python3 -m http.server 8080
  ```
  Then open `http://localhost:8080`.

---

## Central Shopify URL Configuration

All four Shopify product destinations and the collection CTA URL live in a single configuration object at the top of `js/main.js` (`SHOPIFY_LAUNCH_CONFIG`):

| Product | Verified Permanent Shopify Handle | Permanent URL (Once Published) |
| :--- | :--- | :--- |
| Veda Fresh | `veda-fresh-ayurvedic-oral-care-tablets-60` | `https://www.kairaliproducts.in/products/veda-fresh-ayurvedic-oral-care-tablets-60` |
| Vaa Oil | `vaa-oil-ayurvedic-oral-care-50ml` | `https://www.kairaliproducts.in/products/vaa-oil-ayurvedic-oral-care-50ml` |
| Triphala Tablets | `triphala-tablets-60` | `https://www.kairaliproducts.in/products/triphala-tablets-60` |
| Kizhi Potli + Free Kairtis Oil | `kizhi-potli-50g-free-kairtis-oil-10ml` | `https://www.kairaliproducts.in/products/kizhi-potli-50g-free-kairtis-oil-10ml` |

> **Important:** Temporary `*.shopifypreview.com` URLs are **never** used as customer-facing links.

---

## Integrating into Shopify (`www.kairaliproducts.in`)

The live storefront runs on Shopify's **Wonder (v1.8.1)** theme with GA4 (`G-TMHW0LT93V`) already installed.

### Option A: Dedicated Shopify Page (`/pages/new-arrivals`)
1. Upload the optimized WebP/PNG images from `assets/images/products/` and SVG logos from `assets/images/logo/` to **Shopify Admin → Content → Files** (or theme `assets/`).
2. Upload `css/style.css` and `js/main.js` to the theme's `assets/` directory (e.g., `new-arrivals.css` and `new-arrivals.js`).
3. Create a dedicated page template in the Wonder theme that loads `new-arrivals.css` and `new-arrivals.js` and renders the `<main>` content from `index.html` inside the existing Wonder header & footer (keeping Wonder's global navigation, cart drawer, and existing GA4 `G-TMHW0LT93V` snippet intact).
4. In **Shopify Admin → Online Store → Pages**, create a page with handle `new-arrivals` (`https://www.kairaliproducts.in/pages/new-arrivals`) and assign the new template.

### Option B: Standalone Campaign Microsite
Deploy the folder as-is to any static host (Cloudflare Pages, Netlify, S3/CloudFront, or a subdomain). All outbound CTAs automatically forward incoming UTM parameters (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`) to `www.kairaliproducts.in`.

---

## Analytics & Event Tracking

`js/main.js` automatically detects and reuses existing `window.gtag` (GA4 `G-TMHW0LT93V`) or `window.dataLayer` (GTM) without duplicating any tracking tags.

| Event Name | Trigger |
| :--- | :--- |
| `view_new_arrivals` | Fires on page load |
| `click_hero_explore` | Click on Hero primary CTA ("Explore the Collection") |
| `click_hero_discover` | Click on Hero secondary CTA ("Discover Our Products") |
| `click_veda_fresh` | Click on any Veda Fresh CTA |
| `click_vaa_oil` | Click on any Vaa Oil CTA |
| `click_triphala_tablets` | Click on any Triphala Tablets CTA |
| `click_kizhi_potli` | Click on any Kizhi Potli CTA |
| `click_shop_collection` | Click on header, final CTA, footer, or mobile sticky collection CTA |
| `engage_product_section` | Fires once per product section when 40%+ visible in viewport |

---

## Pre-Launch Checklist & Audit Flags

Before publishing the four draft products and going live:

1. **[COMPLIANCE REVIEW] Disease/Medical Claim on Vaa Oil:** The brochure lists *"Helps Prevent Pyorrhoea"*. Obtain legal/regulatory/AYUSH advertising compliance approval before publishing this claim on public web pages or paid ads, or replace with a general gum-care support statement.
2. **[PACKAGING AUDIT] Vaa Oil Volume Mismatch:** The supplied product image (`veda-oil.png`) displays **100 ml** on the bottle label, while the Shopify draft (`vaa-oil-ayurvedic-oral-care-50ml`, ₹270) is configured as **50 ml**. Confirm the actual shipping pack size and update either the product photograph or the Shopify listing/copy before launch.
3. **[SHOPIFY PUBLISH] Publish Draft Products:** All four products are currently unpublished drafts (`published_at: null`). Publish them to the Online Store sales channel, then update `productsPublished: true` in `js/main.js`.
4. **[COLLECTION URL] Create `/collections/new-arrivals` (Optional):** If you create a dedicated New Arrivals collection in Shopify, update `collectionUrl` in `js/main.js` from `/collections/all` to `https://www.kairaliproducts.in/collections/new-arrivals`.
5. **[CRM / API ENDPOINT] Connect Business Enquiry Form:** Set `SHOPIFY_LAUNCH_CONFIG.leadEndpoint.url` in `js/main.js` to your server-side lead capture endpoint (e.g., Shopify Flow / Zapier / Zoho CRM / HubSpot server proxy). **Never place API keys or secrets in frontend JavaScript.** Until `leadEndpoint.url` is configured, the form validates all inputs and displays an honest fallback notice with a pre-filled `mailto:support@kairaliproducts.com` action rather than faking a saved submission.

---

## Business Enquiry Payload Schema (`POST application/json`)

When `SHOPIFY_LAUNCH_CONFIG.leadEndpoint.url` is configured, `#business-enquiry` submits:

```json
{
  "enquiryType": "retailer",
  "fullName": "Anita Nair",
  "companyName": "Prakriti Ayurvedic Pharmacy",
  "email": "anita@example.com",
  "mobile": "+919876543210",
  "city": "Kochi",
  "state": "Kerala",
  "businessType": "Ayurvedic Store",
  "message": "Interested in stocking all four new arrivals.",
  "consent": true,
  "landingPageUrl": "https://www.kairaliproducts.in/pages/new-arrivals?type=retailer&utm_source=email#business-enquiry",
  "utms": {
    "utm_source": "email",
    "utm_medium": "email",
    "utm_campaign": "kairali_new_product_launch",
    "utm_content": "retailer_cta"
  },
  "submittedAt": "2026-12-10T09:20:00.000Z"
}
```

See [emailer/README.md](emailer/README.md) for full HTML emailer preview and ESP sending instructions.
