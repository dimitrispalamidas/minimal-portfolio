import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { services } from "@/lib/services"
import { CAL_URL } from "@/lib/site"

export function ServicesIndex({ locale }: { locale: "en" | "el" }) {
  const isEl = locale === "el"
  const prefix = isEl ? "/el/services" : "/services"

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
          {isEl ? "Υπηρεσίες AI & Full-Stack Ανάπτυξης" : "Freelance AI & Full-Stack Services"}
        </h1>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-2xl">
          {isEl
            ? "Αναλαμβάνω παραγωγικά συστήματα AI, custom web εφαρμογές, e-shops και εργαλεία επιχειρήσεων από την αρχιτεκτονική μέχρι το deploy, στην Αθήνα και απομακρυσμένα."
            : "Production LLM systems, custom web applications, e-commerce, and booking platforms built end-to-end in Athens, Greece and remotely."}
        </p>

        <div className="mt-12 space-y-6">
          {services.map((service) => (
            <div
              key={service.slug}
              className="bg-white dark:bg-gray-900 p-6 md:p-8 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-gray-400 dark:hover:border-gray-600 transition-colors"
            >
              <p className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">
                {service.eyebrow[locale]}
              </p>
              <h2 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
                <Link href={`${prefix}/${service.slug}`} className="hover:underline">
                  {service.title[locale]}
                </Link>
              </h2>
              <p className="mt-3 text-gray-600 dark:text-gray-300 leading-relaxed">{service.summary[locale]}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {service.stack.slice(0, 6).map((item) => (
                  <Badge key={item} variant="secondary">
                    {item}
                  </Badge>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between flex-wrap gap-4">
                <span className="text-sm text-gray-500 dark:text-gray-400">{service.timeline[locale]}</span>
                <Link
                  href={`${prefix}/${service.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-900 dark:text-white hover:underline"
                >
                  {isEl ? "Λεπτομέρειες & FAQ" : "Scope & FAQ"}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 p-6 md:p-8 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              {isEl ? "Έχεις συγκεκριμένο project στο μυαλό σου;" : "Have a project in mind?"}
            </h2>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
              {isEl
                ? "Κλείσε ένα 30λεπτο call ή στείλε μου μήνυμα για να δούμε γρήγορα scope και χρόνο."
                : "Book a 30-minute call or send a message to map out scope, architecture, and timeline."}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Button asChild className="rounded-full">
              <a href={CAL_URL} target="_blank" rel="noopener noreferrer">
                {isEl ? "Κλείσε 30 λεπτά" : "Book 30 minutes"}
              </a>
            </Button>
            <Button asChild variant="outline" className="rounded-full">
              <Link href={isEl ? "/el/#contact" : "/#contact"}>{isEl ? "Επικοινωνία" : "Contact"}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
