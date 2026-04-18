import type { Route } from "next";

import type { Permission } from "@/lib/auth/authorization";

export const siteConfig = {
  name: "Next.js Enterprise Boilerplate",
  shortName: "NX Enterprise",
  description:
    "Production-ready Next.js starter with authentication, data layer patterns, and scalable UI architecture.",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  ogImage: "/og-image.png",
  keywords: [
    "Next.js",
    "boilerplate",
    "enterprise",
    "Auth.js",
    "Drizzle ORM",
    "TypeScript",
    "Tailwind CSS",
  ],
  links: {
    docs: "https://nextjs.org/docs",
    repository: "https://github.com",
  },
} as const;

export const landingPrimaryCtas = [
  { href: "/dashboard", label: "Open Dashboard" },
  { href: "/register", label: "Create Account" },
] as const satisfies ReadonlyArray<{ href: Route; label: string }>;

export const landingSecondaryCtas = [
  { href: "/login", label: "Sign In" },
] as const satisfies ReadonlyArray<{ href: Route; label: string }>;

export const productPillars = [
  {
    title: "Architecture-first",
    description: "Composable modules, strict boundaries, and scalable defaults for long-lived products.",
  },
  {
    title: "Secure by default",
    description: "Auth.js session controls, route protection, and role-aware access patterns built in.",
  },
  {
    title: "DX at scale",
    description: "Typed routes, production linting, and reusable UI primitives optimized for team velocity.",
  },
] as const;

export const landingFeatures = [
  "App Router + Server Components-first architecture",
  "Auth.js v5 credentials flow with protected route proxy",
  "Drizzle ORM-ready data model and schema workflows",
  "Reusable form primitives with strict type safety",
  "Dark/Light mode with persistent theme preference",
  "SEO metadata and JSON-LD structured data foundations",
] as const;

type DashboardQuickAction = {
  href: Route;
  label: string;
  description: string;
  permission?: Permission;
};

export const dashboardQuickActions: ReadonlyArray<DashboardQuickAction> = [
  {
    href: "/admin",
    label: "Go to admin",
    description: "Manage role-restricted areas and operations.",
    permission: "accessAdmin",
  },
  { href: "/api/users/me", label: "Test user API", description: "Validate authenticated API responses quickly." },
];
