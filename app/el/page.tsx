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

const title = "Δημήτρης Παλαμίδας | Μηχανικός Τεχνητής Νοημοσύνης & Full Stack Developer, Αθήνα"
const description =
  "Μηχανικός Τεχνητής Νοημοσύνης και Full Stack Developer στην Αθήνα. Φτιάχνω AI agents, φωνητικούς AI βοηθούς, αυτοματισμούς, e-shops, συστήματα κρατήσεων και εργαλεία για επιχειρήσεις. Διαθέσιμος για freelance έργα στην Ελλάδα και απομακρυσμένα."

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: [
    "Μηχανικός Τεχνητής Νοημοσύνης",
    "προγραμματιστής τεχνητής νοημοσύνης Αθήνα",
    "freelance προγραμματιστής Αθήνα",
    "κατασκευή e-shop",
    "φωνητικός AI agent",
    "αυτοματισμοί AI για επιχειρήσεις",
    "Next.js developer Ελλάδα",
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
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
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
