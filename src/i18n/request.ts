import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";

// Só 'about' vem do banco do whatsapp-webhook (TranslationResource) — é o
// único conteúdo sem estrutura iterável/relacionável que ainda assim precisa
// ser editável pelo painel administrativo. terms/privacy voltaram a ser
// estáticos aqui (documentos fixos, não fazem sentido editáveis via API).
// experience/freelance saíram porque suas partes iteráveis (jobs/services)
// viraram entidades reais, consumidas via src/lib/jobs.ts e src/lib/services.ts
// — não pelo mecanismo genérico de mensagens (ver docs/modelagem-de-dados.md
// no repo whatsapp-webhook pra contexto completo da decisão).
const DYNAMIC_NAMESPACES = ["about"];

async function fetchDynamicMessages(locale: string): Promise<Record<string, unknown>> {
  const apiBaseUrl = process.env.TRANSLATIONS_API_BASE_URL;
  const apiKey = process.env.TRANSLATIONS_API_KEY;
  if (!apiBaseUrl || !apiKey) {
    return {};
  }

  try {
    const res = await fetch(`${apiBaseUrl}/api/translations/${locale}`, {
      headers: { "X-Api-Key": apiKey },
      cache: "no-store",
    });
    if (!res.ok) {
      return {};
    }
    return await res.json();
  } catch {
    // API fora do ar — cai pro conteúdo estático abaixo, site continua no ar.
    return {};
  }
}

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;
  if (!locale || !routing.locales.includes(locale as "pt" | "en" | "es")) {
    locale = routing.defaultLocale;
  }

  const staticMessages = (await import(`../../messages/${locale}.json`)).default;
  const dynamicMessages = await fetchDynamicMessages(locale);

  const messages = { ...staticMessages };
  for (const namespace of DYNAMIC_NAMESPACES) {
    if (dynamicMessages[namespace]) {
      messages[namespace] = dynamicMessages[namespace];
    }
  }

  return { locale, messages };
});
