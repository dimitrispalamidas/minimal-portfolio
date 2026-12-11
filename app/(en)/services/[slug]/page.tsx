import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { JsonLd } from "@/components/json-ld"
import { ServiceDetail } from "@/components/service-detail"
import { serviceJsonLd } from "@/lib/json-ld"
import { getServiceBySlug, services } from "@/lib/services"
import { PERSON_NAME, SITE_ORIGIN } from "@/lib/site"
import { DEFAULT_OG_IMAGE } from "@/lib/root-metadata"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) {
    return { title: "Page not found", robots: { index: false, follow: false } }
  }
  const url = `${SITE_ORIGIN}/services/${service.slug}`
  return {
    title: service.metaTitle.en,
    description: service.metaDescription.en,
    alternates: {
      canonical: `/services/${service.slug}`,
      languages: {
        en: `/services/${service.slug}`,
        el: `/el/services/${service.slug}`,
        "x-default": `/services/${service.slug}`,
      },
    },
    openGraph: {
      title: `${service.metaTitle.en} | ${PERSON_NAME}`,
      description: service.metaDescription.en,
      url,
      locale: "en_US",
      type: "website",
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.metaTitle.en} | ${PERSON_NAME}`,
      description: service.metaDescription.en,
      images: [DEFAULT_OG_IMAGE.url],
    },
  }
}

export default async function ServiceSlugPage({ params }: Props) {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) notFound()

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <JsonLd data={serviceJsonLd(service, "en")} />
      <Header />
      <main>
        <ServiceDetail service={service} locale="en" />
      </main>
      <Footer />
    </div>
  )
}
