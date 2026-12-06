# Portfolio copy — for review

Sources: `content/mostafa-omara-cv.pdf` (newer, main source) and `content/mostafa-omara-cv-older.pdf` (older; used only where marked **[older CV]**).
Items marked **⚑** need your confirmation.

---

## 1. Input checklist

| Input | Status |
|---|---|
| CV (newer, Oct 2025+) | ✅ Read: summary, 2 employers, 4 work projects, skills, education, 2 trainings, languages |
| CV (older) | ✅ Read: adds 6 Udemy courses, Leukemia app details, WhatsApp link, employer websites |
| GitHub | ✅ github.com/mostafaOmara15 (+ 3 project repos) |
| LinkedIn | ✅ linkedin.com/in/mostafa-omara-aa168021b |
| App store / live links | ✅ Yazdan (Play, admin), SAN (Play, App Store, 4 portals), SMAT (Play, App Store) |
| Email / WhatsApp | ✅ in CV |
| CV download | ✅ Google Drive folder (1 PDF, 303 KB) |
| Palette | ✅ 6 colours, already set as Tailwind tokens |
| Headshot / photo | — none (not needed; the hero uses the 3D scene) |
| Site domain | ⚑ missing — needed for Open Graph `metadataBase` and canonical URL |

**Palette → roles** (contrast checked on Warm White `#FDFBF7`):

| Colour | Hex | Role | Text contrast |
|---|---|---|---|
| Warm White | #FDFBF7 | page and card background | — |
| Charcoal | #181818 | primary text, buttons, dark sections | 17.2 : 1 ✅ |
| Burnt Orange | #C2410C | highlights, links, focus ring | 5.0 : 1 ✅ AA |
| Sand | #D6C9B8 | decorative fills, 3D scene, text on Charcoal only | 1.6 : 1 ✗ (never used as text on light) |
| Stone Gray | #78716C | secondary text | 4.6 : 1 ✅ AA |
| Beige Gray | #E7E2D9 | borders, subtle fills | — |

---

## 2. Hero

- **Value statement:** I build Flutter apps that handle real business logic — bookings, payments, and live updates — and ship them to the store.
- **Positioning line:** Flutter developer in Giza, Egypt, building mobile and web apps from first architecture decision to Google Play release.
- **CTAs:** View projects · Download CV

## 3. About

I'm a Flutter developer who takes mobile and web apps from requirements to release. At Trust & Build, I architected the Yazdan workspace-booking app and its admin dashboard from scratch, and built the customer app for SAN, a five-app automotive platform. Most of my work sits where business apps get difficult: reservations, payments, smart-lock access, and real-time updates. I measure performance work, like cutting floor-plan data calls by 90% through request deduplication and caching.

Below the paragraph: *Giza, Egypt · Arabic (native), English (professional) · Open to relocation*

## 4. Skills

| Category | Skills |
|---|---|
| Languages | Dart, JavaScript |
| Frameworks & SDKs | Flutter (Android, iOS, Web), Firebase (Auth, Firestore, FCM), Dio, GoRouter, SignalR, Google Maps & Routes API, ML Kit OCR, TTLock Bluetooth SDK |
| Architecture | Clean Architecture, MVVM, SOLID, BLoC / Cubit, Provider, GetIt (DI), JWT access & refresh tokens, role-based access control |
| Data & Payments | Hive, SQLite, Cloud Firestore, Flutter Secure Storage, SharedPreferences, EdfaPay, Apple Pay |
| Tools | Git, GitHub, Google Play Console, WebAssembly, Draco |
| Testing / CI | Unit & widget testing **[older CV]**, CI/CD fundamentals, performance profiling, request deduplication & caching |

Dropped as filler: "OOP", "Design Patterns", "Debugging", "Asynchronous Programming", "JSON", "REST APIs" (shown through Dio), soft skills.
⚑ JavaScript: listed only in Yazdan's tech stack. Keep it?

## 5. Experience (timeline)

### Flutter Developer — Trust & Build · Oct 2025 – Present · Full-time, remote
- Architected and built Yazdan's Flutter app and web admin dashboard from scratch with BLoC/Cubit, GetIt, and GoRouter, and published the Android app on Google Play.
- Cut concurrent floor-plan repository calls by 90% in controlled testing by adding request deduplication, caching, and prefetching.
- Built SAN's customer app from scratch with BLoC/Cubit, Maps & Routes API, and ML Kit OCR; the project's benchmarks showed 50% fewer remote calls in a verified scenario and 83.3% fewer initially mounted feature pages. ⚑
- Reworked SMAT's checkout for variants, add-ons, proportional coupons, taxes, and loyalty redemption, contributing to a 34% reduction in cart screen code.

### Military Service · Nov 2023 – Oct 2025 · Completed ⚑
(one line, no bullets — explains the gap between roles)

### Flutter Developer — Retail Technology · Jan 2023 – Nov 2023
- Built Salonat's salon and customer apps plus a responsive web admin dashboard from scratch using Flutter, MVVM, and Cubit.
- Designed Cloud Firestore data models with Firebase Authentication and real-time sync, so bookings, staff changes, and customer requests appear instantly. ⚑ (no metric)
- Reduced unnecessary widget rebuilds and network calls, and added offline handling. **[older CV]** ⚑ (no metric)
- Set up GetIt dependency injection and a modular structure to make features easier to test and maintain. **[older CV]**

