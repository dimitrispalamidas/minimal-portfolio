import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { JsonLd } from "@/components/json-ld"
import { ArticleDetail } from "@/components/article-detail"
import { articleJsonLd } from "@/lib/json-ld"
import { articles, getArticleBySlug } from "@/lib/articles"
import { PERSON_NAME, SITE_ORIGIN } from "@/lib/site"
import { DEFAULT_OG_IMAGE } from "@/lib/root-metadata"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) {
    return { title: "Page not found", robots: { index: false, follow: false } }
  }
  const url = `${SITE_ORIGIN}/writing/${article.slug}`
  return {
    title: article.title.en,
    description: article.description.en,
    alternates: {
      canonical: `/writing/${article.slug}`,
      languages: {
        en: `/writing/${article.slug}`,
        el: `/el/writing/${article.slug}`,
        "x-default": `/writing/${article.slug}`,
      },
    },
    openGraph: {
      title: `${article.title.en} | ${PERSON_NAME}`,
      description: article.description.en,
      url,
      locale: "en_US",
      type: "article",
      publishedTime: article.publishedAt,
      authors: [PERSON_NAME],
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: `${article.title.en} | ${PERSON_NAME}`,
      description: article.description.en,
      images: [DEFAULT_OG_IMAGE.url],
    },
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) notFound()

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <JsonLd data={articleJsonLd(article, "en")} />
      <Header />
      <main>
        <ArticleDetail article={article} locale="en" />
      </main>
      <Footer />
    </div>
  )
}
