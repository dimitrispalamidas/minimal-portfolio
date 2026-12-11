import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Skills } from "@/components/skills"
import { Projects } from "@/components/projects"
import { HomeServices, HomeFaq } from "@/components/home-services-faq"
import { Resume } from "@/components/resume"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { JsonLd } from "@/components/json-ld"
import { homeJsonLd } from "@/lib/json-ld"

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      el: "/el",
      "x-default": "/",
    },
  },
}

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <JsonLd data={homeJsonLd()} />
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Resume />
        <HomeServices locale="en" />
        <HomeFaq locale="en" />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
