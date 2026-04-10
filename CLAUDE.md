# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Layout

This repo contains two independent projects:

| Path | Description |
|---|---|
| `/` (root) | Web app — React + Express + PostgreSQL |
| `HealthBridge/` | iOS SwiftUI app — App Store build (see `HealthBridge/CLAUDE.md`) |

The iOS app has its own `HealthBridge/CLAUDE.md` with full details on the Swift project.

---

## Web App

### Commands

```bash
npm run dev        # Start dev server (Express + Vite HMR on same port)
npm run build      # Build frontend (Vite) + backend (esbuild) to dist/
npm run start      # Run production build
npm run check      # TypeScript type-check
npm run db:push    # Push Drizzle schema changes to PostgreSQL
```

To geocode additional clinics: `npx tsx scripts/geocode-clinics.ts` (rate-limited, 1 req/sec via OpenStreetMap Nominatim).

### Architecture

**Request flow:** Browser → Vite (dev proxy) → Express (`server/index.ts`) → routes (`server/routes.ts`) → storage layer (`server/storage.ts`) → Drizzle ORM → PostgreSQL (Neon serverless)

**Key files:**
- `shared/schema.ts` — Single source of truth for all DB tables and Zod insert schemas. All types are inferred here.
- `server/storage.ts` — `IStorage` interface + `DatabaseStorage` implementation. All DB access goes through this abstraction.
- `server/routes.ts` — All API routes. Clinic data is seeded from `server/clinicsData.ts` (static TS array), not the DB.
- `server/chat.ts` — HealthBridge AI chat handler. Uses `claude-haiku-4-5-20251001` via Anthropic SDK. Returns `ChatResult { response, clinics?, insurance? }`. Rate-limited to 20 messages/hour per IP. Has `search_clinics`, `search_insurance_providers`, and `web_search` tools.
- `server/email.ts` — SendGrid integration for newsletter emails and contact notifications.
- `server/pushNotifications.ts` — APNs integration for iOS push notifications.
- `client/src/lib/i18n.ts` — i18next config; English strings inline, all other 17 languages imported from `client/src/lib/translations/[lang].ts`.
- `client/src/App.tsx` — Wouter router with all page routes.
- `client/src/main.tsx` — Root providers: `QueryClientProvider`, `TranslationProvider`, `TooltipProvider`.

**Frontend state:** TanStack Query for all server state. No global client state manager — component-local state only.

**Design system:** All pages use a unified showcase aesthetic — Cormorant Garamond (display/headings) + Sora (body) fonts, warm cream palette (`#f5ebe0` bg, `#faf6f1` cards, `#2d1810` text, `#c8956c` accent), glass-morphism cards (`backdrop-filter: blur(24px)`), and scroll-triggered fade-up animations.

Key files for the design system:
- `client/index.html` — Google Fonts preconnect + Cormorant Garamond/Sora stylesheet
- `client/src/index.css` — All showcase CSS utilities: `.showcase-card`, `.sc-eyebrow`, `.sc-title`, `.sc-hero-title`, `.sc-body`, `.sc-divider`, `.hb-fade-up`, `.hb-cta-primary`, cursor, grain, orbs, scroll progress, click burst, back-to-top
- `client/src/components/GlobalEffects.tsx` — Mounts all JS visual effects once (custom cursor lerp ring, grain overlay, ambient mouse orbs, scroll progress bar, back-to-top button, click burst particles). Must clean up all DOM elements and listeners on unmount.
- `client/public/showcase.html` — Static showcase page (served at `/showcase.html`). Linked from the hamburger nav menu via a plain `<a>` tag (not Wouter `<Link>`).

**Page pattern:** Every page uses an inline `AnimatedSection` component backed by `useInView` hook. Section dividers use `.sc-divider` / `.sc-divider-label`. Cards use `className="showcase-card sc-tilt"`. Primary CTAs use `className="hb-cta-primary"`.

**Admin dashboard:** Dark gradient header (`linear-gradient(145deg, #3d2215, #5c3d2e)`), warm amber metric cards with Cormorant display numbers, warm Recharts palette (`#c8956c`, `#5c3d2e`, `#8b7355`).

**Routing note:** `.html` links (e.g. `/showcase.html`) must use plain `<a>` tags in the Navbar — Wouter's `<Link>` intercepts them as client-side routes.

