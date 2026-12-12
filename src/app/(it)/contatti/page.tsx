import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";
import ContattiView from "@/components/pages/ContattiView";

export const metadata: Metadata = {
  alternates: pageAlternates("/contatti"),
  title: "Contatti",
  description:
    "Contatta l'Associazione A Passioni di Francavilla di Sicilia. Telefoni, email e indirizzo sede.",
};

export default function ContattiPage() {
  return <ContattiView lang="it" />;
}
