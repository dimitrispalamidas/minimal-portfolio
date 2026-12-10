"use client"

import { createContext, useContext, useState, useEffect } from "react"
import { usePathname, useRouter } from "next/navigation"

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
    "hero.description": "I build AI agents, voice assistants, and full-stack web apps — from idea to production.",
    "hero.contact": "Get in touch",
    "hero.work": "View my work",
    "about.title": "About Me",
    "about.subtitle": "Who I Am",
    "about.paragraph1": "I'm a Full Stack & AI Engineer in Athens, Greece. I build production AI systems, web apps, and end-to-end digital products.",
    "about.paragraph2": "At CloudFin I build document AI and LLM systems for the Greek public sector. Alongside that, I build AI agents, voice assistants, RAG workflows, booking platforms, e-commerce, and business tools with Python, FastAPI, Next.js, OpenAI, Claude, and MCP.",
    "about.paragraph3": "Have a product or project in mind? Let's talk.",
    "skills.title": "What I ship",
    "skills.description": "AI agents, voice AI, backend, and full-stack web products.",
    "skills.frontend": "System Design",
    "skills.frontend.desc": "Architecture, technical direction, and implementation plans from idea to production.",
    "skills.uiux": "Frontend & UX",
    "skills.uiux.desc": "Interfaces in Next.js, React, and TypeScript that are clear, fast, and usable.",
    "skills.mobile": "AI Agents & LLMs",
    "skills.mobile.desc": "AI agents, realtime voice assistants (Twilio & OpenAI), RAG, document AI, MCP, and business automations.",
    "skills.fullstack": "Backend & Full Stack",
    "skills.fullstack.desc": "Python, FastAPI, PostgreSQL/Supabase, API integrations, payments, and the full app around them.",
    "projects.title": "My Projects",
    "projects.description": "Enterprise systems and end-to-end products.",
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
    "work.programs": "The programs",
    "services.title": "The range I actually ship",
    "services.description": "Sites, full stack products, and production AI. Simple when the job is simple. Forward-deployed when it has to run in a real organisation.",
    "faq.title": "FAQ",
    "contact.error": "Message not sent",
    "contact.error.desc": "The contact service is temporarily unavailable. Email me at palamidas.dim@gmail.com.",
    "resume.title": "Experience",
    "resume.description": "Roles and independent work, in chronological order.",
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
    "hero.description": "Φτιάχνω AI agents, φωνητικούς βοηθούς και ολοκληρωμένες web εφαρμογές — από την ιδέα μέχρι το production.",
    "hero.contact": "Επικοινωνία",
    "hero.work": "Δες τη δουλειά μου",
    "about.title": "Σχετικά με εμένα",
    "about.subtitle": "Ποιος είμαι",
    "about.paragraph1": "Είμαι Full Stack & AI Engineer στην Αθήνα. Φτιάχνω συστήματα AI, web εφαρμογές και ολοκληρωμένα ψηφιακά προϊόντα.",
    "about.paragraph2": "Στη CloudFin χτίζω συστήματα Document AI και LLMs για το ελληνικό δημόσιο. Παράλληλα αναπτύσσω από την αρχή ως το τέλος AI agents, φωνητικούς βοηθούς, αυτοματισμούς επιχειρήσεων, συστήματα κρατήσεων και e-shops με Python, FastAPI, Next.js, OpenAI, Claude και MCP.",
    "about.paragraph3": "Έχεις κάποιο project ή ιδέα στο μυαλό σου; Ας μιλήσουμε.",
    "skills.title": "Τι κάνω",
    "skills.description": "AI agents, φωνητικοί βοηθοί, backend και full-stack εφαρμογές.",
    "skills.frontend": "System Design",
    "skills.frontend.desc": "Αρχιτεκτονική, τεχνικές αποφάσεις και πλάνο υλοποίησης, από την ιδέα μέχρι το production.",
    "skills.uiux": "Frontend & UX",
    "skills.uiux.desc": "Διεπαφές σε Next.js, React και TypeScript — καθαρές, γρήγορες και εύχρηστες.",
    "skills.mobile": "AI Agents & LLMs",
    "skills.mobile.desc": "AI agents, φωνητικοί βοηθοί σε πραγματικό χρόνο (Twilio & OpenAI), RAG, document AI, MCP και αυτοματισμοί.",
    "skills.fullstack": "Backend & Full Stack",
    "skills.fullstack.desc": "Python, FastAPI, PostgreSQL/Supabase, API integrations, πληρωμές και η εφαρμογή γύρω τους.",
    "projects.title": "Τα έργα μου",
    "projects.description": "Enterprise συστήματα και ανεξάρτητα έργα.",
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
    "work.programs": "Τα προγράμματα",
    "services.title": "Τι αναλαμβάνω",
    "services.description": "Sites, full stack προϊόντα και AI σε production. Απλά, όταν η δουλειά είναι απλή. Δίπλα στην ομάδα, όταν πρέπει να δουλέψει μέσα σε πραγματικό οργανισμό.",
    "faq.title": "Συχνές ερωτήσεις",
    "contact.error": "Το μήνυμα δεν στάλθηκε",
    "contact.error.desc": "Η υπηρεσία επικοινωνίας δεν είναι διαθέσιμη αυτή τη στιγμή. Στείλε μου email στο palamidas.dim@gmail.com.",
    "resume.title": "Εμπειρία",
    "resume.description": "Επαγγελματική πορεία και ανεξάρτητα έργα, με χρονολογική σειρά.",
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
    // Leaving Greek on /el means going back to the English home page.
    if (isGreekRoute && next === "en") {
      router.push("/")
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
    if (!isGreekRoute) {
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
