import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { JsonLd } from "@/components/json-ld"
import { CaseStudy } from "@/components/case-study"
import { workJsonLd } from "@/lib/json-ld"
import { GREEK_CASE_STUDY_SLUGS, getProjectBySlug } from "@/lib/projects"
import { SITE_ORIGIN } from "@/lib/site"
import { DEFAULT_OG_IMAGE } from "@/lib/root-metadata"

type GreekWorkPageProps = {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return GREEK_CASE_STUDY_SLUGS.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: GreekWorkPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project || !GREEK_CASE_STUDY_SLUGS.includes(slug)) {
    return {
      title: "Η σελίδα δεν βρέθηκε",
      robots: { index: false, follow: false },
    }
  }

  return {
    title: project.title,
    description: project.description.el,
    alternates: {
      canonical: `/el/work/${project.slug}`,
      languages: {
        en: `/work/${project.slug}`,
        el: `/el/work/${project.slug}`,
        "x-default": `/work/${project.slug}`,
      },
    },
    openGraph: {
      title: project.title,
      description: project.description.el,
      url: `${SITE_ORIGIN}/el/work/${project.slug}`,
      locale: "el_GR",
      type: "article",
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description.el,
      images: [DEFAULT_OG_IMAGE.url],
    },
  }
}

export default async function GreekWorkCaseStudyPage({ params }: GreekWorkPageProps) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project || !GREEK_CASE_STUDY_SLUGS.includes(slug)) {
    notFound()
  }

  return (
    <div lang="el" className="min-h-screen bg-white dark:bg-gray-950">
      <JsonLd data={workJsonLd(project.slug, project.title, project.description.el, project.image, "el")} />
      <Header />
      <CaseStudy project={project} />
      <Footer />
    </div>
  )
}
