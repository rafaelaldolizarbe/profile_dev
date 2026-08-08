export type PublicService = {
  id: number;
  title: string;
  desc: string;
  displayOrder: number;
};

// Serviços oferecidos (freelance) vêm do whatsapp-webhook, já traduzidos pro
// locale pedido — mesmo esquema de fallback/falha graciosa de getJobs/getProjects.
export async function getServices(locale: string): Promise<PublicService[]> {
  const apiBaseUrl = process.env.TRANSLATIONS_API_BASE_URL;
  const apiKey = process.env.TRANSLATIONS_API_KEY;
  if (!apiBaseUrl || !apiKey) {
    return [];
  }

  try {
    const res = await fetch(`${apiBaseUrl}/api/services/${locale}`, {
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
