export type PublicJob = {
  id: number;
  role: string;
  company: string;
  period: string;
  current: boolean;
  highlights: string[];
  displayOrder: number;
};

// Histórico de cargos vem do whatsapp-webhook, já traduzido pro locale pedido
// — cai pros campos originais (pt) quando não existe JobTranslation pra esse
// idioma (ver PublicJobEndpoints no backend). Falha graciosamente: sem API, a
// seção de experiência fica sem itens, o resto do site continua no ar.
export async function getJobs(locale: string): Promise<PublicJob[]> {
  const apiBaseUrl = process.env.TRANSLATIONS_API_BASE_URL;
  const apiKey = process.env.TRANSLATIONS_API_KEY;
  if (!apiBaseUrl || !apiKey) {
    return [];
  }

  try {
    const res = await fetch(`${apiBaseUrl}/api/jobs/${locale}`, {
      headers: { "X-Api-Key": apiKey },
      cache: "no-store",
    });
    if (!res.ok) {
      return [];
    }
    return await res.json();
  } catch {
    return [];
  }
}
