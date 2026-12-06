/**
 * All portfolio content lives here. Edit this file to change what the site says.
 * Source: content/mostafa-omara-cv.pdf (main) and content/mostafa-omara-cv-older.pdf.
 */

export type Link = { label: string; href: string };

export type Role = {
  title: string;
  company: string;
  companyUrl?: string;
  period: string;
  meta?: string;
  bullets: string[];
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  /** ~40–60 word case study: problem, role, stack, challenge + solution, result */
  summary: string;
  highlights?: string[];
  stack: string[];
  metric?: { value: string; label: string };
  links: Link[];
  image: { src: string; alt: string };
};

export type SmallProject = {
  name: string;
  context: string;
  summary: string;
  stack: string[];
  link: Link;
  image: { src: string; alt: string };
};

/**
 * The site's public URL, used for SEO and link previews (WhatsApp, LinkedIn, X need absolute image URLs).
 * Set NEXT_PUBLIC_SITE_URL to your domain; on Vercel it falls back to the project's production domain.
 */
function siteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

export const site = {
  url: siteUrl(),
  title: "Mostafa Omara | Flutter Developer (Flutter, Dart, BLoC)",
  description:
    "Flutter developer building mobile and web apps for bookings, payments, and fleets. Cut floor-plan data calls by 90%, built SAN's customer app from scratch, and shipped 3 apps to Google Play. Open to Flutter roles and relocation.",
};

export const profile = {
  name: "Mostafa Omara",
  role: "Flutter Developer",
  location: "Giza, Egypt",
  headline:
    "I build Flutter apps that handle real business logic — bookings, payments, and live updates — and ship them to the store.",
  /** Part of the headline drawn in Burnt Orange; must appear verbatim in `headline`. */
  headlineEmphasis: "bookings, payments, and live updates",
  positioning:
    "Flutter developer in Giza, Egypt, building mobile and web apps from first architecture decision to Google Play release.",
  about: [
    "I'm a Flutter developer who takes mobile and web apps from requirements to release.",
    "At Trust & Build, I architected the Yazdan workspace-booking app and its admin dashboard from scratch, and built the customer app for SAN, a five-app automotive platform.",
    "Most of my work sits where business apps get difficult: reservations, payments, smart-lock access, and real-time updates.",
    "I measure performance work, like cutting floor-plan data calls by 90% through request deduplication and caching.",
  ],
  facts: [
    "Giza, Egypt",
    "Arabic (native), English (professional)",
    "Open to relocation",
  ],
  stats: [
    { value: "3", label: "apps live on Google Play" },
    { value: "90%", label: "fewer floor-plan calls" },
    { value: "5", label: "apps in the SAN platform" },
  ],
};

/** Measured results from the CV, shown in the impact band. */
export const impact = [
  { value: 90, suffix: "%", decimals: 0, label: "fewer concurrent floor-plan repository calls", source: "Yazdan · controlled testing" },
  { value: 83.3, suffix: "%", decimals: 1, label: "fewer initially mounted feature pages", source: "SAN · project benchmark" },
  { value: 50, suffix: "%", decimals: 0, label: "fewer remote calls in a verified scenario", source: "SAN · project benchmark" },
  { value: 34, suffix: "%", decimals: 0, label: "less cart screen code after the checkout refactor", source: "SMAT · team refactor" },
];

export const contact = {
  email: "mostafaaomaraa@gmail.com",
  cvUrl: "https://drive.google.com/drive/folders/1fXbV0Sm_pKU2fxCk3jVGUMUJG7E1rXD2",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mostafa-omara-aa168021b/" },
    { label: "GitHub", href: "https://github.com/mostafaOmara15" },
    { label: "WhatsApp", href: "https://wa.me/201026848727" },
  ] satisfies Link[],
  heading: "Let's build your next app.",
  wordmark: "Mostafa Omara",
  line: "I'm open to full-time Flutter roles, remote or on-site, and to relocation.",
};

export const skills: { category: string; items: string[] }[] = [
  { category: "Languages", items: ["Dart", "JavaScript"] },
  {
    category: "Frameworks & SDKs",
    items: [
      "Flutter (Android, iOS, Web)",
      "Firebase (Auth, Firestore, FCM)",
      "Dio",
      "GoRouter",
      "SignalR",
      "Google Maps & Routes API",
      "ML Kit OCR",
      "TTLock Bluetooth SDK",
    ],
  },
  {
    category: "Architecture",
    items: [
      "Clean Architecture",
      "MVVM",
      "SOLID",
      "BLoC / Cubit",
      "Provider",
      "GetIt (DI)",
      "JWT access & refresh tokens",
      "Role-based access control",
    ],
  },
  {
    category: "Data & Payments",
    items: [
      "Hive",
      "SQLite",
      "Cloud Firestore",
      "Flutter Secure Storage",
      "SharedPreferences",
      "EdfaPay",
      "Apple Pay",
    ],
  },
  { category: "Tools", items: ["Git", "GitHub", "Google Play Console", "WebAssembly", "Draco"] },
  {
    category: "Testing / CI",
    items: [
      "Unit & widget testing",
      "CI/CD fundamentals",
      "Performance profiling",
      "Request deduplication & caching",
    ],
  },
];

