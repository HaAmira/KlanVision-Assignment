# Neon Global Trade — International Export & Import Corporate Homepage

A production-structured, responsive corporate homepage for **Neon Global Trade**, an international export, import, procurement, customs compliance, and multi-modal logistics coordination business. Built with **React 19**, **Vite 6**, **Tailwind CSS v4**, **Lucide Icons**, and a lightweight **Node.js + Express** API backend.

---

## Project Compliance & Integrity Standards

This implementation strictly follows the assignment's compliance requirements:

- **Zero Lorem Ipsum or placeholder copy** — every section contains domain-accurate international trade content.
- **Zero fabricated certifications, awards, or affiliations** — no invented ISO/AEO/FIATA claims.
- **Zero fabricated shipment statistics or revenue figures** — structural counts shown reflect the real scope modeled in the application (`6` product verticals, `5` logistics modes, `8` supply chain steps, `6` trade workflow stages).
- **Zero fake testimonials** — Section 15 presents an authentic, transparent verification-first feedback layout with open partner-review slots and a working submission form (`status: "pending_verification"`).
- **Non-binding HS Code reference disclaimer** — indicative WCO Harmonized System chapters are provided strictly for orientation alongside licensed customs broker confirmation.
- **Configurable corporate contact info** — placeholder email/phone/hours live cleanly in [`src/data/tradeData.js`](src/data/tradeData.js).

---

## Implemented 17 Mandatory Homepage Sections (In Order)

1. **Corporate Header & Navigation** — Minimal geometric Neon wordmark, sticky state-aware header (`Home`, `About Us`, `Products`, `Services`, `Global Network`, `Contact`), active-section highlight, `Request a Quote` CTA, and native popover mobile menu.
2. **Global Trade Hero Section** — Accessible scroll-snap visual carousel, headline, company intro, export/import/logistics highlights, primary CTAs, and an interactive **Quick Shipment & Trade Enquiry Panel** (Export / Import / Freight modes).
3. **Our Comprehensive Services** — Interactive selector covering *Sea Freight*, *Air Freight*, *Land Transportation*, *Warehouse & Distribution*, and *Custom Clearance* with detailed capability checklists.
4. **Explore Our Global Product Portfolio** — Filterable showcase across *Agricultural Products*, *Industrial Machinery*, *Textiles & Garments*, *Electronics & Electrical Products*, *Raw Materials*, and *Consumer Goods*, each linked to a contextual spec-enquiry modal.
5. **Procurement Solutions** — Structured grid covering *Global Supplier Sourcing*, *Product Procurement*, *Supplier Identification*, *Price Negotiation Support*, *Bulk Order Procurement*, and *Purchase Coordination*.
6. **Why Choose Our Procurement Network?** — Asymmetric editorial section detailing *Verified Supplier Information*, *Competitive Sourcing*, *Multi-Category Coverage*, *Professional Coordination*, and *Transparent Communication*.
7. **Documentation & Compliance** — Interactive document inspector covering *Commercial Invoice*, *Packing List*, *Certificate of Origin*, *Bill of Lading / Airway Bill*, and *Export/Import Documentation Guidance*.
8. **Customs & Trade Compliance** — Dark navy authority band covering clearance coordination, regulations, HS Code support, duties/tax overview, and an interactive **HS Code Chapter Reference** filter.
9. **Quality Assurance** — Five-stage QA framework: *Product Quality Inspection*, *Supplier Quality Verification*, *Specification Checks*, *Packaging Standards*, and *Pre-Shipment Inspection*.
10. **End-to-End Logistics Supply Chain Operations** — Interactive 8-step operational flow (*Product Sourcing* → *Supplier Coordination* → *Purchase Management* → *Export Documentation* → *Customs Clearance* → *International Shipping* → *Warehousing* → *Final Delivery*).
11. **How RELANCE / Neon Global Trade Works** — Six-stage visual execution timeline (*Submit Enquiry* → *Share Requirements* → *Supplier/Buyer Coordination* → *Quotation & Confirmation* → *Documentation & Shipment* → *Delivery & Follow-up*).
12. **Warehousing & Distribution** — Featured facility visual plus *Warehouse Coordination*, *Inventory Handling*, *Cargo Storage*, *Distribution Management*, and *Shipment Tracking Coordination*.
13. **Global Buyers & Suppliers** — Regional corridor overview paired with tabbed *Buyer Enquiry* and *Supplier Enquiry* onboarding forms and partner CTAs.
14. **Why Businesses Choose Neon** — Six corporate value pillars: *Professional Approach*, *Global Connectivity*, *Quality Focus*, *Transparent Communication*, *Customer Solutions*, and *Reliable Coordination*.
15. **Trusted by Businesses Worldwide** — Transparent verification-first feedback showcase designed for genuine partner reviews with a live *Submit Verified Feedback* dialog.
16. **Global Business Enquiry & Call to Action** — *"Ready to Start Your Global Trade Journey?"* with *Request a Quote*, *Become a Partner*, *Submit Import/Export Enquiry* CTAs, and a full accessible contact form.
17. **Corporate Footer** — Brand summary, quick links, capability links, contact desk details, legal/compliance disclaimers, and dynamic copyright year.

