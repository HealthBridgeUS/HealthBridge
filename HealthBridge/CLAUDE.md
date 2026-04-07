# HealthBridge — Xcode Project (App Store Build)

## Project Overview
HealthBridge is a SwiftUI iOS app that helps uninsured/underinsured people find free/low-cost health clinics, understand insurance coverage, and access healthcare resources. This is the App Store build.

## Paths
- **Xcode project root:** `/Users/michaelcole/Desktop/Coding/Miscellaneous/HealthBridgeAll/HealthBridge/`
- **Source root:** `HealthBridge/HealthBridge/`
- **project.pbxproj:** `HealthBridge.xcodeproj/project.pbxproj`

## Project Structure
```
HealthBridge/HealthBridge/
├── HealthBridgeApp.swift        # App entry, ContentView (5 tabs), MenuView
├── Models/
│   └── Models.swift
├── Views/
│   ├── HomeView.swift           # Hero, quiz promo, congressional banner, AI announce, YCS partnership, social
│   ├── AIView.swift             # HealthBridge AI chat (language selector → chat screen)
│   ├── ClinicsView.swift        # Map view + clinic grid
│   ├── CoverageQuizView.swift
│   ├── ResourcesView.swift
│   ├── AboutView.swift          # Mission, impact, partners (Glow, UCA, YCS), team
│   ├── ContactView.swift
│   ├── DonateView.swift         # StoreKit 2 IAP donations (5 products)
│   ├── EventsView.swift         # Fetches events from /api/events, AsyncImage for headers
│   ├── InsuranceProvidersView.swift
│   ├── NewsletterView.swift
│   ├── SettingsView.swift
│   └── LanguagePickerView.swift
├── Components/
│   └── Components.swift
├── Services/
│   ├── AIService.swift          # POST /api/chat, returns AIResult {response, clinics?, insurance?}
│   ├── NetworkManager.swift     # fetchEvents() → /api/events
│   ├── StoreKitManager.swift    # Product.products() with 3-attempt retry, isLoading state
│   ├── LocalDataManager.swift
│   ├── LanguageManager.swift
│   ├── TranslationLoader.swift  # Merges 13 screen-group dicts per language (added AI group)
│   ├── ClinicsData_Part001.swift … ClinicsData_Part148.swift
│   └── Translations/            # 18 lang folders × 13 screen files = 234 Swift files
│       ├── en/ ar/ bn/ de/ es/ fr/ ha/ hi/ it/ ja/ ko/ pl/ pt/ ru/ tl/ ur/ vi/ zh/
│       └── Each: Translations_[lang]_[Screen].swift  (screens: AI, About, App, Clinics, Contact,
│                                                       CoverageQuiz, Donate, Events, Home,
│                                                       Insurance, Newsletter, Resources, Settings)
├── Utils/
│   └── Theme.swift              # Colors, spacing, button/card modifiers; primary gradient = brown→tan
└── Resources/
    ├── Assets.xcassets/
    │   ├── ycs_logo.imageset/   # Youth Civic Service logo (added 2026-04)
    │   ├── glow_logo.imageset/
    │   └── uca_logo.imageset/
    └── clinics.json
```

## Key Architecture

### Tab Structure (ContentView)
0. Home, 1. Clinics, 2. Quiz, 3. Resources, 4. Menu

AI is accessible from the **Menu tab → Explore section → HealthBridge AI** (not a standalone tab).

### Language System
- `LanguageManager` is a singleton `ObservableObject` (`LanguageManager.shared`)
- Injected at root in `HealthBridgeApp`, passed via `.environmentObject(languageManager)`
- All views declare `@EnvironmentObject var lang: LanguageManager`
- Translate strings with `lang.t("key")`
- RTL support via `.environment(\.layoutDirection, lang.layoutDirection)` on TabView
- 18 supported languages: en, es, zh, fr, it, ar, hi, bn, ru, pt, ja, de, ko, vi, tl, ur, pl, ha
- **Full i18n coverage — nothing hardcoded in English**

