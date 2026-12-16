export type ProjectCategory = "webapp" | "landing" | "ecommerce" | "ai" | "business"

export type LocalizedText = { en: string; el: string }

export type ProjectStatus = "production" | "live" | "prototype" | "personal"

export type ProjectRole = "built" | "contributor"

export const PROJECT_STATUS_LABEL: Record<ProjectStatus, LocalizedText> = {
  production: { en: "In production", el: "Σε production" },
  live: { en: "Live", el: "Live" },
  prototype: { en: "UI prototype", el: "UI prototype" },
  personal: { en: "Personal product", el: "Προσωπικό προϊόν" },
}

export const PROJECT_ROLE_LABEL: Record<ProjectRole, LocalizedText> = {
  built: { en: "Built end-to-end", el: "Εξ ολοκλήρου δικό μου" },
  contributor: { en: "Core contributor", el: "Core contributor" },
}

export interface ProjectProgram {
  name: LocalizedText
  role: LocalizedText
  body: LocalizedText
}

export type Project = {
  slug: string
  title: string
  description: LocalizedText
  problem: LocalizedText
  outcome: LocalizedText
  programs?: ProjectProgram[]
  image?: string
  imageFit?: "cover" | "contain"
  categories: ProjectCategory[]
  tags: { en: string[]; el: string[] }
  status: ProjectStatus
  role: ProjectRole
  demoLink?: string
  githubLink?: string
  inGrid?: boolean
  lane?: "cloudfin" | "personal"
}