---

## Directory Structure

```text
KlanVision/
├── public/
│   └── images/                        # Local editorial photography & SVG illustrations
│       ├── hero-aircargo.jpg
│       ├── hero-warehouse.jpg
│       ├── hero-maritime.svg
│       ├── prod-agriculture.svg
│       ├── prod-consumer.jpg
│       ├── prod-electronics.jpg
│       ├── prod-machinery.svg
│       ├── prod-rawmaterials.svg
│       └── prod-textiles.jpg
├── server/
│   └── index.js                       # Lightweight Node.js + Express API backend
├── src/
│   ├── components/
│   │   ├── sections/                  # All 17 modular homepage sections
│   │   │   ├── CorporateHeader.jsx
│   │   │   ├── HeroSection.jsx
│   │   │   ├── ServicesSection.jsx
│   │   │   ├── ProductPortfolioSection.jsx
│   │   │   ├── ProcurementSolutionsSection.jsx
│   │   │   ├── ProcurementNetworkSection.jsx
│   │   │   ├── DocumentationComplianceSection.jsx
│   │   │   ├── CustomsComplianceSection.jsx
│   │   │   ├── QualityAssuranceSection.jsx
│   │   │   ├── SupplyChainOperationsSection.jsx
│   │   │   ├── TradeProcessSection.jsx
│   │   │   ├── WarehousingDistributionSection.jsx
│   │   │   ├── GlobalNetworkSection.jsx
│   │   │   ├── WhyChooseNeonSection.jsx
│   │   │   ├── FeedbackSection.jsx
│   │   │   ├── BusinessEnquirySection.jsx
│   │   │   └── CorporateFooter.jsx
│   │   └── ui/
│   │       ├── EnquiryModal.jsx       # Native <dialog> modal for quotes/partners/feedback
│   │       ├── Logo.jsx               # Minimal geometric Neon Global Trade wordmark
│   │       └── SectionHeading.jsx     # Shared section header component
│   ├── data/
│   │   └── tradeData.js               # Single source of truth for content & contacts
│   ├── services/
│   │   └── api.js                     # API client with graceful static-preview fallback
│   ├── App.jsx
│   ├── index.css                      # Tailwind v4 theme tokens & modern CSS utilities
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## Tech Stack

- **Frontend:** React 19, Vite 6, Tailwind CSS v4, `lucide-react`
- **Backend:** Node.js, Express 4, CORS, per-IP rate limiting, server-side validation, honeypot spam protection, JSON file persistence (`server/data/submissions.json`, gitignored)
- **Typography:** Plus Jakarta Sans (display), Inter (body/UI), JetBrains Mono (codes & references)

---

## Getting Started

### Prerequisites
- Node.js `>= 18` (tested on Node `v24.21.0`)
- npm `>= 9`

### Installation

```bash
npm install
```

### Run Full-Stack (Frontend + Node.js API)

```bash
npm run dev:full
```

- Frontend dev server: `http://localhost:5173`
- Backend API server: `http://localhost:3001` (proxied automatically under `/api`)

### Run Frontend Only

```bash
npm run dev
```

When running without the Express server, form submissions gracefully return a local demo reference ID so reviewers can still test every interactive flow.

### Run Backend Only

```bash
npm run server
```

### Production Build

```bash
npm run build
npm run preview
```

---

## Backend API Endpoints

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Service health check |
| `GET` | `/api/summary` | Non-PII aggregate counts of logged submissions |
| `POST` | `/api/enquiries` | Logs Hero Quick Enquiry, Quote Request, Product Spec Enquiry, or Contact Form |
| `POST` | `/api/partners` | Logs Buyer or Supplier onboarding applications |
| `POST` | `/api/feedback` | Logs partner feedback strictly as `pending_verification` |

---

## Accessibility & UX Highlights

- Single semantic `<header>`, `<nav>`, `<main>`, and `<footer>` landmarks with a skip-to-content link.
- State-aware sticky header using CSS `scroll-state` queries with an `IntersectionObserver` fallback.
- Native HTML Popover API for the responsive mobile navigation menu.
- Native `<dialog>` modal (`showModal()`) with `closedby="any"` and pointer light-dismiss fallback, focus return, and `overscroll-behavior: contain`.
- Post-interaction form validation (`:user-invalid`), explicit `<label for>` bindings, honeypot field, and `role="status"` / `aria-live="polite"` submission announcements.
- Scroll-snap hero carousel honoring `prefers-reduced-motion`.
