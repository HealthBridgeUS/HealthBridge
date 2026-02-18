# HealthBridge — Xcode Project (App Store Build)

## Project Overview
HealthBridge is a SwiftUI iOS app that helps uninsured/underinsured people find free/low-cost health clinics, understand insurance coverage, and access healthcare resources. This is the App Store build.

## Paths
- **Xcode project root:** `/Users/michaelcole/Desktop/Coding/Miscellaneous/HealthBridgeSwift/HealthBridge/`
- **Source root:** `HealthBridge/HealthBridge/`
- **project.pbxproj:** `HealthBridge.xcodeproj/project.pbxproj`
- **Companion Playground (source of truth for new features):** `/Users/michaelcole/Library/Mobile Documents/iCloud~com~apple~Playgrounds/Documents/Healthbridge.swiftpm/`

## Project Structure
```
HealthBridge/HealthBridge/
├── HealthBridgeApp.swift        # App entry, ContentView, MenuView (tabs + LanguageManager injection)
├── Models/
│   └── Models.swift
├── Views/
│   ├── HomeView.swift
│   ├── ClinicsView.swift        # Map view + clinic grid, uses lang.t() for i18n
│   ├── CoverageQuizView.swift
│   ├── ResourcesView.swift
│   ├── AboutView.swift
│   ├── ContactView.swift
│   ├── DonateView.swift
│   ├── EventsView.swift
│   ├── InsuranceProvidersView.swift
│   ├── NewsletterView.swift
│   ├── SettingsView.swift
│   └── LanguagePickerView.swift # LanguagePickerButton + LanguagePickerSheet
├── Components/
│   └── Components.swift
├── Services/
│   ├── NetworkManager.swift
│   ├── LocalDataManager.swift
│   ├── LanguageManager.swift    # ObservableObject, lang.t() lookup, 18 languages
│   ├── TranslationLoader.swift  # Merges 12 screen-group dicts per language
│   ├── ClinicsData_Part001.swift … ClinicsData_Part148.swift  # 148 files, real GPS coords
│   └── Translations/            # 18 lang folders × 12 screen files = 216 Swift files
│       ├── en/ ar/ bn/ de/ es/ fr/ ha/ hi/ it/ ja/ ko/ pl/ pt/ ru/ tl/ ur/ vi/ zh/
│       └── Each: Translations_[lang]_[Screen].swift
├── Utils/
│   └── Theme.swift
└── Resources/
    ├── Assets.xcassets
    └── clinics.json
```

## Key Architecture

### Language System
- `LanguageManager` is a singleton `ObservableObject` (`LanguageManager.shared`)
- Injected at root: `@StateObject private var languageManager = LanguageManager.shared` in `HealthBridgeApp`, passed via `.environmentObject(languageManager)`
- All views declare `@EnvironmentObject var lang: LanguageManager`
- Translate strings with `lang.t("key")`, `lang.t("key", value)`, `lang.t("key", count: n)`
- RTL support via `.environment(\.layoutDirection, lang.layoutDirection)` on TabView
- 18 supported languages: en, es, zh, fr, it, ar, hi, bn, ru, pt, ja, de, ko, vi, tl, ur, pl, ha
- **Full i18n coverage — 383 `lang.t()` calls across all 13 files, nothing hardcoded in English**

| File | Translations |
|---|---|
| HealthBridgeApp.swift (tabs + MenuView) | 27 |
| HomeView | 29 |
| ClinicsView | 43 |
| CoverageQuizView | 42 |
| ResourcesView | 81 |
| SettingsView | 57 |
| AboutView | 22 |
| DonateView | 25 |
| ContactView | 20 |
| NewsletterView | 18 |
| EventsView | 7 |
| InsuranceProvidersView | 8 |
| LanguagePickerView | 4 |

### Clinic Data
- 148 `ClinicsData_Part*.swift` files in `Services/`
- All clinics have real GPS coordinates (lat/lng) — **zero 0,0 entries**
- 260 coordinates were fixed by geocoding via OpenStreetMap Nominatim (133 unique addresses)

### project.pbxproj
- **Critical:** All Swift files must be listed in `project.pbxproj` to compile
- When adding new Swift files, use a Python script to add entries to: `PBXBuildFile`, `PBXFileReference`, `PBXGroup`, and `PBXSourcesBuildPhase`
- UUID format: 24-character hex (uppercase), e.g. `uuid.uuid4().hex[:24].upper()`

## Sync with Playground
The Playground is the source of truth for new features. When syncing:
1. Copy new/updated files from Playground → Xcode source root
2. Update `project.pbxproj` to register any new files
3. Copy fixed data files from Xcode → Playground when data is corrected here

## Tab Structure (ContentView)
0. Home, 1. Clinics, 2. Quiz, 3. Resources, 4. Menu

## Language Picker in MenuView
MenuView has `@State private var showLanguagePicker = false` and presents `LanguagePickerSheet()` as a `.sheet` from the "App" section button.
