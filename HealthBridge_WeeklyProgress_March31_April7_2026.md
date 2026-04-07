# HealthBridge — What Was Built This Week
### March 31 – April 7, 2026
#### A plain-English summary for anyone, no coding knowledge needed.

---

## Overview

This was one of the biggest weeks in HealthBridge's history. The project went from being planned on paper to having **a fully working website AND a fully working iPhone app**, both uploaded and connected to the same system. The single most important new feature — added to both the website and the app — is **HealthBridge AI**, an intelligent assistant that helps users find clinics and health information by having a real conversation.

In total, **50+ individual code changes (commits)** were made this week, touching hundreds of files across the website and the iPhone app.

---

## THE WEBSITE (healthbridgeus.com)

---

### 1. HealthBridge AI Chat — Brand New Feature

**What it is:** A small chat bubble now sits in the bottom-right corner of every page on the website. Visitors can click it to open a chat window and have a conversation with an AI assistant about their healthcare needs.

**What the AI can do:**
- **Find clinics:** You can ask something like "Find me a free clinic in Brooklyn that speaks Spanish" and the AI will search the HealthBridge clinic database and show you results.
- **Find insurance providers:** Ask about low-income insurance options, coverage by state, or specific plan types — the AI searches a database of 55+ insurance providers.
- **Search the web:** If no clinics are found in the local database, the AI automatically searches the internet to find relevant options online.
- **Answer health questions:** General healthcare guidance, limited to health topics only.

**Safety features built in:**
- Each visitor is limited to **20 messages per hour** to prevent overuse. If you hit the limit, the chat shows a countdown timer so you know when you can chat again.
- The AI is programmed to only discuss health topics — it won't go off-topic.
- Responses are kept short (1–3 sentences) and plain — no confusing jargon, no emoji.

**How it was built:** The AI is powered by Anthropic's Claude (a leading AI), connected to HealthBridge's own clinic and insurance databases.

---

### 2. AI Chat — Language Selection

**What changed:** Before starting a chat, visitors can choose which language they want the AI to respond in. This supports HealthBridge's mission of serving diverse communities.

---

### 3. AI Chat — Visual Design

**What changed:** The chat window was styled to match HealthBridge's signature warm cream-and-brown color scheme, making it feel like a native part of the website rather than a generic add-on. The colors, fonts, and button styles were all updated to match the rest of the site.

---

### 4. AI Chat — Window Controls

**What changed:** The chat window got a **back button**, the ability to **drag and resize** the window (make it bigger or smaller), and a **"New Chat" button** to start a fresh conversation.

---

### 5. AI Announcement Popup

**What it is:** When someone visits the website for the first time after the AI was launched, a small popup appears announcing the new AI feature. It has a "Don't show again" checkbox — once you dismiss it, it never shows again (it remembers your choice).

---

### 6. New Partner: Youth Civic Service (YCS)

**What changed:** Youth Civic Service was added as a new official partner of HealthBridge. Their logo now appears on the **About page** alongside HealthBridge's other partner organizations. The partners section was redesigned from 2 columns to 3 columns to accommodate the new addition.

---

### 7. NYC Tech Week Event — Updated Details

**What changed:** The NYC Tech Week event listing on the website was updated to:
- Add **Youth Civic Service as a co-host** of the event.
- Update the event description with new details.

---

### 8. Events Data System (Backend)

**What was built:** A new behind-the-scenes system was created that serves event information in a standardized format. This is important because it means both the **website and the iPhone app** can pull event listings from the same single source — so when an event is updated in one place, it stays consistent everywhere.

---

### 9. Bug Fixes

- **Website crash fix:** A technical issue caused by duplicate copies of a core library was resolved. This was causing certain pages to break when the chat widget was loaded.
- **New images added:** Several new image assets were added to the platform's visual library.

---

---

## THE iPHONE APP (HealthBridge iOS App)

---

> **Important context:** This week, the entire iPhone app codebase was uploaded to the shared repository for the first time. This means everything you see below — and the entire app — represents work that was tracked and preserved in the official project record this week.

