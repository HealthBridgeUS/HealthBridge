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
- `server/email.ts` — SendGrid integration for newsletter emails and contact notifications.
- `server/pushNotifications.ts` — APNs integration for iOS push notifications.
- `client/src/lib/i18n.ts` — i18next config; English strings inline, all other 17 languages imported from `client/src/lib/translations/[lang].ts`.
- `client/src/App.tsx` — Wouter router with all page routes.
- `client/src/main.tsx` — Root providers: `QueryClientProvider`, `TranslationProvider`, `TooltipProvider`.

**Frontend state:** TanStack Query for all server state. No global client state manager — component-local state only.

**Admin dashboard:** Password-protected at `/admin`. No auth library — uses a session-based password check (password stored in `ADMIN_PASSWORD` env var).

**Clinic data:** The `CLINICS_DATA` array in `server/clinicsData.ts` is the authoritative source for clinic records. The PostgreSQL `clinics` table stores user-submitted changes/edits pending admin review via the `clinic_changes` table.

**Image uploads:** Newsletter images uploaded via multer to `client/public/uploads/newsletter/` (5 MB limit, JPEG/PNG/GIF/WebP).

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

---

## iOS Swift App

See **`HealthBridge/CLAUDE.md`** for full detail. Summary:

- SwiftUI, iOS 17+, Xcode 15+
- Open `HealthBridge/HealthBridge.xcodeproj` and run (⌘R)
- **Playground is the source of truth for new features:** `/Users/michaelcole/Library/Mobile Documents/iCloud~com~apple~Playgrounds/Documents/Healthbridge.swiftpm/`
- Sync flow: develop in Playground → copy files to Xcode source root → register new `.swift` files in `project.pbxproj` using the helper Ruby/Python script
- Clinic data: 148 `ClinicsData_Part*.swift` files — all have real GPS coords, no 0,0 entries
- Language system: `LanguageManager.shared` (`@EnvironmentObject`), translate with `lang.t("key")`; 18 languages × 12 screen groups = 216 translation files under `Services/Translations/`
