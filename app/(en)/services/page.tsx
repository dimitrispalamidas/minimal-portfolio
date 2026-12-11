import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ServicesIndex } from "@/components/services-index"
import { PERSON_NAME, SITE_ORIGIN } from "@/lib/site"
import { DEFAULT_OG_IMAGE } from "@/lib/root-metadata"

const title = "Freelance AI & Full-Stack Services"
const description =
  "Freelance AI Engineer and Full-Stack Developer in Athens, Greece: AI agents, Hybrid RAG, Document AI, custom B2B web apps, e-commerce, and booking platforms."

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/services",
    languages: {
      en: "/services",
      el: "/el/services",
      "x-default": "/services",
    },
  },
  openGraph: {
    title: `${title} | ${PERSON_NAME}`,
    description,
    url: `${SITE_ORIGIN}/services`,
    locale: "en_US",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${PERSON_NAME}`,
    description,
    images: [DEFAULT_OG_IMAGE.url],
  },
}

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <Header />
      <main>
        <ServicesIndex locale="en" />
      </main>
      <Footer />
    </div>
  )
}
