import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Skills } from "@/components/skills"
import { Projects } from "@/components/projects"
import { Resume } from "@/components/resume"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { JsonLd } from "@/components/json-ld"
import { homeJsonLd } from "@/lib/json-ld"
import { SITE_ORIGIN } from "@/lib/site"
import { DEFAULT_OG_IMAGE, PORTRAIT_OG_IMAGE } from "@/lib/root-metadata"

const title = "Δημήτρης Παλαμίδας | AI Engineer & Freelance Full Stack Portfolio, Αθήνα"
const description =
  "Δημήτρης Παλαμίδας, Μηχανικός Τεχνητής Νοημοσύνης (AI Engineer) και Full Stack Developer στην Αθήνα. Συστήματα LLM, AI agents, RAG, Document AI, αυτοματισμοί επιχειρήσεων, e-shops και web εφαρμογές σε Python, FastAPI και Next.js. Διαθέσιμος για freelance έργα στην Ελλάδα και απομακρυσμένα."

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: [
    "Δημήτρης Παλαμίδας",
    "AI Engineer Αθήνα",
    "freelance προγραμματιστής Αθήνα",
    "Μηχανικός Τεχνητής Νοημοσύνης",
    "AI agents Ελλάδα",
    "RAG συστήματα",
    "αυτοματισμοί AI για επιχειρήσεις",
    "κατασκευή web app",
    "κατασκευή e-shop",
    "Next.js Python developer Ελλάδα",
  ],
  alternates: {
    canonical: "/el",
    languages: {
      en: "/",
      el: "/el",
      "x-default": "/",
    },
  },
  openGraph: {
    title,
    description,
    url: `${SITE_ORIGIN}/el`,
    locale: "el_GR",
    alternateLocale: ["en_US"],
    type: "website",
    images: [DEFAULT_OG_IMAGE, PORTRAIT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [DEFAULT_OG_IMAGE.url],
  },
}

export default function GreekHome() {
  return (
    <div lang="el" className="min-h-screen bg-white dark:bg-gray-950">
      <JsonLd data={homeJsonLd("el")} />
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