export const experience: Role[] = [
  {
    title: "Flutter Developer",
    company: "Trust & Build",
    period: "Oct 2025 – Present",
    meta: "Full-time · Remote",
    bullets: [
      "Architected and built Yazdan's Flutter app and web admin dashboard from scratch with BLoC/Cubit, GetIt, and GoRouter, and published the Android app on Google Play.",
      "Cut concurrent floor-plan repository calls by 90% in controlled testing by adding request deduplication, caching, and prefetching.",
      "Built SAN's customer app from scratch with BLoC/Cubit, Maps & Routes API, and ML Kit OCR; the project's benchmarks showed 50% fewer remote calls in a verified scenario and 83.3% fewer initially mounted feature pages.",
      "Reworked SMAT's checkout for variants, add-ons, proportional coupons, taxes, and loyalty redemption, contributing to a 34% reduction in cart screen code.",
    ],
  },
  {
    title: "Military Service",
    company: "Completed",
    period: "Nov 2023 – Oct 2025",
    bullets: [],
  },
  {
    title: "Flutter Developer",
    company: "Retail Technology",
    companyUrl: "https://retail-tec.com/home",
    period: "Jan 2023 – Nov 2023",
    bullets: [
      "Built Salonat's salon and customer apps plus a responsive web admin dashboard from scratch using Flutter, MVVM, and Cubit.",
      "Designed Cloud Firestore data models with Firebase Authentication and real-time sync, so bookings, staff changes, and customer requests appear instantly.",
      "Reduced unnecessary widget rebuilds and network calls, and added offline handling.",
      "Set up GetIt dependency injection and a modular structure to make features easier to test and maintain.",
    ],
  },
];

export const projects: Project[] = [
  {
    slug: "yazdan",
    name: "Yazdan",
    tagline: "Smart workspace booking & management",
    summary:
      "Workspaces needed one system for desk and room rentals, payments, contracts, and door access. As sole Flutter developer, I built the app and admin dashboard with BLoC/Cubit, GoRouter, TTLock, and SignalR. Interactive SVG floor plans flooded the repository with parallel calls; deduplication, caching, and prefetching cut them 90%. The Android app is live on Google Play.",
    highlights: [
      "Hourly, monthly, and capacity-based reservations with overlap detection",
      "Browser-based 3D asset pipeline: texture compression, mesh simplification, Draco, Dart–JS interop",
    ],
    stack: ["Flutter", "BLoC/Cubit", "GetIt", "Dio", "GoRouter", "TTLock", "SignalR", "SVG", "WebAssembly", "Draco"],
    metric: { value: "90%", label: "fewer floor-plan repository calls" },
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.yazdan.yazdan" },
      { label: "Web admin", href: "https://admin.yazdan-sa.com/" },
    ],
    image: {
      src: "/projects/yazdan.webp",
      alt: "Phone mockup of a workspace booking app showing an interactive floor plan with available and booked desks, next to a smart-lock unlock button.",
    },
  },
  {
    slug: "san",
    name: "SAN",
    tagline: "Automotive services & fleet platform",
    summary:
      "Drivers and fleets needed one bilingual platform for service orders, multi-vehicle ordering, fleet scheduling, and wallet payments. I built the customer app from scratch and major provider- and employee-app features with BLoC/Cubit, Maps & Routes API, ML Kit OCR, and FCM. Project benchmarks showed 50% fewer remote calls and 83.3% fewer initially mounted pages. Live on both stores.",
    highlights: [
      "Five Flutter apps: customer, provider, employee, company, and admin",
      "Vehicle compatibility, inventory validation, fleet scheduling, OCR, and real-time updates",
    ],
    stack: ["Flutter", "BLoC/Cubit", "Dio", "Maps & Routes API", "ML Kit OCR", "FCM", "Hive", "Service Workers"],
    metric: { value: "50%", label: "fewer remote calls (project benchmark)" },
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.san.sanapp" },
      { label: "App Store", href: "https://apps.apple.com/us/app/san-motors/id6791506781" },
      { label: "Provider portal", href: "https://provder.sanmotorss.com" },
      { label: "Company portal", href: "https://company.sanmotorss.com" },
      { label: "Employee portal", href: "https://employees.sanmotorss.com" },
      { label: "Admin dashboard", href: "https://admin.sanmotorss.com" },
    ],
    image: {
      src: "/projects/san.webp",
      alt: "Phone mockup of an automotive services app showing a list of fleet vehicles, a service order card, and a route on a map.",
    },
  },
  {
    slug: "smat",
    name: "SMAT",
    tagline: "Commerce, ordering & loyalty",
    summary:
      "Customers needed to find merchants, customise orders, pay, and earn rewards in one app. I worked on cart, checkout, and payments with Cubit, FCM, EdfaPay, and Apple Pay. Checkout had to combine variants, add-ons, proportional coupons, taxes, and loyalty points; a joint refactor cut cart screen code by 34%. Geolocation caching and reusable markers sped up merchant discovery.",
    highlights: ["Bilingual PDF invoices", "Event-driven order updates with FCM and Cubit"],
    stack: ["Flutter", "BLoC/Cubit", "Dio", "FCM", "Maps", "EdfaPay", "Apple Pay", "Hive", "Secure Storage", "Syncfusion PDF"],
    metric: { value: "34%", label: "less cart screen code" },
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.smat.smat" },
      { label: "App Store", href: "https://apps.apple.com/us/app/smat/id6747506317" },
    ],
    image: {
      src: "/projects/smat.webp",
      alt: "Phone mockup of a shopping app checkout showing cart items with add-ons, a coupon discount, tax, and loyalty points applied.",
    },
  },
  {
    slug: "salonat",
    name: "Salonat",
    tagline: "Salon booking & management",
    summary:
      "Salons needed to manage appointments, services, staff, and customer requests without phone calls. I built the salon and customer apps and a responsive web dashboard from scratch with Flutter, MVVM, Cubit, and Firebase. Requests had to reach staff instantly, so I modelled the data in Cloud Firestore with real-time sync and Firebase Authentication.",
    stack: ["Flutter", "Dart", "MVVM", "Cubit", "Firebase Auth", "Cloud Firestore", "GetIt"],
    links: [],
    image: {
      src: "/projects/salonat.webp",
      alt: "Phone mockup of a salon booking app showing a day calendar with appointment slots and a list of stylists.",
    },
  },
];

