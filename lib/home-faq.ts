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
      en: "Can you integrate AI into our existing software or database?",
      el: "Μπορείς να ενσωματώσεις AI στο υπάρχον λογισμικό ή στη βάση δεδομένων μας;",
    },
    answer: {
      en: "Yes. Most business projects start by adding a dedicated Python/FastAPI or Next.js service next to your current PostgreSQL, SQL Server, or ERP/CRM API, keeping deterministic business rules in code and using EU-hosted Azure OpenAI or Google Vertex AI with zero training on client data.",
      el: "Ναι. Στα περισσότερα εταιρικά έργα προσθέτουμε ένα καθαρό service σε Python/FastAPI ή Next.js δίπλα στην υπάρχουσα βάση (PostgreSQL, SQL Server) ή στο ERP/CRM, κρατώντας τους επιχειρησιακούς κανόνες σε κώδικα και χρησιμοποιώντας Azure OpenAI ή Google Vertex AI στην ΕΕ χωρίς εκπαίδευση πάνω στα δεδομένα σας.",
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
      en: "I am based in Athens, Greece and work with companies across Greece (Athens, Attica, Peloponnese) and remotely worldwide in English or Greek. Book a 30-minute intro call or send a message below to map out scope, milestones, and fixed or retainer pricing.",
      el: "Έχω έδρα την Αθήνα και συνεργάζομαι με επιχειρήσεις σε όλη την Ελλάδα (Αθήνα, Αττική, Πελοπόννησο) και απομακρυσμένα με ομάδες στο εξωτερικό. Κλείσε ένα 30λεπτο call ή στείλε μήνυμα παρακάτω για να ορίσουμε scope, χρονοδιάγραμμα και προσφορά.",
    },
  },
]
