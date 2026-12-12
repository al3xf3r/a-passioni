import type { MetadataRoute } from "next";
import { BASE_URL } from "@/lib/seo";

export const dynamic = "force-static";

const paths = [
  "",
  "/eventi/sacra-rappresentazione",
  "/eventi/passione-destate",
  "/eventi/concorso",
  "/galleria",
  ...["1985", "1987", "1990", "2023", "2024", "2025", "2026"].map((y) => `/galleria/${y}`),
  "/info-utili",
  "/contatti",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return paths.flatMap((p) => {
    const it = `${BASE_URL}${p}`;
    const en = `${BASE_URL}/en${p}`;
    const languages = { "it-IT": it, "en-US": en };
    const priority = p === "" ? 1 : p.startsWith("/galleria/") ? 0.5 : 0.8;
    return [
      { url: it || BASE_URL, lastModified: now, changeFrequency: "monthly" as const, priority, alternates: { languages } },
      { url: en, lastModified: now, changeFrequency: "monthly" as const, priority: priority * 0.9, alternates: { languages } },
    ];
  });
}