export const projects: Project[] = [
  {
    slug: "cloudfin",
    title: "CloudFin: Enterprise & Public-Sector AI",
    description: {
      en: "Full-time AI Engineer at CloudFin (AUSTRIACARD). Production LLM platforms, multi-model document pipelines, real-time AI voice support, and identity verification (KYC) across public-sector and enterprise workflows.",
      el: "Full-time AI Engineer στη CloudFin (AUSTRIACARD). Παραγωγικές πλατφόρμες LLM, pipelines εγγράφων, φωνητικοί AI agents υποστήριξης και επαλήθευση ταυτότητας (KYC) για το δημόσιο και για enterprise συστήματα.",
    },
    problem: {
      en: "Public-sector and enterprise workflows run on messy uploads, scanned institutional folders, high-volume support queues, and identity documents. Prototypes break on edge cases: unreadable files, uncertain OCR, strict institutional rules, and answers without schema or retrieval guards.",
      el: "Οι ροές στο δημόσιο και σε μεγάλους οργανισμούς βασίζονται σε ετερογενή αρχεία, σαρωμένους φακέλους δημόσιων εγγράφων, γραμμές υποστήριξης μεγάλου όγκου και έγγραφα ταυτοποίησης. Τα απλά prototypes σπάνε στις οριακές περιπτώσεις: κατεστραμμένα αρχεία, αβέβαιο OCR, αυστηροί θεσμικοί κανόνες και απαντήσεις χωρίς έλεγχο εγκυρότητας.",
    },
    outcome: {
      en: "Two AI platforms running at scale in production (KPI evidence evaluation & AI Coach serving 20,000+ users, public-sector document pipeline across 21M+ documents & MCP assistant), plus an AI voice support desk and passport KYC verification currently in active development.",
      el: "Δύο πλατφόρμες AI μεγάλης κλίμακας σε παραγωγική λειτουργία (αξιολόγηση τεκμηρίων & AI Coach για 20.000+ χρήστες, pipeline δημόσιων εγγράφων με 21 εκ.+ έγγραφα & MCP assistant), καθώς και πλατφόρμα φωνητικής υποστήριξης AI και σύστημα ταυτοποίησης διαβατηρίων (KYC) σε ενεργή ανάπτυξη.",
    },
    programs: [
      {
        name: {
          en: "Public-sector KPI assessment & AI Coach",
          el: "Αξιολόγηση τεκμηρίων στοχοθεσίας & AI Coach",
        },
        role: { en: "Lead engineer · In production", el: "Lead engineer · Σε production" },
        body: {
          en: "LLM platform on Azure OpenAI (Responses API) serving 20,000+ public-sector users to evaluate whether uploaded files (PDF, Word, Excel, email) are valid, signed evidence for declared milestones and KPIs, enforced with strict Zod schemas, digital signature and QR checks, and async Azure Service Bus workers. Includes a multi-turn streaming AI Coach grounded in each organization's goal tree, with Word/Excel exports and golden evaluation suites.",
          el: "Πλατφόρμα σε Azure OpenAI (Responses API) για 20.000+ χρήστες του δημοσίου που αξιολογεί αν τα ανεβασμένα αρχεία (PDF, Word, Excel, email) στέκουν ως έγκυρα και υπογεγραμμένα τεκμήρια για δηλωμένα ορόσημα και δείκτες στοχοθεσίας, με αυστηρά Zod schemas, έλεγχο ψηφιακής υπογραφής/QR και async workers σε Azure Service Bus. Περιλαμβάνει διαδραστικό streaming AI Coach πάνω στο δέντρο στόχων κάθε φορέα, εξαγωγές σε Word/Excel και golden evaluation suites.",
        },
      },
      {
        name: {
          en: "Public-sector document LLM pipeline & MCP assistant",
          el: "LLM pipeline δημόσιων εγγράφων & MCP assistant",
        },
        role: { en: "Core contributor · In production", el: "Core contributor · Σε production" },
        body: {
          en: "High-volume public-sector document pipeline (FastAPI, Celery, Redis) across 21M+ documents running batch extraction on Google Vertex AI (Gemini), automated validation rules per document type, and escalation routing to human review. Paired with a streaming admin assistant built on Pydantic AI and Model Context Protocol (MCP) for live read-only SQL analytics, inline table previews, and Excel exports.",
          el: "Pipeline μεγάλου όγκου δημόσιων εγγράφων (FastAPI, Celery, Redis) με πάνω από 21 εκ. καταχωρημένα έγγραφα, μαζική εξαγωγή πεδίων σε Google Vertex AI (Gemini), αυτοματοποιημένους κανόνες ελέγχου ανά είδος εγγράφου και δρομολόγηση αποκλίσεων σε ανθρώπινο έλεγχο. Συνοδεύεται από streaming AI assistant στο admin dashboard (Pydantic AI και MCP) για ζωντανά read-only ερωτήματα στη βάση, προεπισκόπηση πινάκων και εξαγωγή σε Excel.",
        },
      },
      {
        name: {
          en: "Multi-app AI voice support & service desk",
          el: "Φωνητικός AI agent υποστήριξης & service desk",
        },
        role: { en: "Currently building", el: "Σε ανάπτυξη" },
        body: {
          en: "Currently building a 1st-level AI voice support and ITIL service desk platform (Python, FastAPI) streaming live Greek calls over Azure Voice Live and Vertex Gemini Live, with guarded read-only app diagnostics and automated ticket triage. Onboarding applications from Word and PowerPoint manuals, with Greek spoken-query normalization, knowledge-base retrieval, and a 107-case retrieval eval suite.",
          el: "Σε ανάπτυξη πλατφόρμα φωνητικής υποστήριξης 1ου επιπέδου και ITIL service desk (Python, FastAPI) με ζωντανή ελληνική συνομιλία μέσω Azure Voice Live και Vertex Gemini Live, ασφαλή read-only διαγνωστικά ανά εφαρμογή και αυτόματη κατηγοριοποίηση tickets. Ενσωματώνει εγχειρίδια Word και PowerPoint σε βάση γνώσης, κανονικοποίηση προφορικών ελληνικών όρων και evaluation suite 107 σεναρίων ανάκτησης.",
        },
      },
      {
        name: {
          en: "Identity & passport KYC verification",
          el: "Επαλήθευση ταυτότητας & διαβατηρίων (KYC)",
        },
        role: { en: "Currently building", el: "Σε ανάπτυξη" },
        body: {
          en: "Currently building the Greek passport verification pipeline for a multi-tenant KYC service (FastAPI, Azure Document Intelligence, Vertex Gemini, ONNX computer vision) under ICAO MRZ and EU PRADO rules: upright auto-rotation, CLAHE portrait and sharpness preprocessing before OCR, split MRZ recovery, review-queue routing on uncertain reads, and a 75-document passport evaluation suite in pre-merge CI.",
          el: "Σε ανάπτυξη το pipeline επαλήθευσης ελληνικών διαβατηρίων σε multi-tenant υπηρεσία KYC (FastAPI, Azure Document Intelligence, Vertex Gemini, ONNX computer vision) με κανόνες ICAO MRZ και EU PRADO: προεπεξεργασία εικόνας πριν το OCR (αυτόματη περιστροφή, CLAHE, έλεγχος ευκρίνειας), ανασύνθεση κομμένων γραμμών MRZ, δρομολόγηση αμφίβολων αναγνώσεων σε ανθρώπινο έλεγχο και evaluation suite 75 πραγματικών εγγράφων στο pre-merge CI.",
        },
      },
    ],
    categories: ["ai", "business"],
    tags: {
      en: ["Azure OpenAI", "Vertex AI", "Document AI", "Voice AI", "KYC", "MCP"],
      el: ["Azure OpenAI", "Vertex AI", "Document AI", "Voice AI", "KYC", "MCP"],
    },
    status: "production",
    role: "contributor",
    image: "/cloudfin.png",
    imageFit: "contain",
    demoLink: "https://cloudf.in",
    inGrid: true,
    lane: "cloudfin",
  },
  {
    slug: "gothelocalway",
    title: "GoTheLocalWay",
    description: {
      en: "Live AI travel product. Chatbot, booking UX, and date-aware AI replies. Guests describe a trip, get local experience cards, and book.",
      el: "Ταξιδιωτικό AI προϊόν σε λειτουργία. Chatbot, booking UX και AI που σέβεται τις ημερομηνίες. Ο επισκέπτης περιγράφει το ταξίδι του, βλέπει προτάσεις εμπειριών και κλείνει.",
    },
    problem: {
      en: "Travel sites dump generic lists. Guests wanted a trip that felt local, with dates that the assistant actually respected.",
      el: "Τα ταξιδιωτικά sites πετάνε γενικές λίστες. Οι επισκέπτες ήθελαν ένα ταξίδι με τοπικό χαρακτήρα και έναν βοηθό που να κρατάει τις ημερομηνίες τους.",
    },
    outcome: {
      en: "In production on gothelocalway.com: chat in, experience cards out, Stripe checkout. My merged work includes the chatbot v1, booking UX, and anchoring answers to the requested travel window.",
      el: "Σε production στο gothelocalway.com: συνομιλία, προτάσεις εμπειριών, πληρωμή μέσω Stripe. Δικά μου το chatbot v1, το booking UX και οι απαντήσεις που δένουν με το διάστημα του ταξιδιού.",
    },
    image: "/gtlw.png",
    categories: ["ai"],
    tags: {
      en: ["Next.js", "AI Chat", "Stripe", "Booking"],
      el: ["Next.js", "AI Chat", "Stripe", "Κρατήσεις"],
    },
    status: "production",
    role: "contributor",
    demoLink: "https://www.gothelocalway.com",
  },
  {
    slug: "qbonet-copilot",
    title: "Qbonet Copilot",
    description: {
      en: "Production B2B SaaS for infrastructure costing on qbonet.com. Built the Hybrid RAG AI budget assistant (OpenAI embeddings, pg_trgm, tool calling) alongside multi-org budgets, ratebooks, permissions, and PDF offers.",
      el: "B2B SaaS σε production (qbonet.com) για κοστολόγηση τεχνικών έργων. Έχτισα τον Hybrid RAG AI assistant των προϋπολογισμών (OpenAI embeddings, pg_trgm, tool calling) μαζί με προϋπολογισμούς, τιμοκαταλόγους, δικαιώματα οργανισμών και εξαγωγή PDF.",
    },
    problem: {
      en: "Contractors priced jobs in spreadsheets and searched thousands of Greek technical ratebook items manually, with tiers and offers scattered across tools and no access control.",
      el: "Οι εργολάβοι κοστολογούσαν σε λογιστικά φύλλα και έψαχναν χειροκίνητα χιλιάδες άρθρα ελληνικών τεχνικών τιμολογίων, χωρίς ενιαίες προσφορές ή έλεγχο πρόσβασης.",
    },
    outcome: {
      en: "In production on qbonet.com: a multi-organization workspace with a Hybrid RAG AI assistant that retrieves Greek ratebook articles via semantic + fuzzy search and inserts them straight into the active budget, plus budget import, tabbed line items, role permissions, and PDF exports.",
      el: "Σε production στο qbonet.com: multi-org περιβάλλον με Hybrid RAG AI assistant που βρίσκει άρθρα ελληνικών τιμολογίων (semantic + fuzzy αναζήτηση) και τα προσθέτει απευθείας στον προϋπολογισμό, μαζί με εισαγωγή προϋπολογισμών, δικαιώματα ρόλων και εξαγωγή προσφορών σε PDF.",
    },
    image: "/qbonet.png",
    categories: ["ai", "business"],
    tags: {
      en: ["Next.js", "Hybrid RAG", "OpenAI", "Supabase", "B2B SaaS"],
      el: ["Next.js", "Hybrid RAG", "OpenAI", "Supabase", "B2B SaaS"],
    },
    status: "production",
    role: "contributor",
    demoLink: "https://www.qbonet.com",
  },
  {
    slug: "callagent",
    title: "CallAgent",
    description: {
      en: "Inbound Twilio, OpenAI Realtime voice, RAG, transfer to a human. Live demo I built end-to-end.",
      el: "Εισερχόμενες κλήσεις μέσω Twilio, φωνή με OpenAI Realtime, RAG και μεταφορά σε άνθρωπο. Live demo, εξ ολοκλήρου δικό μου.",
    },
    problem: {
      en: "Small teams miss calls or park people on hold. They needed an agent that knows the business and can hand off.",
      el: "Οι μικρές ομάδες χάνουν κλήσεις ή αφήνουν κόσμο σε αναμονή. Χρειάζονταν έναν agent που ξέρει την επιχείρηση και ξέρει πότε να δώσει τη γραμμή σε άνθρωπο.",
    },
    outcome: {
      en: "A running multi-org demo: Twilio in, realtime voice, RAG, human transfer.",
      el: "Ένα demo που τρέχει, με υποστήριξη πολλαπλών οργανισμών: Twilio, φωνή σε πραγματικό χρόνο, RAG και μεταφορά σε άνθρωπο.",
    },
    image: "/call-agent.png",
    categories: ["ai"],
    tags: {
      en: ["Twilio", "OpenAI Realtime", "RAG", "Supabase"],
      el: ["Twilio", "OpenAI Realtime", "RAG", "Supabase"],
    },
    status: "live",
    role: "built",
    demoLink: "https://call-agent-livid.vercel.app",
    githubLink: "https://github.com/dimitrispalamidas/call-agent",
  },
  {
    slug: "messinian-stays",
    title: "Messinian Stays",
    description: {
      en: "Short-term rental platform I built: owner marketing site and guest booking, Supabase, Viva Wallet, calendars, EL/EN.",
      el: "Πλατφόρμα βραχυχρόνιας μίσθωσης, δική μου: site για τους ιδιοκτήτες και κρατήσεις για τους επισκέπτες, με Supabase, Viva Wallet, ημερολόγια και δύο γλώσσες.",
    },
    problem: {
      en: "Owners needed a sales site. Guests needed to book and pay in Greece, in two languages, with real availability.",
      el: "Οι ιδιοκτήτες ήθελαν ένα site που να πουλάει. Οι επισκέπτες ήθελαν να κλείνουν και να πληρώνουν με ελληνικό πάροχο, σε δύο γλώσσες, βλέποντας πραγματική διαθεσιμότητα.",
    },
    outcome: {
      en: "Two surfaces, one backend, live: Viva Wallet, calendars, bilingual EL/EN.",
      el: "Δύο ξεχωριστά περιβάλλοντα πάνω σε ένα backend, σε λειτουργία: Viva Wallet, ημερολόγια, ελληνικά και αγγλικά.",
    },
    image: "/messinian-stays.png",
    categories: ["webapp"],
    tags: {
      en: ["Next.js", "Booking", "Viva Wallet", "Supabase"],
      el: ["Next.js", "Κρατήσεις", "Viva Wallet", "Supabase"],
    },
    status: "live",
    role: "built",
    demoLink: "https://airbnb-management-azure.vercel.app/el",
    githubLink: "https://github.com/dimitrispalamidas/airbnb-management",
  },
  {
    slug: "lazos",
    title: "Λάζος - Λιθοδομικές Εργασίες",
    description: {
      en: "Client product in production for a masonry business: customers, quotes, invoices, PDF. They log in and run the company on it.",
      el: "Προϊόν για πελάτη, σε παραγωγική λειτουργία, για επιχείρηση λιθοδομών: πελάτες, προσφορές, τιμολόγια, PDF. Μπαίνουν κάθε μέρα και τρέχουν την εταιρεία πάνω σε αυτό.",
    },
    problem: {
      en: "Quotes and invoices were done by hand. They needed a Greek-language tool that matches how a contractor actually works.",
      el: "Έβγαζαν προσφορές και τιμολόγια στο χέρι. Ήθελαν ένα εργαλείο στα ελληνικά, φτιαγμένο πάνω στον τρόπο που δουλεύει πραγματικά ένας εργολάβος.",
    },
    outcome: {
      en: "A private app they use: customers, quotes, invoices, PDF export. Next.js and Supabase.",
      el: "Μια ιδιωτική εφαρμογή που χρησιμοποιούν καθημερινά: πελάτες, προσφορές, τιμολόγια, εξαγωγή σε PDF. Next.js και Supabase.",
    },
    image: "/lazos.png",
    categories: ["business"],
    tags: {
      en: ["Next.js", "Supabase", "Quotes", "PDF"],
      el: ["Next.js", "Supabase", "Προσφορές", "PDF"],
    },
    status: "production",
    role: "built",
  },
  {
    slug: "enjoy-sleep",
    title: "Enjoy Sleep",
    description: {
      en: "Production brand site for a mattress shop in Pangrati. Catalog, EL/EN, local SEO.",
      el: "Brand site σε λειτουργία για κατάστημα στρωμάτων στο Παγκράτι. Κατάλογος, δύο γλώσσες, τοπικό SEO.",
    },
    problem: {
      en: "A neighborhood store had no serious site for people searching mattresses in Pangrati.",
      el: "Ένα κατάστημα της γειτονιάς δεν είχε σοβαρή παρουσία στο ίντερνετ για όποιον έψαχνε στρώματα στο Παγκράτι.",
    },
    outcome: {
      en: "Live on enjoy-sleep.com.gr. Editorial catalog, bilingual, built to be found locally.",
      el: "Στον αέρα, στο enjoy-sleep.com.gr. Προσεγμένος κατάλογος, δύο γλώσσες και δομή που το κάνει να βρίσκεται στις τοπικές αναζητήσεις.",
    },
    image: "/enjoy-sleep.png",
    categories: ["landing"],
    tags: {
      en: ["Next.js", "Brand site", "Catalog", "EL/EN"],
      el: ["Next.js", "Brand site", "Κατάλογος", "EL/EN"],
    },
    status: "production",
    role: "built",
    demoLink: "https://enjoy-sleep.com.gr",
    githubLink: "https://github.com/dimitrispalamidas/v0-enjoy-sleep-website",
  },
  {
    slug: "tinkerbell",
    title: "Tinkerbell",
    description: {
      en: "Children's clothing and baptism e-shop built for a local retailer in Kalamata: catalog, payments, shipping, and admin dashboard. The physical store has since closed, so it remains online as a live full-stack reference.",
      el: "E-shop παιδικών και βαπτιστικών που έφτιαξα για τοπικό κατάστημα στην Καλαμάτα: κατάλογος, πληρωμές, αποστολές και admin dashboard. Η επιχείρηση έκλεισε αργότερα, οπότε μένει online ως ζωντανό full-stack demo.",
    },
    problem: {
      en: "A local shop needed to sell online without a heavyweight enterprise suite.",
      el: "Ένα τοπικό κατάστημα ήθελε να πουλάει online, χωρίς να μπλέξει με βαριά enterprise πλατφόρμα.",
    },
    outcome: {
      en: "A complete working shop: catalog, payments, shipping, and admin. Even though the business later closed, the full-stack application remains live as a working reference.",
      el: "Ένα ολοκληρωμένο κατάστημα που δουλεύει: κατάλογος, πληρωμές, αποστολές και διαχείριση. Παρότι η επιχείρηση έκλεισε στη συνέχεια, η εφαρμογή παραμένει live ως πλήρες demo.",
    },
    image: "/tinkerbell-live.png",
    categories: ["ecommerce"],
    tags: {
      en: ["Next.js", "E-commerce", "Payments", "Admin"],
      el: ["Next.js", "E-shop", "Πληρωμές", "Admin"],
    },
    status: "live",
    role: "built",
    demoLink: "https://tinkerbell-e-shop.vercel.app",
    githubLink: "https://github.com/dimitrispalamidas/tinkerbell-e-shop",
  },
  {
    slug: "kok-theoria",
    title: "ΚΟΚ Θεωρία",
    description: {
      en: "Open-source Greek driving-theory PWA I built: practice by topic, timed mocks, streaks, and ranking. Live product with accounts and public code on GitHub.",
      el: "Open-source PWA για τη θεωρία του ΚΟΚ που έφτιαξα από το μηδέν: εξάσκηση ανά ενότητα, διαγωνίσματα με χρονόμετρο, σερί σωστών και κατάταξη, με ανοιχτό κώδικα στο GitHub.",
    },
    problem: {
      en: "Learners cramming for the theory exam needed topic practice, timed mocks, and a reason to return.",
      el: "Όσοι διαβάζουν για τις εξετάσεις θεωρίας ήθελαν εξάσκηση ανά ενότητα, διαγωνίσματα με χρονόμετρο και έναν λόγο να ξαναμπούν την επόμενη μέρα.",
    },
    outcome: {
      en: "A live open-source PWA on the real ΚΟΚ material: topics, timed exams, streaks, and ranking.",
      el: "Open-source PWA στον αέρα, πάνω στο πραγματικό υλικό του ΚΟΚ: ενότητες, διαγωνίσματα με χρονόμετρο, σερί σωστών και κατάταξη.",
    },
    image: "/kok-theoria.png",
    categories: ["webapp"],
    tags: {
      en: ["Next.js", "Open Source", "PWA", "Supabase"],
      el: ["Next.js", "Open Source", "PWA", "Supabase"],
    },
    status: "live",
    role: "built",
    demoLink: "https://kok-practice.vercel.app",
    githubLink: "https://github.com/dimitrispalamidas/kok-practice",
  },
  {
    slug: "personal-finance",
    title: "Personal Finance",
    description: {
      en: "Finance OS I built for a Greek sole proprietor: AADE myDATA, VAT, income tax, budget, bank sync.",
      el: "Οικονομικό σύστημα που έφτιαξα για ατομική επιχείρηση: myDATA της ΑΑΔΕ, ΦΠΑ, φόρος εισοδήματος, προϋπολογισμός και συγχρονισμός με την τράπεζα.",
    },
    problem: {
      en: "myDATA books, VAT, income tax, and the bank lived in separate tools.",
      el: "Τα βιβλία στο myDATA, ο ΦΠΑ, ο φόρος και η τράπεζα ζούσαν σε τέσσερα διαφορετικά εργαλεία.",
    },
    outcome: {
      en: "A running app covering AADE myDATA, VAT, tax, monthly budget, and bank sync. Private, screenshot and login surface only.",
      el: "Μια εφαρμογή που τρέχει και καλύπτει myDATA, ΦΠΑ, φόρο, μηνιαίο προϋπολογισμό και συγχρονισμό τράπεζας. Ιδιωτική, οπότε υπάρχει μόνο screenshot και η οθόνη σύνδεσης.",
    },
    image: "/mydata.png",
    categories: ["business"],
    tags: {
      en: ["Next.js", "AADE myDATA", "VAT", "Banking"],
      el: ["Next.js", "ΑΑΔΕ myDATA", "ΦΠΑ", "Τράπεζες"],
    },
    status: "personal",
    role: "built",
  },
]

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug)
}

/** Case studies that also have a Greek page at /el/work/[slug]. */
export const GREEK_CASE_STUDY_SLUGS: string[] = [
  "cloudfin",
  "qbonet-copilot",
  "callagent",
  "lazos",
]

export function gridProjects(): Project[] {
  return projects.filter((project) => project.inGrid !== false)
}

export function cloudFinProjects(): Project[] {
  return gridProjects().filter((project) => project.lane === "cloudfin")
}

export function personalProjects(): Project[] {
  return gridProjects().filter((project) => project.lane !== "cloudfin")
}
