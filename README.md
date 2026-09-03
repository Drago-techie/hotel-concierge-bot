# Luxe | AI Hotel Concierge

An intelligent, browser-based virtual concierge web application crafted for five-star luxury hospitality. **Luxe AI Concierge** blends an elegant glassmorphism aesthetic with multi-turn conversational assistance, automated room verification, real-time local POI recommendations, guest profile synchronization, and integrated in-room dining and spa booking systems.

Built entirely in lightweight **Vanilla JavaScript (ES6+)**, **HTML5**, and **CSS3** with zero external frameworks or runtime dependencies.

---

## Table of Contents
- [Overview](#overview)
- [Key Features](#key-features)
- [System Architecture & Flow](#system-architecture--flow)
- [Conversational AI & Intent Routing](#conversational-ai--intent-routing)
- [Interactive Modules](#interactive-modules)
  - [1. AI Concierge Chat](#1-ai-concierge-chat)
  - [2. My Stay Profile Management](#2-my-stay-profile-management)
  - [3. In-Room Dining](#3-in-room-dining)
  - [4. Spa & Wellness](#4-spa--wellness)
- [Destination & POI Recommendation Engine](#destination--poi-recommendation-engine)
- [Safety & Ethical Guardrails](#safety--ethical-guardrails)
- [Design System & UI/UX](#design-system--uiux)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Option 1: Direct File Launch](#option-1-direct-file-launch)
  - [Option 2: Local HTTP Server](#option-2-local-http-server)
- [Sample Prompts & Usage Scenarios](#sample-prompts--usage-scenarios)
- [Future Enhancements & Production Roadmap](#future-enhancements--production-roadmap)
- [License](#license)

---

## Overview

Modern luxury hospitality demands immediate, 24/7 personalized guest assistance without compromising on privacy or brand sophistication. **Luxe AI Concierge** acts as a digital front-desk attendant and personal travel curator for hotel guests directly inside their browser or in-room tablet.

The application enforces room verification upon arrival, parses guest inquiries naturally (such as housekeeping, transfers, Wi-Fi, fine dining, or cultural sights), provides interactive multimedia cards for local points of interest, and seamlessly bridges guest orders into the chat log with confirmation timestamps.

---

## Key Features

- **Room Verification Gate:** Requires guests to validate their 3 or 4-digit room number before unlocking personalized hotel amenities and concierge services.
- **Natural Language Intent Parsing:** Intelligently recognizes guest intents including housekeeping, dining, spa, airport transit, Wi-Fi credentials, checkout policies, and alternative recommendations.
- **Contextual Location & Device Geolocation:** Suggests handpicked experiences based on physical coordinates (`navigator.geolocation`) or city name keywords (Delhi, Mumbai, South India, and International/Generic).
- **Interactive Rich Activity Cards:** Displays local attractions, fine dining, and wellness retreats complete with photography, pricing, time requirements, proximity, ratings, and outbound Google Maps/Search links.
- **Seamless One-Click Ordering & Booking:** Allows guests to order room dining or book spa sessions from dedicated catalog tabs with immediate automated confirmation in the concierge thread.
- **Two-Way Guest Profile Sync:** Updates guest name and room assignment in real time across the sidebar status, "My Stay" profile form, and conversational greetings.
- **Ethical AI Guardrails:** Automatically identifies prohibited or inappropriate requests (e.g., illegal activities, harm, hacking) and delivers polite, luxury-aligned refusals.
- **100% Dependency-Free:** No build pipelines, NPM packages, Webpack/Vite bundlers, or backend servers needed to run.

---

## System Architecture & Flow

### Conversational Workflow

```mermaid
sequenceDiagram
    autonumber
    actor Guest as Hotel Guest
    participant UI as Chat & Tabs Interface
    participant Guard as Ethics & Safety Filter
    participant Engine as Concierge Logic & State
    participant API as Mock POI & Catalog Data

    Guest->>UI: Enter Initial Message
    UI->>Engine: Check userRoomNumber state
    alt Room Not Verified
        Engine-->>UI: Prompt for 3-4 Digit Room #
        Guest->>UI: Provide Room # (e.g., 402)
        Engine->>UI: Verify & Update Profile to Room 402
    else Room Verified
        UI->>Guard: Evaluate Safety & Politeness
        alt Unsafe Query Detected
            Guard-->>UI: Display Luxury Refusal Guardrail
        else Safe Query
            Engine->>Engine: Route Intent (Dining, Spa, Housekeeping, Sights, etc.)
            alt Requires External POI / Location
                alt Location Unknown
                    Engine-->>UI: Request City / Device Geolocation
                    Guest->>UI: Share Coordinates or City Name
                end
                Engine->>API: Fetch Curated Attractions for City
                API-->>UI: Render Dynamic Activity Cards
            else Internal Hotel Service
                Engine-->>UI: Deliver Service Response / Dispatch Staff
            end
        end
    end
```

### Application State & Tab Navigation Flow

```mermaid
graph TD
    A[App Initialization] --> B[Default View: AI Concierge]
    B --> C{Navigation Tabs}
    C -->|Concierge| D[Live Chat Stream & POI Cards]
    C -->|My Stay| E[Guest Profile Form & Room Info]
    C -->|Dining| F[In-Room Culinary Catalog & Order Triggers]
    C -->|Spa & Wellness| G[Treatment Menu & Booking Triggers]

    F -- "Click 'Order Now'" --> H[Switch to Concierge View & Post Confirmation]
    G -- "Click 'Book Session'" --> H
    E -- "Save Details" --> I[Sync Name to State & Sidebar]
```

---

## Conversational AI & Intent Routing

The internal natural language processor in [`app.js`](app.js) classifies inputs into distinct hotel and travel intents:

| Intent Category | Triggers & Keywords | Action / Response |
| :--- | :--- | :--- |
| **Room Verification** | 3-4 digit regex (`\d{3,4}`) | Assigns room, unlocks concierge, updates guest name and UI. |
| **Guest Identification** | `my name is`, `i am`, `call me` | Extracts name, updates profile card, greets guest by title. |
| **Housekeeping & Amenities** | `towel`, `clean`, `housekeeping`, `pillow`, `water` | Simulates immediate staff dispatch to guest's room. |
| **Transportation & Transfers** | `taxi`, `cab`, `airport`, `transfer`, `car`, `ride` | Offers luxury house car or on-demand front-drive taxi dispatch. |
| **Wi-Fi & Connectivity** | `wifi`, `internet`, `password`, `network` | Delivers network SSID and current passkey (`LuxeLife24`). |
| **Billing & Checkout** | `checkout`, `bill`, `late`, `invoice` | Explains 11:00 AM policy, late departure availability, and folio access. |
| **Culture & Sightseeing** | `museum`, `art`, `history`, `tour`, `sightseeing` | Triggers location check and renders curated cultural cards. |
| **Alternative Exploration** | `other`, `different`, `more`, `alternative`, `else` | Surfaces alternative activities and hidden gems. |
| **In-Room Dining Queries** | `restaurant`, `food`, `eat`, `menu`, `breakfast` | Guides guest to the In-Room Dining section. |
| **Spa & Wellness Queries** | `spa`, `massage`, `facial`, `pool`, `relax` | Directs guest to the Wellness & Treatment suite. |
| **Politeness & Gratitude** | `hello`, `hi`, `morning`, `thank`, `appreciate` | Warm, courteous five-star concierge pleasantries. |

---

## Interactive Modules

### 1. AI Concierge Chat
- Real-time conversation stream with automatic message scroll, time stamps, and typing dot indicators.
- Injects dynamic HTML cards for local excursions, fine dining establishments, and heritage tours with clickable links.

### 2. My Stay Profile Management
- Direct overview of guest room number and profile data.
- Editable guest form (Full Name, Email Address, Mobile Phone Number) with local state validation and instant header synchronization.

### 3. In-Room Dining
- Visual gourmet culinary cards with pricing, preparation times, and dish highlights:
  - *Luxe Signature Breakfast* ($45, 20-30 min)
  - *Wagyu Burger* ($32, 30-40 min)
  - *Pan-Seared Scallops* ($55, 40-50 min)
  - *Dark Chocolate Fondant* ($18, 15-20 min)
  - *Classic Club Sandwich* ($24, 20-30 min)
  - *Margherita Pizza* ($28, 25-35 min)
- Each item includes an **"Order Now"** trigger that returns to the concierge chat and logs an immediate dispatch order.

### 4. Spa & Wellness
- Treatment catalog designed for restorative wellness:
  - *Deep Tissue Therapy* ($150, 60 min)
  - *Radiance Reveal Facial* ($120, 45 min)
  - *Private Yoga Session* ($80, 60 min)
  - *Hot Stone Massage* ($180, 90 min)
  - *Luxe Manicure & Pedicure* ($90, 60 min)
  - *Thermal Suite Access* (Complimentary, All-day access)
- Includes one-click **"Book Session"** / **"Reserve Entry"** integrations.

---

## Destination & POI Recommendation Engine

The concierge includes tailored regional recommendation datasets across multiple Indian cultural and commercial hubs, as well as a generic luxury international fallback:

| Region Key | Sample Curated Highlights | Categories Included |
| :--- | :--- | :--- |
| **Delhi** | Bukhara, Indian Accent, National Museum, Old Delhi Walking Tour, Dilli Haat | Restaurants, Museums, Spas, Walking Tours, Craft Markets |
| **Mumbai** | Wasabi by Morimoto, Trishna, CSMVS Museum, Jiva Spa Colaba, Marine Drive Stroll, Elephanta Caves | Fine Dining, Seafood, Heritage Museums, Coastal Walks, Caves |
| **South India** | Dakshin, Chennai Government Museum, Ayurvedic Retreat, Temple Architecture Tour, Backwaters Cruise | Authentic Regional Cuisine, Chola Bronzes, Holistic Healing, Temples |
| **Generic / Global** | The Grand Dining Room, City Art Gallery, Luxe Wellness Spa, City Highlights Excursion | In-house dining, Galleries, Sightseeing, Culinary Masterclasses |

---

## Safety & Ethical Guardrails

The application features an ethical evaluation layer in [`app.js`](app.js):
- Inquiries containing toxic, harmful, illegal, or unethical keywords (`hack`, `illegal`, `steal`, `weapon`, `hurt`, `abuse`) are blocked before processing.
- The assistant gracefully responds with a luxury-branded disclaimer:
  > *"I apologize, but as a professional hotel concierge, I strictly adhere to ethical guidelines and cannot assist with requests that involve illegal, harmful, or inappropriate activities. Is there anything else related to your stay or local tourism I can help you with?"*

---

## Design System & UI/UX

- **Aesthetic:** Dark glassmorphism (`rgba(15, 15, 15, 0.85)` with `backdrop-filter: blur(20px)`).
- **Typography:**
  - Headings & Branding: `'Playfair Display', serif` for high-end luxury elegance.
  - Interface & Body: `'Inter', sans-serif` for clean readability.
- **Color Palette:**
  - Base Background: Deep Obsidian Radial Gradient (`#000000` to `#1a1a24`).
  - Accent Color: Subtle Warm Gold / Pure White (`#ffffff` and `#e6e6e6`).
  - Borders: Thin frosted glass edges (`rgba(255, 255, 255, 0.25)`).
  - Status Indicators: Emerald Green Glow (`#10b981`).
- **Motion:** Sliding active tab indicator, smooth view transitions, animated typing indicators, and hover effects on catalog cards.

---

## Project Structure

```plaintext
hotel-concierge-bot-main/
│
├── index.html       # Single-page application markup and tab view containers
├── style.css        # Complete styling, CSS variables, glassmorphism, animations
├── app.js           # Conversational AI engine, intent classification, state & mock APIs
└── README.md        # Comprehensive technical documentation & project guide
```

---

## Getting Started

Because Luxe AI Concierge is written in standard vanilla web technologies, you do not need Node.js, Python, or external package managers to view and test it.

### Option 1: Direct File Launch
Simply double-click [`index.html`](index.html) or open it directly in any modern web browser (Google Chrome, Microsoft Edge, Safari, Firefox).

### Option 2: Local HTTP Server

For full HTML5 Geolocation support (`navigator.geolocation` typically requires a secure `https://` origin or `localhost`), run via a local static web server:

#### Using Python 3:
```bash
cd hotel-concierge-bot-main
python -m http.server 8000
```
Open your browser at `http://localhost:8000`.

#### Using Node.js (`npx`):
```bash
cd hotel-concierge-bot-main
npx serve .
```

#### Using VS Code:
Right-click [`index.html`](index.html) and select **"Open with Live Server"**.

---

## Sample Prompts & Usage Scenarios

Try out these interactions after launching the app:

1. **Room Verification (Required First Step):**
   - Guest: *"Hi, I am in room 304"* or simply *"304"*
   - Concierge verifies Room 304 and updates the guest profile.

2. **Personal Name Personalization:**
   - Guest: *"My name is Julian Vance"*
   - Concierge greets Mr. Vance and automatically updates the sidebar and My Stay tab.

3. **Housekeeping Service:**
   - Guest: *"Could we get extra fresh towels and two bottles of water?"*
   - Concierge dispatches housekeeping to Room 304.

4. **Wi-Fi Inquiry:**
   - Guest: *"What is the Wi-Fi password?"*
   - Concierge provides the guest network and active passkey.

5. **Local Sightseeing & Recommendations:**
   - Guest: *"What museums or cultural tours do you recommend nearby?"*
   - Concierge requests location -> Share location or type *"Delhi"* / *"Mumbai"* -> View interactive activity cards.

6. **Alternative Excursions:**
   - Guest: *"Show me something different or alternative"*
   - Concierge displays local artisan markets or boat cruises.

7. **One-Click Dining Order:**
   - Switch to **Dining** tab -> Click **"Order Now"** on *Wagyu Burger* -> View instant confirmation in Concierge chat.

---

## Future Enhancements & Production Roadmap

- [ ] **Real LLM Integration:** Connect to Google Gemini API or OpenAI API via secure sidecar/backend for open-ended conversational intelligence.
- [ ] **PMS Integration:** Connect to hospitality Property Management Systems (e.g., Oracle Opera, Cloudbeds, Mews) for real-time room status, folios, and verified guest names.
- [ ] **Live Geocoding & Places APIs:** Replace static mock datasets with live Google Places API, TripAdvisor, or Yelp API endpoints.
- [ ] **Multi-Language Support:** Auto-detect and translate responses into 20+ languages for international guests.
- [ ] **Voice Concierge Interface:** Integrate Web Speech API for voice-activated guest interactions in-room.

---

## License

This project is open source and available under the [MIT License](https://opensource.org/licenses/MIT).
