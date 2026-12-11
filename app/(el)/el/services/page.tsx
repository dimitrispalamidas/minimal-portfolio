import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ServicesIndex } from "@/components/services-index"
import { PERSON_NAME, SITE_ORIGIN } from "@/lib/site"
import { DEFAULT_OG_IMAGE } from "@/lib/root-metadata"

const title = "Υπηρεσίες AI & Full-Stack Ανάπτυξης | Αθήνα"
const description =
  "Υπηρεσίες ανάπτυξης από AI Engineer & Full Stack Developer στην Αθήνα: AI agents, Hybrid RAG, Document AI, custom web εφαρμογές, e-shops και booking platforms."

export const metadata: Metadata = {
  title: { absolute: `${title} | ${PERSON_NAME}` },
  description,
  alternates: {
    canonical: "/el/services",
    languages: {
      en: "/services",
      el: "/el/services",
      "x-default": "/services",
    },
  },
  openGraph: {
    title: `${title} | ${PERSON_NAME}`,
    description,
    url: `${SITE_ORIGIN}/el/services`,
    locale: "el_GR",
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

export default function GreekServicesPage() {
  return (
    <div lang="el" className="min-h-screen bg-white dark:bg-gray-950">
      <Header />
      <main>
        <ServicesIndex locale="el" />
      </main>
      <Footer />
    </div>
  )
}
