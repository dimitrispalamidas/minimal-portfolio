import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Article } from "@/lib/articles"
import { GREEK_CASE_STUDY_SLUGS, getProjectBySlug } from "@/lib/projects"
import { CAL_URL } from "@/lib/site"

export function ArticleDetail({ article, locale }: { article: Article; locale: "en" | "el" }) {
  const isEl = locale === "el"
  const related = article.relatedWorkSlugs
    .map((slug) => getProjectBySlug(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))

  return (
    <article className="pt-28 pb-20">
      <div className="container mx-auto px-4 max-w-3xl">
        <Link
          href={isEl ? "/el/writing" : "/writing"}
          className="text-sm font-medium text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
        >
          ← {isEl ? "Όλα τα άρθρα" : "All writing"}
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">
          <span>Dimitris Palamidas</span>
          <span>·</span>
          <time dateTime={article.publishedAt}>{article.publishedAt}</time>
          <span>·</span>
          <span>{article.readingTime[locale]}</span>
        </div>

        <h1 className="mt-3 text-3xl md:text-4xl font-bold text-gray-900 dark:text-white leading-tight">
          {article.title[locale]}
        </h1>
        <p className="mt-5 text-lg text-gray-600 dark:text-gray-300 leading-relaxed">{article.description[locale]}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {article.tags[locale].map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>

        <div className="mt-12 space-y-10">
          {article.sections[locale].map((section) => (
            <section key={section.heading}>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{section.heading}</h2>
              <div className="mt-4 space-y-4">
                {section.paragraphs.map((p) => (
                  <p key={p.slice(0, 32)} className="text-base md:text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
              {section.code ? (
                <pre className="mt-5 p-4 md:p-5 rounded-lg bg-gray-950 text-gray-100 text-xs md:text-sm overflow-x-auto border border-gray-800">
                  <code>{section.code}</code>
                </pre>
              ) : null}
              {section.bullets ? (
                <ul className="mt-5 space-y-2.5 list-disc pl-5 text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                  {section.bullets.map((bullet) => (
                    <li key={bullet.slice(0, 32)}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>

        {related.length > 0 ? (
          <section className="mt-14 pt-8 border-t border-gray-200 dark:border-gray-800">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              {isEl ? "Σχετικά case studies" : "Related case studies"}
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {related.map((project) => {
                const href =
                  isEl && GREEK_CASE_STUDY_SLUGS.includes(project.slug)
                    ? `/el/work/${project.slug}`
                    : `/work/${project.slug}`
                return (
                  <Link
                    key={project.slug}
                    href={href}
                    className="group p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-gray-400 dark:hover:border-gray-600 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-gray-900 dark:text-white group-hover:underline">
                        {project.title}
                      </span>
                      <ArrowRight className="h-4 w-4 text-gray-400 shrink-0" />
                    </div>
                    <p className="mt-1.5 text-sm text-gray-600 dark:text-gray-300 line-clamp-2">
                      {project.description[locale]}
                    </p>
                  </Link>
                )
              })}
            </div>
          </section>
        ) : null}

        <div className="mt-12 p-6 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="font-semibold text-gray-900 dark:text-white">
              {isEl ? "Χτίζεις κάτι παρόμοιο;" : "Building something similar?"}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-0.5">
              {isEl
                ? "Μπορούμε να συζητήσουμε αρχιτεκτονική ή υλοποίηση σε ένα 30λεπτο call."
                : "Happy to discuss architecture, evals, or implementation on a quick 30-minute call."}
            </p>
          </div>
          <Button asChild className="rounded-full shrink-0">
            <a href={CAL_URL} target="_blank" rel="noopener noreferrer">
              {isEl ? "Κλείσε 30 λεπτά" : "Book 30 minutes"}
            </a>
          </Button>
        </div>
      </div>
    </article>
  )
}
