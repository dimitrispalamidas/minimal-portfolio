import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { JsonLd } from "@/components/json-ld"
import { WorkIndex } from "@/components/work-index"
import { workIndexJsonLd } from "@/lib/json-ld"
import { PERSON_JOB_TITLE, PERSON_NAME, SITE_ORIGIN } from "@/lib/site"

const title = `Selected Products — ${PERSON_NAME}`
const description =
  "Selected products by Dimitris Palamidas: AI agents, voice assistants (CallAgent), B2B SaaS, booking platforms, e-commerce, and brand sites."

export const metadata: Metadata = {
  title: "Selected Products",
  description,
  alternates: {
    canonical: "/work/personal",
  },
  openGraph: {
    title,
    description: "AI agents, voice assistants, web apps, booking platforms, and e-commerce.",
    url: `${SITE_ORIGIN}/work/personal`,
    siteName: `${PERSON_NAME} Portfolio`,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${PERSON_NAME} — ${PERSON_JOB_TITLE} in Athens`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image"],
  },
}

export default function PersonalWorkPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <JsonLd data={workIndexJsonLd("/work/personal")} />
      <Header />
      <WorkIndex lane="personal" />
      <Footer />
    </div>
  )
}
