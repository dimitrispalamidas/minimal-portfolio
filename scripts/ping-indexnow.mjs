#!/usr/bin/env node
/**
 * Submit key portfolio URLs to IndexNow (Bing, Yandex, Naver, Seznam; feeds ChatGPT Search).
 * Run after deploying to production: `npm run ping:indexnow`
 */

const HOST = "www.dimitrispalamidas.com"
const ORIGIN = `https://${HOST}`
const KEY = "ef83982c1510951a5f63f292f70b2a95"

const urlList = [
  `${ORIGIN}/`,
  `${ORIGIN}/el`,
  `${ORIGIN}/services`,
  `${ORIGIN}/el/services`,
  `${ORIGIN}/services/ai-agents`,
  `${ORIGIN}/el/services/ai-agents`,
  `${ORIGIN}/services/web-apps`,
  `${ORIGIN}/el/services/web-apps`,
  `${ORIGIN}/services/web-ecommerce`,
  `${ORIGIN}/el/services/web-ecommerce`,
  `${ORIGIN}/services/code-audit`,
  `${ORIGIN}/el/services/code-audit`,
  `${ORIGIN}/writing`,
  `${ORIGIN}/el/writing`,
  `${ORIGIN}/writing/hybrid-rag-greek-catalogs`,
  `${ORIGIN}/el/writing/hybrid-rag-greek-catalogs`,
  `${ORIGIN}/writing/evaluating-greek-voice-ai-agents`,
  `${ORIGIN}/el/writing/evaluating-greek-voice-ai-agents`,
  `${ORIGIN}/writing/document-ai-cv-preprocessing`,
  `${ORIGIN}/el/writing/document-ai-cv-preprocessing`,
  `${ORIGIN}/writing/ai-agents-greek-businesses`,
  `${ORIGIN}/el/writing/ai-agents-greek-businesses`,
  `${ORIGIN}/work`,
  `${ORIGIN}/work/personal`,
  `${ORIGIN}/work/cloudfin`,
  `${ORIGIN}/el/work/cloudfin`,
  `${ORIGIN}/work/qbonet-copilot`,
  `${ORIGIN}/el/work/qbonet-copilot`,
  `${ORIGIN}/work/callagent`,
  `${ORIGIN}/el/work/callagent`,
  `${ORIGIN}/work/lazos`,
  `${ORIGIN}/el/work/lazos`,
  `${ORIGIN}/llms.txt`,
  `${ORIGIN}/llms-full.txt`,
]

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: `${ORIGIN}/${KEY}.txt`,
    urlList,
  }),
})

console.log(`IndexNow status: ${res.status} (${urlList.length} URLs)`)
if (!res.ok) {
  console.error(await res.text())
  process.exit(1)
}
