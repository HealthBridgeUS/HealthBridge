# HealthBridge - Healthcare Resource Platform

## Overview
HealthBridge is a comprehensive healthcare resource platform providing multilingual digital solutions for health information and service navigation. The platform serves low-income individuals and families by connecting them with healthcare resources, insurance eligibility information, and clinic locations.

## Recent Changes
- **April 10, 2026**: Comprehensive translation audit - wrapped ALL remaining hardcoded text in t() calls
  - Fixed 7 files: donate.tsx, coverage-quiz.tsx, not-found.tsx, ChatWidget.tsx, AnnouncementPopup.tsx, AddClinicForm.tsx, SlidingText.tsx
  - Added ~110 new English translation keys to i18n.ts (donate form, coverage quiz, 404 page, chat widget, announcement popup, add clinic form, newsletter, sliding text)
  - Added all new keys with proper translations to all 17 non-English language files
  - Removed hardcoded Zod validation messages (use default browser/framework messages instead)
  - Fixed date locale formatting in events.tsx and newsletter.tsx to use i18n.language instead of hardcoded 'en-US'
  - Fixed duplicate "Add Clinic" key in i18n.ts
  - Every user-visible string across the entire platform is now translatable in all 18 supported languages
- **April 6, 2026**: Added AI Healthcare Chat Widget (HealthBridge AI)
  - Claude Haiku 4.5 via Replit AI Integrations (no API key, billed to credits)
  - Three Claude tools with tool_use: search_clinics (queries PostgreSQL), search_insurance_providers (filters 55 providers), web_search (Tavily API)
  - IP-based rate limiting: 20 messages/hour per IP, returns 429 with reset timer
  - Input validation: max 20 messages, 2000 chars per message, max 5 tool iterations
  - XSS-safe message rendering (no dangerouslySetInnerHTML)
  - Glass-styled floating chat widget (bottom-right, z-index 9999)
  - One-time announcement popup with "Don't show again" toggle (localStorage)
  - New files: server/chat.ts, server/insuranceData.ts, client/src/components/ChatWidget.tsx, client/src/components/AnnouncementPopup.tsx
  - Dependencies: @anthropic-ai/sdk, p-limit, p-retry
  - Secrets: TAVILY_API_KEY (Tavily web search), AI_INTEGRATIONS_ANTHROPIC_BASE_URL/API_KEY (auto-configured)
- **April 4, 2026**: Added NYC Tech Week 2026 (June 1–7) as upcoming event on both home page and events page; moved Congressional App Challenge to Previous Events on events page; fixed image paths using client/public/assets/
- **February 13, 2026**: Added newsletter image upload functionality
  - Added imageUrl column to newsletter_posts schema
  - Created secure image upload endpoint with multer (5MB limit, JPEG/PNG/GIF/WebP)
  - Added image upload UI to admin newsletter form with preview and clear
  - Newsletter page displays post images as hero banners
  - Email template includes images when present
  - Added PUT route for updating newsletter posts
- **February 7, 2026**: Complete internationalization overhaul - all 18 languages now have ~480-520 translation keys each
  - Added ~130 new English translation keys for donate, coverage quiz, settings, and privacy policy pages
  - Created 17 modular translation files in client/src/lib/translations/ directory (es, zh, fr, it, ar, hi, bn, ru, pt, ja, de, ko, vi, tl, ur, pl, ha)
  - Refactored i18n.ts to import from external files instead of inline definitions (reduced from 2233 to 591 lines)
  - Every page is now fully translatable across all 18 languages
- **February 4, 2026**: Made iOS Swift app work completely offline for Apple Swift Student Challenge submission
  - Created LocalDataManager to load data from bundled JSON files instead of API calls
  - Exported 417 geocoded clinics to local JSON (covers NY, CA, FL, AK, AZ, AL, GA, CO, DE, HI, AR, CT)
  - All features remain identical, just load from local data instead of network
- **February 4, 2026**: Geocoded clinic coordinates using OpenStreetMap Nominatim API
  - 417 clinics now have valid lat/lng coordinates and show on map
  - Many tribal/rural health centers cannot be geocoded (not in OpenStreetMap)
  - Geocoding script: scripts/geocode-clinics.ts (uses 1 req/sec rate limit)
- **February 4, 2026**: Added comprehensive insurance providers (55 total) to iOS app
- **January 24, 2026**: Implemented unique visitor tracking by IP address (hashed for privacy) - counter now tracks unique visitors instead of page refreshes
- **October 12, 2025**: Removed all eligibility page navigation links from application (home, resources pages) - replaced with coverage quiz links
- **October 12, 2025**: Added newsletter post celebrating first Glow Community Center event with 100+ senior attendees
- **October 12, 2025**: Fixed resources page header with Apple glass styling (glass-effect, backdrop-blur, rounded corners)
- **October 12, 2025**: Completed comprehensive translation implementation for newsletter system across all 18 languages
- **October 12, 2025**: Updated newsletter.tsx and admin.tsx to use translation hooks (useTranslation) for all UI text elements
- **October 12, 2025**: Added complete newsletter translations (40+ strings) to all 18 languages including Tagalog, Urdu, Polish, and Hausa
- **October 12, 2025**: Updated Navbar component to use translation hooks for all menu items and labels
- **October 12, 2025**: Added navigation translations: "Coverage Quiz", "Donate", "Settings", "Download App", "New" across all 18 languages
- **October 2024**: Implemented complete newsletter subscription system connecting user sign-ups to admin management interface
- **October 2024**: Added newsletter subscriber management with status tracking, preferences, and admin controls
- **October 2024**: Integrated notification badges for new newsletter subscribers in admin dashboard
- **June 2025**: Fixed desktop navbar layout - navbar now spans full width with logo positioned below with proper margin
- **June 2025**: Resolved mobile logo duplication by adding compact mobile header with hamburger menu
- **June 2025**: Implemented comprehensive newsletter management system with admin interface and notification badges
- **January 2025**: Added social media section with Instagram and Reddit links using Apple glass design
- **January 2025**: Implemented letter-by-letter sliding text animation with Apple glass effects and blinking cursor
- **January 2025**: Fixed React translation hooks across all components for proper language switching functionality
- **January 2025**: Removed white container background from sliding text for clean appearance
- **December 2024**: Fixed React context error ("dispatcher.useContext" null) by restructuring context providers in main.tsx
- **December 2024**: Implemented iOS Liquid Glass design system inspired by Apple's modern UI principles
- **December 2024**: Reset visitor counter from 6,220 to 29 visitors
- **December 2024**: Updated theme to use vibrant variant with enhanced radius (1.5) for modern appearance

