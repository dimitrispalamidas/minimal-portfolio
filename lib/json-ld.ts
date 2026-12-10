import { gridProjects, personalProjects } from "@/lib/projects"
import {
  GITHUB_URL,
  LINKEDIN_URL,
  PERSON_EMAIL,
  PERSON_ID,
  PERSON_JOB_TITLE,
  PERSON_NAME,
  PERSON_PHONE,
  SERVICE_ID,
  SITE_ORIGIN,
  WEBSITE_ID,
} from "@/lib/site"

const personImage = `${SITE_ORIGIN}/dimitrispalamidas.jpg`

export type Locale = "en" | "el"

const GREEK_DESCRIPTION =
  "Μηχανικός Τεχνητής Νοημοσύνης (AI Engineer) και Full Stack Developer στην Αθήνα. Στη CloudFin χτίζω συστήματα AI για το ελληνικό δημόσιο. Παράλληλα αναπτύσσω AI agents, φωνητικούς βοηθούς AI (Twilio & OpenAI Realtime), αυτοματισμούς, e-shops, συστήματα κρατήσεων και εργαλεία για επιχειρήσεις στην Ελλάδα και απομακρυσμένα."

export function personNode(locale: Locale = "en") {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: PERSON_NAME,
    alternateName: "Δημήτρης Παλαμίδας",
    url: SITE_ORIGIN,
    image: personImage,
    jobTitle: PERSON_JOB_TITLE,
    email: PERSON_EMAIL,
    telephone: PERSON_PHONE,
    description:
      locale === "el"
        ? GREEK_DESCRIPTION
        : "Full Stack & AI Engineer in Athens, Greece. At CloudFin I build AI for the Greek public sector: human verification after dual-LLM extraction, LLM evidence assessment, and document digitization. Alongside that, I build end-to-end web products, AI agents, realtime voice assistants, RAG workflows, and business software.",
    knowsLanguage: ["en", "el"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Athens",
      addressCountry: "GR",
    },
    worksFor: {
      "@type": "Organization",
      name: "CloudFin",
    },
    knowsAbout: [
      "Next.js",
      "React",
      "TypeScript",
      "Angular",
      "Python",
      "FastAPI",
      "Large Language Models",
      "RAG",
      "AI Agents",
      "Voice AI agents",
      "OpenAI Realtime",
      "Claude",
      "Pydantic AI",
      "Document AI",
      "Azure OpenAI",
      "Vertex AI",
      "Model Context Protocol",
      "Τεχνητή Νοημοσύνη",
      "Φωνητικοί Βοηθοί AI",
      "Αυτοματισμοί AI",
      "Twilio",
      "Supabase",
      "Viva Wallet",
      "AADE myDATA",
    ],
    sameAs: [GITHUB_URL, LINKEDIN_URL],
  }
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: `${PERSON_NAME} | ${PERSON_JOB_TITLE}`,
    url: SITE_ORIGIN,
    inLanguage: "en",
    publisher: { "@id": PERSON_ID },
  }
}

export function homeJsonLd(locale: Locale = "en") {
  const pageUrl = locale === "el" ? `${SITE_ORIGIN}/el` : SITE_ORIGIN

  return {
    "@context": "https://schema.org",
    "@graph": [
      personNode(locale),
      {
        "@type": "ProfilePage",
        "@id": `${pageUrl}#profile`,
        url: pageUrl,
        inLanguage: locale,
        name: `${PERSON_NAME} | ${PERSON_JOB_TITLE}`,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": PERSON_ID },
        about: { "@id": PERSON_ID },
      },
      {
        "@type": "ProfessionalService",
        "@id": SERVICE_ID,
        name: `${PERSON_NAME} — AI & Full Stack Product Engineering`,
        url: SITE_ORIGIN,
        image: personImage,
        founder: { "@id": PERSON_ID },
        employee: { "@id": PERSON_ID },
        areaServed: [
          { "@type": "Country", name: "Greece" },
          { "@type": "Place", name: "Remote" },
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Athens",
          addressCountry: "GR",
        },
        availableLanguage: ["en", "el"],
        serviceType:
          locale === "el"
            ? [
                "Κατασκευή ιστοσελίδων",
                "Full stack ανάπτυξη web εφαρμογών",
                "E-commerce",
                "AI agents και φωνητικοί AI βοηθοί",
                "Αυτοματισμοί AI για επιχειρήσεις",
                "Επεξεργασία εγγράφων με AI",
              ]
            : [
                "Website design",
                "Full stack web development",
                "E-commerce",
                "AI product engineering",
                "Voice AI agents",
                "Intelligent document processing",
              ],
      },
    ],
  }
}

type WorkIndexPath = "/work" | "/work/personal"

export function workIndexJsonLd(path: WorkIndexPath = "/work") {
  const listed = path === "/work/personal" ? personalProjects() : gridProjects()

  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: path === "/work/personal" ? "Selected Products — Dimitris Palamidas" : "Selected work — Dimitris Palamidas",
    url: `${SITE_ORIGIN}${path}`,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": PERSON_ID },
    hasPart: listed.map((project) => ({
      "@type": "CreativeWork",
      name: project.title,
      url: `${SITE_ORIGIN}/work/${project.slug}`,
    })),
  }
}

export function workJsonLd(slug: string, title: string, description: string, image?: string, locale: Locale = "en") {
  const isGreek = locale === "el"
  const url = isGreek ? `${SITE_ORIGIN}/el/work/${slug}` : `${SITE_ORIGIN}/work/${slug}`
  // The Greek case-study pages have no /el/work index, so their breadcrumb goes Home -> case study.
  const breadcrumbItems = isGreek
    ? [
        { "@type": "ListItem", position: 1, name: "Αρχική", item: `${SITE_ORIGIN}/el` },
        { "@type": "ListItem", position: 2, name: title, item: url },
      ]
    : [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_ORIGIN },
        { "@type": "ListItem", position: 2, name: "Work", item: `${SITE_ORIGIN}/work` },
        { "@type": "ListItem", position: 3, name: title, item: url },
      ]
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbItems,
      },
      {
        "@type": "CreativeWork",
        name: title,
        url,
        description,
        ...(image ? { image: `${SITE_ORIGIN}${image}` } : {}),
        author: { "@id": PERSON_ID },
        creator: { "@id": PERSON_ID },
        inLanguage: locale,
      },
    ],
  }
}
