# AUDIT_REPORT.md — GNG Cartons Private Limited (Website Experience 2.0)

Audit completed from user-supplied browser screenshots (`localhost:5173`) and full source inspection before rebuilding.

## Critical Defects Identified

### 1. Header Visibility & Contrast Failure (CRITICAL)
- **Evidence:** Screenshot 1 (`localhost:5173/industries`).
- **Symptom:** Brand title, logo mark, and navigation links (`Home`, `About`, `Products`, `Services`, `Industries`, `Manufacturing`, `Quality`, `Gallery`, `Clients`, `Contact`) rendered dark mocha on top of the dark mocha hero background. Active link `Industries` disappeared completely.
- **Root Cause:** `HERO_DARK_ROUTES` in `src/components/Header.tsx` only listed `'/'`, omitting `'/industries'`.
- **Fix:** Implement an explicit route-aware Header State Machine (`dark-top` vs `light-top` vs `scrolled-light`) with guaranteed WCAG AA contrast, high-contrast scrims over dark heroes, solid `#F7F4EF` surface on scroll (`> 40px`), height reduction (`84px -> 64px`), and `#A85D2B` burnished copper active indicator.

### 2. Invisible Images / Empty White Boxes (CRITICAL)
- **Evidence:** Screenshots 2, 3, and 5 (About "Who We Are", Home "Built on Experience", Manufacturing "M-01 5-Ply Automatic Plant").
- **Symptom:** Blank white boxes or completely missing photographs where `<ImageCurtain />` was rendered.
- **Root Cause:** `ImageCurtain` initialized with `clipPath: 'inset(0% 0% 100% 0%)'` relying on Framer Motion `whileInView`. Fast scrolling, viewport ratio edge cases, or transform clipping caused elements to remain permanently trapped at 100% clipped (invisible).
- **Fix:** Remove destructive `inset(0% 0% 100% 0%)` / `opacity: 0` traps. Make all images **100% visible by default** with subtle non-hiding scale/elevation motion and native `loading="lazy"` below the fold.

### 3. Undersized Fluid Typography Rendering (HIGH)
- **Evidence:** Screenshots 4 and 5 (`Corrugated Packaging`, `Where Materials Become Possibilities.`).
- **Symptom:** Display headings rendered at ~16–22px instead of bold architectural 42–96px display scale.
- **Root Cause:** Tailwind v3 custom `fontSize` keys defined in `tailwind.config.js` were not reliably emitted during live HMR without a server restart.
- **Fix:** Define explicit, bulletproof CSS classes (`.type-hero`, `.type-page`, `.type-section`, `.type-product`, `.type-card`, `.type-body-lg`, `.type-label`) directly in `src/index.css` using standard `clamp()` rules and loaded Google Fonts (`Syne` / `Space Grotesk` display, `Inter` body, `JetBrains Mono` technical specs).

### 4. Product Registry & B2B Utility Gaps (HIGH)
- **Symptom:** Missing centralized `src/config/company.ts`, missing Enquiry Tray (multi-product RFQ builder), missing side-by-side product comparison matrix, missing interactive Ply X-Ray diagram, missing Packaging Selection Guide, missing contextual Quick Enquiry drawer, and missing dedicated `404` page.
- **Fix:** Build all 11 B2B conversion utilities, central `company.ts`, `productRegistry.ts`, and `scripts/validateRegistry.mjs`.

### 5. Zero-Fabrication & Image Quota Honesty (MEDIUM)
- **Verification:** Preserve strict distinction between reported 2002 business origins and 26 December 2017 incorporation of `GNG CARTONS PRIVATE LIMITED`. Do not invent GSM/ECT/BCT numeric values, ISO/FSC certifications, or testimonials.
- **Note:** Image generation model quota is currently in cooldown (`HTTP 429 RESOURCE_EXHAUSTED`). Existing 13 high-resolution editorial images are verified and mapped cleanly via the central registry; `IMAGE_AUDIT.md` tracks exact coverage and future 1-to-1 replacement slots.
