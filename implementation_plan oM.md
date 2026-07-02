# OnlyMaids — Premium Domestic Worker Platform Frontend

A world-class, empathetic SaaS frontend connecting trusted domestic professionals with modern homes. Built with **React 19 + Vite**, **Tailwind CSS v4**, **Lucide Icons**, and **React Router**.

---

## Proposed Changes

### Phase 1 — Project Scaffolding

#### [NEW] Vite + React project

- `npx -y create-vite@latest ./ --template react --overwrite --no-interactive`
- Install dependencies: `tailwindcss @tailwindcss/vite lucide-react react-router-dom`
- Configure Tailwind v4 via the Vite plugin in `vite.config.js`
- Set up `index.css` with `@import "tailwindcss"` and custom `@theme` tokens (soft blue/teal palette, slate greys, clean whites, Inter/Outfit fonts via Google Fonts)

---

### Phase 2 — Design System & Globals

#### [NEW] `src/index.css`
- Tailwind v4 `@theme` block defining:
  - **Colors**: `--color-primary-*` (teal-blue gradient family), `--color-slate-*`, `--color-white`, `--color-accent` (warm amber for badges/CTAs), `--color-danger` (SOS red)
  - **Fonts**: `--font-display: "Outfit"`, `--font-body: "Inter"`
  - **Shadows**: `--shadow-card`, `--shadow-hover`, `--shadow-glass`
  - **Radii**: Consistent rounded corners (`--radius-*`)
- Global resets, smooth scrolling, custom scrollbar styling
- Glassmorphism utility classes via `@utility`

#### [MODIFY] `index.html`
- Add Google Fonts preconnect + link tags for Inter & Outfit
- SEO meta tags, favicon placeholder, proper `<title>`

---

### Phase 3 — App Shell & Routing

#### [NEW] `src/App.jsx`
- React Router setup with 4 routes: `/` (Landing), `/register` (Onboarding), `/profile/:id` (Detail View), `/wages` (Fair Wage Calculator standalone)
- Wrap in `LanguageProvider` context

#### [NEW] `src/components/layout/Header.jsx`
- Sticky glassmorphic navbar with:
  - "OM" wordmark logo (styled text, no image)
  - Nav links: Home, Register, Fair Wages
  - Language switcher dropdown (EN / HI / Local)
  - Mobile hamburger menu with slide-over drawer

#### [NEW] `src/components/layout/Footer.jsx`
- Minimal footer with tagline, social placeholders, copyright

#### [NEW] `src/context/LanguageContext.jsx`
- React Context providing `{ language, setLanguage, t() }` for i18n
- Translation JSON maps for EN, HI, and a local language (Chhattisgarhi)
- `t(key)` helper function for label lookups

#### [NEW] `src/data/translations.js`
- Translation dictionaries for all UI strings

---

### Phase 4 — Landing Dashboard (Client Discovery View)

#### [NEW] `src/pages/Landing.jsx`
- Hero section with gradient headline + animated floating shapes
- Search bar with location radius preset dropdown
- Bento grid layout for filter panel + profile cards

#### [NEW] `src/components/landing/HeroSection.jsx`
- Large headline: "Connecting Trusted Domestic Professionals with Modern Homes"
- Subtitle with empathetic messaging
- Animated gradient blobs in background (CSS keyframes)
- CTA button to scroll to search

#### [NEW] `src/components/landing/SearchBar.jsx`
- Glass-styled search input with location icon
- Radius filter dropdown (2 km, 3 km, 5 km presets)
- Animated focus ring

#### [NEW] `src/components/landing/FilterPanel.jsx`
- Sticky sidebar (desktop) / collapsible top panel (mobile)
- Filter groups: Distance slider, Rating (star-based), Skills (multi-select chips), Budget range
- Animated expand/collapse with smooth height transitions

#### [NEW] `src/components/landing/ProfileCard.jsx`
- Bento-style card with:
  - Profile image placeholder (generated avatar with gradient background)
  - Name + ID Verified badge (shield icon from Lucide)
  - Star rating display
  - Skill tags as colored chips
  - "View Profile & Book" button with hover scale animation
- Card hover: subtle lift shadow + border glow

