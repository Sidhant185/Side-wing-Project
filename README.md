<div align="center">

# 🎭 VST Cultural Club

### *The Official Digital Platform for Vedam School of Technology's Cultural Community*

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com/)

<br/>

**A modern, feature-rich web application powering the cultural heartbeat of Vedam School of Technology — managing 6 vibrant cultural societies, 60+ active members, and 100+ events annually.**

<br/>

[🌐 Live Demo](#) · [📋 Features](#-features--highlights) · [🏗️ Architecture](#%EF%B8%8F-system-architecture) · [🚀 Getting Started](#-getting-started)

---

</div>

<br/>

## 📖 About

**VST Cultural Club** is a comprehensive web-based management system built for the cultural wing of **Vedam School of Technology (VST)**. The platform serves as the central hub for all cultural activities — from student registrations and society memberships to leadership auditions and administrative oversight.

The application is designed to handle the entire lifecycle of the cultural club:

- **Discovery** → Students explore all 6 societies and learn about leadership opportunities
- **Registration** → Students sign up and select up to 3 societies of interest  
- **Auditions** → Members apply for Committee Head positions with email verification
- **Administration** → Admins manage members, review applications, export data, and track statistics

<br/>

---

## ✨ Features & Highlights

### 🏠 Landing Page (`index.html`)
- **Hero section** with animated gradient text and glowing call-to-action buttons
- **Real-time statistics** — 6 Society Heads needed, 60+ members, 100+ events
- **Interactive society showcase grid** with hover effects and icon glow animations
- **Detailed society breakdown** for each of the 6 cultural societies
- **Rules & guidelines section** covering membership, attendance, collaboration, and commitment
- **Smooth scroll navigation** with a floating glassmorphic navbar
- **Mobile responsive** with hamburger menu and dropdown navigation
- **Back-to-top button** with smooth scroll behavior
- **Ripple click effects** on all interactive buttons
- **Intersection Observer animations** — elements fade in as they enter viewport

### 📝 Registration System (`register.html`)
- **Society selection** — choose up to 3 out of 6 societies with checkbox validation
- **Real-time form validation** — email format, phone (10-digit), required fields
- **Duplicate email prevention** — checks Firebase before allowing submission
- **Firebase Firestore integration** — stores registrations and auto-populates society collections
- **Visual feedback** — border color changes, error messages, success confirmations
- **Registration ID** generated and displayed on successful signup
- **Temporarily closable** — registration can be toggled off with a closure notice

### 🎯 Committee Audition System (`audition.html`)
- **Email verification flow** — users enter their `@vedamsot.org` email to auto-fetch registration data
- **Auto-populated fields** — name and phone number fetched from existing registration
- **Society membership verification** — only registered society members can apply for head positions
- **Dynamic society radio selection** — shows only the societies the user is a member of
- **Experience & vision textarea** with character counter (100-1000 characters)
- **Application deadline system** with live countdown timer
- **Duplicate application prevention** — one application per email
- **Progressive form reveal** — form sections animate in as steps are completed
- **Form progress indicator** with percentage tracking

### 🔐 Admin Login (`login.html`)
- **Firebase Authentication** (Email/Password)
- **Comprehensive error handling** — user not found, wrong password, too many attempts, network errors
- **Auto-redirect** — already authenticated users skip login and go straight to dashboard
- **Loading states** with visual spinner feedback
- **Clean, minimal design** with focus effects on input fields

### 📊 Admin Dashboard (`dashboard.html`)
- **Dual-view toggle** — switch between **Members** and **Applications** tabs
- **Real-time statistics** — total members, active societies, total applications, pending reviews
- **Per-society member tables** — dedicated data tables for Rhythmix, Vibraag, CINEVERSE, Canvasion, WORDSMITHS, and Thinkspire
- **All Registrations view** — consolidated table with name, email, phone, societies, and date
- **Application management** — view details, update status (Applied → Pending → Shortlisted → Appointed)
- **Application detail modal** — full-screen popup with personal info, society, experience message
- **Advanced data export** supporting **CSV**, **Excel**, and **PDF** formats
- **Export customization** — choose specific data fields and filter by society
- **Application filtering** — filter by society, status, and sort by date/name/society/status
- **Authentication guard** — redirects to login if not authenticated
- **Logout functionality** with Firebase sign-out

<br/>

---

## 🎭 The Six Societies

| Society | Domain | Members | Events/Year | Focus Areas |
|---------|--------|---------|-------------|-------------|
| 🎬 **CINEVERSE** | Film & Media | 12+ | 18 | Film Production, Photography, Film Festivals |
| 📝 **WORDSMITHS** | Literature & Arts | 15+ | 20 | Creative Writing, Public Speaking, Journalism |
| 💃 **Rhythmix** | Dance | 18+ | 25 | Contemporary, Hip-Hop, Choreography |
| 🎵 **Vibraag** | Music | 14+ | 22 | Instruments, Vocals, Composition |
| 🗣️ **Thinkspire** | Debate | 16+ | 16 | Debates, Critical Thinking, Panel Sessions |
| 🎨 **Canvasion** | Fine Arts | 13+ | 19 | Painting, Sketching, Digital Art |

<br/>

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    CLIENT (Browser)                      │
│                                                         │
│  ┌─────────┐  ┌──────────┐  ┌─────────┐  ┌──────────┐  │
│  │  index   │  │ register │  │audition │  │ dashboard│  │
│  │  .html   │  │  .html   │  │  .html  │  │  .html   │  │
│  └────┬─────┘  └────┬─────┘  └────┬────┘  └────┬─────┘  │
│       │              │             │             │        │
│       └──────────────┴─────────────┴─────────────┘        │
│                         │                                │
│                    style.css                              │
│              (Shared Design System)                       │
│                         │                                │
│              firebase-config.js                          │
│            (Shared Configuration)                         │
└─────────────────────────┬───────────────────────────────┘
                          │
                   Firebase SDK (CDN)
                          │
┌─────────────────────────┴───────────────────────────────┐
│                  FIREBASE BACKEND                        │
│                                                         │
│  ┌──────────────┐    ┌─────────────────────────────┐    │
│  │    Auth       │    │     Cloud Firestore          │    │
│  │  (Email/PW)   │    │                             │    │
│  │               │    │  ├── registrations           │    │
│  │  Admin Only    │    │  ├── DanceSociety           │    │
│  └──────────────┘    │  ├── MusicSociety            │    │
│                       │  ├── MediaAndEditing         │    │
│                       │  ├── ArtAndLiterature        │    │
│                       │  ├── FilmAndMedia            │    │
│                       │  ├── Debate                  │    │
│                       │  └── Applications            │    │
│                       └─────────────────────────────┘    │
│                                                         │
│              ┌────────────────────┐                      │
│              │  Analytics (GA4)   │                      │
│              └────────────────────┘                      │
└─────────────────────────────────────────────────────────┘
```

<br/>

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Structure** | HTML5 | Semantic markup, accessibility, SEO |
| **Styling** | CSS3 | Custom design system, animations, responsive layout |
| **Logic** | JavaScript (ES6+) | DOM manipulation, Firebase SDK, async/await |
| **Backend** | Firebase Firestore | NoSQL real-time database for all data |
| **Auth** | Firebase Authentication | Secure admin login (Email/Password) |
| **Analytics** | Google Analytics 4 | Usage tracking via Firebase measurement |
| **Fonts** | Google Fonts | Inter (body), Poppins (headings) |
| **Hosting** | Firebase Hosting / Static | Zero-config deployment options |

<br/>

---

## 📁 Project Structure

```
Side-wings Project/
│
├── index.html              # 🏠 Landing page — hero, societies, rules, CTA
├── register.html           # 📝 Student registration — form, validation, Firebase writes
├── audition.html           # 🎯 Committee Head application — email verify, progressive form
├── login.html              # 🔐 Admin authentication — Firebase Auth login
├── dashboard.html          # 📊 Admin dashboard — members, applications, export, stats
│
├── style.css               # 🎨 Complete design system (123KB) — variables, components, 
│                           #    responsive breakpoints, animations, dashboard styles
│
├── firebase-config.js      # 🔥 Shared Firebase configuration & society mappings
│
└── README.md               # 📖 This file
```

<br/>

---

## 🎨 Design System

### Color Palette

| Token | Color | Hex | Usage |
|-------|-------|-----|-------|
| `--primary` | 🟣 Indigo | `#6366f1` | Buttons, links, active states |
| `--secondary` | 🟡 Amber | `#f59e0b` | Accents, badges, highlights |
| `--accent` | 🩷 Pink | `#ec4899` | Gradient text, special elements |
| `--success` | 🟢 Emerald | `#10b981` | Success states, valid inputs |
| `--error` | 🔴 Red | `#ef4444` | Error states, validation errors |
| `--warning` | 🟠 Orange | `#f59e0b` | Warning messages |

### Typography
- **Display / Headings**: `Poppins` — Bold, modern, high-impact
- **Body / UI**: `Inter` — Clean, readable, excellent screen rendering

### Animations & Effects
- **Fade-in-up**: Elements slide up with opacity transition on viewport entry
- **Gradient text**: Shimmer effect on hero title using animated `background-position`
- **Button glow**: Pulsing shadow effect on primary CTAs
- **Ripple click**: Material-style ripple on button clicks
- **Card hover**: Scale + translateY transform on society cards
- **Glassmorphic nav**: Semi-transparent backdrop with blur on scroll
- **Progress bar**: Animated fill for audition form completion

<br/>

---

## 🚀 Getting Started

### Prerequisites
- A web browser (Chrome, Firefox, Safari, Edge)
- A local development server (Python, Node.js, or PHP)
- A Firebase project (already configured — see below)

### 1. Clone the Repository
```bash
git clone https://github.com/Sidhant185/Side-wing-Project.git
cd Side-wing-Project
```

### 2. Start a Local Server

Choose any of these options:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js
npx serve .

# Using PHP
php -S localhost:8000

# Using VS Code
# Install "Live Server" extension → Right-click index.html → "Open with Live Server"
```

### 3. Open in Browser

| Page | URL | Description |
|------|-----|-------------|
| 🏠 Home | `http://localhost:8000/index.html` | Main landing page |
| 📝 Register | `http://localhost:8000/register.html` | Student registration |
| 🎯 Audition | `http://localhost:8000/audition.html` | Committee Head application |
| 🔐 Login | `http://localhost:8000/login.html` | Admin authentication |
| 📊 Dashboard | `http://localhost:8000/dashboard.html` | Admin management panel |

<br/>

---

## 🔥 Firebase Setup

The application uses **Firebase v10.7.1** loaded via CDN. The Firebase project `society-cultural-club` is already configured.

### Firestore Collections

| Collection | Description | Key Fields |
|-----------|-------------|------------|
| `registrations` | All student sign-ups | `firstName`, `lastName`, `email`, `phone`, `societies[]`, `timestamp`, `status` |
| `DanceSociety` | Rhythmix members | `firstName`, `lastName`, `email`, `phone`, `registrationId`, `timestamp` |
| `MusicSociety` | Vibraag members | Same as above |
| `MediaAndEditing` | CINEVERSE members | Same as above |
| `ArtAndLiterature` | Canvasion members | Same as above |
| `FilmAndMedia` | WORDSMITHS members | Same as above |
| `Debate` | Thinkspire members | Same as above |
| `Applications` | Committee Head applications | `applicantName`, `email`, `phone`, `selectedSociety`, `experienceMessage`, `applicationDate`, `status` |

### Firestore Rules (Development)
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

> ⚠️ **Warning**: These rules allow unrestricted access and should be replaced with proper security rules before production deployment.

<br/>

---

## 📱 Responsive Design

The application is fully responsive with breakpoints optimized for:

| Device | Width | Optimizations |
|--------|-------|--------------|
| 📱 Mobile | `< 768px` | Hamburger menu, stacked layouts, touch-friendly buttons |
| 📱 Tablet | `768px - 1024px` | 2-column grids, adjusted spacing |
| 💻 Desktop | `> 1024px` | Full navigation, multi-column grids, hover effects |

Key responsive features:
- Floating navigation collapses to hamburger menu on mobile
- Society cards switch from grid to single-column stack
- Dashboard tables become horizontally scrollable
- Form layouts adjust spacing and padding
- Font sizes scale proportionally

<br/>

---

## 📊 Data Export

The admin dashboard supports exporting data in multiple formats:

| Format | Extension | Use Case |
|--------|-----------|----------|
| **CSV** | `.csv` | Spreadsheet analysis, database import |
| **Excel** | `.xlsx` | Detailed reporting, formatting |
| **PDF** | `.pdf` | Official records, printing |

### Export Customization
- **Field selection**: Choose which data fields to include (Name, Email, Phone, Societies, Date)
- **Society filtering**: Export data for specific societies or all at once
- **Application filtering**: Filter by society, status, and sort order

<br/>

---

## 🔧 Customization Guide

### Adding a New Society

1. **Add to society mapping** in `firebase-config.js`:
   ```javascript
   'NewSociety': { name: 'Society Name', element: 'new', icon: '🎪' }
   ```

2. **Add society card** in `index.html` under `.societies-grid`

3. **Add society section** in `dashboard.html` with table structure

4. **Create Firestore collection** — it auto-creates on first document write

5. **Add checkbox** in `register.html` for society selection

### Modifying the Design System

All design tokens are centralized in `style.css` under the `:root` selector:

```css
:root {
  --primary: #6366f1;
  --secondary: #f59e0b;
  --accent: #ec4899;
  /* ... modify these to change the entire color scheme */
}
```

<br/>

---

## 🚀 Deployment

### Firebase Hosting (Recommended)
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

### Other Options
| Platform | Method | Cost |
|----------|--------|------|
| **Firebase Hosting** | CLI deploy | Free tier available |
| **GitHub Pages** | Push to `gh-pages` branch | Free |
| **Netlify** | Drag & drop or Git integration | Free tier |
| **Vercel** | Git-based auto-deploy | Free tier |

<br/>

---

## 🗺️ Roadmap

- [ ] Email notifications for registration confirmations
- [ ] User profile pages with society activity tracking
- [ ] Event management system with calendar integration
- [ ] Photo gallery for each society
- [ ] Inter-society collaboration features
- [ ] Push notifications for upcoming events
- [ ] Society leaderboard and activity scoring
- [ ] Dark mode toggle

<br/>

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

<br/>

---

## 📄 License

This project is built exclusively for **VST Cultural Club** at **Vedam School of Technology**. All rights reserved.

<br/>

---

<div align="center">

**Built with ❤️ for the VST Cultural Community**

*Unleash Your Creativity. Lead Your Society. Shape the Future.*

🎬 CINEVERSE · 📝 WORDSMITHS · 💃 Rhythmix · 🎵 Vibraag · 🗣️ Thinkspire · 🎨 Canvasion

</div>
