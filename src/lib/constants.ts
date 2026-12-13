import type { TechLogoId } from "@/components/TechLogo";

export interface SkillItem {
  name: string;
  logo: TechLogoId;
  category: "Web" | "Mobile" | "Desktop & Systems" | "Scripting";
  level: number;
  tagline: string;
  accent: string;
  status?: "Learning";
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  features: string[];
  image: string;
  imageFit?: "cover" | "contain";
  imagePosition?: "top" | "center";
  imageBg?: string;
  techStack: string[];
  liveUrl?: string;
  featured?: boolean;
  year: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: "Work" | "Education" | "Organization" | "Project";
  location: string;
  description: string;
  highlights: string[];
}

const PORTFOLIO_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://akaru-portfolio.vercel.app");

const PORTFOLIO_DOMAIN = PORTFOLIO_URL.replace(/^https?:\/\//, "").replace(/\/$/, "");

export const SITE_CONFIG = {
  name: "Muhammad Aqil Hasan Al Ghifari",
  shortName: "Aqil Al Ghifari",
  brandMark: "AQ",
  brandDomain: "AKARU.DEV",
  role: "Full Stack Programmer",
  roles: [
    "Full Stack Programmer",
    "Web, Desktop & Mobile Dev",
    "Staff IT & System Admin",
    "Low-Level & Scripting Engineer",
  ],
  location: "Kab. Cianjur, Jawa Barat",
  country: "Indonesia",
  website: PORTFOLIO_DOMAIN,
  websiteUrl: PORTFOLIO_URL,
  email: "muhammadaqilhasanalghifari15@gmail.com",
  whatsappNumber: "6285624039566",
  whatsappMessage:
    "Halo Muhammad Aqil Hasan Al Ghifari, saya tertarik setelah melihat portofolio Anda dan ingin berdiskusi lebih lanjut.",
  headline: "Hi, I'm Muhammad Aqil Hasan Al Ghifari.",
  subheadline:
    "Full Stack Programmer crafting Web, Desktop, Mobile & IT Systems with precision and creativity.",
  heroDescription:
    "Informatics Engineering student (Semester 7) at Universitas Putra Indonesia (UNPI) & Software Developer experienced in building Point of Sales & Tax systems, official government web portals, Flutter/Android Native apps, C & Java desktop software, and Python/Lua scripting.",
  idNumber: "UNPI-237200006",
  badgeTag: "FULL STACK DEV",
  shortBio:
    "Final-year S1 Informatics Engineering student at UNPI Cianjur & Full Stack Programmer across Web, Desktop, Mobile, and IT System Administration.",
  cvUrl: "/cv-muhammad-aqil-hasan-al-ghifari.pdf",
  profileImage: "/images/avatar.jpg",
  socials: {
    github: "https://github.com/muhaqilhasan",
    instagram: "https://www.instagram.com/aaqill_h/",
    email: "mailto:muhammadaqilhasanalghifari15@gmail.com",
  },
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Playlist", href: "#playlist" },
  { label: "Contact", href: "#contact" },
] as const;

export const ABOUT_STATS = [
  { value: "Sem 7", label: "S1 Informatics (UNPI)" },
  { value: "4+", label: "Real-World Systems" },
  { value: "19+", label: "Core Technologies" },
  { value: "Multi", label: "Web · Mobile · Desktop" },
] as const;

export const ABOUT_PILLARS = [
  {
    title: "Web & Enterprise Systems",
    description:
      "Architecting Point of Sales (POS), Tax, Decision Support (SPK), and government CMS portals with Laravel, PHP, Next.js, and MySQL.",
  },
  {
    title: "Mobile & Desktop Apps",
    description:
      "Building Flutter & Android Native (Kotlin) mobile apps alongside desktop software in Java Swing and C.",
  },
  {
    title: "IT Support & Low-Level",
    description:
      "Hands-on in hardware/network troubleshooting (LAN, cPanel, OS), plus Python/Lua scripting, memory hooks, and custom game mods.",
  },
] as const;

export const SKILLS: SkillItem[] = [
  // Web Stack
  {
    name: "HTML",
    logo: "html",
    category: "Web",
    level: 96,
    tagline: "Semantic HTML5 & accessible web structure",
    accent: "#E34F26",
  },
  {
    name: "CSS",
    logo: "css",
    category: "Web",
    level: 94,
    tagline: "CSS3, responsive layouts & Bootstrap",
    accent: "#33A9DC",
  },
  {
    name: "JavaScript",
    logo: "javascript",
    category: "Web",
    level: 92,
    tagline: "Interactive frontend & RESTful API integration",
    accent: "#F7DF1E",
  },
  {
    name: "TypeScript",
    logo: "typescript",
    category: "Web",
    level: 89,
    tagline: "Type-safe full-stack architecture",
    accent: "#3178C6",
  },
  {
    name: "React.js",
    logo: "react",
    category: "Web",
    level: 90,
    tagline: "Modern UI components & 3D R3F scenes",
    accent: "#61DAFB",
  },
  {
    name: "Next.js",
    logo: "nextjs",
    category: "Web",
    level: 89,
    tagline: "App Router, SSR & fast web apps",
    accent: "#E2E8F0",
  },
  {
    name: "Tailwind CSS",
    logo: "tailwind",
    category: "Web",
    level: 94,
    tagline: "Utility-first design systems & sleek UI",
    accent: "#38BDF8",
  },
  {
    name: "Node.js",
    logo: "nodejs",
    category: "Web",
    level: 85,
    tagline: "Backend services, APIs & developer tooling",
    accent: "#539E43",
  },
  {
    name: "Laravel",
    logo: "laravel",
    category: "Web",
    level: 91,
    tagline: "POS, Tax, SPK & CMS web applications",
    accent: "#FF2D20",
  },
  {
    name: "PHP",
    logo: "php",
    category: "Web",
    level: 90,
    tagline: "Server-side web systems & cPanel deployment",
    accent: "#777BB4",
  },
  {
    name: "MySQL",
    logo: "mysql",
    category: "Web",
    level: 90,
    tagline: "MySQL / MariaDB, ERD design & SQL queries",
    accent: "#00758F",
  },
  {
    name: "Git",
    logo: "git",
    category: "Web",
    level: 91,
    tagline: "Git, GitHub workflows & version control",
    accent: "#F05032",
  },

  // Mobile Stack
  {
    name: "Flutter",
    logo: "flutter",
    category: "Mobile",
    level: 86,
    tagline: "Cross-platform Android & iOS applications",
    accent: "#54C5F8",
  },
  {
    name: "Android Native",
    logo: "android",
    category: "Mobile",
    level: 88,
    tagline: "Native Android development with Kotlin & Java",
    accent: "#3DDC84",
  },

  // Desktop & Systems Stack
  {
    name: "C",
    logo: "c",
    category: "Desktop & Systems",
    level: 86,
    tagline: "Desktop tools, memory hooks & game cheats",
    accent: "#00599C",
  },
  {
    name: "Java",
    logo: "java",
    category: "Desktop & Systems",
    level: 90,
    tagline: "Java Swing desktop apps & OOP architecture",
    accent: "#F89820",
  },
  {
    name: "Rust",
    logo: "rust",
    category: "Desktop & Systems",
    level: 48,
    tagline: "Systems programming & memory safety",
    accent: "#DEA584",
    status: "Learning",
  },

  // Scripting & Automation Stack
  {
    name: "Python",
    logo: "python",
    category: "Scripting",
    level: 88,
    tagline: "Automation, tooling, bots & data scripting",
    accent: "#3776AB",
  },
  {
    name: "Lua",
    logo: "lua",
    category: "Scripting",
    level: 87,
    tagline: "Game scripting, mods & custom cheats",
    accent: "#60A5FA",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "desa-cibadak-portal",
    title: "Portal Resmi Pemerintah Desa Cibadak",
    category: "Government Web Portal & CMS",
    description:
      "Official public service and village transparency web portal (desacibadakcibeber.com) featuring a custom CMS for village profiles, news, citizen aspiration & complaint services, population statistics, and production cPanel hosting deployment.",
    features: [
      "Public aspiration & online complaint submission portal (Layanan Pengaduan)",
      "Custom CMS for village profile, organizational structure, news, and announcements",
      "Real-time village demographics & APBDes transparency widgets",
      "Full cPanel production deployment with technical training for village staff",
    ],
    image: "/images/proj-desa-cibadak.png",
    imageFit: "cover",
    imagePosition: "top",
    techStack: ["PHP", "Laravel", "MySQL", "Tailwind CSS", "cPanel"],
    liveUrl: "https://desacibadakcibeber.com",
    featured: true,
    year: "2026",
  },
  {
    id: "sng-autobody-system",
    title: "Shine N Glow — Autobody System",
    category: "Desktop POS & Workshop Software",
    description:
      "Enterprise 64-bit desktop POS & workshop management application for body repair and car painting — featuring fast panel estimation & SPK printing, paint stock inventory, cloud PostgreSQL (Neon) with offline sync, and a custom native Windows installer.",
    features: [
      "Body repair & painting panel cost estimator with automatic SPK & PDF invoice export",
      "Real-time POS cashier, customer/vehicle history, and paint & spare-part inventory",
      "Offline-first transaction queue with automatic Cloud PostgreSQL (Neon) sync",
      "Custom standalone 64-bit Windows installer bundled with Java runtime",
    ],
    image: "/images/proj-sng-kasir-real.png",
    imageFit: "cover",
    techStack: ["Java Swing", "PostgreSQL", "Offline Sync", "C Native Installer", "PDF Invoice"],
    featured: true,
    year: "2026",
  },
  {
    id: "shinenglow-tax-system",
    title: "Shine'N Glow Tax Management System",
    category: "Desktop Tax & Rule Engine",
    description:
      "Offline-first desktop transaction and internal tax calculation software powered by Java Swing, SQLite, PBKDF2 RBAC authentication, and a configurable IF-THEN Rule-Based Tax Engine with automated OpenPDF & Apache POI Excel reporting.",
    features: [
      "Configurable IF-THEN Rule-Based Tax Engine (PPh Final, PPh 23, PPN 11%/12%, PBJT)",
      "RBAC security with PBKDF2WithHmacSHA256 password hashing & complete audit trail",
      "6-KPI executive dashboard with monthly revenue & tax distribution charts",
      "One-click Daily, Monthly & Yearly reports exported to PDF (OpenPDF) and Excel (.xlsx)",
    ],
    image: "/images/proj-tax-system-real.png",
    imageFit: "cover",
    techStack: ["Java Swing", "SQLite", "Rule-Based Engine", "OpenPDF", "Apache POI"],
    featured: true,
    year: "2026",
  },
  {
    id: "merah-putih-sdn-bojong-kasih",
    title: "MERAH PUTIH — SDN Bojong Kasih",
    category: "Flutter School Management App",
    description:
      "Integrated school & teacher administration system built with Flutter, Riverpod, Supabase, and Drift SQLite — featuring full online-offline capability, automatic background sync (WorkManager), and instant PDF & Excel report generation.",
    features: [
      "Unified teacher administration: student attendance, gradebook, and class journals",
      "True offline-first Drift SQLite storage with automatic Supabase background sync",
      "State management with Riverpod & structured navigation via GoRouter",
      "Built-in PDF printing & Excel spreadsheet export for school reporting",
    ],
    image: "/images/proj-merah-putih-ui.jpg",
    imageFit: "cover",
    techStack: ["Flutter", "Supabase", "Riverpod", "Drift SQLite", "PDF & Excel"],
    year: "2026",
  },
  {
    id: "dna-audio",
    title: "DNA Audio",
    category: "Android Native Music Player",
    description:
      "Modern, lightweight Android music player built with Kotlin, Jetpack Compose (Material 3), Media3 ExoPlayer, Room Database, and native yt-dlp integration — engineered for smooth AMOLED UI and offline playback even on 3–4 GB RAM devices.",
    features: [
      "Dynamic album-art palette UI in Material 3 AMOLED Dark Mode with persistent Mini Player",
      "Production Media3 ExoPlayer with background service, sleep timer, gapless & crossfade",
      "Native Android yt-dlp + FFmpeg integration with honest bitrate selection (no upscaling)",
      "WorkManager download manager with Pause/Resume & true offline playback",
    ],
    image: "/images/proj-auralis-music.png",
    imageFit: "contain",
    imageBg: "bg-gradient-to-br from-[#07140f] via-[#090d16] to-[#0b1324]",
    techStack: ["Kotlin", "Jetpack Compose", "Media3 ExoPlayer", "Room DB", "yt-dlp"],
    year: "2026",
  },
  {
    id: "whatsapp-personal-sticker-bot",
    title: "WhatsApp Personal Sticker Bot",
    category: "Local Node.js Automation Bot",
    description:
      "Privacy-first local PC WhatsApp bot built with Node.js, whatsapp-web.js, Sharp, and FFmpeg that automatically converts images into crisp 512×512 WebP stickers via /MakeSticker with OWNER_ONLY access control and auto-cleanup.",
    features: [
      "Instant /MakeSticker image-to-WebP (512×512) conversion preserving aspect ratio & alpha",
      "Strict privacy guardrails: OWNER_ONLY mode, allowed user whitelist, zero chat logging",
      "LocalAuth session persistence & automatic temporary file cleanup after sending",
      "Lightweight one-click Windows launcher (start.bat) with /BotStatus monitoring",
    ],
    image: "/images/proj-wa-bot.jpg",
    imageFit: "cover",
    techStack: ["Node.js", "whatsapp-web.js", "Sharp", "FFmpeg", "Puppeteer"],
    year: "2025",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-shinenglow",
    role: "Full Stack Developer — Internship (Kerja Praktik)",
    organization: "Shine'N Glow",
    period: "15 Sep 2026 — 5 Dec 2026",
    type: "Work",
    location: "Serang, Banten",
    description:
      "Designed system architecture, relational database schema, and developed a real-time Point of Sales (POS) and Tax Management System for daily workshop operations.",
    highlights: [
      "Automated sales transaction logging, tax calculation, financial reporting, and real-time stock control",
      "Collaborated directly with the Workshop Manager on system requirements, debugging, and data validation",
      "Ensured production stability, security, and conducted hands-on onboarding for operational staff",
    ],
  },
  {
    id: "exp-cibadak",
    role: "Full Stack Web Developer & IT Team (KKN)",
    organization: "Pemerintah Desa Cibadak, Kec. Cibeber",
    period: "2026",
    type: "Work",
    location: "Kab. Cianjur, Jawa Barat",
    description:
      "Built, configured hosting/server infrastructure, and launched the official government website of Desa Cibadak (desacibadakcibeber.com) for public services and administration transparency.",
    highlights: [
      "Designed a user-friendly CMS integrating village profiles, news, and public service data",
      "Configured domain, server hosting (cPanel), and database deployment for reliable public access",
      "Delivered technical IT Support & Training to village staff for ongoing website maintenance",
    ],
  },
  {
    id: "exp-github",
    role: "Software Programmer (Web, Desktop & Mobile)",
    organization: "Independent & Academic Projects (GitHub)",
    period: "2024 — 2026",
    type: "Project",
    location: "github.com/muhaqilhasan",
    description:
      "Developed multi-platform software solutions covering web information systems, desktop applications, mobile apps, and low-level scripting.",
    highlights: [
      "Built Decision Support Systems (SPK) in PHP/Laravel, Desktop apps in Java Swing & C, and Android Native apps in Kotlin",
      "Applied clean code structure, Git version control, and SQL database integration for operational workloads",
    ],
  },
  {
    id: "exp-sema",
    role: "Active Member — Kominfo Division",
    organization: "Senat Mahasiswa (SEMA) Fakultas Teknik — UNPI",
    period: "Semester 2 — Semester 5",
    type: "Organization",
    location: "Universitas Putra Indonesia, Cianjur",
    description:
      "Managed digital publication systems and information channels for the Faculty of Engineering student senate.",
    highlights: [
      "Documented academic events and managed digital media publications across faculty channels",
      "Collaborated across divisions to execute technology and student organization programs",
    ],
  },
  {
    id: "exp-unpi",
    role: "S1 Teknik Informatika (Semester 7)",
    organization: "Universitas Putra Indonesia (UNPI)",
    period: "2023 — Present",
    type: "Education",
    location: "Cianjur, Jawa Barat",
    description:
      "Bachelor's degree in Informatics Engineering (NIM: 237200006) focusing on Software Engineering, Web/Mobile Programming, Relational Databases, and Information Systems.",
    highlights: [
      "Focus areas: Rekayasa Perangkat Lunak, Pemrograman Web/Mobile, Basis Data (ERD/SQL), & Sistem Informasi",
    ],
  },
  {
    id: "exp-kadupandak",
    role: "IT Administration & Public Service Intern (PKL)",
    organization: "Kantor Kecamatan Kadupandak",
    period: "2022 (SMK)",
    type: "Work",
    location: "Kab. Cianjur, Jawa Barat",
    description:
      "Supported population data entry, digital document archiving, and technical troubleshooting of office computers and public administration workflows.",
    highlights: [
      "Managed population data input and digital archiving in compliance with public service SOPs",
      "Provided daily computer and software support for administrative staff",
    ],
  },
  {
    id: "exp-smk",
    role: "Vocational High School (SMK)",
    organization: "SMK Bina Putra Nugraha Kadupandak",
    period: "Graduated 2023",
    type: "Education",
    location: "Kab. Cianjur, Jawa Barat",
    description:
      "Completed vocational high school education with practical field experience in office IT systems and administration.",
    highlights: [
      "Built foundational technical discipline in IT support, office systems, and software fundamentals",
    ],
  },
];
