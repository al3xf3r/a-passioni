import HeroEditorial from "@/components/HeroEditorial";
import { NEXT_EVENT } from "@/lib/event";

export default function HeroCarouselEN() {
  return (
    <HeroEditorial
      copy={{
        kicker: "Francavilla di Sicilia, since 1790",
        titleTop: "The Passion",
        titleAccent: "lives on.",
        text: "More than two centuries of faith, voices and faces of an entire town that returns every year to the stage of its own history.",
        cta1: "Discover the event",
        cta2: "View the gallery",
        href1: "/en/eventi/sacra-rappresentazione",
        href2: "/en/galleria",
        next: "Next event",
        dateLabel: NEXT_EVENT.labelEn,
        liveLabel: "Happening now",
        liveText: "The Passion is taking place in the old town",
        afterLabel: "Thank you all",
        afterText: "See you at the next edition",
        units: ["days", "hours", "min", "sec"],
        alt: "Cross of the Passion of Christ Sacred Representation in Francavilla di Sicilia",
      }}
    />
  );
}
