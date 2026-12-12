import HeroEditorial from "@/components/HeroEditorial";
import { NEXT_EVENT } from "@/lib/event";

export default function HeroCarousel() {
  return (
    <HeroEditorial
      copy={{
        kicker: "Francavilla di Sicilia, dal 1790",
        titleTop: "La Passione",
        titleAccent: "vive ancora.",
        text: "Oltre due secoli di fede, voci e volti di un intero paese che ogni anno torna sul palco della sua storia.",
        cta1: "Scopri l'evento",
        cta2: "Guarda la galleria",
        href1: "/eventi/sacra-rappresentazione",
        href2: "/galleria",
        next: "Prossimo evento",
        dateLabel: NEXT_EVENT.labelIt,
        liveLabel: "In corso",
        liveText: "La Passione è in corso nel borgo antico",
        afterLabel: "Grazie a tutti",
        afterText: "Vi aspettiamo alla prossima edizione",
        units: ["giorni", "ore", "min", "sec"],
        alt: "Croce della Sacra Rappresentazione della Passione di Cristo a Francavilla di Sicilia",
      }}
    />
  );
}
