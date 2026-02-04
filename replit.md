# HealthBridge - Healthcare Resource Platform

## Overview
HealthBridge is a comprehensive healthcare resource platform providing multilingual digital solutions for health information and service navigation. The platform serves low-income individuals and families by connecting them with healthcare resources, insurance eligibility information, and clinic locations.

## Recent Changes
- **February 4, 2026**: Made iOS Swift app work completely offline for Apple Swift Student Challenge submission
  - Created LocalDataManager to load data from bundled JSON files instead of API calls
  - Exported 362 geocoded clinics to local JSON (covers NY, CA, FL, AK, AZ, AL, GA, CO, DE, HI, AR)
  - All features remain identical, just load from local data instead of network
- **February 4, 2026**: Geocoded clinic coordinates using OpenStreetMap Nominatim API
  - 362 clinics now have valid lat/lng coordinates and show on map
  - States still needing geocoding: CT, IA, ID, IL, IN, KS, KY, LA, MA, MD, ME, MI, MN, MO, MS, MT, NC, ND, NE, NH, NJ, NM, NV, OH, OK, OR, PA, RI, SC, SD, TN, TX, UT, VA, VT, WA, WI, WV, WY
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
- **Clinics**: 362 with valid coordinates across 11 states
- **Insurance Providers**: 55 comprehensive providers (Medicaid MCOs, National, BCBS, Medicare, Regional, Marketplace)
- **Features**: All web features ported - Clinics map, Coverage Quiz, Resources, Newsletter, Contact, Donate, Settings

### Geocoding Status
**Completed (362 clinics):**
- NY: 52, CA: 46, FL: 45, AK: 43, AZ: 42, AL: 36, CO: 36, GA: 34, DE: 16, HI: 10, AR: 2

**Still need geocoding (~2,590 clinics):**
- CT, IA, ID, IL, IN, KS, KY, LA, MA, MD, ME, MI, MN, MO, MS, MT, NC, ND, NE, NH, NJ, NM, NV, OH, OK, OR, PA, RI, SC, SD, TN, TX, UT, VA, VT, WA, WI, WV, WY

**To continue geocoding:** Run `npx tsx scripts/geocode-clinics.ts` (rate-limited to 1 request/second)