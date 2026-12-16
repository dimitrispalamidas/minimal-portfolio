"use client"

import { createContext, useContext, useState, useEffect } from "react"
import { usePathname, useRouter } from "next/navigation"
import { GREEK_CASE_STUDY_SLUGS } from "@/lib/projects"

type Language = "en" | "el"

type LanguageContextType = {
  language: Language
  setLanguage: (language: Language) => void
  t: (key: string) => string
  /** "/el" on the Greek landing page, "" everywhere else. Prefix in-page links with it. */
  basePath: "" | "/el"
}

const translations = {
  "en": {
    "hero.hey": "Hey",
    "hero.greeting": "I'm",
    "hero.role": "Full Stack & AI Engineer",
    "hero.description": "I build AI systems, agents, and full-stack web apps, from idea to production.",
    "hero.contact": "Get in touch",
    "hero.work": "View my work",
    "about.title": "About Me",
    "about.subtitle": "Who I Am",
    "about.paragraph1": "I'm a Full Stack & AI Engineer in Athens, Greece. I build production AI systems, web apps, and end-to-end digital products.",
    "about.paragraph2": "At CloudFin I build production LLM systems, document AI pipelines, AI voice agents, and KYC verification. Alongside that, I build AI agents, RAG workflows, SaaS, booking platforms, e-commerce, and business tools with Python, FastAPI, Next.js, OpenAI, and MCP.",
    "about.paragraph3": "Available for freelance projects in Greece and remotely. Have a product or project in mind? Let's talk.",
    "skills.title": "What I ship",
    "skills.description": "System design, AI systems, backend, and frontend.",
    "skills.frontend": "System Design",
    "skills.frontend.desc": "Architecture, technical direction, and implementation plans from idea to production.",
    "skills.uiux": "Frontend & UX",
    "skills.uiux.desc": "Interfaces in Next.js, React, and TypeScript that are clear, fast, and usable.",
    "skills.mobile": "AI Agents & LLMs",
    "skills.mobile.desc": "LLM pipelines, AI agents, RAG, document AI, MCP, and business automations.",
    "skills.fullstack": "Backend & Full Stack",
    "skills.fullstack.desc": "Python, FastAPI, PostgreSQL/Supabase, API integrations, payments, and the full app around them.",
    "projects.title": "My Projects",
    "projects.description": "Day job and freelance.",
    "projects.all": "All",
    "projects.webapp": "Web App",
    "projects.landing": "Brand site",
    "projects.ecommerce": "E-commerce",
    "projects.ai": "AI",
    "projects.business": "Business tools",
    "projects.demo": "Live Demo",
    "projects.code": "Code",
    "projects.case": "Case study",
    "projects.allWork": "All work →",
    "projects.dayJob": "Day job",
    "work.back": "All work",
    "work.live": "Open live product",
    "work.problem": "The problem",
    "work.outcome": "What shipped",
    "work.hire": "Start a project",
    "work.programs": "What I build at CloudFin",
    "services.title": "The range I actually ship",
    "services.description": "Sites, full stack products, and production AI. Simple when the job is simple. Forward-deployed when it has to run in a real organisation.",
    "faq.title": "FAQ",
    "contact.error": "Message not sent",
    "contact.error.desc": "The contact service is temporarily unavailable. Email me at palamidas.dim@gmail.com.",
    "resume.title": "Experience",
    "resume.description": "Full-time and freelance, in order.",
    "resume.download": "Download CV",
    "resume.experience": "Experience",
    "resume.education": "Education",
    "contact.title": "Get In Touch",
    "contact.description": "Book 30 minutes, or send a message.",
    "contact.email": "Email",
    "contact.phone": "Phone",
    "contact.optional": "optional",
    "contact.location": "Location",
    "contact.book": "Book 30 minutes",
    "contact.orMessage": "Or send a message",
    "contact.call": "Call",
    "contact.name": "Name",
    "contact.subject": "Subject",
    "contact.message": "Message",
    "contact.send": "Send Message",
    "contact.sending": "Sending...",
    "contact.success": "Message sent!",
    "contact.success.desc": "Thank you for your message. I'll get back to you soon.",
    "footer.rights": "All rights reserved.",
    "language": "Ελληνικά"
  },
  "el": {
    "hero.hey": "Γεια",
    "hero.greeting": "είμαι ο",
    "hero.role": "Full Stack & AI Engineer",
    "hero.description": "Φτιάχνω συστήματα AI, agents και ολοκληρωμένες web εφαρμογές, από την ιδέα μέχρι το production.",
    "hero.contact": "Επικοινωνία",
    "hero.work": "Δες τη δουλειά μου",
    "about.title": "Σχετικά με εμένα",
    "about.subtitle": "Ποιος είμαι",
    "about.paragraph1": "Είμαι Full Stack & AI Engineer στην Αθήνα. Φτιάχνω συστήματα AI, web εφαρμογές και ολοκληρωμένα ψηφιακά προϊόντα.",
    "about.paragraph2": "Στη CloudFin χτίζω παραγωγικά συστήματα LLM, Document AI, φωνητικούς AI agents και συστήματα KYC. Παράλληλα αναπτύσσω από την αρχή ως το τέλος AI agents, RAG εφαρμογές, SaaS, συστήματα κρατήσεων, e-shops και εργαλεία επιχειρήσεων με Python, FastAPI, Next.js, OpenAI και MCP.",
    "about.paragraph3": "Διαθέσιμος για freelance έργα στην Ελλάδα και απομακρυσμένα. Έχεις κάποιο project ή ιδέα στο μυαλό σου; Ας μιλήσουμε.",
    "skills.title": "Τι κάνω",
    "skills.description": "System design, συστήματα AI, backend και frontend.",
    "skills.frontend": "System Design",
    "skills.frontend.desc": "Αρχιτεκτονική, τεχνικές αποφάσεις και πλάνο υλοποίησης, από την ιδέα μέχρι το production.",
    "skills.uiux": "Frontend & UX",
    "skills.uiux.desc": "Διεπαφές σε Next.js, React και TypeScript, καθαρές, γρήγορες και εύχρηστες.",
    "skills.mobile": "AI Agents & LLMs",
    "skills.mobile.desc": "LLM pipelines, AI agents, RAG, document AI, MCP και αυτοματισμοί επιχειρήσεων.",
    "skills.fullstack": "Backend & Full Stack",
    "skills.fullstack.desc": "Python, FastAPI, PostgreSQL/Supabase, API integrations, πληρωμές και η εφαρμογή γύρω τους.",
    "projects.title": "Τα έργα μου",
    "projects.description": "Η κύρια δουλειά μου και το freelance.",
    "projects.all": "Όλα",
    "projects.webapp": "Web εφαρμογή",
    "projects.landing": "Brand site",
    "projects.ecommerce": "E-commerce",
    "projects.ai": "AI",
    "projects.business": "Εργαλεία επιχείρησης",
    "projects.demo": "Live demo",
    "projects.code": "Κώδικας",
    "projects.case": "Case study",
    "projects.allWork": "Όλα τα έργα →",
    "projects.dayJob": "Full-time",
    "work.back": "Όλα τα έργα",
    "work.live": "Άνοιγμα προϊόντος",
    "work.problem": "Το πρόβλημα",
    "work.outcome": "Το αποτέλεσμα",
    "work.hire": "Ας συνεργαστούμε",
    "work.programs": "Τι χτίζω στη CloudFin",
    "services.title": "Τι αναλαμβάνω",
    "services.description": "Sites, full stack προϊόντα και AI σε production. Απλά, όταν η δουλειά είναι απλή. Δίπλα στην ομάδα, όταν πρέπει να δουλέψει μέσα σε πραγματικό οργανισμό.",
    "faq.title": "Συχνές ερωτήσεις",
    "contact.error": "Το μήνυμα δεν στάλθηκε",
    "contact.error.desc": "Η υπηρεσία επικοινωνίας δεν είναι διαθέσιμη αυτή τη στιγμή. Στείλε μου email στο palamidas.dim@gmail.com.",
    "resume.title": "Εμπειρία",
    "resume.description": "Full-time και freelance, με χρονολογική σειρά.",
    "resume.download": "Κατέβασε το βιογραφικό",
    "resume.experience": "Εμπειρία",
    "resume.education": "Εκπαίδευση",
    "contact.title": "Επικοινωνία",
    "contact.description": "Κλείσε ένα 30λεπτο ή στείλε μήνυμα.",
    "contact.email": "Email",
    "contact.phone": "Τηλέφωνο",
    "contact.optional": "προαιρετικό",
    "contact.location": "Περιοχή",
    "contact.book": "Κλείσε ένα 30λεπτο",
    "contact.orMessage": "Ή στείλε μήνυμα",
    "contact.call": "Κλήση",
    "contact.name": "Όνομα",
    "contact.subject": "Θέμα",
    "contact.message": "Μήνυμα",
    "contact.send": "Αποστολή μηνύματος",
    "contact.sending": "Γίνεται αποστολή...",
    "contact.success": "Το μήνυμα στάλθηκε!",
    "contact.success.desc": "Ευχαριστώ για το μήνυμα. Θα σου απαντήσω σύντομα.",
    "footer.rights": "Με επιφύλαξη παντός δικαιώματος.",
    "language": "Ελληνικά"
  }
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  // The Greek landing page (/el) is server-rendered in Greek so crawlers can read it.
  const isGreekRoute = pathname === "/el" || pathname?.startsWith("/el/")
  const [preferredLanguage, setPreferredLanguage] = useState<Language>("en")
  const [hasLoadedPreference, setHasLoadedPreference] = useState(false)
  const language: Language = isGreekRoute ? "el" : preferredLanguage

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key
  }

  const setLanguage = (next: Language) => {
    setPreferredLanguage(next)
    localStorage.setItem("language", next)

    if (pathname === "/" && next === "el") {
      router.push("/el")
      return
    }
    if (pathname === "/el" && next === "en") {
      router.push("/")
      return
    }
    if (pathname?.startsWith("/el/work/") && next === "en") {
      const slug = pathname.slice("/el/work/".length).split("/")[0]
      router.push(slug ? `/work/${slug}` : "/work")
      return
    }
    if (pathname?.startsWith("/work/") && next === "el") {
      const slug = pathname.slice("/work/".length).split("/")[0]
      if (slug && GREEK_CASE_STUDY_SLUGS.includes(slug)) {
        router.push(`/el/work/${slug}`)
      }
      return
    }
    if (pathname === "/services" && next === "el") {
      router.push("/el/services")
      return
    }
    if (pathname === "/el/services" && next === "en") {
      router.push("/services")
      return
    }
    if (pathname?.startsWith("/el/services/") && next === "en") {
      const slug = pathname.slice("/el/services/".length).split("/")[0]
      router.push(slug ? `/services/${slug}` : "/services")
      return
    }
    if (pathname?.startsWith("/services/") && next === "el") {
      const slug = pathname.slice("/services/".length).split("/")[0]
      router.push(slug ? `/el/services/${slug}` : "/el/services")
      return
    }
    if (pathname === "/writing" && next === "el") {
      router.push("/el/writing")
      return
    }
    if (pathname === "/el/writing" && next === "en") {
      router.push("/writing")
      return
    }
    if (pathname?.startsWith("/el/writing/") && next === "en") {
      const slug = pathname.slice("/el/writing/".length).split("/")[0]
      router.push(slug ? `/writing/${slug}` : "/writing")
      return
    }
    if (pathname?.startsWith("/writing/") && next === "el") {
      const slug = pathname.slice("/writing/".length).split("/")[0]
      router.push(slug ? `/el/writing/${slug}` : "/el/writing")
    }
  }

  useEffect(() => {
    const savedLanguage = localStorage.getItem("language")
    if (savedLanguage === "en" || savedLanguage === "el") {
      setPreferredLanguage(savedLanguage)
    }
    setHasLoadedPreference(true)
  }, [])

  useEffect(() => {
    if (!hasLoadedPreference) {
      return
    }
    if (isGreekRoute) {
      if (preferredLanguage !== "el") {
        setPreferredLanguage("el")
      }
      localStorage.setItem("language", "el")
    } else {
      localStorage.setItem("language", preferredLanguage)
    }
    document.documentElement.lang = language
  }, [hasLoadedPreference, isGreekRoute, language, preferredLanguage])

  const basePath = isGreekRoute ? "/el" : ""

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, basePath }}>{children}</LanguageContext.Provider>
  )
}

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
