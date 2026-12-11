import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { JsonLd } from "@/components/json-ld"
import { WritingIndex } from "@/components/writing-index"
import { writingIndexJsonLd } from "@/lib/json-ld"
import { articles } from "@/lib/articles"
import { PERSON_NAME, SITE_ORIGIN } from "@/lib/site"
import { DEFAULT_OG_IMAGE } from "@/lib/root-metadata"

const title = "Τεχνικά Άρθρα & Σημειώσεις AI"
const description =
  "Τεχνικά άρθρα από παραγωγικά έργα AI και full-stack: Hybrid RAG στα ελληνικά (pgvector + pg_trgm), Voice AI, προεπεξεργασία Document AI και AI agents για επιχειρήσεις."

export const metadata: Metadata = {
  title: { absolute: `${title} | ${PERSON_NAME}` },
  description,
  alternates: {
    canonical: "/el/writing",
    languages: {
      en: "/writing",
      el: "/el/writing",
      "x-default": "/writing",
    },
  },
  openGraph: {
    title: `${title} | ${PERSON_NAME}`,
    description,
    url: `${SITE_ORIGIN}/el/writing`,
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

export default function GreekWritingPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <JsonLd data={writingIndexJsonLd(articles, "el")} />
      <Header />
      <main>
        <WritingIndex locale="el" />
      </main>
      <Footer />
    </div>
  )
}
