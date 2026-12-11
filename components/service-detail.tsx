import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { ServiceOffering } from "@/lib/services"
import { GREEK_CASE_STUDY_SLUGS, getProjectBySlug } from "@/lib/projects"
import { CAL_URL } from "@/lib/site"

export function ServiceDetail({ service, locale }: { service: ServiceOffering; locale: "en" | "el" }) {
  const isEl = locale === "el"
  const relatedProjects = service.relatedSlugs
    .map((slug) => getProjectBySlug(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))

  return (
    <article className="pt-28 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <Link
          href={isEl ? "/el/services" : "/services"}
          className="text-sm font-medium text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
        >
          ← {isEl ? "Όλες οι υπηρεσίες" : "All services"}
        </Link>

        <p className="mt-8 text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">
          {service.eyebrow[locale]}
        </p>
        <h1 className="mt-2 text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
          {service.title[locale]}
        </h1>
        <p className="mt-5 text-lg text-gray-600 dark:text-gray-300 leading-relaxed">{service.summary[locale]}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {service.stack.map((tech) => (
            <Badge key={tech} variant="secondary">
              {tech}
            </Badge>
          ))}
        </div>

        <section className="mt-12 bg-white dark:bg-gray-900 p-6 md:p-8 rounded-xl border border-gray-200 dark:border-gray-800">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            {isEl ? "Τι παραδίδεται" : "What you get"}
          </h2>
          <ul className="mt-5 space-y-3.5">
            {service.deliverables[locale].map((item) => (
              <li key={item} className="flex items-start gap-3 text-gray-600 dark:text-gray-300 leading-relaxed">
                <CheckCircle2 className="h-5 w-5 text-gray-900 dark:text-gray-100 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <section className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">
              {isEl ? "Για ποιους είναι" : "Best fit"}
            </h2>
            <p className="mt-3 text-gray-600 dark:text-gray-300 leading-relaxed">{service.forWho[locale]}</p>
          </section>
          <section className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">
              {isEl ? "Ενδεικτικός χρόνος" : "Typical timeline"}
            </h2>
            <p className="mt-3 text-gray-600 dark:text-gray-300 leading-relaxed">{service.timeline[locale]}</p>
          </section>
        </div>

        {relatedProjects.length > 0 ? (
          <section className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {isEl ? "Σχετικά έργα" : "Related work"}
            </h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {relatedProjects.map((project) => {
                const href =
                  isEl && GREEK_CASE_STUDY_SLUGS.includes(project.slug)
                    ? `/el/work/${project.slug}`
                    : `/work/${project.slug}`
                return (
                  <Link
                    key={project.slug}
                    href={href}
                    className="group bg-white dark:bg-gray-900 p-5 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-gray-400 dark:hover:border-gray-600 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:underline">
                        {project.title}
                      </h3>
                      <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white shrink-0" />
                    </div>
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                      {project.description[locale]}
                    </p>
                  </Link>
                )
              })}
            </div>
          </section>
        ) : null}

        <section className="mt-14">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            {isEl ? "Συχνές ερωτήσεις (FAQ)" : "Frequently asked questions"}
          </h2>
          <dl className="mt-6 divide-y divide-gray-200 dark:divide-gray-800 border-t border-b border-gray-200 dark:border-gray-800">
            {service.faqs.map((faq) => (
              <div key={faq.question.en} className="py-5">
                <dt className="text-base font-semibold text-gray-900 dark:text-white">{faq.question[locale]}</dt>
                <dd className="mt-2 text-gray-600 dark:text-gray-300 leading-relaxed">{faq.answer[locale]}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="mt-12 flex flex-wrap gap-3">
          <Button asChild className="rounded-full">
            <a href={CAL_URL} target="_blank" rel="noopener noreferrer">
              {isEl ? "Κλείσε 30λεπτο call" : "Book 30 minutes"}
            </a>
          </Button>
          <Button asChild variant="outline" className="rounded-full">
            <Link href={isEl ? "/el/#contact" : "/#contact"}>
              {isEl ? "Στείλε μήνυμα" : "Send a message"}
            </Link>
          </Button>
        </div>
      </div>
    </article>
  )
}
