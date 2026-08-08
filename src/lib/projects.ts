export type PublicProject = {
  id: number;
  title: string;
  shortDescription: string;
  detailsText: string;
  displayOrder: number;
};

// Catálogo de projetos vem do whatsapp-webhook (mesmo backend do bot),
// já traduzido pro locale pedido — cai pros campos originais (pt) quando
// não existe ProjectTranslation pra esse idioma (ver PublicProjectEndpoints
// no backend). Falha graciosamente: se a API estiver fora do ar, a seção
// de projetos simplesmente não aparece, o resto do site continua no ar.
export async function getProjects(locale: string): Promise<PublicProject[]> {
  const apiBaseUrl = process.env.TRANSLATIONS_API_BASE_URL;
  const apiKey = process.env.TRANSLATIONS_API_KEY;
  if (!apiBaseUrl || !apiKey) {
    return [];
  }

  try {
    const res = await fetch(`${apiBaseUrl}/api/projects/${locale}`, {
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
