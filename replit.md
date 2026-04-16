# HealthSync — Health Monitoring App

## Overview
HealthSync is a React + TypeScript + Vite health monitoring dashboard for patients managing chronic conditions. It features a polished mobile-first UI with full dark/light theming, Arabic/English language support, and a central API client.

## Architecture

### Stack
- **Framework**: React 18 + TypeScript (strict mode, zero `any`)
- **Build Tool**: Vite 5, port 5000, `allowedHosts: true`
- **Routing**: React Router DOM v6
- **HTTP Client**: Axios (typed responses via generics)
- **State**: React Context (`AppContext`)
- **Styling**: Inline styles with dynamic color objects from context

### Project Structure
```
frontend-demo-main/src/
├── contexts/
│   └── AppContext.tsx         # Global state: theme, language, loading
├── types/
│   └── index.ts               # All TypeScript interfaces
├── lib/
│   ├── theme.ts               # Light/dark color palettes
│   ├── translations.ts        # Central EN/AR translation records + TranslationKey type
│   └── api.ts                 # Axios client + typed endpoint functions
├── components/
│   ├── layout/AppLayout.tsx   # Sidebar nav, RTL/LTR, mobile header
│   └── ui/LoadingSpinner.tsx  # Full-screen branded spinner
├── pages/
│   ├── DashboardPage.tsx      # Dashboard with theme toggle (sun/moon)
│   ├── ProfilePage.tsx        # Profile with AR/EN language toggle
│   ├── AlertsPage.tsx
│   ├── HistoryPage.tsx
│   ├── AIAnalysisPage.tsx
│   ├── LoginPage.tsx
│   ├── SignupPage.tsx
│   ├── ForgotPasswordPage.tsx
│   └── vitals/
│       ├── VitalBPPage.tsx
│       ├── VitalHeartRatePage.tsx
│       ├── VitalOxygenPage.tsx
│       └── VitalGlucosePage.tsx
└── vite-env.d.ts              # Vite ImportMeta type declarations
```

## Features Implemented

### 1. Global Translation System
- Central translation file: `lib/translations.ts` with flat EN + AR records
- `TranslationKey` type (`keyof typeof EN`) enforces type-safe key access — typos cause compile errors
- `t(key: TranslationKey)` function exposed via `useApp()` and memoized with `useCallback`
- All 10 pages + AppLayout consume `t()` — no hardcoded English strings in JSX
- Language toggle available in **two places**:
  - **Mobile header**: compact globe-icon button (next to theme toggle)
  - **Sidebar footer**: EN / AR pill toggle (above Sign Out)
  - **Profile page**: inline EN / AR pill toggle within Settings section
- Persisted in `localStorage` (`hs_language`)
- Sets `<html dir>` (`rtl`/`ltr`) and `<html lang>` (`ar`/`en`) on every change
- Sidebar layout flips side (left ↔ right) automatically in RTL mode

### 2. Dark/Light Theme Toggle
- Sun/moon button in Dashboard header (replaced bell icon)
- Persisted in `localStorage` (`hs_theme`)
- All pages consume `colors` object from `useApp()`
- Smooth CSS transitions on background/border changes

### 3. Global Loading Spinner
- Full-screen branded spinner during app initialization (800ms)
- Renders in `App.tsx` via `useApp().loading`
- Uses HealthSync logo + animated ring

### 4. Full TypeScript Typing
- All interfaces in `types/index.ts`: `VitalCardData`, `AlertItem`, `VitalReading`, `AnalysisCard`, `UserProfile`, `HealthVital`, `APIResponse`, `Theme`, `Language`, `ColorPalette`
- Zero `any` types across entire codebase
- `tsc --noEmit` passes with zero errors

### 5. Backend API Readiness
- Axios instance in `lib/api.ts` with base URL from `VITE_API_BASE_URL` env var
- Request/response interceptors for auth tokens and error handling
- Typed endpoint functions: `fetchVitals`, `fetchProfile`, `fetchAlerts`, `fetchAIAnalysis`

## Running the App
```
cd frontend-demo-main && npm run dev
```
The Replit workflow "Start application" handles this automatically.

## Color System
Colors are passed as a `ColorPalette` object via React Context. Light/dark palettes defined in `lib/theme.ts`. Key tokens:
- `textPrimary`, `textSecondary`, `textMuted`
- `cardBg`, `pageBg`, `inputBg`
- `border`, `borderLight`, `divider`
- `navActiveBg`, `accentBlue`