---

### 1. HealthBridge AI Chat — Brand New Screen in the App

**What it is:** A completely new section of the app dedicated to AI-powered health conversations. This matches the website's AI chat but is built natively for iPhone.

**How it works for users:**
1. Tap the AI button (accessible from the Home screen or the Explore menu).
2. Choose your language from a list of 18 options.
3. Type your health question — or tap one of the suggested questions to get started quickly.
4. The AI responds with information, and if relevant, shows **clinic cards** or **insurance provider cards** right inside the chat.

**What those cards look like:** When the AI finds a clinic, it shows a small card with the clinic's name, address, and key details. You can tap the card to open the full clinic detail page. Same for insurance providers.

**"Thinking..." indicator:** While the AI is working on a response, the app shows a "Thinking..." animation so users know something is happening.

---

### 2. AI Chat — Smart Clinic Lookup

**What changed:** When the AI shows you a clinic in the chat, tapping on it no longer shows a basic summary — it now takes you directly to that clinic's **full detail page** in the app, with all the real information from HealthBridge's database. If for some reason the clinic isn't in the app's local database, it still shows a fallback detail view.

---

### 3. AI Chat — Web Search Fallback

**What changed:** If a user asks about clinics in an area where HealthBridge doesn't have local data, the AI now automatically searches the internet to find relevant options and shares those results. Previously, it would just say nothing was found.

---

### 4. AI Chat — Fully Translated Into All 18 Languages

**What was built:** Every piece of text in the AI chat screen — the welcome message, the suggested question buttons, the "Thinking..." indicator, the disclaimer text, the input placeholder, the "New Chat" button — was translated into all 18 languages the app supports:

English, Spanish, Chinese, French, Italian, Arabic, Hindi, Bengali, Russian, Portuguese, Japanese, German, Korean, Vietnamese, Tagalog, Urdu, Polish, and Hausa.

This required creating 18 brand-new language translation files specifically for the AI feature.

---

### 5. AI Chat — Input Lag Fixed (Multiple Rounds of Fixes)

**What the problem was:** When users typed in the AI chat box, there was a noticeable delay — every keystroke felt slow and sluggish.

**What was done:** This was fixed through three separate rounds of improvements:
1. The text input box was separated into its own isolated component so that typing only updates the text field — not the entire chat screen.
2. The text input was moved to a simpler single-line style that doesn't cause the screen to recalculate its layout on every keystroke.
3. The app was made more resilient — even if the AI returns data in an unexpected format, the chat still shows a response instead of failing silently.

---

### 6. AI Chat — Visual Polish

**What changed:**
- The header bar at the top of the AI chat screen now has **rounded corners and a subtle shadow**, giving it a more polished, card-like appearance.
- The bottom corners of the app's slide-out menu header card were also rounded to match.

---

### 7. AI Chat — Where to Find It (Navigation Changes)

**What happened:** There were a few adjustments made to where the AI feature lives in the app:
- First, the AI button was placed in the main tab bar at the bottom of the screen.
- Then it was moved so it's only accessible from the Home screen.
- Finally, it was re-added to the top of the **Explore section** in the side menu as well as remaining accessible from the Home screen — giving users two easy ways to find it.

---

### 8. Events Page — Now Pulls Live Data

**What changed:** Previously, the events listed in the app were hardcoded — meaning they were written directly into the app's code and never changed unless the app itself was updated. Now, the Events page **fetches live data from the HealthBridge website server** every time you open it. This means events can be added, changed, or removed on the website and the app will automatically reflect those changes.

---

### 9. Events Page — Loading Bug Fixed

**What the problem was:** On app launch, the Events page was sometimes showing completely empty — even when the user had an internet connection. 

**Why it happened:** The app was checking whether it was online before loading events, but that check itself takes a moment to complete. By the time the app got an answer ("yes, you're online"), it had already given up and shown nothing.

**What was fixed:** The app now just tries to load the events immediately and handles any errors if they occur, rather than waiting for a connection check first.

---

