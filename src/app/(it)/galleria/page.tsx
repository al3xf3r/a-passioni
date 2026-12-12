import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";
import GalleriaView from "@/components/pages/GalleriaView";

export const metadata: Metadata = {
  alternates: pageAlternates("/galleria"),
  title: "Archivio Fotografico",
  description:
    "L'archivio fotografico dell'Associazione A Passioni: quattro decenni di Sacra Rappresentazione della Passione di Cristo a Francavilla di Sicilia.",
};

export default function GalleriaPage() {
  return <GalleriaView lang="it" />;
}
