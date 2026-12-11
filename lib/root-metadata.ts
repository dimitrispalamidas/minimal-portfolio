import type { Metadata } from "next"
import { PERSON_NAME, SITE_ORIGIN } from "@/lib/site"

export const defaultTitle = `${PERSON_NAME} | AI Engineer & Freelance Full Stack Portfolio, Athens`

export const DEFAULT_OG_IMAGE = {
  url: `${SITE_ORIGIN}/og-image.png`,
  width: 1200,
  height: 630,
  alt: "Dimitris Palamidas, Full Stack & AI Engineer in Athens",
  type: "image/png",
} as const

export const PORTRAIT_OG_IMAGE = {
  url: `${SITE_ORIGIN}/dimitrispalamidas.jpg`,
  width: 600,
  height: 900,
  alt: "Dimitris Palamidas (Δημήτρης Παλαμίδας), Full Stack & AI Engineer in Athens",
  type: "image/jpeg",
} as const

export const baseMetadata: Metadata = {
  title: {
    default: defaultTitle,
    template: `%s | ${PERSON_NAME}`,
  },
  description:
    "AI Engineer & Full Stack Developer in Athens, Greece. Available for freelance work in Greece and remotely. Building production LLM systems, AI agents, RAG, document AI, and end-to-end web applications with Python, FastAPI, and Next.js.",
  icons: {
    icon: [
      { url: "/favicon.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
  keywords: [
    "Dimitris Palamidas",
    "Δημήτρης Παλαμίδας",
    "AI Engineer Athens",
    "AI Engineer Greece",
    "freelance AI Engineer Greece",
    "freelance Next.js developer",
    "Full Stack Engineer Athens",
    "AI agents",
    "RAG engineer",
    "Document AI",
    "Python FastAPI developer",
    "Next.js developer Greece",
    "Model Context Protocol",
    "Viva Wallet developer",
    "AADE myDATA",
  ],
  authors: [{ name: PERSON_NAME, url: SITE_ORIGIN }],
  creator: PERSON_NAME,
  publisher: PERSON_NAME,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(SITE_ORIGIN),
  openGraph: {
    title: defaultTitle,
    description:
      "Production LLM systems, AI agents, RAG, document AI, and full-stack web products. Based in Athens, Greece.",
    url: SITE_ORIGIN,
    siteName: `${PERSON_NAME} Portfolio`,
    locale: "en_US",
    type: "website",
    images: [DEFAULT_OG_IMAGE, PORTRAIT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description:
      "Production AI systems, AI agents, RAG, and full-stack web apps in Athens, Greece.",
    images: [DEFAULT_OG_IMAGE.url],
  },
  robots: {
    googleBot: {
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "r-jB5H88Xpu4DdV-CdFwBga0675VQ-fiMFQ91_KzJLE",
  },
}