## 6. Projects (case-study cards)

### Featured

**Yazdan — Smart workspace booking & management** · Google Play · Web admin
Workspaces needed one system for desk and room rentals, payments, contracts, and door access. As sole Flutter developer, I built the app and admin dashboard with BLoC/Cubit, GoRouter, TTLock, and SignalR. Interactive SVG floor plans flooded the repository with parallel calls; deduplication, caching, and prefetching cut them 90%. The Android app is live on Google Play.
*Also:* hourly, monthly, and capacity-based reservations with overlap detection; a browser-based 3D asset pipeline (texture compression, mesh simplification, Draco, Dart–JS interop).

**SAN — Automotive services & fleet platform** · Google Play · App Store · Provider, Company, Employee & Admin portals
Drivers and fleets needed one bilingual platform for service orders, multi-vehicle ordering, fleet scheduling, and wallet payments. I built the customer app from scratch and major provider- and employee-app features with BLoC/Cubit, Maps & Routes API, ML Kit OCR, and FCM. Project benchmarks showed 50% fewer remote calls and 83.3% fewer initially mounted pages. Live on both stores.
⚑ What was the key technical challenge you personally solved here? The CV lists areas (vehicle compatibility, inventory validation, OCR) but not a specific problem/solution.

**SMAT — Commerce, ordering & loyalty** · Google Play · App Store
Customers needed to find merchants, customise orders, pay, and earn rewards in one app. I worked on cart, checkout, and payments with Cubit, FCM, EdfaPay, and Apple Pay. Checkout had to combine variants, add-ons, proportional coupons, taxes, and loyalty points; a joint refactor cut cart screen code by 34%. Geolocation caching and reusable markers sped up merchant discovery. Live on both stores.

**Salonat — Salon booking & management** · no public link
Salons needed to manage appointments, services, staff, and customer requests without phone calls. I built the salon and customer apps and a responsive web dashboard from scratch with Flutter, MVVM, Cubit, and Firebase. Requests had to reach staff instantly, so I modelled the data in Cloud Firestore with real-time sync and Firebase Authentication. ⚑ Result/usage not stated.

### Earlier projects (smaller cards)

**Leukemia Detection — Graduation project (Excellent)** · GitHub
A Flutter app for patient data management, finding nearby hospitals, and booking appointments, built with Firebase and Google Maps. It links to Vezeeta for booking and shows a feed of medical articles **[older CV]**.

**JobSoque — Job search app (AMIT diploma)** · GitHub
A job search app with listing filters, job details, saved jobs, authentication, and profile management, built with Flutter, BLoC, and Dio.

**ODC E-learning app (Orange Digital Center)** · GitHub
A course app with enrollment, progress tracking, and offline access to materials, built with Flutter, Dio, and SQLite.

## 7. Education & training

- **B.Sc. Computer and Information Sciences** — Ain Shams University · 2019–2023 · Grade: Very Good · Graduation project: Excellent
- **Flutter & Mobile Development Diploma** — AMIT · Jul–Dec 2022
- **Flutter Development Workshop** — Orange Digital Center Egypt · Oct 2022
- **Udemy courses [older CV]** ⚑ — Responsive & Adaptive UI (Jun 2023) · BLoC and MVVM (Sep 2024) · Flutter BLoC Zero to Hero (Oct 2024) · Clean Architecture (Apr 2025) · Google Maps Integration (Aug 2025) · Payment Integration (Oct 2025)

## 8. Contact

**Heading:** Let's build your next app.
**Line:** I'm open to full-time Flutter roles, remote or on-site, and to relocation.
Links: Email · LinkedIn · GitHub · WhatsApp ⚑ · Download CV (Google Drive)

---

## ⚑ Items to confirm

1. **Site domain** for SEO / Open Graph (e.g. `mostafaomara.dev`). Without it I'll use a placeholder you can change in one place.
2. **Phone / WhatsApp** — show on the site, or email + LinkedIn only?
3. **CV download** — link to the Google Drive folder, or serve the PDF from the site (`/public`)? Drive keeps it updatable without a redeploy.
4. **SAN metrics** — the CV calls them "project-level benchmarks". OK to show them under your name as written ("the project's benchmarks showed…")?
5. **SAN challenge** — what specific technical problem did you solve? (Otherwise I'll keep the card as written above.)
6. **Salonat** — any result (users, salons, store link)? Otherwise it stays qualitative.
7. **Military service** — show in the timeline (to explain the 2023–2025 gap) or omit?
8. **Older-CV claims** — keep unit/widget testing, widget-rebuild reductions, offline handling, and the Udemy courses? They're not in the newer CV.
9. **SAN provider portal** — the CV links to `provder.sanmotorss.com` (spelled "provder"). Is that the correct URL?
10. **JavaScript** under Languages — keep or drop?

Unused CV data: phone number (pending #2), Firebase Analytics **[older CV]**, "collaborates with backend, UI/UX, QA, and PM teams" (folded into About tone, not stated as a bullet).
