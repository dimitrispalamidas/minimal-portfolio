"use client"

import Link from "next/link"
import { useLanguage } from "./language-provider"
import { GITHUB_URL, LINKEDIN_URL, UPWORK_URL } from "@/lib/site"

export function Footer() {
  const { language, t } = useLanguage()
  const isEl = language === "el"

  return (
    <footer className="py-10 border-t border-gray-200 dark:border-gray-800">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-600 dark:text-gray-400">
          <p>
            © {new Date().getFullYear()} Dimitris Palamidas. {t("footer.rights")}
          </p>
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link href={isEl ? "/el" : "/"} className="hover:text-gray-900 dark:hover:text-white transition-colors">
              {isEl ? "Αρχική" : "Home"}
            </Link>
            <Link href="/work" className="hover:text-gray-900 dark:hover:text-white transition-colors">
              {isEl ? "Έργα" : "Work"}
            </Link>
            <Link href="/work/personal" className="hover:text-gray-900 dark:hover:text-white transition-colors">
              Freelance
            </Link>
            <Link href={isEl ? "/el/services" : "/services"} className="hover:text-gray-900 dark:hover:text-white transition-colors">
              {isEl ? "Υπηρεσίες" : "Services"}
            </Link>
            <Link href={isEl ? "/el/writing" : "/writing"} className="hover:text-gray-900 dark:hover:text-white transition-colors">
              {isEl ? "Άρθρα" : "Writing"}
            </Link>
            <Link href={isEl ? "/" : "/el"} className="hover:text-gray-900 dark:hover:text-white transition-colors">
              {isEl ? "English" : "Ελληνικά"}
            </Link>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="hover:text-gray-900 dark:hover:text-white transition-colors">
              GitHub
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="hover:text-gray-900 dark:hover:text-white transition-colors">
              LinkedIn
            </a>
            <a href={UPWORK_URL} target="_blank" rel="noopener noreferrer" className="hover:text-gray-900 dark:hover:text-white transition-colors">
              Upwork
            </a>
          </nav>
        </div>
      </div>
    </footer>
  )
}
