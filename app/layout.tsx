import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { LanguageProvider } from "@/components/language-provider"
import { ReactNode } from "react"
import { Toaster } from "@/components/ui/toaster"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/react"
import { JsonLd } from "@/components/json-ld"
import { websiteJsonLd } from "@/lib/json-ld"
import { PERSON_JOB_TITLE, PERSON_NAME, SITE_ORIGIN } from "@/lib/site"

const inter = Inter({ subsets: ["latin", "greek"] })

const defaultTitle = `${PERSON_NAME} | AI Engineer & Freelance Full Stack Portfolio, Athens`

export const metadata: Metadata = {
  title: {
    default: defaultTitle,
    template: `%s | ${PERSON_NAME}`,
  },
  description:
    "AI Engineer & Full Stack Developer in Athens, Greece. Available for freelance work in Greece and remotely. Building production LLM systems, AI agents, RAG, document AI, and end-to-end web applications with Python, FastAPI, and Next.js.",
  icons: {
    icon: "/logo-gray.png",
    shortcut: "/logo-gray.png",
    apple: "/logo-gray.png",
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
    "ΕΡΓΑΝΗ software",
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
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description:
      "Production AI systems, AI agents, RAG, and full-stack web apps in Athens, Greece.",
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

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <JsonLd data={websiteJsonLd()} />
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <LanguageProvider>
            {children}
            <Toaster />
          </LanguageProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