export const earlierProjects: SmallProject[] = [
  {
    name: "Leukemia Detection",
    context: "Graduation project · Grade: Excellent",
    summary:
      "A Flutter app for patient data management, finding nearby hospitals, and booking appointments, built with Firebase and Google Maps. It links to Vezeeta for booking and shows a feed of medical articles.",
    stack: ["Flutter", "Firebase", "Google Maps"],
    link: { label: "GitHub", href: "https://github.com/mostafaOmara15/leukemia_detection_app" },
    image: {
      src: "/projects/leukemia-detection.webp",
      alt: "Phone mockup of a health app showing a patient profile card and a map with nearby hospitals.",
    },
  },
  {
    name: "JobSoque",
    context: "AMIT diploma project",
    summary:
      "A job search app with listing filters, job details, saved jobs, authentication, and profile management, built with Flutter, BLoC, and Dio.",
    stack: ["Flutter", "BLoC", "Dio"],
    link: { label: "GitHub", href: "https://github.com/mostafaOmara15/jobsque" },
    image: {
      src: "/projects/jobsoque.webp",
      alt: "Phone mockup of a job search app showing filter chips and a list of job cards with a saved-job bookmark.",
    },
  },
  {
    name: "ODC E-learning",
    context: "Orange Digital Center workshop",
    summary:
      "A course app with enrollment, progress tracking, and offline access to materials, built with Flutter, Dio, and SQLite.",
    stack: ["Flutter", "Dio", "SQLite"],
    link: { label: "GitHub", href: "https://github.com/mostafaOmara15/e_learning-app--odc-" },
    image: {
      src: "/projects/odc-elearning.webp",
      alt: "Phone mockup of an e-learning app showing course cards with progress bars and an offline download icon.",
    },
  },
];

export const education = {
  degree: {
    title: "B.Sc. Computer and Information Sciences",
    school: "Ain Shams University",
    period: "2019 – 2023",
    detail: "Grade: Very Good · Graduation project: Excellent",
  },
  training: [
    { title: "Flutter & Mobile Development Diploma", org: "AMIT", period: "Jul – Dec 2022", href: "https://amit-learning.com/" },
    {
      title: "Flutter Development Workshop",
      org: "Orange Digital Center Egypt",
      period: "Oct 2022",
      href: "https://www.orangedigitalcenters.com/country/EG/home",
    },
  ],
  courses: [
    { title: "Mastering Flutter: Responsive & Adaptive UI Design", date: "Jun 2023" },
    { title: "Flutter Advanced Course: BLoC and MVVM Pattern", date: "Sep 2024" },
    { title: "Flutter BLoC — From Zero to Hero", date: "Oct 2024" },
    { title: "Flutter Clean Architecture", date: "Apr 2025" },
    { title: "Flutter App Creation: Google Maps Integration Guide", date: "Aug 2025" },
    { title: "Flutter Payment Integration: Stripe, PayPal & More", date: "Oct 2025" },
  ],
  languages: ["Arabic — Native", "English — Professional working proficiency"],
};

export const nav = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#playground", label: "Playground" },
  { href: "#contact", label: "Contact" },
];
