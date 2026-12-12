import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";
import InfoUtiliView from "@/components/pages/InfoUtiliView";

export const metadata: Metadata = {
  alternates: pageAlternates("/info-utili"),
  title: "Info Utili",
  description:
    "Dove mangiare e dormire a Francavilla di Sicilia durante la Sacra Rappresentazione. Ristoranti, bar e strutture ricettive consigliate.",
};

export default function InfoUtiliPage() {
  return <InfoUtiliView lang="it" />;
}
