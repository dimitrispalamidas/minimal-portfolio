import type { LocalizedText } from "@/lib/projects"

export interface HomeFaqItem {
  question: LocalizedText
  answer: LocalizedText
}

export const homeFaqs: HomeFaqItem[] = [
  {
    question: {
      en: "What kind of freelance projects do you take on?",
      el: "Τι είδους freelance έργα αναλαμβάνεις;",
    },
    answer: {
      en: "Production AI features and standalone LLM systems (AI agents, Hybrid RAG over company data, Document AI, MCP integrations), custom B2B web applications and SaaS in Next.js, TypeScript, Python/FastAPI, and PostgreSQL/Supabase, as well as fast bilingual websites, e-shops, and direct booking platforms.",
      el: "Παραγωγικά συστήματα AI (AI agents, Hybrid RAG πάνω σε εταιρικά δεδομένα, Document AI, συνδέσεις MCP), custom B2B web εφαρμογές και SaaS σε Next.js, TypeScript, Python/FastAPI και PostgreSQL/Supabase, καθώς και γρήγορες δίγλωσσες ιστοσελίδες, e-shops και πλατφόρμες κρατήσεων.",
    },
  },
  {
    question: {
      en: "Can you step into an existing codebase for code review, AI integration, or completing an unfinished app?",
      el: "Μπορείς να αναλάβεις υπάρχοντα κώδικα, code review ή ολοκλήρωση εφαρμογής που ξεκίνησε με AI;",
    },
    answer: {
      en: "Yes. If you already built a prototype with AI tools (ChatGPT, Claude, Lovable, Cursor, v0, Replit) or have an existing Next.js, React, or Python codebase, I can audit the code and database security (Supabase RLS, auth, exposed keys), refactor fragile parts, integrate production AI or payments, and take it safely to launch.",
      el: "Ναι. Αν έχετε ήδη ξεκινήσει μια εφαρμογή με εργαλεία AI (ChatGPT, Claude, Lovable, Cursor, v0, Replit) ή έχετε υπάρχον codebase σε Next.js, React ή Python, αναλαμβάνω έλεγχο κώδικα και ασφαλείας (Supabase RLS, auth, API keys), refactoring, ενσωμάτωση AI ή πληρωμών και ολοκλήρωση μέχρι το production.",
    },
  },
  {
    question: {
      en: "Who owns the source code, cloud accounts, and data?",
      el: "Σε ποιον ανήκουν ο κώδικας, οι λογαριασμοί cloud και τα δεδομένα;",
    },
    answer: {
      en: "You own 100% of the code and infrastructure. Repositories live under your GitHub organization, and cloud, database, and AI API accounts are set up directly under your company name with zero vendor lock-in.",
      el: "Στην επιχείρησή σας κατά 100%. Ο κώδικας παραδίδεται στον δικό σας λογαριασμό GitHub και οι λογαριασμοί cloud, βάσης δεδομένων και AI ανοίγουν απευθείας στο όνομα της εταιρείας σας, χωρίς κανένα κλείδωμα.",
    },
  },
  {
    question: {
      en: "Where are you based and how do we start a project?",
      el: "Πού βρίσκεσαι και πώς ξεκινάμε μια συνεργασία;",
    },
    answer: {
      en: "I am based in Athens, Greece and work as an external partner with businesses across Greece (Athens, Attica, Peloponnese) and remotely in English or Greek. Book a 30-minute intro call or send a message below to map out scope, deliverables, and timeline.",
      el: "Έχω έδρα την Αθήνα και συνεργάζομαι ως εξωτερικός συνεργάτης με επιχειρήσεις σε όλη την Ελλάδα (Αθήνα, Αττική, Πελοπόννησο) και απομακρυσμένα. Κλείσε ένα 30λεπτο call ή στείλε μήνυμα παρακάτω για να ορίσουμε scope, παραδοτέα και χρονοδιάγραμμα.",
    },
  },
]
