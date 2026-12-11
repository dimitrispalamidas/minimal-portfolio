# Dimitris Palamidas: Portfolio & Technical Site

Personal portfolio, service pages, case studies, and technical writing of **Dimitris Palamidas**, Full Stack & AI Engineer based in Athens, Greece.

- **Live site (EN):** [dimitrispalamidas.com](https://www.dimitrispalamidas.com)
- **Greek version (EL):** [dimitrispalamidas.com/el](https://www.dimitrispalamidas.com/el)
- **Services:** [dimitrispalamidas.com/services](https://www.dimitrispalamidas.com/services)
- **Technical Writing:** [dimitrispalamidas.com/writing](https://www.dimitrispalamidas.com/writing)
- **AI Agent Context:** [llms.txt](https://www.dimitrispalamidas.com/llms.txt) | [llms-full.txt](https://www.dimitrispalamidas.com/llms-full.txt)

## Architecture & Highlights

- **Next.js 15 (App Router) + React 19 + TypeScript + Tailwind CSS**, fully statically generated (SSG) on Vercel.
- **True bilingual SSR (`<html lang="en">` / `<html lang="el">`)** via `(en)` and `(el)` route groups with bidirectional `hreflang` alternates (`en`, `el`, `x-default`).
- **Structured Data (JSON-LD):** `WebSite`, `Person`, `ProfilePage`, `ProfessionalService`, `Service`, `FAQPage`, `CreativeWork`, `TechArticle`, and `BreadcrumbList`.
- **GEO & Instant Indexing:** `llms.txt`, `llms-full.txt`, dynamic `sitemap.xml`, `robots.txt`, and `IndexNow` submission (`npm run ping:indexnow`).

## Local Development

```bash
pnpm install
pnpm dev
```

Build and typecheck:

```bash
npx tsc --noEmit
pnpm build
```

## Contact

- Website: [dimitrispalamidas.com](https://www.dimitrispalamidas.com)
- LinkedIn: [linkedin.com/in/dimitris-palamidas](https://linkedin.com/in/dimitris-palamidas)
- Upwork: [upwork.com/freelancers/~0149c108687a18938e](https://www.upwork.com/freelancers/~0149c108687a18938e)
