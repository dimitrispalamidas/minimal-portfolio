import type { LocalizedText } from "@/lib/projects"

export interface ServiceFaq {
  question: LocalizedText
  answer: LocalizedText
}

export interface ServiceOffering {
  slug: string
  title: LocalizedText
  metaTitle: LocalizedText
  metaDescription: LocalizedText
  eyebrow: LocalizedText
  summary: LocalizedText
  forWho: LocalizedText
  deliverables: { en: string[]; el: string[] }
  stack: string[]
  timeline: LocalizedText
  relatedSlugs: string[]
  faqs: ServiceFaq[]
}

export const services: ServiceOffering[] = [
  {
    slug: "ai-agents",
    title: {
      en: "AI Agents, Hybrid RAG & Document AI",
      el: "AI Agents, Hybrid RAG & Document AI",
    },
    metaTitle: {
      en: "Freelance AI Agents, RAG & Document AI Engineer, Athens",
      el: "AI Agents, RAG & Αυτοματισμοί AI για Επιχειρήσεις | Αθήνα",
    },
    metaDescription: {
      en: "Production LLM applications, tool-calling AI agents, Hybrid RAG over company data, and Document AI pipelines built by a freelance AI Engineer in Athens, Greece.",
      el: "Ανάπτυξη παραγωγικών AI agents, Hybrid RAG πάνω στα δεδομένα της επιχείρησης και Document AI pipelines από AI Engineer στην Αθήνα.",
    },
    eyebrow: {
      en: "Production AI Engineering",
      el: "Παραγωγικά Συστήματα AI",
    },
    summary: {
      en: "I build AI features and standalone LLM systems that hold up in production: strict schema validation, Hybrid RAG over your own catalogs or documents, guarded tool calling via MCP, and automated evaluation suites so outputs stay reliable after launch.",
      el: "Χτίζω εφαρμογές LLM και AI agents που αντέχουν σε πραγματική χρήση: αυστηρά structured outputs, Hybrid RAG πάνω στους δικούς σας καταλόγους ή έγγραφα, ασφαλές tool calling μέσω MCP και evaluation suites ώστε η ακρίβεια να μη χαλάει στην πορεία.",
    },
    forWho: {
      en: "SaaS teams adding an AI copilot to an existing product, B2B companies processing PDFs/invoices/technical catalogs manually, and service teams automating first-level phone or chat support.",
      el: "Ομάδες SaaS που θέλουν AI copilot μέσα στο προϊόν τους, B2B επιχειρήσεις που επεξεργάζονται χειροκίνητα PDF, τιμοκαταλόγους ή έγγραφα, και ομάδες υποστήριξης που θέλουν αυτοματοποίηση πρώτου επιπέδου σε chat ή τηλέφωνο.",
    },
    deliverables: {
      en: [
        "Hybrid RAG pipelines combining pgvector semantic search, PostgreSQL pg_trgm fuzzy matching, and structured tool calling over Greek and English data",
        "Document AI extraction and validation workflows (PDF, Word, Excel, scans) with confidence thresholds and human-in-the-loop review queues",
        "Tool-calling AI agents and Model Context Protocol (MCP) assistants connected safely to read-only SQL, ERP, or internal APIs",
        "Real-time voice and chat support agents (Twilio, OpenAI Realtime, Azure OpenAI, Google Vertex AI) with clean handoff to human staff",
        "Golden evaluation datasets and CI regression checks so prompt or model updates do not silently break accuracy",
      ],
      el: [
        "Hybrid RAG pipelines (pgvector semantic search + PostgreSQL pg_trgm + tool calling) σε ελληνικά και αγγλικά δεδομένα, τιμοκαταλόγους και βάσεις γνώσης",
        "Document AI pipelines εξαγωγής και ελέγχου εγγράφων (PDF, Word, Excel, σαρωμένα) με κανόνες εγκυρότητας και ουρά ανθρώπινου ελέγχου (HITL)",
        "AI agents με tool calling και Model Context Protocol (MCP) συνδεδεμένους με ασφάλεια σε read-only SQL, ERP ή εσωτερικά APIs",
        "Φωνητικούς και chat AI agents υποστήριξης (Twilio, OpenAI Realtime, Azure OpenAI, Google Vertex AI) με ομαλή μεταφορά σε άνθρωπο",
        "Evaluation suites και αυτοματοποιημένους ελέγχους ποιότητας πριν από κάθε αλλαγή σε prompt ή μοντέλο",
      ],
    },
    stack: [
      "Python",
      "FastAPI",
      "TypeScript",
      "Next.js",
      "Azure OpenAI",
      "Google Vertex AI (Gemini)",
      "OpenAI Realtime",
      "Pydantic AI",
      "MCP",
      "PostgreSQL (pgvector, pg_trgm)",
      "Twilio",
    ],
    timeline: {
      en: "Typical scope: 2 to 4 weeks for a focused AI copilot, RAG workflow, or document pipeline integrated into an existing stack; 4 to 8 weeks for an end-to-end AI product.",
      el: "Ενδεικτικός χρόνος: 2 έως 4 εβδομάδες για εστιασμένο AI copilot, RAG ή document pipeline πάνω σε υπάρχον σύστημα, και 4 έως 8 εβδομάδες για ολοκληρωμένο AI προϊόν.",
    },
    relatedSlugs: ["cloudfin", "qbonet-copilot", "callagent"],
    faqs: [
      {
        question: {
          en: "Can you integrate AI into our existing web app or database without rebuilding everything?",
          el: "Μπορείς να ενσωματώσεις AI στην υπάρχουσα εφαρμογή ή βάση μας χωρίς να τη χτίσουμε από την αρχή;",
        },
        answer: {
          en: "Yes. Most projects start by exposing a focused Python/FastAPI or Next.js API layer next to your existing PostgreSQL, SQL Server, or REST backend, with read-only permissions and strict schema guards.",
          el: "Ναι. Στις περισσότερες περιπτώσεις στήνουμε ένα καθαρό API layer σε Python/FastAPI ή Next.js δίπλα στην υπάρχουσα βάση (PostgreSQL, SQL Server) ή στο ERP/CRM σας, με read-only πρόσβαση και αυστηρούς ελέγχους.",
        },
      },
      {
        question: {
          en: "How do you prevent an AI assistant from hallucinating prices, codes, or company rules?",
          el: "Πώς αποφεύγουμε να βγάζει το AI λάθος τιμές, κωδικούς ή κανόνες της επιχείρησης;",
        },
        answer: {
          en: "Deterministic logic stays in code, never in prompts. The LLM handles language understanding and tool selection, while pricing, calculations, and validation rules run in TypeScript or Python against verified database records.",
          el: "Η επιχειρησιακή λογική μένει πάντα σε κώδικα, όχι στο prompt. Το LLM αναλαμβάνει την κατανόηση και την επιλογή εργαλείων, ενώ οι τιμές, οι υπολογισμοί και οι κανόνες τρέχουν ντετερμινιστικά σε TypeScript ή Python πάνω στα πραγματικά δεδομένα της βάσης.",
        },
      },
      {
        question: {
          en: "Do these AI systems work reliably in Greek?",
          el: "Δουλεύουν αξιόπιστα αυτά τα συστήματα στα ελληνικά;",
        },
        answer: {
          en: "Yes. Greek has inflection, accents, and domain terminology that break naive vector search. Combining semantic embeddings with PostgreSQL trigram matching (pg_trgm), Greek query normalization, and golden test sets solves that in production.",
          el: "Ναι. Τα ελληνικά έχουν κλίσεις, τόνους και τεχνική ορολογία όπου το απλό vector search συχνά αστοχεί. Συνδυάζοντας semantic embeddings με PostgreSQL pg_trgm, κανονικοποίηση ελληνικών όρων και σετ δοκιμών, η ανάκτηση δουλεύει σταθερά σε production.",
        },
      },
      {
        question: {
          en: "Where do our documents and customer data stay hosted?",
          el: "Πού φιλοξενούνται τα έγγραφα και τα δεδομένα των πελατών μας;",
        },
        answer: {
          en: "Inside EU regions on Azure OpenAI, Google Vertex AI (EU endpoints), and your own PostgreSQL/Supabase infrastructure, with zero training on client data.",
          el: "Σε ευρωπαϊκά data centers (Azure OpenAI EU, Google Vertex AI EU) και στη δική σας βάση PostgreSQL/Supabase, χωρίς να χρησιμοποιούνται τα δεδομένα σας για εκπαίδευση μοντέλων.",
        },
      },
      {
        question: {
          en: "Do you work with companies outside Greece as well?",
          el: "Αναλαμβάνεις έργα μόνο στην Αθήνα ή και εκτός Ελλάδας;",
        },
        answer: {
          en: "Yes. I am based in Athens and work across Greece (Athens, Attica, Peloponnese) and remotely with European and US teams in English.",
          el: "Βρίσκομαι στην Αθήνα και δουλεύω με επιχειρήσεις σε όλη την Ελλάδα (Αθήνα, Αττική, Πελοπόννησο) καθώς και απομακρυσμένα με ομάδες στο εξωτερικό στα αγγλικά.",
        },
      },
    ],
  },
  {
    slug: "web-apps",
    title: {
      en: "Custom Web Apps, B2B SaaS & Business Tools",
      el: "Custom Web Εφαρμογές, B2B SaaS & Εργαλεία Επιχειρήσεων",
    },
    metaTitle: {
      en: "Freelance Full-Stack Web App & B2B SaaS Developer, Athens",
      el: "Κατασκευή Web Εφαρμογών & B2B SaaS | Full Stack Developer Αθήνα",
    },
    metaDescription: {
      en: "End-to-end Next.js, TypeScript, Python, and Supabase web applications, B2B quoting/invoicing tools, and multi-tenant SaaS built by a freelance engineer in Athens.",
      el: "Ανάπτυξη custom web εφαρμογών, B2B SaaS, συστημάτων προσφορών/κοστολόγησης και dashboards σε Next.js, TypeScript, Python και Supabase.",
    },
    eyebrow: {
      en: "Full-Stack Product Engineering",
      el: "Full-Stack Ανάπτυξη Προϊόντων",
    },
    summary: {
      en: "I build fast, maintainable web applications and internal business software from architecture to production: multi-organization SaaS, quoting and costing workspaces, customer portals, PDF/Excel exports, and role-based permissions.",
      el: "Αναπτύσσω γρήγορες και καθαρές web εφαρμογές και εσωτερικά εργαλεία επιχειρήσεων από την αρχιτεκτονική μέχρι το production: multi-org SaaS, συστήματα κοστολόγησης και προσφορών, portals πελατών, εξαγωγές PDF/Excel και διαχείριση ρόλων.",
    },
    forWho: {
      en: "Founders shipping an MVP or scaling a B2B SaaS, and established Greek businesses replacing scattered Excel sheets with one tailored web application.",
      el: "Founders που θέλουν να βγάλουν MVP ή να επεκτείνουν ένα B2B SaaS, και ελληνικές επιχειρήσεις που θέλουν να αντικαταστήσουν τα σκόρπια Excel με μία custom εφαρμογή στα μέτρα τους.",
    },
    deliverables: {
      en: [
        "Multi-organization B2B SaaS workspaces with authentication, role-based access control (RBAC), and PostgreSQL Row Level Security",
        "Custom quoting, costing, invoicing, and order management tools with branded PDF and Excel exports",
        "Clean REST and realtime APIs in Next.js App Router, FastAPI, or Node.js connected to PostgreSQL/Supabase",
        "API integrations with ERP/CRM platforms, payment gateways (Viva Wallet, Stripe), banking feeds, and AADE myDATA",
        "Production deployment on Vercel or Docker/cloud infrastructure with automated checks and clear handover",
      ],
      el: [
        "Multi-organization B2B SaaS εφαρμογές με authentication, ρόλους χρηστών (RBAC) και PostgreSQL Row Level Security",
        "Εφαρμογές κοστολόγησης, προσφορών, τιμολόγησης και διαχείρισης πελατών με εξαγωγή επαγγελματικών PDF και Excel",
        "Καθαρά REST και realtime APIs σε Next.js App Router, FastAPI ή Node.js πάνω σε PostgreSQL/Supabase",
        "Συνδέσεις με ERP/CRM, πληρωμές (Viva Wallet, Stripe), τράπεζες και ηλεκτρονική τιμολόγηση (AADE myDATA)",
        "Παραγωγικό deploy σε Vercel ή Docker/cloud με καθαρό κώδικα και πλήρη ιδιοκτησία από τον πελάτη",
      ],
    },
    stack: [
      "TypeScript",
      "Next.js (App Router)",
      "React",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Supabase",
      "Tailwind CSS",
      "Stripe",
      "Viva Wallet",
    ],
    timeline: {
      en: "Typical scope: 3 to 6 weeks for a focused internal business tool or SaaS MVP, shipped in weekly working milestones so you can test real flows early.",
      el: "Ενδεικτικός χρόνος: 3 έως 6 εβδομάδες για ένα στοχευμένο εργαλείο επιχείρησης ή SaaS MVP, με εβδομαδιαία παραδοτέα σε live preview.",
    },
    relatedSlugs: ["qbonet-copilot", "lazos", "personal-finance"],
    faqs: [
      {
        question: {
          en: "Do we own the full source code and infrastructure?",
          el: "Η επιχείρηση έχει πλήρη ιδιοκτησία του κώδικα και των δεδομένων;",
        },
        answer: {
          en: "Yes, 100%. Everything is built in a clean GitHub repository under your organization and deployed on your own cloud/database accounts with zero vendor lock-in.",
          el: "Ναι, 100%. Ο κώδικας παραδίδεται σε καθαρό GitHub repository στον δικό σας λογαριασμό και το deploy γίνεται στις δικές σας υποδομές χωρίς κανένα κλείδωμα.",
        },
      },
      {
        question: {
          en: "Can you jump into an existing Next.js, React, or Python codebase?",
          el: "Μπορείς να μπεις σε υπάρχον codebase (Next.js, React, Angular ή Python);",
        },
        answer: {
          en: "Yes. I regularly join existing codebases to ship complex features (like multi-org permissions, AI assistants, or PDF engines), fix production bottlenecks, or finish stalled builds.",
          el: "Ναι. Συνεργάζομαι συχνά πάνω σε υπάρχοντα codebases για να παραδώσω σύνθετα features (π.χ. δικαιώματα οργανισμών, AI assistants, PDF/Excel flows) ή να ξεμπλοκάρω εφαρμογές που έχουν κολλήσει.",
        },
      },
      {
        question: {
          en: "How do you structure pricing for freelance projects?",
          el: "Πώς γίνεται η κοστολόγηση για ένα freelance έργο;",
        },
        answer: {
          en: "Either fixed-scope per milestone once we agree on exact deliverables, or an hourly/weekly engineering retainer for ongoing product development.",
          el: "Είτε με σταθερό κόστος ανά milestone αφού ορίσουμε ακριβώς το scope, είτε με ωριαία/εβδομαδιαία συνεργασία όταν υπάρχει συνεχής εξέλιξη προϊόντος.",
        },
      },
      {
        question: {
          en: "Can the app generate Greek PDF quotes, invoices, and Excel reports cleanly?",
          el: "Υποστηρίζονται ελληνικά PDF προσφορών, τιμολογίων και εξαγωγές Excel;",
        },
        answer: {
          en: "Yes. Full Greek typography, VAT calculations, customer directories, and structured PDF/Excel exports are standard in the B2B tools I build.",
          el: "Ναι. Πλήρης υποστήριξη ελληνικής τυπογραφίας, υπολογισμών ΦΠΑ, αρχείου πελατών και καθαρών εξαγωγών σε PDF και Excel.",
        },
      },
      {
        question: {
          en: "What happens after launch if we need maintenance or new features?",
          el: "Τι γίνεται μετά το launch αν χρειαστούμε υποστήριξη ή νέα features;",
        },
        answer: {
          en: "I provide post-launch support and can stay available on an on-demand or monthly basis, while keeping the codebase documented so any engineer can work on it.",
          el: "Υπάρχει υποστήριξη μετά το launch (είτε κατά περίπτωση είτε με μηνιαίο πλάνο), ενώ ο κώδικας παραμένει καθαρός και τεκμηριωμένος.",
        },
      },
    ],
  },
  {
    slug: "web-ecommerce",
    title: {
      en: "Websites, E-Commerce & Booking Platforms",
      el: "Ιστοσελίδες, E-Commerce & Πλατφόρμες Κρατήσεων",
    },
    metaTitle: {
      en: "Custom Next.js Websites, E-Shops & Booking Platforms | Athens",
      el: "Κατασκευή Ιστοσελίδων, E-Shop & Booking Platforms | Αθήνα",
    },
    metaDescription: {
      en: "Fast bilingual EL/EN websites, custom Next.js e-commerce stores, and direct booking platforms with Viva Wallet and Stripe built in Athens, Greece.",
      el: "Γρήγορες δίγλωσσες (EL/EN) ιστοσελίδες, custom e-shops και πλατφόρμες κρατήσεων με Viva Wallet, Stripe και τεχνικό SEO στην Αθήνα.",
    },
    eyebrow: {
      en: "Websites, E-Shops & Direct Booking",
      el: "Websites, E-Shops & Κρατήσεις",
    },
    summary: {
      en: "Custom-coded, fast bilingual (EL/EN) websites, e-commerce storefronts, and short-term rental or service booking platforms built with Next.js, real technical SEO/GEO, and Greek payment providers.",
      el: "Custom, ταχύτατες δίγλωσσες (EL/EN) ιστοσελίδες, e-shops και πλατφόρμες κρατήσεων σε Next.js, με πραγματικό τεχνικό SEO/GEO και συνδέσεις με Viva Wallet και Stripe.",
    },
    forWho: {
      en: "Local businesses, hospitality/rental managers, and retail brands that want a fast, custom site or booking platform without slow WordPress plugin bloat.",
      el: "Επιχειρήσεις, διαχειριστές καταλυμάτων και brands που θέλουν ένα γρήγορο, αξιόπιστο site, e-shop ή σύστημα κρατήσεων χωρίς τα βαριά plugins του WordPress.",
    },
    deliverables: {
      en: [
        "Bilingual (EL/EN) brand websites and product catalogs built with Next.js for instant load times and Core Web Vitals",
        "Direct booking platforms with live availability calendars, pricing rules, automated emails, and Viva Wallet or Stripe checkout",
        "Custom full-stack e-commerce storefronts with category filtering, cart/checkout, shipping rules, and admin management",
        "Complete technical SEO and Local SEO setup: structured JSON-LD data, sitemaps, hreflang, OpenGraph, and Google/Bing indexing",
        "Clean mobile-first UX built to convert visitors into direct bookings, calls, or inquiries",
      ],
      el: [
        "Δίγλωσσες (EL/EN) εταιρικές ιστοσελίδες και κατάλογοι προϊόντων σε Next.js με κορυφαία ταχύτητα και Core Web Vitals",
        "Πλατφόρμες απευθείας κρατήσεων με ημερολόγια διαθεσιμότητας, κανόνες τιμολόγησης, αυτόματα emails και Viva Wallet ή Stripe",
        "Custom full-stack e-shops με φίλτρα, καλάθι, checkout, αποστολές και admin panel διαχείρισης",
        "Πλήρες τεχνικό SEO και Local SEO: JSON-LD structured data, sitemaps, hreflang, OpenGraph και σωστή καταχώρηση σε Google/Bing",
        "Καθαρό mobile-first UX σχεδιασμένο να φέρνει κρατήσεις, τηλέφωνα και αιτήματα πελατών",
      ],
    },
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Viva Wallet",
      "Stripe",
      "Technical SEO & JSON-LD",
    ],
    timeline: {
      en: "Typical scope: 1 to 2 weeks for a bilingual brand website; 3 to 5 weeks for a custom e-shop or direct booking platform.",
      el: "Ενδεικτικός χρόνος: 1 έως 2 εβδομάδες για δίγλωσση εταιρική ιστοσελίδα, και 3 έως 5 εβδομάδες για custom e-shop ή πλατφόρμα κρατήσεων.",
    },
    relatedSlugs: ["enjoy-sleep", "gothelocalway", "messinian-stays", "tinkerbell"],
    faqs: [
      {
        question: {
          en: "Why build with Next.js instead of a generic WordPress template?",
          el: "Γιατί σε Next.js αντί για ένα έτοιμο template σε WordPress;",
        },
        answer: {
          en: "Next.js sites load almost instantly, require no constant plugin security patches, score higher on Core Web Vitals and SEO, and let us add custom booking flows or AI features cleanly whenever you grow.",
          el: "Οι σελίδες σε Next.js φορτώνουν ακαριαία, δεν σπάνε από updates σε plugins, πετυχαίνουν πολύ καλύτερο SEO/Core Web Vitals και επιτρέπουν να προσθέσουμε όποτε θέλετε custom κρατήσεις ή AI features.",
        },
      },
      {
        question: {
          en: "Do you integrate Greek payment providers like Viva Wallet?",
          el: "Υποστηρίζεις ελληνικούς παρόχους πληρωμών όπως η Viva Wallet;",
        },
        answer: {
          en: "Yes. I have built production payment and checkout flows with both Viva Wallet (Smart Checkout & webhooks) and Stripe.",
          el: "Ναι. Έχω υλοποιήσει κανονικές ροές πληρωμών τόσο με Viva Wallet (Smart Checkout & webhooks) όσο και με Stripe.",
        },
      },
      {
        question: {
          en: "Is Greek and English SEO included out of the box?",
          el: "Περιλαμβάνεται δίγλωσσο SEO (ελληνικά και αγγλικά);",
        },
        answer: {
          en: "Yes. Every site ships with proper URL structure, hreflang alternates, canonical tags, sitemap.xml, LocalBusiness/Product JSON-LD, and Search Console setup.",
          el: "Ναι. Κάθε έργο παραδίδεται με σωστή δομή URLs, hreflang, canonical tags, sitemap.xml, JSON-LD structured data και σύνδεση με Google Search Console.",
        },
      },
      {
        question: {
          en: "Can we update products, prices, or availability ourselves?",
          el: "Θα μπορούμε να αλλάζουμε μόνοι μας προϊόντα, τιμές ή διαθεσιμότητα;",
        },
        answer: {
          en: "Yes. For e-shops and booking platforms I include a straightforward admin dashboard tailored to your workflow so your team can update catalog items, orders, or calendars without touching code.",
          el: "Ναι. Για e-shops και συστήματα κρατήσεων παραδίδεται απλό admin dashboard στα μέτρα σας ώστε να ενημερώνετε προϊόντα, παραγγελίες ή ημερολόγια χωρίς να ακουμπάτε κώδικα.",
        },
      },
      {
        question: {
          en: "Can you also add an AI assistant or smart search on top of a catalog or booking site?",
          el: "Μπορεί να μπει και AI βοηθός ή έξυπνη αναζήτηση πάνω στον κατάλογο ή στις κρατήσεις;",
        },
        answer: {
          en: "Yes. Because the site is custom-built in Next.js, adding a date-aware booking assistant or semantic product search on top of your catalog is straightforward.",
          el: "Ναι. Επειδή η πλατφόρμα είναι custom σε Next.js, μπορούμε να προσθέσουμε εύκολα AI βοηθό κρατήσεων ή έξυπνη αναζήτηση πάνω στον κατάλογό σας.",
        },
      },
    ],
  },
  {
    slug: "code-audit",
    title: {
      en: "Code Review, AI App Completion & Production Launch",
      el: "Ολοκλήρωση Εφαρμογών, Code Review & Production Launch",
    },
    metaTitle: {
      en: "Code Review, AI Prototype Rescue & App Completion | Athens",
      el: "Code Review, Ολοκλήρωση Εφαρμογών AI & Production | Αθήνα",
    },
    metaDescription: {
      en: "Senior code review, security audit, refactoring, and production completion for web and AI apps started with ChatGPT, Claude, Lovable, Cursor, v0, or Replit.",
      el: "Έλεγχος κώδικα (code review), ασφάλεια, refactoring και ολοκλήρωση σε production για εφαρμογές που ξεκίνησαν με AI (ChatGPT, Claude, Lovable, Cursor, v0, Replit).",
    },
    eyebrow: {
      en: "Prototype to Production",
      el: "Από Prototype σε Production",
    },
    summary: {
      en: "Started an app with AI tools (ChatGPT, Claude, Lovable, Cursor, v0, Replit) or a previous developer and hit a wall at 80%? I audit the codebase, fix security and architecture gaps, and finish the remaining engineering so you can launch safely.",
      el: "Ξεκίνησες μια εφαρμογή με εργαλεία AI (ChatGPT, Claude, Lovable, Cursor, v0, Replit) ή με προηγούμενη ομάδα και κόλλησε στο 80%; Αναλαμβάνω τον έλεγχο του κώδικα, διορθώνω κενά ασφαλείας και αρχιτεκτονικής και ολοκληρώνω το έργο μέχρι το production.",
    },
    forWho: {
      en: "Founders and businesses with a working prototype or stalled codebase that needs an experienced engineer to review the code, harden security, and ship it to real users.",
      el: "Founders και επιχειρήσεις που έχουν ήδη ένα πρώτο prototype ή ημιτελές codebase και χρειάζονται επαγγελματία μηχανικό για code review, θωράκιση ασφαλείας και κανονικό launch.",
    },
    deliverables: {
      en: [
        "Architecture and security audit: exposed API keys, authentication flows, role permissions, and PostgreSQL/Supabase Row Level Security (RLS)",
        "Actionable written review ranking critical blockers, data-loss risks, and quick wins before you go live",
        "Targeted refactoring and completion of unfinished backend, payment (Stripe, Viva Wallet), or database flows without throwing away working code",
        "Hardening fragile AI prompts into reliable production pipelines with strict JSON/Zod schemas, cost limits, and error handling",
        "Production deployment setup (Vercel, Docker, cloud), environment separation, and clean GitHub handover",
      ],
      el: [
        "Έλεγχος αρχιτεκτονικής και ασφαλείας: εκτεθειμένα API keys, authentication, ρόλοι χρηστών και PostgreSQL/Supabase Row Level Security (RLS)",
        "Γραπτό report προτεραιοτήτων με τα κρίσιμα σημεία που πρέπει να διορθωθούν πριν βγει η εφαρμογή σε πραγματικούς χρήστες",
        "Στοχευμένο refactoring και ολοκλήρωση ημιτελών ροών σε backend, πληρωμές (Viva Wallet, Stripe) και βάση δεδομένων, κρατώντας ό,τι ήδη δουλεύει",
        "Μετατροπή εύθραυστων AI prompts σε σταθερά production pipelines με αυστηρά JSON/Zod schemas, έλεγχο κόστους και σωστό error handling",
        "Στήσιμο παραγωγικού περιβάλλοντος (Vercel, Docker, cloud), διαχωρισμός staging/production και καθαρή παράδοση σε GitHub",
      ],
    },
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Python",
      "FastAPI",
      "Supabase (RLS & Auth)",
      "PostgreSQL",
      "Stripe & Viva Wallet",
    ],
    timeline: {
      en: "Typical scope: 2 to 3 days for a standalone Code & Security Audit; 1 to 3 weeks to refactor, complete missing flows, and launch to production.",
      el: "Ενδεικτικός χρόνος: 2 έως 3 ημέρες για αυτοτελές Code & Security Audit, και 1 έως 3 εβδομάδες για ολοκλήρωση εκκρεμοτήτων και production launch.",
    },
    relatedSlugs: ["qbonet-copilot", "gothelocalway", "lazos"],
    faqs: [
      {
        question: {
          en: "Do I have to throw away the prototype I built with ChatGPT, Claude, Lovable, Cursor, v0, or Replit?",
          el: "Χρειάζεται να πετάξουμε όσα φτιάξαμε με ChatGPT, Claude, Lovable, Cursor, v0 ή Replit και να ξεκινήσουμε από το μηδέν;",
        },
        answer: {
          en: "Usually not. If the UI and core user flow already match what you want, we keep the frontend and iteratively replace only the fragile parts: database security (RLS), server-side validation, payment webhooks, and AI API calls.",
          el: "Συνήθως όχι. Αν το UI και η βασική ροή είναι αυτά που θέλετε, κρατάμε τη βάση της εφαρμογής και θωρακίζουμε στοχευμένα όσα σπάνε σε πραγματική χρήση: ασφάλεια βάσης (RLS), server-side ελέγχους, πληρωμές και AI κλήσεις.",
        },
      },
      {
        question: {
          en: "Can I book only a Code Review before deciding on further development?",
          el: "Μπορώ να ζητήσω μόνο ένα ανεξάρτητο Code Review πριν προχωρήσουμε σε αλλαγές;",
        },
        answer: {
          en: "Yes. You can start with a fixed-scope Code & Security Audit where I review your repository and database, deliver a clear checklist of risks and fixes, and walk you through the findings on a call.",
          el: "Ναι. Μπορούμε να ξεκινήσουμε με ένα αυτοτελές Code & Security Audit σε σταθερό κόστος, όπου ελέγχω το repository και τη βάση σας, σας παραδίδω αναλυτική λίστα ευρημάτων και τα συζητάμε σε call.",
        },
      },
      {
        question: {
          en: "What are the most common issues you find in AI-generated or rushed MVPs?",
          el: "Τι προβλήματα βρίσκεις πιο συχνά σε εφαρμογές που χτίστηκαν με AI εργαλεία ή γρήγορα MVPs;",
        },
        answer: {
          en: "Missing Supabase Row Level Security (allowing anyone to read or edit all rows), secret API keys shipped to the browser, client-side trust for pricing or credits, unvalidated LLM JSON outputs that crash the UI, and payment webhooks that do not handle retries.",
          el: "Ανοιχτούς πίνακες σε Supabase χωρίς Row Level Security (όπου όλοι βλέπουν ή αλλάζουν όλα τα δεδομένα), API keys εκτεθειμένα στον browser, υπολογισμούς τιμών στο frontend, AI απαντήσεις χωρίς schema validation που ρίχνουν το UI, και πληρωμές χωρίς ασφαλή webhooks.",
        },
      },
      {
        question: {
          en: "Can you also work alongside our existing developer or internal team?",
          el: "Μπορείς να συνεργαστείς και με τον υπάρχοντα developer ή την ομάδα μας;",
        },
        answer: {
          en: "Yes. I often jump in as a specialist for the AI architecture, database security, or complex backend/export features while your team continues owning the day-to-day product.",
          el: "Ναι. Πολύ συχνά μπαίνω στοχευμένα για την αρχιτεκτονική AI, την ασφάλεια της βάσης ή σύνθετα backend features, σε συνεργασία με την υπάρχουσα ομάδα σας.",
        },
      },
    ],
  },
]

export function getServiceBySlug(slug: string): ServiceOffering | undefined {
  return services.find((service) => service.slug === slug)
}