### 10. Events Page — Image Styling

**What changed:** Event images in the Events page had rounded corners, which was inconsistent with how images look elsewhere in the app. The rounded corners were removed so event images display as standard rectangles.

---

### 11. Clinic Detail Page — Tappable Contact Info

**What changed:** On the page that shows details about a specific clinic, the contact information is now **interactive**:
- Tapping the **address** opens Apple Maps with directions to the clinic.
- Tapping the **phone number** opens the Phone app ready to call.
- Tapping the **website link** opens the clinic's website in the browser (the app automatically adds "https://" if it's missing, so links always work).

Previously, this information was just displayed as plain text and couldn't be tapped.

---

### 12. About Page — Three Partners Now Shown

**What changed:** The About page now shows three partner organizations with their logos:
1. **Congressional Award** (existing partner)
2. **UCA – Universal Community Access** (existing partner)
3. **Youth Civic Service (YCS)** — newly added this week

---

### 13. Home Screen — New Sections Added

**What changed:** Two new sections were added to the app's Home screen:
1. An **AI announcement section** introducing the new HealthBridge AI feature.
2. A **Youth Civic Service partnership section** highlighting the new partnership.

---

### 14. Donation Page — Fixed Apple App Store Rejection

**What the problem was:** Apple rejected a version of the app because of a technical issue with the in-app purchase (donation) screen. Apple's guideline 3.1 requires that apps handle store product loading gracefully.

**What was fixed:**
- The donation screen now shows a **loading spinner** while it fetches available donation options from Apple's system.
- If the donation products can't load (e.g., due to a slow connection), a **"Try Again" button** appears instead of a blank/broken screen.
- The app now retries loading the donation products **up to 3 times** (with a 2-second wait between attempts) before giving up.

---

### 15. App Theme — Button Color Update

**What changed:** The primary buttons throughout the app were updated to use a **brown-to-tan gradient**, better aligning with HealthBridge's warm, earthy visual identity.

---

### 16. Critical Bug Fixes

- **AI model name error:** The AI was failing on every single message because of a typo in the AI model's name in the code (`claude-haiku-4-5` vs the correct `claude-haiku-4-5-20251001`). Every chat message was returning an error. This was found and fixed.
- **API key fallback:** If one of the AI service keys isn't configured, the app now automatically tries a backup key instead of failing.
- **Project build error:** A stray piece of code in the project file was causing the entire Xcode project to fail to parse. This was removed and the project was restored to a working state.
- **Type errors in Events view:** Several code inconsistencies in the Events screen were fixed so the app compiles cleanly without warnings.
- **Duplicate function declarations:** A copy-paste error that created two functions with the same name in the AI screen was found and removed.

---

## Summary at a Glance

| What | Website | iPhone App |
|---|---|---|
| AI Chat Assistant | ✅ Launched | ✅ Launched |
| AI in 18 languages | ✅ Yes | ✅ Yes |
| AI finds clinics | ✅ Yes | ✅ Yes (cards, tappable) |
| AI finds insurance | ✅ Yes | ✅ Yes (cards) |
| AI web search fallback | ✅ Yes | ✅ Yes |
| Youth Civic Service partner | ✅ Added to About page | ✅ Added to About page |
| NYC Tech Week update | ✅ YCS added as co-host | — |
| Live events from server | ✅ Events API built | ✅ App now uses live data |
| Tappable clinic contact info | — | ✅ Address, phone, website |
| Donation page fix (Apple) | — | ✅ Fixed rejection issue |
| Visual theme updates | ✅ Chat widget styled | ✅ Buttons, header, menu |
| Bug fixes | ✅ Multiple | ✅ Multiple (AI, events, build) |

---

## Deployments This Week

The live website was **deployed to production** (made available to real users) **4 times** this week as major features were completed and verified:

1. After the AI Chat Assistant was launched
2. After additional AI improvements
3. After further AI and events fixes
4. After the final round of polish and bug fixes on April 7

---

*Document generated April 7, 2026. Covers commits from March 31 – April 7, 2026.*
