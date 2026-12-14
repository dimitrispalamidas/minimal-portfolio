import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { services } from "@/lib/services"
import { homeFaqs } from "@/lib/home-faq"
import type { Locale } from "@/lib/json-ld"

export function HomeServices({ locale }: { locale: Locale }) {
  const isEl = locale === "el"
  const servicesPrefix = isEl ? "/el/services" : "/services"
  const writingHref = isEl ? "/el/writing" : "/writing"
  const featuredServices = services.slice(0, 3)

  return (
    <section id="services" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            {isEl ? "Υπηρεσίες Freelance" : "Freelance Services"}
          </h2>
          <div className="h-1 w-20 bg-gray-200 dark:bg-gray-700 mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
            {isEl
              ? "Αναλαμβάνω έργα από την αρχιτεκτονική μέχρι το production, καθώς και code review ή ολοκλήρωση εφαρμογών που έχουν ήδη ξεκινήσει."
              : "End-to-end engineering from architecture to production, plus code audits and completion for apps already in progress."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {featuredServices.map((service) => (
            <Link
              key={service.slug}
              href={`${servicesPrefix}/${service.slug}`}
              className="group flex flex-col bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 transition-colors"
            >
              <p className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-2">
                {service.eyebrow[locale]}
              </p>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:underline">
                {service.title[locale]}
              </h3>
              <p className="text-base text-gray-600 dark:text-gray-300 leading-relaxed mb-5">
                {service.summary[locale]}
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-gray-900 dark:text-white">
                {isEl ? "Δες scope & FAQ" : "View scope & FAQ"}
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>

        <div className="max-w-5xl mx-auto mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-medium text-gray-600 dark:text-gray-300">
          <Link
            href={`${servicesPrefix}/code-audit`}
            className="hover:text-gray-900 dark:hover:text-white underline underline-offset-4"
          >
            {isEl ? "Code Review & ολοκλήρωση ημιτελών εφαρμογών →" : "Code review & finishing half-built apps →"}
          </Link>
          <Link href={servicesPrefix} className="hover:text-gray-900 dark:hover:text-white underline underline-offset-4">
            {isEl ? "Όλες οι υπηρεσίες →" : "Explore all services →"}
          </Link>
          <Link href={writingHref} className="hover:text-gray-900 dark:hover:text-white underline underline-offset-4">
            {isEl ? "Διάβασε τεχνικά άρθρα για AI & RAG →" : "Read technical writing on AI & RAG →"}
          </Link>
        </div>
      </div>
    </section>
  )
}

export function HomeFaq({ locale }: { locale: Locale }) {
  const isEl = locale === "el"

  return (
    <section id="faq" className="py-20 bg-white dark:bg-gray-950">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            {isEl ? "Συχνές ερωτήσεις" : "Frequently Asked Questions"}
          </h2>
          <div className="h-1 w-20 bg-gray-200 dark:bg-gray-700 mx-auto"></div>
        </div>

        <dl className="max-w-3xl mx-auto divide-y divide-gray-200 dark:divide-gray-800 border-t border-b border-gray-200 dark:border-gray-800">
          {homeFaqs.map((faq) => (
            <div key={faq.question.en} className="py-6">
              <dt className="text-lg font-semibold text-gray-900 dark:text-white">
                {faq.question[locale]}
              </dt>
              <dd className="mt-2 text-base text-gray-600 dark:text-gray-300 leading-relaxed">
                {faq.answer[locale]}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
