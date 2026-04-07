# HealthBridge — What Was Built This Week
### March 31 – April 7, 2026
#### A plain-English summary for anyone, no background knowledge needed.

---

## Overview

This was one of the biggest weeks in HealthBridge's history. Both the **website** and the **iPhone app** came together and went live. The single most important new feature — built for both — is **HealthBridge AI**, an intelligent assistant that helps people find clinics and health information just by having a real conversation.

Over **50 individual changes** were made this week across the website and the app.

---

## Category 1: HealthBridge AI Assistant

This was the centerpiece of the entire week. A brand-new AI health assistant was built from scratch and added to both the website and the iPhone app.

---

### What the AI Does

You type a question — like "Find me a free clinic near me that speaks Spanish" — and the AI responds in plain language. It can:

- **Find clinics** from HealthBridge's database of clinics across the country, filtered by location, language spoken, insurance accepted, and more.
- **Find insurance options** from a list of 55+ insurance and coverage programs, including low-income and free options.
- **Search the internet** automatically if it doesn't find anything in the local database — so you always get an answer. This internet search is powered by **Tavily**, a live web search service that was connected to HealthBridge this week specifically for this purpose.
- **Answer general health questions**, staying focused on health topics only.

Responses are always short, plain, and easy to understand — no jargon, no emoji.

---

### On the Website

A small chat bubble sits in the bottom-right corner of every page. Click it to open the chat. When you're done, close it. Simple as that.

- **Announcement popup:** The first time you visit after the AI launched, a small popup appears to introduce the feature. Check "Don't show again" and it goes away forever.
- **Language selection:** Before starting a chat, you can choose which language you want the AI to respond in.
- **Window controls:** You can drag the chat window to resize it, click a back button, or hit "New Chat" to start fresh.
- **Color scheme:** The chat window was updated to match HealthBridge's warm cream-and-brown look so it feels like a natural part of the site.
- **Usage limit:** Each visitor can send up to 20 messages per hour. If you hit the limit, a timer shows you when you can chat again.

---

### On the iPhone App

A completely new AI screen was built into the app, accessible from the Home screen and from the Explore section of the menu.

- **Language picker:** Before chatting, choose from 18 languages. The AI will respond in whichever you select.
- **Suggested questions:** Tap one of the pre-written suggestion buttons if you're not sure what to ask.
- **"Thinking..." animation:** While the AI is working on a response, the screen shows a "Thinking..." indicator so you know it's processing.
- **Clinic cards:** When the AI finds a clinic, it shows a small card with the clinic name, address, and key info right inside the chat. Tap the card to go straight to that clinic's full page in the app.
- **Insurance cards:** Same idea — when the AI finds an insurance program, a card appears in the chat.
- **Internet fallback powered by Tavily:** If HealthBridge's database doesn't have clinics in the area you're asking about, the AI automatically uses Tavily — a web search service — to search the internet and share what it finds. Tavily was integrated into HealthBridge this week specifically to power this fallback search.
- **Where to find it:** After some adjustments, the AI is now accessible from two places — a button on the Home screen and the top of the Explore section in the menu.

---

### AI — Visual Polish

- The top bar of the AI chat screen in the app was given **rounded corners and a soft shadow** to make it look more polished and card-like.
- The bottom corners of the slide-out menu's header card were also rounded to match.

---

### AI — Typing Speed Fixed

Early on, typing in the AI chat box felt slow — every letter you typed caused a noticeable delay. This was fixed through three rounds of improvements until typing felt instant and smooth again.

---

### AI — Translated Into All 18 Languages

Every word in the AI screen — the welcome message, the suggested question buttons, the "Thinking..." text, the disclaimer, the text field placeholder, and the "New Chat" button — was translated into all 18 languages the app supports:

**English, Spanish, Chinese, French, Italian, Arabic, Hindi, Bengali, Russian, Portuguese, Japanese, German, Korean, Vietnamese, Tagalog, Urdu, Polish, and Hausa.**

---

## Category 2: Clinics

---

### Clinic Contact Info Is Now Tappable (iPhone App)

On a clinic's detail page, the contact information used to just sit there as plain text — you'd have to manually copy an address or phone number to use it. Now it's all interactive:

- Tap the **address** → Opens Apple Maps with directions straight to that clinic.
- Tap the **phone number** → Opens the Phone app, ready to call.
- Tap the **website** → Opens the clinic's website in your browser. The app also automatically fixes any broken links that are missing the "https://" part.

---

## Category 3: Events

---

### Events Now Stay Up to Date Automatically (iPhone App)

Before this week, events in the app were fixed in place — they were written directly into the app and would never change unless a whole new version of the app was released. Now, the Events screen pulls the latest event listings from the HealthBridge website every time you open it. This means:

- Events can be added, changed, or removed on the website and the app updates automatically.
- No need to release a new app version just to change an event listing.

