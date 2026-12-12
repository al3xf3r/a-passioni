export const BASE_URL = "https://www.associazioneapassioni.com";

/** Canonical e hreflang per una pagina. itPath è il percorso italiano (es. "/galleria"). */
export function pageAlternates(itPath: string, lang: "it" | "en" = "it") {
  const it = `${BASE_URL}${itPath === "/" ? "" : itPath}` || BASE_URL;
  const en = `${BASE_URL}/en${itPath === "/" ? "" : itPath}`;
  return {
    canonical: lang === "it" ? it : en,
    languages: { "it-IT": it, "en-US": en, "x-default": it },
  };
}
