# GNG Cartons Private Limited — Corporate Website & Digital Brand Experience

A complete, editorial-grade 11-page corporate website and enquiry backend for **GNG CARTONS PRIVATE LIMITED**, Hosur, Tamil Nadu.

## Architecture

- **Frontend:** React 19, TypeScript, Vite 6, Tailwind CSS, Framer Motion (with `reducedMotion="user"`), React Router v7, Lucide Icons.
- **Design System:** Mocha Brown (`#765747`), Deep Mocha (`#46352D`), Platinum Silver (`#C5C9CE`), Pale Lavender (`#E9E5F0`), Warm White (`#F8F7F4`), Graphite (`#343438`). Paired with `Cormorant Garamond` editorial serif, `Manrope` body sans, and `JetBrains Mono` technical metadata.
- **Backend API:** Node.js HTTP API (`server/index.mjs`) handling enquiry submissions with server-side validation, honeypot spam filtering, safe base64 reference file uploads (`.pdf`, `.png`, `.jpg`, `.jpeg`, `.webp`, `.docx`, `.xlsx`, max 5 MB), tracked `GNG-YYYY-XXXXXX` reference numbers, and admin-key-protected listing.
- **Database Schema:** Full PostgreSQL + Prisma ORM schema ready in `prisma/schema.prisma` covering Products, Product Categories, Product Images, Services, Industries, Gallery, Clients, Enquiries, Site Settings, and SEO Metadata.
- **SEO / AEO / GEO:** Unique page titles, descriptions, canonical URLs, Open Graph tags, `robots.txt`, `sitemap.xml` (all 11 pages + 21 product detail routes), dynamic JSON-LD (`Organization`, `Product`, `FAQPage`), and answer-engine-ready FAQ content.

## Pages (11 Complete Routes)

1. `/` — Home (asymmetric hero, editorial company intro, interactive product universe, dark manufacturing ledger, quality lab spread, 12-sector index, clients ledger, AEO FAQ accordion)
2. `/about` — About Us (editorial profile, history vs legal incorporation timeline, corporate registry table, dual addresses, vision & mission)
3. `/products` — Products (sliding category tabs, live search, asymmetric editorial catalogue across 4 divisions)
4. `/products/:slug` — Product Details (21 dedicated routes with original descriptions, materials, construction, finishing, benefits, applications, related items, and `Product` JSON-LD)
5. `/services` — Services (9 capabilities clearly distinguishing documented services from scope-confirmed line automation)
6. `/industries` — Industries We Serve (12 dedicated industrial profiles with quick-jump navigation and linked products)
7. `/manufacturing` — Manufacturing & Infrastructure (4-stage workflow + interactive directory for all 12 documented machines)
8. `/quality` — Quality Assurance (all 8 documented laboratory testing instruments with parameter explanations)
9. `/gallery` — Gallery (filterable asymmetric masonry archive + full-screen keyboard-accessible lightbox)
10. `/clients` — Our Clients (8 approved customer references from the company profile with monogram plaques)
11. `/contact` — Contact Us (dual clearly-separated locations, 4 phone lines, email, WhatsApp, Google Maps links, and live enquiry form with file upload)

## Development

```bash
# Install dependencies
npm install

# Run frontend dev server (http://localhost:5173)
npm run dev

# Run backend enquiry API (http://localhost:3001)
npm run server

# Type-check & build production bundle
npm run build
```

## Production Setup Notes

1. Copy `.env.example` to `.env` and configure `DATABASE_URL`, `ADMIN_API_KEY`, `ALLOWED_ORIGIN`, and optional SMTP settings.
2. Push the Prisma schema to PostgreSQL:
   ```bash
   npx prisma migrate dev --name init
   ```
3. Before going live, confirm the following factual items with management:
   - Historical business start year (`2002` reference vs. `26 December 2017` legal incorporation).
   - Final factory survey subdivision (`SF No. 927/4 & 930/4A`, PIN `635113` vs. public listing `930/3A`, PIN `635109`).
   - Confirmed facility footprint (`~1.5 lakh sq. ft.`) and daily capacity (`~1,00,000 boxes/day`).
   - Written logo usage permission from referenced clients before replacing monogram plaques with official logos.
   - Replace illustrative AI-generated plant/machinery visuals with verified on-site company photographs when available.
