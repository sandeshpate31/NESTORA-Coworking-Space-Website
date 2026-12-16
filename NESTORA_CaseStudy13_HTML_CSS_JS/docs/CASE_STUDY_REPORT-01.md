# Case Study No. 13 — BRANDSHEET
## NESTORA | Applying a Brand Style Guide to a Co-working Space Website

**Course:** Full Stack Development – I  
**Institute:** ITM Skills University (School of Future Tech)  
**Student:** Sandesh Suresh Pate · **Roll No.:** 25 · **Programme:** MCA (2026–2028)

NESTORA is a responsive, 4-page co-working space web application built with **HTML5, CSS3, JavaScript, and React**. Inspired by clean architectural workspace platforms (such as Industrious Office), it applies the brand style guide supplied in Case Study No. 13 through **one external stylesheet (`src/styles.css`)**, **five modular React components**, rich workspace cards, theatre & costume workshops, and **two separate validated registration pop-ups** (one for on-demand Desk Booking and one for Monthly Plan Subscriptions).

> **Note:** This is an academic minor project. Workshop schedules, pricing, contact details, and booking reference receipts (`NST-DSK-*` / `NST-MEM-*`) are interactive front-end demonstrations.

---

## 1. Brand Style Guide Specifications

| Element | Required Specification | Applied in `src/styles.css` |
|---|---|---|
| Primary Colour | `#1F3A5F` (Deep Navy) | Header, footer, headings, primary CTAs, card accents |
| Secondary Colour | `#F4F1EA` (Warm Ivory) | Page canvas (`body`), editorial surfaces, light buttons |
| Accent Colour | `#E07A2E` (Creative Orange) | Badges, focus rings, subscription accents, active indicators |
| Heading Font | `Poppins` + sans-serif fallback | `h1`, `h2`, `h3`, `h4`, brand lockup, buttons |
| Body Font | `Inter` + sans-serif fallback | Paragraphs, cards, tables, form inputs |
| Base Size & Line Height | `16px` / `1.6` | Declared globally on `body` |

To maintain WCAG AA contrast on light ivory surfaces (`#F4F1EA`), `--accent-ink: #A34E19` (5.09:1 contrast ratio) is paired with `#E07A2E` for small eyebrow labels.

---

## 2. Pages, Navigation & Modular Components

### Navigation & 4-Page Architecture
- **Main Navigation Bar (3 core links):** `Home` (`/`), `Workshops` (`/workshops`), and `Brand Guide` (`/brand-guide`), accompanied by `Plans & Pricing` (`/plans`) and the `Book a Desk` button in the header utility zone.
- **Home (`/`):** Architectural hero with flagship metrics, trust strip, 4-card Workspace Solutions grid (`WorkspaceCard` component with *Explore More* / booking triggers), Hospitality Pillars, and Dual Action CTA band.
- **Workshops (`/workshops`):** Category filter bar and detailed studio sessions including **Theatre Arts & Ensemble Direction**, **Costume Design & Character Draping**, **Design Thinking**, and **Visual Identity & Editorial Storytelling**.
- **Brand Guide (`/brand-guide`):** Interactive HEX copy swatches (with HEX, RGB, and HSL conversions), Poppins/Inter typography scale, and CSS3 selector audit table.
- **Plans (`/plans`):** Day Pass banner plus three membership tiers (**Flex Membership**, **Dedicated Desk**, **Private Team Suite**) and an interactive FAQ accordion.

### Reusable React Components (`src/components/`)
1. `Navbar.jsx` — Sticky header with brand mark, 3-link primary navigation, mobile drawer toggle, and quick action triggers.
2. `Footer.jsx` — Dual-CTA banner, location/hours, workspace shortcuts, and navigation links.
3. `WorkspaceCard.jsx` — Reusable editorial card displaying index, category badge, rate pill, feature checklist, and *Explore More* link/action.
4. `DeskBookingModal.jsx` — Dedicated pop-up form for single-day or hourly **Desk / Studio Reservations** with validation (name, 10-digit mobile, email, date, time slot, seating count) and instant Pass ID confirmation (`NST-DSK-XXXX`).
5. `SubscriptionModal.jsx` — Dedicated pop-up form for **Monthly Membership Subscriptions** with validation (subscriber name, company/studio name, work email, plan tier, billing cycle, team size, start date) and Member ID confirmation (`NST-MEM-XXXXX`).

---

## 3. Folder Structure

```text
NESTORA_CaseStudy13/
├── index.html
├── package.json
├── package-lock.json
├── README.md
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── styles.css                      # Single external CSS stylesheet (zero inline styles)
│   ├── components/
│   │   ├── Navbar.jsx                  # 3-link primary navigation + header actions
│   │   ├── Footer.jsx                  # Multi-column footer + dual CTAs
│   │   ├── WorkspaceCard.jsx           # Reusable workspace showcase card
│   │   ├── DeskBookingModal.jsx        # Pop-up #1: On-demand desk & room booking
│   │   └── SubscriptionModal.jsx       # Pop-up #2: Monthly membership subscription
│   └── pages/
│       ├── Home.jsx                    # Editorial hero, 4 workspace cards, pillars, dual CTAs
│       ├── Workshops.jsx               # Filterable theatre, costume & design workshops
│       ├── BrandGuide.jsx              # Interactive swatches, typography & selector audit
│       └── Plans.jsx                   # Membership tiers, day-pass banner & FAQs
├── screenshots/
│   ├── preview-home.png
│   └── SCREENSHOT_GUIDE.md
└── docs/
    ├── CASE_STUDY_REPORT.md
    ├── CASE_STUDY_REPORT.docx
    └── Case Study 13 Full Stack Report & Documentation.pdf
```

---

## 4. Setup & Run Commands

```bash
cd NESTORA_CaseStudy13
npm install
npm run dev
```

Open `http://localhost:5173` in Google Chrome. To verify the production bundle:

```bash
npm run build
npm run preview
```

---

## 5. CSS3 Selector & Analytical Answers

| Selector Type | Example in `src/styles.css` | Purpose |
|---|---|---|
| Element | `body, h1, article, table` | Sets base font, semantic card styling, and tables |
| Class | `.space-card, .button-dark, .booking-modal` | Styles reusable components and pop-up dialogs |
| ID | `#root, #main-content` | Configures root flex shell and main content landmark |
| Descendant | `.site-header .brand-lockup, .space-card-body ul li` | Targets nested elements inside header and cards |
| Grouping | `h1, h2, h3, h4` | Applies Poppins font-family and `#1F3A5F` across headings |
| Attribute | `input[required], input[type="email"]` | Highlights mandatory registration inputs visually |
| Pseudo-classes | `a:link, a:visited, a:hover, a:focus-visible, a:active` | Implements strict LVHFA link states and focus rings |

- **Q1 (Link Pseudo-Class Order):** Declaring `:link`, `:visited`, `:hover`, `:focus-visible`, and `:active` in LVHFA order prevents earlier base states from overriding hover or active states when selectors share equal specificity.
- **Q2 (Font Stack Fallback):** If `Poppins` fails to load from Google Fonts, `"Poppins", Arial, sans-serif` gracefully falls back to `Arial` and the system `sans-serif` font so layout structure and readability remain intact.
- **Q3 (Primary Colour Conversion):** `#1F3A5F` equals `rgb(31, 58, 95)` and `hsl(214, 51%, 25%)`. HSL is convenient when creating lighter tints or darker shades (`#152944`) by adjusting lightness while keeping hue (`214°`) constant.