A matching system was also built on the website side so that both the website and the app pull events from the same single place, keeping everything consistent.

---

### Events Page — Empty Screen Bug Fixed (iPhone App)

The Events page was sometimes showing completely blank even when you had internet. Here's what was happening: the app was checking whether you were online before trying to load events, but that check itself takes a second to finish. By the time the app confirmed you were online, it had already given up and shown nothing. The fix was simple — the app now just tries to load the events right away instead of waiting for that check.

---

### Events Page — Image Style Update (iPhone App)

Event photos in the Events page used to have rounded corners. Those were removed so event images now display as normal rectangles, consistent with the rest of the app's image style.

---

## Category 4: Partners & Community

---

### Youth Civic Service Added as an Official Partner

**Youth Civic Service (YCS)** was added as a new official partner of HealthBridge this week. Their logo and name now appear:

- On the **About page of the website**, alongside the other partners. The partner section was expanded from two columns to three to fit the new addition.
- On the **About page of the iPhone app**, which now shows three partner logos: Congressional Award, UCA (Universal Community Access), and Youth Civic Service.
- On the **Home screen of the app**, with a dedicated section highlighting the new partnership.

---

### NYC Tech Week Event Updated

The NYC Tech Week event listing on the website was updated to add **Youth Civic Service as a co-host** and refresh the event description with new details.

---

## Category 5: Look & Feel

---

### Website Chat Widget — Warm Color Theme

The AI chat window on the website was styled from scratch to match HealthBridge's signature warm cream and brown colors. Previously it had a generic blue-and-white look that didn't fit the rest of the site.

---

### iPhone App — Button Color Update

The main action buttons throughout the app were updated to use a **warm brown-to-tan gradient**, replacing the previous color and better matching HealthBridge's earthy visual identity.

---

### New Images Added

Several new photos and graphics were added to the website's image library for use across the platform.

---

## Category 6: Donations

---

### Donation Page Fixed After Apple Rejection (iPhone App)

Apple reviewed an earlier version of the app and rejected it because of how the donation screen handled a situation where donation options couldn't load. Apple requires apps to handle this gracefully.

Here's what was fixed:

- The donation page now shows a **loading spinner** while it's fetching the available donation amounts from Apple's system.
- If the amounts can't load (for example, due to a slow connection), a **"Try Again" button** appears — instead of showing a blank or broken screen.
- The app now makes **up to 3 attempts** to load the donation options before giving up, with a short pause between each try.

---

## Category 7: Reliability & Bug Fixes

Several problems were discovered and resolved throughout the week:

---

**AI wasn't working at all — wrong name used**
The AI was failing every single time someone tried to send a message. The cause turned out to be a small typo — the name of the AI model being used was slightly wrong. Once corrected, the AI started working immediately.

**AI connection key — backup added**
If the main connection key to the AI service isn't set up, the app now automatically tries a backup key instead of failing. This makes the AI more reliable across different environments.

**App Events screen was showing wrong data format**
The Events screen had some mismatched data types that were causing errors behind the scenes. These were corrected so the screen loads cleanly.

**Duplicate piece of code in AI screen**
A copy-paste mistake had created two identical instructions in the AI screen. This was removed. Only one correct version remains.

**App project file had a stray error**
A leftover piece of text in the project's settings file was causing the entire app to fail to open in the development tool. It was removed and the project was restored to a working state.

**Website was crashing when the chat loaded**
A conflict caused by two copies of a core piece of software running at the same time was causing pages to break when the AI chat opened. This was resolved.

---

## Category 8: Going Live

The live website was **published to real users 4 separate times** this week as major features were finished and verified:

1. After the initial AI Chat launch
2. After the first round of AI improvements
3. After events and AI fixes
4. After the final round of polish on April 7

---

## At a Glance

| Feature | Website | iPhone App |
|---|---|---|
| AI Health Assistant | ✅ Launched | ✅ Launched |
| AI in 18 languages | ✅ Yes | ✅ Yes |
| AI finds clinics | ✅ Yes | ✅ Tappable clinic cards |
| AI finds insurance | ✅ Yes | ✅ Insurance cards |
| AI searches the web if needed | ✅ Yes | ✅ Yes |
| Youth Civic Service partner | ✅ Added | ✅ Added |
| NYC Tech Week event update | ✅ Updated | — |
| Live event listings | ✅ Built the system | ✅ App uses it now |
| Tappable clinic contact info | — | ✅ Maps, phone, website |
| Donation page (Apple fix) | — | ✅ Fixed |
| Visual design updates | ✅ Chat colors | ✅ Buttons, header, menu |
| Bug fixes | ✅ Multiple | ✅ Multiple |
| Published live | ✅ 4 times | — |

---

*Document prepared April 7, 2026. Covers all changes from March 31 – April 7, 2026.*