### AI Chat (AIView + AIService)
- Language selector shown on first open; user picks one of 18 languages
- POST `https://healthbridgeus.com/api/chat` with `{ messages, language }`
- Response: `{ response, clinics?, insurance?, remaining }`
- `AIMessage` stores optional `clinics: [ClinicCard]?` and `insurance: [InsuranceProviderCard]?`
- `AIBubble` renders scrollable horizontal clinic/insurance cards below assistant messages
- `AIClinicCardLink`: resolves a `ClinicCard` to a real `Clinic` from `NetworkManager.shared.cachedClinic(id:)` and navigates to `ClinicDetailView`; falls back to `AIClinicDetailView` if not in cache
- Input bar is a separate `AIInputBar` struct that owns its own `@State private var text` — **never use `@State` for input text in the parent AIView**, this is what caused typing lag in the past
- Single-line `TextField` only — no `axis: .vertical`, no `lineLimit` — both caused layout recalculation lag on every keystroke
- Rate limit: 20 messages/hour. Tracked server-side (IP) and client-side (vendorID via UserDefaults). Countdown timer shown on lockout.
- Markdown stripped from responses (`**`, `*`, `##`, `#`)
- JSON decode of clinics/insurance uses `as? [[String: Any]]` cast before `JSONSerialization` — passing `as Any` when the field is nil crashes with "Invalid top-level type in JSON write"

### Events (EventsView + NetworkManager)
- Fetches from `GET https://healthbridgeus.com/api/events` on appear
- `EventItem` is Codable with all optional fields; falls back gracefully on missing data
- `AsyncImage` used for `headerImage` (absolute URLs from server)
- No hardcoded fallback events — shows loading spinner if offline

### StoreKit IAP (DonateView + StoreKitManager)
- 5 donation products: `donate.5`, `donate.10`, `donate.25`, `donate.50`, `donate.100`
- `StoreKitManager` has `isLoading: Bool` and `retry()` public method
- `loadProductsWithRetry()` makes up to 3 attempts with 2-second delays
- `DonateView` shows `ProgressView` while loading, "Try Again" button when products are empty
- **App Store Connect:** All 5 IAP products must be attached to the version submission (not in Draft) before Apple review

### Theme
- Background: `#f5ebe0` (warm cream)
- Cards: `#faf6f1`
- Primary text: `#2d1810`, secondary: `#5c4033`, muted: `#8b7355`
- Primary button gradient: `#5c3d2e` → `#c8956c` (brown → tan) — changed from blue in 2026-04
- Blue accent (`#1a75ff`) still used for links and secondary actions

### Partners (AboutView)
Three partners displayed:
1. **Glow** — top-left card (80×80 logo)
2. **UCA** — top-right card (80×80 logo)
3. **Youth Civic Service (YCS)** — full-width bottom card (240×240 logo)

### Clinic Detail (ClinicsView — ClinicDetailView)
- Address, phone, and website are all tappable:
  - Address → `maps://?q=` (opens Apple Maps)
  - Phone → `tel://` (strips non-digits first)
  - Website → `Link` destination (prepends `https://` if missing)

### project.pbxproj
- **Critical:** All Swift files must be listed in `project.pbxproj` to compile
- Do NOT use automated scripts to edit pbxproj — they have caused corruption in the past
- Add new Swift files manually via Xcode's "Add Files" dialog (File → Add Files to "HealthBridge")

### SourceKit Errors
- SourceKit frequently shows false-positive errors (`Cannot find type 'LanguageManager'`, `Type 'Color' has no member 'siteBg'`, etc.) when the project index is stale
- These are **not real build errors** — they resolve automatically on a clean build (`⌘⇧K` then `⌘R`)
- Do not report or act on SourceKit errors unless they persist after a clean build

## Clinic Data
- 148 `ClinicsData_Part*.swift` files in `Services/`
- All clinics have real GPS coordinates (lat/lng) — **zero 0,0 entries**
- 260 coordinates were fixed by geocoding via OpenStreetMap Nominatim

## Future Work

- **Web AI clinic/insurance cards:** `client/src/components/ChatWidget.tsx` currently only reads `response.response` from `/api/chat`. The API now returns `clinics` and `insurance` arrays too. Update `ChatWidget.tsx` to render scrollable clinic/insurance cards on the web — matching `AIClinicsCardView` / `AIInsuranceCardView` in `AIView.swift`.
