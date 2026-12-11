import type { LocalizedText } from "@/lib/projects"

export interface ArticleSection {
  heading: string
  paragraphs: string[]
  bullets?: string[]
  code?: string
}

export interface Article {
  slug: string
  title: LocalizedText
  description: LocalizedText
  publishedAt: string
  readingTime: LocalizedText
  tags: { en: string[]; el: string[] }
  relatedWorkSlugs: string[]
  sections: { en: ArticleSection[]; el: ArticleSection[] }
}

export const articles: Article[] = [
  {
    slug: "hybrid-rag-greek-catalogs",
    title: {
      en: "Hybrid RAG over Greek Technical Catalogs: Combining pgvector, pg_trgm, and Tool Calling",
      el: "Hybrid RAG σε ελληνικούς τεχνικούς καταλόγους: Συνδυασμός pgvector, pg_trgm και Tool Calling",
    },
    description: {
      en: "Why pure vector search fails on Greek technical ratebooks and SKU codes, and how combining OpenAI embeddings, PostgreSQL trigram search, and structured tool calling fixes retrieval in production.",
      el: "Γιατί το απλό vector search αποτυγχάνει σε ελληνικά τεχνικά τιμολόγια και κωδικούς SKU, και πώς ο συνδυασμός OpenAI embeddings, PostgreSQL pg_trgm και structured tool calling λύνει την ανάκτηση σε production.",
    },
    publishedAt: "2026-12-10",
    readingTime: { en: "5 min read", el: "5 λεπτά ανάγνωση" },
    tags: {
      en: ["Hybrid RAG", "PostgreSQL", "pgvector", "pg_trgm", "OpenAI"],
      el: ["Hybrid RAG", "PostgreSQL", "pgvector", "pg_trgm", "OpenAI"],
    },
    relatedWorkSlugs: ["qbonet-copilot"],
    sections: {
      en: [
        {
          heading: "Why naive vector search breaks on Greek technical data",
          paragraphs: [
            "Pure embedding search looks great in English demos, then quietly fails the moment you point it at a real Greek engineering catalog or B2B price list. Technical users rarely write clean prose queries. They type exact article codes (like ΟΙΚ-12.04), abbreviations, mixed Greek/Latin units, unaccented Greek, or inflected forms.",
            "Dense embeddings compress exact codes and rare compound terms into broad semantic neighborhoods. When a contractor searches for a specific concrete grade or earthwork tariff item, returning five semantically similar but mismatched line items breaks trust immediately.",
          ],
        },
        {
          heading: "The production pattern: pgvector + pg_trgm in one PostgreSQL query",
          paragraphs: [
            "Instead of adding a separate vector database and trying to keep two indexes synchronized, keeping both dense embeddings (pgvector) and fuzzy lexical matching (PostgreSQL pg_trgm + unaccented normalization) inside the same PostgreSQL database solves synchronization and cuts latency.",
            "Semantic similarity catches intent when a user describes the work in plain language, while trigram similarity and exact code matching pin down SKU codes, article IDs, and technical Greek terminology.",
          ],
          code: `-- Simplified hybrid scoring inside PostgreSQL
WITH candidates AS (
  SELECT
    id,
    code,
    title,
    unit,
    unit_price,
    1 - (embedding <=> $1::vector) AS semantic_score,
    GREATEST(
      similarity(unaccent(lower(title)), unaccent(lower($2))),
      similarity(lower(code), lower($2))
    ) AS lexical_score
  FROM ratebook_items
  WHERE organization_id = $3
)
SELECT id, code, title, unit, unit_price,
       (0.60 * semantic_score + 0.40 * lexical_score) AS hybrid_score
FROM candidates
WHERE semantic_score > 0.45 OR lexical_score > 0.20
ORDER BY hybrid_score DESC
LIMIT 12;`,
        },
        {
          heading: "Keep arithmetic and mutations out of the prompt",
          paragraphs: [
            "Once retrieval works, the next mistake is asking the LLM to compute totals or emit free-form pricing tables. In production costing software like Qbonet, the LLM should only do what it is good at: interpreting the engineer's request, calling typed retrieval tools, and proposing structured line-item insertions.",
            "All unit prices, quantities, subtotals, VAT, and permissions stay deterministic in application code and SQL. If the user approves a proposed line item, the UI writes the verified database record straight into the active budget.",
          ],
          bullets: [
            "Normalize Greek text (lowercase + strip accents) before trigram indexing so typos and missing tonoi do not tank recall.",
            "Filter by tenant/organization ID inside SQL before ranking so multi-org isolation is enforced at the database layer.",
            "Return structured tool outputs (IDs, verified unit prices, units) instead of letting the model copy numbers from prose.",
            "Track a small golden set of 30 to 50 real user queries and measure Top-5 recall before tuning weights.",
          ],
        },
      ],
      el: [
        {
          heading: "Γιατί το απλό vector search σπάει σε ελληνικά τεχνικά δεδομένα",
          paragraphs: [
            "Η καθαρή αναζήτηση με embeddings φαίνεται εντυπωσιακή σε αγγλικά demos, αλλά αποτυγχάνει αθόρυβα μόλις τη στρέψεις σε ένα πραγματικό ελληνικό τεχνικό τιμολόγιο ή B2B κατάλογο. Οι μηχανικοί και οι χρήστες σπάνια γράφουν καλοδιατυπωμένες προτάσεις. Πληκτρολογούν κωδικούς άρθρων (όπως ΟΙΚ-12.04), συντομογραφίες, ελληνικά χωρίς τόνους ή διαφορετικές πτώσεις.",
            "Τα dense embeddings συμπιέζουν ακριβείς κωδικούς και σπάνιους τεχνικούς όρους σε γενικές σημασιολογικές γειτονιές. Όταν ένας εργολάβος ψάχνει συγκεκριμένο άρθρο σκυροδέματος ή χωματουργικών, πέντε «παρόμοια» αλλά λάθος άρθρα καταστρέφουν αμέσως την εμπιστοσύνη στο εργαλείο.",
          ],
        },
        {
          heading: "Το παραγωγικό pattern: pgvector + pg_trgm σε ένα PostgreSQL query",
          paragraphs: [
            "Αντί να συντηρείς ξεχωριστή vector database και να παλεύεις με συγχρονισμό, κρατώντας τόσο τα embeddings (pgvector) όσο και το fuzzy lexical matching (PostgreSQL pg_trgm + unaccent) στην ίδια βάση PostgreSQL λύνεις τον συγχρονισμό και μειώνεις το latency.",
            "Το semantic similarity πιάνει την πρόθεση όταν ο χρήστης περιγράφει την εργασία με δικά του λόγια, ενώ το trigram similarity και το exact code matching κλειδώνουν κωδικούς, SKU και ελληνική ορολογία.",
          ],
          code: `-- Απλοποιημένο hybrid scoring μέσα σε PostgreSQL
WITH candidates AS (
  SELECT
    id,
    code,
    title,
    unit,
    unit_price,
    1 - (embedding <=> $1::vector) AS semantic_score,
    GREATEST(
      similarity(unaccent(lower(title)), unaccent(lower($2))),
      similarity(lower(code), lower($2))
    ) AS lexical_score
  FROM ratebook_items
  WHERE organization_id = $3
)
SELECT id, code, title, unit, unit_price,
       (0.60 * semantic_score + 0.40 * lexical_score) AS hybrid_score
FROM candidates
WHERE semantic_score > 0.45 OR lexical_score > 0.20
ORDER BY hybrid_score DESC
LIMIT 12;`,
        },
        {
          heading: "Κράτα τους υπολογισμούς και τις τιμές έξω από το prompt",
          paragraphs: [
            "Μόλις δουλέψει η ανάκτηση, το επόμενο λάθος είναι να ζητήσεις από το LLM να υπολογίσει σύνολα ή να γράψει πίνακες τιμών. Σε λογισμικό κοστολόγησης όπως το Qbonet, το LLM κάνει μόνο ό,τι ξέρει καλά: καταλαβαίνει το αίτημα, καλεί typed retrieval tools και προτείνει συγκεκριμένες εγγραφές για εισαγωγή.",
            "Όλες οι τιμές μονάδας, οι ποσότητες, ο ΦΠΑ και τα δικαιώματα μένουν ντετερμινιστικά στον κώδικα και στη SQL. Όταν ο χρήστης εγκρίνει την πρόταση, το UI γράφει την επιβεβαιωμένη εγγραφή της βάσης στον ενεργό προϋπολογισμό.",
          ],
          bullets: [
            "Κανονικοποίηση ελληνικού κειμένου (πεζά + αφαίρεση τόνων) πριν το trigram index ώστε να μη ρίχνουν το recall τα ορθογραφικά.",
            "Φιλτράρισμα με organization_id μέσα στη SQL πριν το ranking για απόλυτη απομόνωση δεδομένων ανά οργανισμό.",
            "Structured tool outputs (IDs, επιβεβαιωμένες τιμές, μονάδες μέτρησης) αντί να αντιγράφει το μοντέλο αριθμούς από κείμενο.",
            "Ένα golden set 30 έως 50 πραγματικών ερωτήσεων για μέτρηση Top-5 recall πριν πειράξεις βάρη.",
          ],
        },
      ],
    },
  },
  {
    slug: "evaluating-greek-voice-ai-agents",
    title: {
      en: "Evaluating Greek Voice AI Agents in Production: Latency, Retrieval, and Guarded Diagnostics",
      el: "Αξιολόγηση Ελληνικών Φωνητικών AI Agents σε Production: Latency, Ανάκτηση και Ασφαλή Διαγνωστικά",
    },
    description: {
      en: "Practical engineering lessons from building real-time Greek AI voice support and phone agents with Twilio, realtime speech models, Greek spoken-query normalization, and automated retrieval evals.",
      el: "Πρακτικά συμπεράσματα από την ανάπτυξη ελληνικών φωνητικών AI agents υποστήριξης με Twilio, realtime speech models, κανονικοποίηση προφορικού λόγου και αυτοματοποιημένα evals.",
    },
    publishedAt: "2026-12-10",
    readingTime: { en: "6 min read", el: "6 λεπτά ανάγνωση" },
    tags: {
      en: ["Voice AI", "Twilio", "Realtime LLMs", "Evals", "FastAPI"],
      el: ["Voice AI", "Twilio", "Realtime LLMs", "Evals", "FastAPI"],
    },
    relatedWorkSlugs: ["cloudfin", "callagent"],
    sections: {
      en: [
        {
          heading: "Voice fails differently than chat",
          paragraphs: [
            "In a text chat, a two-second pause or a slightly verbose three-paragraph answer is annoying. On a live phone call over Twilio Media Streams, a two-second pause makes callers think the line dropped, and a verbose answer causes barge-in collisions.",
            "When callers speak Greek, speech-to-text also introduces phonetic spelling of English acronyms, product names, and menu items. A caller asking about an ERP screen or a voucher error rarely pronounces the exact spelling written in your internal manual.",
          ],
        },
        {
          heading: "Normalizing spoken Greek before knowledge-base retrieval",
          paragraphs: [
            "Before running retrieval against manuals or FAQ chunks, a lightweight normalization step maps common spoken Greek variants, phonetic English terms, and domain synonyms to canonical terms. That single preprocessing layer consistently gives a bigger jump in retrieval recall than swapping to a larger model.",
          ],
          bullets: [
            "Ingest real operational manuals (Word, PowerPoint, FAQs) into compact, answer-sized sections instead of blind fixed-token splits.",
            "Run a dedicated offline retrieval eval suite (100+ spoken-style test cases) on every change to chunking, normalization, or search weights.",
            "Keep voice responses short (1 to 3 spoken sentences per turn) and confirm critical identifiers explicitly before executing any lookup.",
          ],
        },
        {
          heading: "Guarded read-only diagnostics and clean human escalation",
          paragraphs: [
            "The most useful voice support agents do not just recite static FAQs; they can check live state safely. The rule is strict least privilege: every diagnostic tool exposed to the voice agent is read-only, scoped to explicitly verified identifiers, and rate-limited.",
            "Just as important is knowing when not to guess. When a caller hits an account edge case, requests an action outside policy, or confidence stays low after two clarifying turns, the agent should summarize the call context and hand off cleanly to a human agent or open a structured ITIL ticket.",
          ],
        },
      ],
      el: [
        {
          heading: "Η φωνή αποτυγχάνει αλλιώς από το chat",
          paragraphs: [
            "Σε ένα text chat, μια παύση δύο δευτερολέπτων ή μια απάντηση τριών παραγράφων είναι απλώς κουραστική. Σε ζωντανή τηλεφωνική κλήση μέσω Twilio Media Streams, μια παύση δύο δευτερολέπτων κάνει τον καλούντα να νομίζει ότι έπεσε η γραμμή, ενώ οι μεγάλες απαντήσεις προκαλούν συνεχείς διακοπές.",
            "Στα ελληνικά, το speech-to-text μεταγράφει συχνά φωνητικά αγγλικά ακρωνύμια, ονόματα οθονών και τεχνικούς όρους. Ο χρήστης που ρωτάει για ένα σφάλμα σε εφαρμογή σπάνια προφέρει την ακριβή ορθογραφία του εγχειριδίου.",
          ],
        },
        {
          heading: "Κανονικοποίηση προφορικών ελληνικών πριν την αναζήτηση",
          paragraphs: [
            "Πριν γίνει retrieval στη βάση γνώσης, ένα ελαφρύ στάδιο κανονικοποίησης αντιστοιχίζει συχνές προφορικές παραλλαγές, φωνητικές αποδόσεις αγγλικών όρων και συνώνυμα του χώρου στους κανονικούς όρους. Αυτό το βήμα ανεβάζει το retrieval recall περισσότερο από την αλλαγή μοντέλου.",
          ],
          bullets: [
            "Ενσωμάτωση πραγματικών εγχειριδίων (Word, PowerPoint, FAQ) σε καθαρές ενότητες μεγέθους απάντησης αντί για τυφλό fixed-token splitting.",
            "Ξεχωριστό offline retrieval eval suite (100+ προφορικά σενάρια) πριν από κάθε αλλαγή σε chunking, κανονικοποίηση ή βάρη αναζήτησης.",
            "Σύντομες απαντήσεις (1 έως 3 προτάσεις ανά σειρά) και ρητή επιβεβαίωση κωδικών πριν από κάθε διαγνωστικό έλεγχο.",
          ],
        },
        {
          heading: "Ασφαλή read-only διαγνωστικά και καθαρή μεταφορά σε άνθρωπο",
          paragraphs: [
            "Οι πραγματικά χρήσιμοι φωνητικοί agents δεν διαβάζουν απλώς στατικά FAQ, αλλά ελέγχουν ζωντανή κατάσταση με ασφάλεια. Ο κανόνας είναι αυστηρό least privilege: κάθε διαγνωστικό εργαλείο είναι read-only, δεμένο με επιβεβαιωμένο αναγνωριστικό και rate-limited.",
            "Εξίσου κρίσιμο είναι να ξέρει πότε να μη μαντεύει. Όταν η υπόθεση ξεφεύγει από τους κανόνες ή η βεβαιότητα παραμένει χαμηλή μετά από δύο διευκρινίσεις, ο agent δίνει σύνοψη και μεταφέρει τη γραμμή σε άνθρωπο ή ανοίγει δομημένο ITIL ticket.",
          ],
        },
      ],
    },
  },
  {
    slug: "document-ai-cv-preprocessing",
    title: {
      en: "Why Simple Computer-Vision Preprocessing Beats Prompt Tweaking in Document AI and KYC",
      el: "Γιατί η απλή προεπεξεργασία εικόνας (CV) κερδίζει το prompt tweaking σε Document AI και KYC",
    },
    description: {
      en: "When extracting structured fields from scanned documents and passports, fixing orientation, contrast, sharpness, and deterministic validation beats spending weeks rewriting prompts.",
      el: "Όταν εξάγεις δομημένα πεδία από σαρωμένα έγγραφα και διαβατήρια, η διόρθωση προσανατολισμού, αντίθεσης, ευκρίνειας και ντετερμινιστικών ελέγχων αποδίδει πολύ περισσότερο από το συνεχές πείραγμα του prompt.",
    },
    publishedAt: "2026-12-10",
    readingTime: { en: "5 min read", el: "5 λεπτά ανάγνωση" },
    tags: {
      en: ["Document AI", "KYC", "Computer Vision", "OCR", "CI Evals"],
      el: ["Document AI", "KYC", "Computer Vision", "OCR", "CI Evals"],
    },
    relatedWorkSlugs: ["cloudfin"],
    sections: {
      en: [
        {
          heading: "The prompt-tweaking trap on real uploads",
          paragraphs: [
            "Teams building Document AI or KYC pipelines almost always spend their first weeks rewriting system prompts when extraction accuracy stalls around 80 to 85%. Yet if you actually inspect the failing uploads, the model is rarely confused by the instructions.",
            "Real users upload sideways smartphone photos, low-contrast scans, glare across laminated IDs, multi-page PDFs with rotated pages, or cropped machine-readable zones (MRZ). No prompt can read pixels that are upside down or washed out.",
          ],
        },
        {
          heading: "Four deterministic steps before OCR or vision LLMs",
          paragraphs: [
            "Inserting a fast, deterministic computer-vision preprocessing stage ahead of OCR and vision-LLM extraction routinely eliminates half of production extraction errors at negligible latency.",
          ],
          bullets: [
            "Upright auto-rotation (0/90/180/270 degrees) using lightweight ONNX or orientation classifiers before sending the image downstream.",
            "Local contrast enhancement (CLAHE) on low-light or washed-out captures while keeping original frames for visual audit.",
            "Sharpness and blur checks upfront so genuinely unreadable uploads route cleanly to REVIEW_REQUIRED or ask the user to retake the photo.",
            "Deterministic post-extraction recovery and validation: check digits (such as ICAO MRZ checksums), split-line MRZ recovery, date sanity checks, and strict Zod/Pydantic schemas.",
          ],
        },
        {
          heading: "Gate merges on a real evaluation set",
          paragraphs: [
            "Accuracy regressions in Document AI are sneaky: fixing glare on one passport layout can quietly break rotated scans on another. Keeping a versioned evaluation suite of 75+ representative edge-case documents running in pre-merge CI turns guesswork into measurable progress.",
            "Equally critical is explicit uncertainty routing. Production systems should never force a binary pass/fail on ambiguous evidence; routing uncertain reads to a human review queue protects downstream compliance while keeping automated throughput high.",
          ],
        },
      ],
      el: [
        {
          heading: "Η παγίδα του prompt tweaking σε πραγματικά αρχεία",
          paragraphs: [
            "Όταν η ακρίβεια σε ένα Document AI ή KYC pipeline κολλήσει στο 80 με 85%, οι περισσότερες ομάδες ξοδεύουν εβδομάδες ξαναγράφοντας το system prompt. Αν όμως ανοίξεις τα αρχεία που απέτυχαν, το μοντέλο σπάνια μπερδεύτηκε από τις οδηγίες.",
            "Οι πραγματικοί χρήστες ανεβάζουν πλάγιες φωτογραφίες από κινητό, ξεθωριασμένα scans, αντανακλάσεις σε πλαστικοποιημένες ταυτότητες, PDF με γυρισμένες σελίδες ή κομμένες ζώνες MRZ. Κανένα prompt δεν μπορεί να διαβάσει ανάποδα ή καμένα pixels.",
          ],
        },
        {
          heading: "Τέσσερα ντετερμινιστικά βήματα πριν το OCR και το Vision LLM",
          paragraphs: [
            "Ένα γρήγορο, ντετερμινιστικό στάδιο computer vision πριν το OCR και το vision LLM κόβει συνήθως πάνω από τα μισά σφάλματα παραγωγής με αμελητέο latency.",
          ],
          bullets: [
            "Αυτόματη περιστροφή (0/90/180/270 μοίρες) με ελαφρύ ONNX classifier πριν φύγει η εικόνα για ανάγνωση.",
            "Τοπική ενίσχυση αντίθεσης (CLAHE) σε σκοτεινές ή χαμηλής αντίθεσης λήψεις, κρατώντας πάντα και το πρωτότυπο για έλεγχο.",
            "Έλεγχος ευκρίνειας/θολούρας εξαρχής ώστε τα πραγματικά δυσανάγνωστα αρχεία να πηγαίνουν σε REVIEW_REQUIRED αντί να παράγουν λάθος πεδία.",
            "Ντετερμινιστική επαλήθευση μετά την εξαγωγή: check digits (π.χ. ICAO MRZ checksums), ανασύνθεση κομμένων γραμμών MRZ, έλεγχοι ημερομηνιών και αυστηρά Zod/Pydantic schemas.",
          ],
        },
        {
          heading: "Pre-merge evaluation suite με πραγματικές οριακές περιπτώσεις",
          paragraphs: [
            "Οι υποχωρήσεις ακρίβειας στο Document AI είναι ύπουλες: μια διόρθωση για αντανακλάσεις μπορεί να χαλάσει γυρισμένα scans. Ένα versioned evaluation suite 75+ πραγματικών δύσκολων εγγράφων στο pre-merge CI μετατρέπει τις αλλαγές από εικασίες σε μετρήσιμη βελτίωση.",
            "Εξίσου κρίσιμη είναι η δρομολόγηση αβεβαιότητας: ένα παραγωγικό σύστημα δεν επιβάλλει ποτέ τυφλό pass/fail σε αμφίβολο τεκμήριο, αλλά στέλνει τις οριακές περιπτώσεις σε ανθρώπινο έλεγχο.",
          ],
        },
      ],
    },
  },
  {
    slug: "ai-agents-greek-businesses",
    title: {
      en: "Building an AI Agent with Real ROI for a Business: What Actually Works in Production",
      el: "Πώς φτιάχνεις AI Agent με πραγματικό ROI για ελληνική επιχείρηση (τι δουλεύει και τι όχι)",
    },
    description: {
      en: "Practical playbook from production deployments in Greece: which AI workflows genuinely save hours and money, why generic website chatbots fail, and the four rules to ship reliably.",
      el: "Πρακτικός οδηγός από παραγωγικά έργα στην Ελλάδα: ποια AI workflows γλιτώνουν πραγματικά ώρες και χρήματα, πού αποτυγχάνουν τα γενικά chatbots και πώς ξεκινάς σωστά.",
    },
    publishedAt: "2026-12-10",
    readingTime: { en: "5 min read", el: "5 λεπτά ανάγνωση" },
    tags: {
      en: ["AI Agents", "AI Automations", "Business ROI", "RAG"],
      el: ["AI Agents", "Αυτοματισμοί AI", "Ελληνικές Επιχειρήσεις", "RAG"],
    },
    relatedWorkSlugs: ["qbonet-copilot", "callagent", "cloudfin"],
    sections: {
      en: [
        {
          heading: "What usually fails to deliver ROI",
          paragraphs: [
            "The most common mistake companies make when trying AI is dropping a generic chatbot widget on their homepage backed by a 50-page PDF and expecting leads. That rarely works: it gives vague replies, does not know live prices or availability, and frustrates customers.",
            "The second common mistake is letting the LLM calculate prices, discounts, or VAT inside the prompt. Language models are not accounting engines; sooner or later arithmetic hallucinations appear.",
          ],
        },
        {
          heading: "Where AI delivers fast ROI in real businesses",
          paragraphs: [
            "Projects that pay for themselves quickly share three traits: high repetitive volume, clear operational rules, and direct grounding in real company data.",
          ],
          bullets: [
            "Internal AI copilot over price lists, technical catalogs, or quotes (such as Hybrid RAG that finds exact items and drafts a quote in seconds).",
            "Automated extraction and validation of PDFs, invoices, applications, or client folders with human review reserved strictly for exceptions.",
            "First-level phone or chat support (bookings, recurring questions, order status checks) with clean escalation to a human employee.",
            "Read-only AI analytics assistant for operations and management answering live database questions and exporting clean Excel reports.",
          ],
        },
        {
          heading: "Four engineering rules for production reliability",
          paragraphs: [
            "An AI demo takes a weekend. The gap between a demo and a tool your team relies on every day comes down to four technical choices:",
          ],
          bullets: [
            "Deterministic code for prices and business rules: the LLM interprets user intent, while calculations run in TypeScript or Python.",
            "Proper search in Greek and English: combine semantic embeddings with PostgreSQL pg_trgm to handle accents, inflection, and SKU codes.",
            "Explicit human review for edge cases: when confidence is low, escalate instead of guessing.",
            "A real evaluation set of 30 to 100 company examples verified before launch and before every prompt or model update.",
          ],
        },
      ],
      el: [
        {
          heading: "Τι συνήθως ΔΕΝ φέρνει αποτέλεσμα",
          paragraphs: [
            "Το πιο συχνό λάθος που βλέπω σε επιχειρήσεις που δοκιμάζουν AI είναι να βάζουν ένα γενικό chatbot στην αρχική τους σελίδα με ένα PDF 50 σελίδων από πίσω και να περιμένουν πωλήσεις. Αυτό σπάνια δουλεύει: απαντάει γενικόλογα, δεν ξέρει τιμές ή διαθεσιμότητα και εκνευρίζει τον πελάτη.",
            "Δεύτερο συχνό λάθος είναι να αφήνουν το LLM να υπολογίζει τιμές, εκπτώσεις ή ΦΠΑ μέσα από το prompt. Το μοντέλο γλώσσας δεν είναι λογιστήριο: αργά ή γρήγορα θα κάνει αριθμητικό λάθος.",
          ],
        },
        {
          heading: "Πού βγάζει άμεσο ROI ένα AI σύστημα σε ελληνική επιχείρηση",
          paragraphs: [
            "Τα έργα που αποσβένουν γρήγορα το κόστος τους έχουν τρία κοινά χαρακτηριστικά: επαναλαμβανόμενο όγκο δουλειάς, ξεκάθαρους κανόνες και σύνδεση με τα πραγματικά δεδομένα της επιχείρησης.",
          ],
          bullets: [
            "Εσωτερικός AI copilot πάνω σε τιμοκαταλόγους, τεχνικά άρθρα ή προσφορές (π.χ. Hybrid RAG που βρίσκει κωδικούς και ετοιμάζει προσχέδιο προσφοράς σε δευτερόλεπτα).",
            "Αυτόματος έλεγχος και εξαγωγή στοιχείων από PDF, παραστατικά, αιτήσεις ή φακέλους πελατών, με ανθρώπινο έλεγχο μόνο στις εξαιρέσεις.",
            "Φωνητική ή chat υποστήριξη 1ου επιπέδου (τηλεφωνικές κρατήσεις, συχνές ερωτήσεις, έλεγχος κατάστασης παραγγελίας) με καθαρή μεταφορά σε υπάλληλο όταν χρειάζεται.",
            "Read-only AI βοηθός για διοίκηση/operations που απαντάει σε ερωτήσεις πάνω στη βάση δεδομένων και εξάγει έτοιμα Excel reports.",
          ],
        },
        {
          heading: "Οι 4 κανόνες για να δουλέψει σε production",
          paragraphs: [
            "Ένα demo AI φτιάχνεται σε ένα Σαββατοκύριακο. Η διαφορά ανάμεσα σε ένα demo και σε ένα εργαλείο που χρησιμοποιεί η ομάδα κάθε μέρα κρίνεται σε τέσσερα τεχνικά σημεία:",
          ],
          bullets: [
            "Ντετερμινιστικός κώδικας για τιμές και κανόνες: το AI καταλαβαίνει τι ζητάει ο χρήστης, αλλά οι υπολογισμοί τρέχουν σε TypeScript ή Python.",
            "Σωστή αναζήτηση στα ελληνικά: συνδυασμός semantic embeddings με PostgreSQL pg_trgm ώστε να πιάνει τόνους, κλίσεις και κωδικούς προϊόντων.",
            "Ανθρώπινος έλεγχος στις οριακές περιπτώσεις: όταν η βεβαιότητα είναι χαμηλή, το σύστημα το δηλώνει και προωθεί το αίτημα σε άνθρωπο αντί να μαντεύει.",
            "Σετ δοκιμών (evals) με 30 έως 100 πραγματικά παραδείγματα της επιχείρησης πριν βγει στον αέρα.",
          ],
        },
      ],
    },
  },
]

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug)
}
