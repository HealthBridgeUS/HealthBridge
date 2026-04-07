# HealthBridge iOS App

A SwiftUI iOS app helping uninsured and underinsured people find free or low-cost healthcare — clinics, insurance options, coverage eligibility, and community resources.

**Congressional App Challenge — 1st Place Winner, NY-3rd District**

## Features

### Core
- **Home** — Welcome screen with quiz promo, Congressional award banner, AI announcement, YCS partnership section, and social links
- **Clinics** — Search and filter 148+ clinics by state, specialty, insurance, language spoken, and price. Grid and map view toggle.
- **Coverage Quiz** — On-device health coverage eligibility calculator using 2025 Federal Poverty Level guidelines for all 50 states
- **Resources** — Tabbed interface: Insurance, Providers, Financial Help, Prescriptions
- **Insurance Providers** — Browse 50+ health insurance providers with category filtering

### HealthBridge AI
- Conversational AI assistant powered by Claude (claude-haiku-4-5)
- Answers questions about clinics, insurance, and healthcare navigation
- Responds in 18 languages
- Scrollable clinic and insurance cards appear automatically when relevant
- Health-only — off-topic questions are declined
- Rate limited to 20 messages/hour

### More
- **About** — Mission, impact, and partner organizations (Glow, UCA, Youth Civic Service)
- **Contact** — Contact form
- **Donate** — In-app purchases via StoreKit 2 ($5, $10, $25, $50, $100)
- **Events** — Live-synced from healthbridgeus.com/api/events
- **Newsletter** — Latest posts from the HealthBridge newsletter
- **Settings** — Language, notifications, offline mode

## Design

Warm cream color scheme matching the HealthBridge website:
- Background: `#f5ebe0`
- Cards: `#faf6f1`
- Primary button: brown → tan gradient (`#5c3d2e` → `#c8956c`)
- Accent blue: `#1a75ff`
- Text: `#2d1810` / `#5c4033` / `#8b7355`

## Project Structure

```
HealthBridge/
├── HealthBridge.xcodeproj/
└── HealthBridge/
    ├── HealthBridgeApp.swift        # App entry, 5-tab ContentView, MenuView
    ├── Views/                       # All screen views (AIView, HomeView, ClinicsView, etc.)
    ├── Components/
    │   └── Components.swift         # Reusable UI components
    ├── Services/
    │   ├── AIService.swift          # AI chat networking
    │   ├── NetworkManager.swift     # Events API + general networking
    │   ├── StoreKitManager.swift    # IAP products with retry logic
    │   ├── LanguageManager.swift    # i18n singleton
    │   ├── TranslationLoader.swift  # Merges 13 screen groups × 18 languages
    │   ├── ClinicsData_Part*.swift  # 148 files, 148+ clinics with GPS coords
    │   └── Translations/            # 234 translation files
    ├── Utils/
    │   └── Theme.swift              # Colors, spacing, view modifiers
    └── Resources/
        └── Assets.xcassets/         # App icons, logos (ycs_logo, glow_logo, uca_logo)
```

## Navigation

5-tab structure:
1. **Home** — Landing page
2. **Clinics** — Find healthcare providers
3. **Quiz** — Coverage eligibility
4. **Resources** — Healthcare information
5. **More** — AI, About, Contact, Donate, Events, Newsletter, Settings

## API

Connects to `https://healthbridgeus.com/api`:
- `POST /chat` — AI chat (returns response + optional clinic/insurance cards)
- `GET /events` — Live events feed
- `GET /clinics` — Clinic data
- `POST /contact` — Contact form
- `GET /newsletter` — Newsletter posts

## Requirements

- iOS 17.0+
- Xcode 15.0+
- Swift 5.9+

## Getting Started

1. Open `HealthBridge.xcodeproj` in Xcode
2. Select a simulator or device
3. Build and run (`⌘R`)

## Notes

- The Coverage Quiz runs entirely on-device — no personal health or income data is sent to servers
- AI chat requires an internet connection; rate limited to 20 messages/hour
- StoreKit IAP products must be attached to the App Store Connect submission (not in Draft) before Apple review
- All API calls use HTTPS

## Partners

- **Glow** — Community health partner
- **UCA** — Healthcare access partner
- **Youth Civic Service** — Co-hosting NYC Tech Week 2026 in Chinatown, Manhattan

---

© 2026 HealthBridge — healthbridgeus.com