## Project Architecture

### Frontend Stack
- **Framework**: React 18.3.1 with TypeScript
- **Routing**: Wouter for client-side navigation
- **Styling**: Tailwind CSS with custom Liquid Glass design system
- **UI Components**: Shadcn/ui with Radix UI primitives
- **Internationalization**: React-i18next supporting 18 languages
- **State Management**: TanStack Query for server state
- **Build Tool**: Vite with HMR

### Backend Stack
- **Runtime**: Node.js with Express server
- **Database**: PostgreSQL with Drizzle ORM
- **Email**: SendGrid integration for notifications
- **Session Management**: Express-session with PostgreSQL store

### Key Features
- **Progressive Web App (PWA)**: Custom branding, offline functionality, mobile installation
- **Multilingual Support**: 18 languages including English, Spanish, French, Arabic, Hindi, Bengali, Russian, Portuguese, Japanese, German, Korean, Italian, Vietnamese, Tagalog, Urdu, Polish, and Hausa
- **Responsive Design**: Mobile-first approach with adaptive navigation
- **Liquid Glass UI**: Modern iOS-inspired design with glassmorphism effects
- **Analytics Tracking**: Site metrics and visitor analytics
- **Admin Dashboard**: Password-protected admin interface
- **Donation System**: PayPal and Venmo integration
- **Contact Management**: Form submissions with email notifications
- **Newsletter System**: Complete subscription workflow with user sign-up form, admin subscriber management, status tracking, and notification badges

### Design System - Liquid Glass
- **Glass Effects**: Translucent materials with backdrop-filter blur
- **Depth Layering**: Multi-level shadow system for visual hierarchy
- **Liquid Animations**: Smooth, organic motion with cubic-bezier timing
- **Enhanced Focus States**: Improved accessibility with liquid scaling
- **Color Scheme**: Off-white background with vibrant blue primary color
- **Typography**: Enhanced contrast and readability

## User Preferences
- Prefers clean, modern UI design following Apple's design principles
- Values accessibility and multilingual support
- Wants professional appearance suitable for healthcare context
- Prefers off-white/light backgrounds over colorful gradients

## Deployment
- **Platform**: Replit Deployments
- **Domain**: healthbridgeus.com
- **Environment**: Production-ready with PostgreSQL database
- **PWA**: Installable on mobile and desktop devices

## Technical Decisions
- Used direct i18n translation functions instead of hooks to resolve React context issues
- Implemented comprehensive glass-morphism design system for modern appearance
- Structured context providers at root level to prevent hook initialization errors
- Used PostgreSQL for persistent data storage including visitor metrics
- Integrated SendGrid for reliable email delivery (requires sender verification)
- Newsletter subscription system mirrors contact submission pattern with shared schema validation and TanStack Query cache invalidation for real-time admin updates

## Current Status
- Application fully functional with modern Liquid Glass UI
- React context errors resolved
- Visitor counter reset to 29
- All core features operational including PWA functionality
- Ready for continued development and feature enhancements

## iOS Swift App (Apple Swift Student Challenge)
- **Location**: HealthBridge/HealthBridge/
- **Mode**: Offline-only (no network dependencies for Swift Playgrounds submission)
- **Data**: All clinic data bundled in Resources/clinics.json
- **Clinics**: 417 with valid coordinates across 12 states
- **Insurance Providers**: 55 comprehensive providers (Medicaid MCOs, National, BCBS, Medicare, Regional, Marketplace)
- **Features**: All web features ported - Clinics map, Coverage Quiz, Resources, Newsletter, Contact, Donate, Settings

### Geocoding Status
**Completed (417 clinics):**
- NY: 52, CA: 46, FL: 45, CO: 44, AK: 43, AZ: 42, CT: 42, AL: 36, GA: 34, DE: 20, HI: 10, AR: 2, ID: 1

**Still need geocoding (~2,535 clinics):**
- IA, IL, IN, KS, KY, LA, MA, MD, ME, MI, MN, MO, MS, MT, NC, ND, NE, NH, NJ, NM, NV, OH, OK, OR, PA, RI, SC, SD, TN, TX, UT, VA, VT, WA, WI, WV, WY
- Many tribal health centers and rural facilities cannot be geocoded (not in OpenStreetMap)

**To continue geocoding:** Run `npx tsx scripts/geocode-clinics.ts` (rate-limited to 1 request/second)