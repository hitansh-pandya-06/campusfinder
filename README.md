# 🎓 CampusFind — Campus Lost & Found Mobile App

A modern, production-ready **Campus Lost & Found mobile application** designed for college students to report, discover, and resolve lost or found items across campus facilities.

Built with **React Native / TypeScript / Vite**, **Zustand** state management, and **AsyncStorage** local persistence.

---

## 🌟 Key Features

### 1. 🔍 Home & Item Discovery
- **Keyword Search**: Instant search matching item names, descriptions, locations, and categories.
- **Category Filter Chips**: Filter across **Electronics**, **Documents**, **Accessories**, **Books**, and **Other** with live count badges.
- **Status Filter**: Real-time segmented control between **All**, **Lost** (🔴), **Found** (🔵), and **Claimed** (🟢) items.
- **Combined Filtering & Sorting**: Multi-condition filters combined with sorting (Newest first, Oldest first, Most viewed).
- **Pull-to-Refresh & Empty States**: Clean feedback with one-tap filter reset.

### 2. 📝 Report Lost / Found Item (Form with Validation)
- **Status Toggle**: One-tap toggle between *"I Lost Something"* and *"I Found Something"*.
- **Comprehensive Fields**: Item Name, Category, Description, Campus Location, Date, Photo, and Contact details.
- **Campus Quick-Location Pills**: 1-tap select for *Central Library, Main Canteen, CS Lab 3, Sports Complex, Main Gate, Auditorium, etc.*
- **Photo Upload & Camera Simulation**: Support for device photo uploads, camera, plus instant curated campus samples (AirPods, Student ID, Calculator, Hydro Flask, etc.).
- **Live Form Validation**: Real-time error messages preventing invalid or incomplete reports.
- **Immediate Feed Synchronization**: Newly filed reports instantly persist to local storage and appear at the top of the feed with celebratory feedback.

### 3. 📱 Item Details & Resolution Actions
- **High-Resolution Image View**: Image hero with status badges, category tags, and time-ago indicators.
- **Contact Action Sheet**:
  - 📞 **Direct Phone Call**: Triggers native `tel:` dialer.
  - 💬 **WhatsApp Chat**: Opens instant WhatsApp chat (`wa.me`) with pre-filled item inquiry text.
  - ✉️ **Campus Email**: Opens pre-drafted email (`mailto:`) with location and subject metadata.
- **Mark as Claimed & Resolved**:
  - Modal prompt to record a resolution note (e.g., *"Verified student ID at Library desk"*).
  - Globally updates status to **CLAIMED** across all feeds, My Reports, and Profile analytics immediately.
- **Bookmark / Save Item**: Quick toggle to track important items.

### 4. 📂 My Reports & Saved Activity
- **My Reports Tab**: View, track, mark as claimed, or delete items you have reported.
- **Saved Items Tab**: Quick access to all bookmarked lost/found posts.

### 5. 📊 Student Profile & Live Recovery Analytics
- **Digital Campus Student ID**: Formatted ID card with student photo, department, and roll number.
- **Computed Real-Time Analytics**:
  - 📈 Total Active Reports
  - 🔴 Active Lost Items
  - 🔵 Active Found Items
  - 🟢 Claimed & Resolved Items
  - 🏆 **Campus Recovery Rate %**
- **Profile Editor**: Edit student name, ID number, department, and contact info with local persistence.
- **Appearance Settings**: Dark Mode (OLED Slate) 🌙 / Light Mode ☀️ toggle.
- **Data Reset**: Reset to preloaded campus seed data with 1 click.

---

## 🏗️ System Architecture & Tech Stack

```
campus-find/
├── src/
│   ├── types/
│   │   └── item.ts                  # TypeScript interfaces (LostFoundItem, UserProfile, Category)
│   ├── store/
│   │   ├── useItemStore.ts          # Central Zustand state management (Items, Filter, Actions)
│   │   └── useThemeStore.ts         # Theme store with persistence
│   ├── services/
│   │   ├── storage.ts               # Local persistence layer (AsyncStorage / localStorage)
│   │   └── seedData.ts              # Preloaded realistic campus sample reports
│   ├── constants/
│   │   ├── categories.ts            # Category metadata, colors, and icons
│   │   ├── locations.ts             # Campus buildings & quick location tags
│   │   └── theme.ts                 # Theme design tokens
│   ├── components/
│   │   ├── common/
│   │   │   ├── Header.tsx           # App header with logo, theme toggle & profile avatar
│   │   │   ├── SearchBar.tsx        # Keyword search & sorting toggle
│   │   │   ├── CategoryPills.tsx    # Filter chips with live count badges
│   │   │   ├── StatusFilter.tsx     # Segmented status selector
│   │   │   ├── ItemCard.tsx         # Item card with badges, bookmark & time-ago
│   │   │   ├── EmptyState.tsx       # Illustrated empty states with reset actions
│   │   │   ├── ImagePickerModal.tsx # Camera / gallery / sample photo selector
│   │   │   └── Toast.tsx            # In-app floating action toast alerts
│   │   ├── navigation/
│   │   │   └── BottomNavBar.tsx     # Bottom navigation (Home, Report +, My Reports, Profile)
│   │   └── details/
│   │       ├── ContactModal.tsx     # Contact action sheet (Call, WhatsApp, Email)
│   │       └── ClaimModal.tsx       # Claim confirmation & resolution dialog
│   ├── screens/
│   │   ├── HomeScreen.tsx           # Real-time campus feed with search & filters
│   │   ├── ReportScreen.tsx         # Form with validation, image upload & location tags
│   │   ├── ItemDetailScreen.tsx     # Full view, contact modal & mark claimed
│   │   ├── MyReportsScreen.tsx      # User reported items & saved bookmarks
│   │   └── ProfileScreen.tsx        # Dynamic recovery statistics & ID card
│   ├── App.tsx                      # App root with mobile device frame & responsive toggle
│   ├── main.tsx                     # React DOM entry point
│   └── index.css                    # Design system tokens (Dark / Light mode)
```

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Local Development Server
```bash
npm run dev
```
Open **`http://localhost:5174`** in your browser to test the interactive mobile app!

---

## 🎯 Technical Decisions (Interview Cheat Sheet)

1. **Why Zustand for State Management?**
   - Lightweight, zero boilerplate, and eliminates unnecessary re-renders.
   - Provides seamless synchronization across Home, Item Details, My Reports, and Profile analytics without requiring app restarts or complex reducer setups.

2. **Why AsyncStorage / Local Persistence Layer?**
   - Clean offline-first architecture where all data mutations (reporting, claiming, bookmarking, profile editing) are stored locally in JSON format.
   - Decoupled `storageService` allows switching from AsyncStorage/localStorage to SQLite or Firebase with zero UI refactoring.

3. **Why TypeScript?**
   - Strict typing prevents runtime exceptions, enforces valid categories and status strings (`'lost' | 'found' | 'claimed'`), and guarantees consistent data structures across the app.