#### [NEW] `src/data/mockProfiles.js`
- 8–10 realistic mock professional profiles with diverse names, skills, ratings, and languages matching the Firestore schema

---

### Phase 5 — Professional Onboarding Wizard

#### [NEW] `src/pages/Register.jsx`
- Multi-step vertical wizard container
- Progress stepper (4 steps) with animated active/completed states

#### [NEW] `src/components/register/StepIndicator.jsx`
- Vertical progress bar with numbered circles, connecting lines
- Active step glow effect, completed step checkmark

#### [NEW] `src/components/register/Step1Identity.jsx`
- Full Name input, Phone, Email
- Profile Photo drag-and-drop zone with preview
- Animated border on drag-over

#### [NEW] `src/components/register/Step2Demographics.jsx`
- Address textarea, Languages spoken (multi-select chips)
- Religion and Caste text inputs
- Privacy notice tooltip

#### [NEW] `src/components/register/Step3Skills.jsx`
- Interactive skill chips with toggle selection (Sweeping, Mopping, Utensils, Washing Clothes, Cooking, Child Care, Elder Care)
- Speciality dropdown
- Visual feedback on selection (fill + checkmark)

#### [NEW] `src/components/register/Step4Verification.jsx`
- Government ID / Aadhaar upload zone
- File type validation display
- Trust badge preview on successful "upload"
- Submit button with loading state animation

---

### Phase 6 — Profile Detail View

#### [NEW] `src/pages/ProfileDetail.jsx`
- Split layout:
  - **Left panel**: Profile image, name, verification badges, languages, work preferences, skills, address
  - **Right panel**: Interactive review timeline with employer ratings
- Responsive: stacks vertically on mobile

#### [NEW] `src/components/profile/ProfileSidebar.jsx`
- Verified badge, language tags, skill pills, contact info (masked for privacy)

#### [NEW] `src/components/profile/ReviewTimeline.jsx`
- Vertical timeline with review cards
- Each review: client name, star rating, comment, timestamp
- Animated entrance on scroll (intersection observer)

---

### Phase 7 — Trust Feature Components

#### [NEW] `src/components/features/FairWageCalculator.jsx`
- Interactive card widget:
  - House Size selector (1 BHK – 4 BHK) as radio cards
  - Task checkboxes (Sweeping, Mopping, Cooking, Utensils, Laundry, Child Care, Elder Care)
  - Hours/day slider (1–8)
  - Calculated output: Estimated Monthly Fair Wage in ₹ (INR)
- Smooth number animation on calculation change
- Wage logic: base rate per BHK × task multipliers × hours

#### [NEW] `src/pages/FairWages.jsx`
- Standalone page wrapping the calculator with educational context

#### [NEW] `src/components/features/SOSButton.jsx`
- High-visibility emergency button (pulsing red circle)
- Click triggers fullscreen SOS overlay with:
  - "Emergency Alert Sent" confirmation
  - Simulated countdown
  - Contact helpline numbers
- Accessible: large touch target, high contrast, screen-reader labels

---

### Phase 8 — Polish & Responsiveness

- Verify all pages at mobile (375px), tablet (768px), and desktop (1280px+)
- Add page transition animations
- Ensure WCAG AA color contrast throughout
- Verify all interactive elements have focus-visible outlines
- Add `aria-label` attributes to icons and interactive elements

---

## Open Questions

> [!IMPORTANT]
> **Firestore Integration**: This plan builds a **frontend-only** application with mock data. Actual Firebase/Firestore integration (auth, database reads/writes, storage uploads) is **not** included. Should I add Firebase SDK wiring now, or keep this as a pure frontend prototype first?

> [!NOTE]
> **Image Assets**: I will use CSS gradient avatars and Lucide icons throughout. No external image assets are needed. If you'd like me to generate specific hero images or profile photos using the image generation tool, let me know.

---

## Verification Plan

### Automated
- `npm run build` — Ensure zero build errors
- Manual browser testing at 375px, 768px, 1280px

### Manual Verification
- Walk through all 4 routes visually
- Test the multi-step registration wizard navigation
- Verify Fair Wage Calculator produces correct outputs
- Confirm SOS button interaction flow
- Check language switcher toggles all visible text
- Record a browser walkthrough for the artifact
