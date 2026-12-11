import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { JsonLd } from "@/components/json-ld"
import { WritingIndex } from "@/components/writing-index"
import { writingIndexJsonLd } from "@/lib/json-ld"
import { articles } from "@/lib/articles"
import { PERSON_NAME, SITE_ORIGIN } from "@/lib/site"
import { DEFAULT_OG_IMAGE } from "@/lib/root-metadata"

const title = "Technical Writing"
const description =
  "Engineering articles on Hybrid RAG (pgvector + pg_trgm), Greek Voice AI evaluation, Document AI preprocessing, and practical AI agents for businesses."

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/writing",
    languages: {
      en: "/writing",
      el: "/el/writing",
      "x-default": "/writing",
    },
  },
  openGraph: {
    title: `${title} | ${PERSON_NAME}`,
    description,
    url: `${SITE_ORIGIN}/writing`,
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

export default function WritingPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <JsonLd data={writingIndexJsonLd(articles, "en")} />
      <Header />
      <main>
        <WritingIndex locale="en" />
      </main>
      <Footer />
    </div>
  )
}
