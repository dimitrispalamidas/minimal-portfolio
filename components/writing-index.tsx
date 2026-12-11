import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { articles } from "@/lib/articles"

export function WritingIndex({ locale }: { locale: "en" | "el" }) {
  const isEl = locale === "el"
  const prefix = isEl ? "/el/writing" : "/writing"

  return (
    <section className="pt-28 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <Link
          href={isEl ? "/el" : "/"}
          className="text-sm font-medium text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
        >
          ← {isEl ? "Αρχική" : "Home"}
        </Link>

        <h1 className="mt-8 text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
          {isEl ? "Τεχνικά Άρθρα & Σημειώσεις από Production" : "Technical Writing & Field Notes"}
        </h1>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-2xl">
          {isEl
            ? "Πρακτικές τεχνικές σημειώσεις από παραγωγικά έργα AI και full-stack: Hybrid RAG στα ελληνικά, αξιολόγηση Voice AI, προεπεξεργασία Document AI και AI agents με πραγματικό ROI."
            : "Practical engineering notes from production AI and full-stack work: Hybrid RAG in Greek, Voice AI evaluation, Document AI preprocessing, and shipping AI systems with real ROI."}
        </p>

        <div className="mt-12 space-y-6">
          {articles.map((article) => (
            <article
              key={article.slug}
              className="bg-white dark:bg-gray-900 p-6 md:p-8 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-gray-400 dark:hover:border-gray-600 transition-colors"
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">
                <time dateTime={article.publishedAt}>{article.publishedAt}</time>
                <span>·</span>
                <span>{article.readingTime[locale]}</span>
              </div>
              <h2 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
                <Link href={`${prefix}/${article.slug}`} className="hover:underline">
                  {article.title[locale]}
                </Link>
              </h2>
              <p className="mt-3 text-gray-600 dark:text-gray-300 leading-relaxed">{article.description[locale]}</p>

              <div className="mt-5 flex items-center justify-between flex-wrap gap-4">
                <div className="flex flex-wrap gap-2">
                  {article.tags[locale].map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <Link
                  href={`${prefix}/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-900 dark:text-white hover:underline"
                >
                  {isEl ? "Διάβασε το άρθρο" : "Read article"}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
