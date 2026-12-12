import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";
import ConcorsoView from "@/components/pages/ConcorsoView";

export const metadata: Metadata = {
  alternates: pageAlternates("/eventi/concorso"),
  title: "A Passioni in Musica, il concorso",
  description:
    "Un concorso musicale aperto a compositori e musicisti per creare le musiche ufficiali della Sacra Rappresentazione della Passione di Cristo di Francavilla di Sicilia.",
};

export default function ConcorsoPage() {
  return <ConcorsoView lang="it" />;
}
