import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";
import ConcorsoView from "@/components/pages/ConcorsoView";

export const metadata: Metadata = {
  alternates: pageAlternates("/eventi/concorso", "en"),
  title: "A Passioni in Music, the competition",
  description: "A music competition open to composers and musicians to create the official music for the Sacred Representation of the Passion of Christ in Francavilla di Sicilia.",
};

export default function ConcorsoPageEN() {
  return <ConcorsoView lang="en" />;
}