**Scrollbar note:** `overflow-x: clip` (not `hidden`) is used on `html, body` to prevent horizontal overflow without creating an inner scroll context. Do not use `overflow-x: hidden` on body or any full-height wrapper div — it makes that element the scroll container and produces a second scrollbar.

**Admin dashboard:** Password-protected at `/admin`. No auth library — uses a session-based password check (password stored in `ADMIN_PASSWORD` env var).

**Clinic data:** The `CLINICS_DATA` array in `server/clinicsData.ts` is the authoritative source for clinic records. The PostgreSQL `clinics` table stores user-submitted changes/edits pending admin review via the `clinic_changes` table.

**Image uploads:** Newsletter images uploaded via multer to `client/public/uploads/newsletter/` (5 MB limit, JPEG/PNG/GIF/WebP).

### AI Chat (`/api/chat`)

- POST body: `{ messages: [{role, content}], language: string }`
- Response: `{ response: string, clinics?: object[], insurance?: object[], remaining: number }`
- `clinics` and `insurance` are populated when the AI calls `search_clinics` or `search_insurance_providers` tools
- Each clinic object includes `id` (database ID) so the iOS app can match to a local `Clinic` record
- System prompt enforces: health-only topics, no emojis, 1-3 sentence responses, no markdown
- System prompt: if `search_clinics` returns no results, fall back to `web_search` to find clinics online
- Rate limit: 20 messages/hour per IP (tracked in-memory in `rateLimitMap`)
- **Model:** `claude-haiku-4-5-20251001` — the short alias `claude-haiku-4-5` is invalid and causes 500 errors on every message
- **API key:** Uses `AI_INTEGRATIONS_ANTHROPIC_API_KEY` (set automatically by Replit's Anthropic integration) with fallback to `ANTHROPIC_API_KEY`

### Events API (`/api/events`)

- GET — returns `{ upcoming: [], previous: [] }` with hardcoded event data
- All image paths are prefixed with `https://healthbridgeus.com` to make them absolute URLs
- Used by the iOS app to sync events without hardcoding

### Internationalization (Web)

- 18 languages: en, es, zh, fr, it, ar, hi, bn, ru, pt, ja, de, ko, vi, tl, ur, pl, ha
- English translations are defined inline in `client/src/lib/i18n.ts`
- All other languages live in `client/src/lib/translations/[lang].ts`
- Use `useTranslation` hook in components; keys must be added to all 18 language files when introducing new UI strings
- RTL support is handled by i18next direction detection

### Environment Variables

Required for production:
- `DATABASE_URL` — Neon PostgreSQL connection string
- `SESSION_SECRET` — Express session secret
- `ADMIN_PASSWORD` — Admin dashboard password
- `SENDGRID_API_KEY` — Email delivery
- `VISITOR_HASH_SALT` — Salt for IP hashing (falls back to SESSION_SECRET)

Optional:
- `APNS_KEY`, `APNS_KEY_ID`, `APNS_TEAM_ID` — iOS push notifications
- `TAVILY_API_KEY` — Web search for AI chat (set in Replit Secrets)
- `AI_INTEGRATIONS_ANTHROPIC_API_KEY` / `AI_INTEGRATIONS_ANTHROPIC_BASE_URL` — Anthropic API for AI chat

### Deployment

The web app is hosted on Replit and deployed via the Replit Deploy button. Changes must be committed and pushed to GitHub first — Replit builds from the repo. After pushing: Replit → Deploy → Redeploy.

---

## iOS Swift App

See **`HealthBridge/CLAUDE.md`** for full detail. Summary:

- SwiftUI, iOS 17+, Xcode 15+
- Open `HealthBridge/HealthBridge.xcodeproj` and run (⌘R)
- Clinic data: 148 `ClinicsData_Part*.swift` files — all have real GPS coords, no 0,0 entries
- Language system: `LanguageManager.shared` (`@EnvironmentObject`), translate with `lang.t("key")`; 18 languages × 13 screen groups = 234 translation files under `Services/Translations/`

---

## Future Work

- **Web AI clinic/insurance cards:** `client/src/components/ChatWidget.tsx` currently only reads `response.response` from the `/api/chat` response. The API now also returns `clinics` and `insurance` arrays (same as iOS). Update `ChatWidget.tsx` to render scrollable clinic and insurance cards on the web when those fields are present — matching the card UI already built in `AIView.swift`.
