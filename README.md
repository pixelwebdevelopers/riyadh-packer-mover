# Riyadh Movers & Packers (نقل عفش بالرياض)

A production-grade, bilingual (Arabic / English) Next.js web application built for **Riyadh Movers & Packers (شركة نقل اثاث وعفش بالرياض)**, engineered for Google Page 1 SEO rankings in Riyadh, Saudi Arabia.

---

## 🌟 Key Features

1. **Bilingual Arabic & English Translation (RTL & LTR):**
   - Seamless language toggle between Arabic (default for Saudi audience) and English (for expats/corporate).
   - Dynamic document direction (`dir="rtl"` vs `dir="ltr"`).
   - Synchronized across all components, forms, and mobile drawers.

2. **Single-File Color Palette Customization (`src/styles/colors.css`):**
   - All colors (primary, accent, backgrounds, call, WhatsApp, borders, text) are managed via CSS variables in **one single file**.
   - Changing hex values in `src/styles/colors.css` updates the entire website instantaneously.
   - Includes quick-swap presets (Industrial Logistics, Saudi Royal Emerald, Modern Express).

3. **Hyper-Local Riyadh SEO Matrix:**
   - Targets top search queries: `نقل عفش بالرياض`, `شركة نقل اثاث بالرياض`, `دينا نقل عفش بالرياض`, `افضل شركة نقل اثاث`, `movers and packers in riyadh`.
   - Comprehensive district coverage:
     - **North Riyadh:** Al Malqa, Al Sahafa, Al Yasmin, Al Narjis, Hittin, Al Arid.
     - **East Riyadh:** Al Rawdah, Al Hamra, Al Yarmuk, Al Munsiyah, Ishbiliya.
     - **Central & DQ:** Al Olaya, Al Sulaimaniyah, Diplomatic Quarter.
     - **West Riyadh:** Dhahiat Laban, Tuwaiq, Al Suwaidi, Diriyah.
     - **South Riyadh:** Al Shifa, Al Aziziyah, Badr.

4. **Structured Schema Markup (JSON-LD):**
   - `MovingCompany` / `LocalBusiness` schema with geocoordinates, opening hours (24/7), verified phone `+966 53 032 8860`, area served, price range, and aggregate ratings.
   - `FAQPage` schema to trigger Google rich snippets in SERP results.
   - Dynamic `sitemap.xml` and `robots.txt`.

5. **Direct Call & WhatsApp Conversion Ergonomics (Asphalt Arabia Inspired):**
   - **Sticky Mobile Bottom Action Bar** with direct `Call` (`tel:+966530328860`) and `WhatsApp` (`https://wa.me/966530328860`) buttons.
   - Interactive **Moving Cost Estimator** that calculates estimated cost and forwards the details directly to WhatsApp with pre-filled messages.

6. **Realistic Vector Graphics (Non-AI Look):**
   - Realistic enclosed Dyna moving truck (`hero-truck.svg`).
   - Detailed service illustrations for residential moving, furniture assembly, multi-layer packing, office relocation, split AC installation, and intercity transit.

---

## 🛠️ Project Structure

```
riyadh-packer-movers/
├── public/
│   └── images/
│       ├── logo.svg
│       ├── hero-truck.svg
│       ├── service-residential.svg
│       ├── service-assembly.svg
│       ├── service-packaging.svg
│       ├── service-commercial.svg
│       ├── service-ac.svg
│       └── service-intercity.svg
├── src/
│   ├── app/
│   │   ├── layout.tsx       # Root layout with fonts, metadata, language wrapper
│   │   ├── page.tsx         # High-converting landing page
│   │   ├── robots.ts        # Dynamic robots.txt
│   │   └── sitemap.ts       # Dynamic sitemap.xml
│   ├── components/
│   │   ├── Header.tsx       # Top info strip & main navigation
│   │   ├── MobileDrawer.tsx # Off-canvas mobile menu
│   │   ├── MobileBottomBar.tsx # Sticky bottom call & WhatsApp bar
│   │   ├── Hero.tsx         # Hero section with stats & CTAs
│   │   ├── Services.tsx     # Core services cards
│   │   ├── FleetSection.tsx # Dyna trucks & fleet specs
│   │   ├── RiyadhDistricts.tsx # Hyper-local coverage
│   │   ├── PricingCalculator.tsx # Instant cost estimator
│   │   ├── ProcessSection.tsx # 4-step moving workflow
│   │   ├── Testimonials.tsx # Riyadh client reviews
│   │   ├── FaqSection.tsx   # Accordion FAQ with schema
│   │   ├── ContactSection.tsx # Booking form & direct dispatch
│   │   ├── Footer.tsx       # Footer with district links
│   │   └── StructuredData.tsx # JSON-LD Schema markup
│   ├── context/
│   │   └── LanguageContext.tsx # Bilingual state manager
│   ├── styles/
│   │   ├── colors.css       # Dedicated theme colors configuration
│   │   └── globals.css      # Tailwind & base styling
│   └── translations/
│       └── content.ts       # Complete Arabic and English dictionaries
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── next.config.mjs
```

---

## 🚀 Running the Project

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm run start
```
