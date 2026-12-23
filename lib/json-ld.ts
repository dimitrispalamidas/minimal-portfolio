import { gridProjects, personalProjects } from "@/lib/projects"
import { homeFaqs } from "@/lib/home-faq"
import type { ServiceOffering } from "@/lib/services"
import type { Article } from "@/lib/articles"
import {
  GITHUB_URL,
  LINKEDIN_COMPANY_URL,
  LINKEDIN_URL,
  UPWORK_URL,
  PERSON_EMAIL,
  PERSON_ID,
  PERSON_JOB_TITLE,
  PERSON_NAME,
  PERSON_PHONE,
  PORTRAIT_PATH,
  SERVICE_ID,
  SITE_ORIGIN,
  WEBSITE_ID,
} from "@/lib/site"

const personImage = `${SITE_ORIGIN}${PORTRAIT_PATH}`
const portraitId = `${SITE_ORIGIN}/#portrait`

function portraitImageObject(locale: Locale = "en") {
  return {
    "@type": "ImageObject",
    "@id": portraitId,
    url: personImage,
    contentUrl: personImage,
    width: 1664,
    height: 2494,
    encodingFormat: "image/jpeg",
    caption:
      locale === "el"
        ? "Δημήτρης Παλαμίδας (Dimitris Palamidas), AI Engineer & Full Stack Developer στην Αθήνα"
        : "Dimitris Palamidas (Δημήτρης Παλαμίδας), Full Stack & AI Engineer in Athens, Greece",
  }
}

export type Locale = "en" | "el"

const GREEK_DESCRIPTION =
  "Μηχανικός Τεχνητής Νοημοσύνης (AI Engineer) και Full Stack Developer στην Αθήνα. Στη CloudFin χτίζω παραγωγικά συστήματα LLM, Document AI, φωνητικούς AI agents και KYC. Παράλληλα αναπτύσσω freelance συστήματα LLM, AI agents, RAG, web εφαρμογές, e-shops, καθώς και code review και ολοκλήρωση ημιτελών εφαρμογών σε production."

export function personNode(locale: Locale = "en") {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: PERSON_NAME,
    alternateName: "Δημήτρης Παλαμίδας",
    url: SITE_ORIGIN,
    image: portraitImageObject(locale),
    jobTitle: PERSON_JOB_TITLE,
    email: PERSON_EMAIL,
    telephone: PERSON_PHONE,
    description:
      locale === "el"
        ? GREEK_DESCRIPTION
        : "Full Stack & AI Engineer in Athens, Greece. At CloudFin I build production LLM systems, document AI pipelines, AI voice agents, and KYC verification. Outside my day job, I build freelance web products, AI agents, RAG workflows, B2B SaaS, and take unfinished or AI-built prototypes to production.",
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
    sameAs: [GITHUB_URL, LINKEDIN_URL, UPWORK_URL],
  }
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: `${PERSON_NAME} | ${PERSON_JOB_TITLE}`,
    url: SITE_ORIGIN,
    inLanguage: ["en", "el"],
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
        primaryImageOfPage: { "@id": portraitId },
      },
      {
        "@type": "ProfessionalService",
        "@id": SERVICE_ID,
        name: `${PERSON_NAME}: Freelance AI & Full Stack Product Engineering`,
        url: SITE_ORIGIN,
        image: personImage,
        sameAs: [LINKEDIN_COMPANY_URL],
        founder: { "@id": PERSON_ID },
        employee: { "@id": PERSON_ID },
        areaServed: [
          { "@type": "City", name: "Athens" },
          { "@type": "AdministrativeArea", name: "Attica" },
          { "@type": "AdministrativeArea", name: "Peloponnese" },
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
                "Code review και έλεγχος ασφαλείας κώδικα",
                "Ολοκλήρωση ημιτελών εφαρμογών και AI prototypes",
              ]
            : [
                "Website design",
                "Full stack web development",
                "E-commerce",
                "AI product engineering",
                "Voice AI agents",
                "Intelligent document processing",
                "Code review and software security audit",
                "AI prototype to production completion",
              ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        inLanguage: locale,
        mainEntity: homeFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.question[locale],
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer[locale],
          },
        })),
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
    name: path === "/work/personal" ? "Freelance Projects | Dimitris Palamidas" : "Selected work | Dimitris Palamidas",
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

export function serviceJsonLd(service: ServiceOffering, locale: Locale = "en") {
  const isGreek = locale === "el"
  const indexUrl = isGreek ? `${SITE_ORIGIN}/el/services` : `${SITE_ORIGIN}/services`
  const url = `${indexUrl}/${service.slug}`
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: isGreek ? "Αρχική" : "Home", item: isGreek ? `${SITE_ORIGIN}/el` : SITE_ORIGIN },
          { "@type": "ListItem", position: 2, name: isGreek ? "Υπηρεσίες" : "Services", item: indexUrl },
          { "@type": "ListItem", position: 3, name: service.title[locale], item: url },
        ],
      },
      {
        "@type": "Service",
        name: service.title[locale],
        description: service.metaDescription[locale],
        url,
        inLanguage: locale,
        provider: { "@id": SERVICE_ID },
        areaServed: [
          { "@type": "City", name: "Athens" },
          { "@type": "Country", name: "Greece" },
          { "@type": "Place", name: "Remote" },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question[locale],
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer[locale],
          },
        })),
      },
    ],
  }
}

export function writingIndexJsonLd(list: Article[], locale: Locale = "en") {
  const isGreek = locale === "el"
  const indexUrl = isGreek ? `${SITE_ORIGIN}/el/writing` : `${SITE_ORIGIN}/writing`
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: isGreek ? `Τεχνικά Άρθρα | ${PERSON_NAME}` : `Technical Writing | ${PERSON_NAME}`,
    url: indexUrl,
    inLanguage: locale,
    author: { "@id": PERSON_ID },
    publisher: { "@id": PERSON_ID },
    blogPost: list.map((article) => ({
      "@type": "TechArticle",
      headline: article.title[locale],
      url: `${indexUrl}/${article.slug}`,
      datePublished: article.publishedAt,
      inLanguage: locale,
      author: { "@id": PERSON_ID },
    })),
  }
}

export function articleJsonLd(article: Article, locale: Locale = "en") {
  const isGreek = locale === "el"
  const indexUrl = isGreek ? `${SITE_ORIGIN}/el/writing` : `${SITE_ORIGIN}/writing`
  const url = `${indexUrl}/${article.slug}`
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: isGreek ? "Αρχική" : "Home", item: isGreek ? `${SITE_ORIGIN}/el` : SITE_ORIGIN },
          { "@type": "ListItem", position: 2, name: isGreek ? "Άρθρα" : "Writing", item: indexUrl },
          { "@type": "ListItem", position: 3, name: article.title[locale], item: url },
        ],
      },
      {
        "@type": "TechArticle",
        headline: article.title[locale],
        description: article.description[locale],
        url,
        datePublished: article.publishedAt,
        dateModified: article.publishedAt,
        inLanguage: locale,
        keywords: article.tags[locale].join(", "),
        author: { "@id": PERSON_ID },
        publisher: { "@id": PERSON_ID },
        mainEntityOfPage: url,
      },
    ],
  }
}
