# HealthBridge iOS App

A complete Swift/SwiftUI transposition of the HealthBridge web application. This native iOS app preserves all functionality, design elements, and backend connections from the original web app.

## Overview

HealthBridge is a comprehensive healthcare resource platform that helps people find affordable healthcare options, check their insurance eligibility, locate nearby clinics, and access health resources.

## Features

### Core Functionality
- **Home**: Welcome screen with sliding taglines, coverage quiz promo, Congressional App Challenge winner banner, feature cards, partnership section, and social links
- **Clinics**: Search and filter clinics by state, specialty, type, insurance, and price range. Grid and map view toggle
- **Coverage Quiz**: Health coverage eligibility calculator with support for all 50 states using 2025 Federal Poverty Level guidelines
- **Resources**: Tabbed interface with Insurance, Providers, Financial Help, and Prescriptions sections
- **Insurance Providers**: Browse 50+ health insurance providers with filtering

### Additional Pages
- **About**: Mission, impact, and partnership information
- **Contact**: Contact form with validation
- **Donate**: Donation form with PayPal integration
- **Settings**: App preferences, offline mode, notifications
- **Events**: Community health events

## Design

The app preserves the exact design from the web application:
- **Warm Cream Color Scheme**: `#f5ebe0` background, `#faf6f1` cards
- **Blue Primary Accent**: `#1a75ff`
- **Glassmorphism Effects**: Subtle shadows and rounded corners
- **Text Colors**: `#2d1810` primary, `#5c4033` secondary, `#8b7355` muted

## Project Structure

```
HealthBridge/
├── HealthBridge.xcodeproj/     # Xcode project configuration
├── HealthBridge/
│   ├── HealthBridgeApp.swift   # Main app entry point with TabView
│   ├── Models/
│   │   └── Models.swift        # Data models (Clinic, Review, User, etc.)
│   ├── Views/
│   │   ├── HomeView.swift
│   │   ├── AboutView.swift
│   │   ├── ResourcesView.swift
│   │   ├── ClinicsView.swift
│   │   ├── CoverageQuizView.swift
│   │   ├── ContactView.swift
│   │   ├── DonateView.swift
│   │   ├── SettingsView.swift
│   │   └── InsuranceProvidersView.swift
│   ├── Components/
│   │   └── Components.swift    # Reusable UI components
│   ├── Services/
│   │   └── NetworkManager.swift # API client
│   ├── Utils/
│   │   └── Theme.swift         # Colors and styling
│   ├── Resources/
│   │   └── Assets.xcassets/    # App icons and colors
│   └── Info.plist
└── README.md
```

## API Connection

The app connects to the HealthBridge backend at `https://healthbridgeus.com/api` with endpoints for:
- `/clinics` - Fetch and filter clinics
- `/reviews` - Clinic reviews
- `/contact` - Contact form submissions
- `/donations/track` - Donation tracking
- `/newsletter` - Newsletter posts and subscriptions
- `/eligibility-programs` - Eligibility program information

## Requirements

- iOS 17.0+
- Xcode 15.0+
- Swift 5.0+

## Getting Started

1. Download the `HealthBridge` folder
2. Open `HealthBridge.xcodeproj` in Xcode
3. Select your target device/simulator
4. Build and run (⌘+R)

## Navigation

The app uses a 5-tab navigation structure:
1. **Home** - Main landing page
2. **Clinics** - Find healthcare providers
3. **Quiz** - Coverage eligibility calculator
4. **Resources** - Healthcare information
5. **More** - About, Contact, Donate, Settings, etc.

## Notes

- The Coverage Quiz runs entirely on-device and does not transmit personal health/income information to servers
- Donation processing redirects to PayPal for secure payment handling
- All API calls use HTTPS for secure communication

## Credits

HealthBridge - Congressional App Challenge 1st Place Winner
© 2025 HealthBridge
