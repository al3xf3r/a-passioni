import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";
import ContattiView from "@/components/pages/ContattiView";

export const metadata: Metadata = {
  alternates: pageAlternates("/contatti", "en"), title: "Contacts", description: "Contact the A Passioni Association in Francavilla di Sicilia. Phone numbers, email and address." };

export default function ContattiPageEN() {
  return <ContattiView lang="en" />;
}
