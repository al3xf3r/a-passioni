import Image from "next/image";
import Link from "next/link";
import { Download, Music } from "lucide-react";
import PageHeroPhoto from "@/components/PageHeroPhoto";

const BANDO_PDF = "/assets/concorso.pdf";

const COPY = {
  it: {
    home: "/", events: "/eventi/sacra-rappresentazione", contact: "/contatti",
    crumbs: ["Home", "Eventi", "A Passioni in Musica"],
    kicker: "Bando di concorso musicale",
    title: "A Passioni in Musica",
    text: "Un concorso per dare un suono nuovo e unico alla Sacra Rappresentazione della Passione di Cristo.",
    lead: "Sei un musicista, un compositore o un amante della musica? L'associazione a Passioni ti invita a dare un suono nuovo e unico alla Sacra Rappresentazione della Passione di Cristo di Francavilla di Sicilia (ME).",
    lookTag: "Cosa cerchiamo",
    lookTitle: "Musiche inedite per i momenti chiave",
    lookText: "Brani musicali inediti per accompagnare i momenti chiave della Passione, come l'Ultima Cena, l'Orto degli Ulivi, la Crocifissione e altri.",
    moments: ["Ultima Cena", "Orto degli Ulivi", "Via Crucis", "Crocifissione"],
    historyTag: "Perché partecipare",
    historyTitle: "La tua musica diventa storia",
    historyText: "I brani selezionati diventeranno le musiche ufficiali della nostra Rappresentazione. Riceverai massima pubblicità per la tua arte e il tuo nome sarà legato a una delle tradizioni culturali più antiche della Sicilia orientale.",
    stepsTag: "Come partecipare",
    steps: [
      { t: "Scarica il bando", d: "Leggi regolamento, scadenze e modulo di iscrizione." },
      { t: "Componi i tuoi brani", d: "Musiche originali e inedite per uno o più momenti della Passione." },
      { t: "Invia la proposta", d: "Segui le modalità di invio indicate nel bando." },
    ],
    ctaTitle: "Partecipa al concorso",
    ctaText: "Scarica il bando completo con tutti i dettagli e il modulo di iscrizione.",
    download: "Scarica il bando",
    qTitle: "Hai domande?",
    qText: "Per informazioni sul concorso, contattaci direttamente.",
    qBtn: "Contattaci",
    banner: "/images/concorso.webp",
  },
  en: {
    home: "/en", events: "/en/eventi/sacra-rappresentazione", contact: "/en/contatti",
    crumbs: ["Home", "Events", "A Passioni in Music"],
    kicker: "Music competition",
    title: "A Passioni in Music",
    text: "A competition to give a new and unique sound to the Sacred Representation of the Passion of Christ.",
    lead: "Are you a musician, a composer or a music lover? The A Passioni association invites you to give a new and unique sound to the Sacred Representation of the Passion of Christ in Francavilla di Sicilia (ME).",
    lookTag: "What we are looking for",
    lookTitle: "Original music for the key moments",
    lookText: "Original musical pieces to accompany the key moments of the Passion, such as the Last Supper, the Garden of Gethsemane, the Crucifixion and others.",
    moments: ["Last Supper", "Garden of Gethsemane", "Way of the Cross", "Crucifixion"],
    historyTag: "Why take part",
    historyTitle: "Your music becomes history",
    historyText: "Selected pieces will become the official music of our Representation. You will receive maximum publicity for your art, and your name will be linked to one of the oldest cultural traditions of eastern Sicily.",
    stepsTag: "How to take part",
    steps: [
      { t: "Download the call", d: "Read the rules, deadlines and registration form." },
      { t: "Compose your pieces", d: "Original, unpublished music for one or more moments of the Passion." },
      { t: "Send your entry", d: "Follow the submission instructions in the call." },
    ],
    ctaTitle: "Enter the competition",
    ctaText: "Download the full call with all details and the registration form.",
    download: "Download the call",
    qTitle: "Any questions?",
    qText: "For information about the competition, contact us directly.",
    qBtn: "Contact us",
    banner: "/images/concorso-en.webp",
  },
};

const MOMENT_IMAGES = [
  "/images/galleria/due.webp",
  "/images/galleria/-5996802801361076285_121.webp",
  "/images/galleria/cinque.webp",
  "/images/galleria/sette.webp",
];

export default function ConcorsoView({ lang }: { lang: "it" | "en" }) {
  const t = COPY[lang];
  return (
    <>
      <PageHeroPhoto
        crumbs={[{ label: t.crumbs[0], href: t.home }, { label: t.crumbs[1], href: t.events }, { label: t.crumbs[2] }]}
        kicker={t.kicker}
        title={t.title}
        text={t.text}
        image="/images/galleria/tre.webp"
        imagePosition="70% 30%"
      />

      <section className="cc-sec" style={{ background: "var(--color-bg)" }}>
        <div className="container cc-layout">
          <div>
            <p className="cc-lead">{t.lead}</p>

            <span className="section-tag">{t.lookTag}</span>
            <h2 className="cc-h2">{t.lookTitle}</h2>
            <p className="cc-p">{t.lookText}</p>
            <div className="cc-moments">
              {t.moments.map((m, i) => (
                <figure key={m} className="cc-moment">
                  <Image src={MOMENT_IMAGES[i]} alt={m} fill sizes="(max-width: 900px) 50vw, 25vw" style={{ objectFit: "cover" }} />
                  <figcaption>{m}</figcaption>
                </figure>
              ))}
            </div>

            <span className="section-tag">{t.historyTag}</span>
            <h2 className="cc-h2">{t.historyTitle}</h2>
            <p className="cc-p">{t.historyText}</p>
            <div className="cc-banner">
              <Image src={t.banner} alt={t.title} fill sizes="(max-width: 900px) 100vw, 60vw" style={{ objectFit: "cover" }} />
            </div>

            <span className="section-tag">{t.stepsTag}</span>
            <ol className="cc-steps">
              {t.steps.map((s, i) => (
                <li key={s.t}>
                  <span className="cc-step-n">{i + 1}</span>
                  <div>
                    <div className="cc-step-t">{s.t}</div>
                    <div className="cc-step-d">{s.d}</div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <aside className="cc-side">
            <div className="cc-cta">
              <Music size={28} className="cc-cta-ico" aria-hidden="true" />
              <h3 className="cc-cta-t">{t.ctaTitle}</h3>
              <p className="cc-cta-p">{t.ctaText}</p>
              <a href={BANDO_PDF} download className="cc-btn">
                <Download size={17} aria-hidden="true" /> {t.download}
              </a>
            </div>
            <div className="cc-q">
              <h3 className="cc-q-t">{t.qTitle}</h3>
              <p className="cc-q-p">{t.qText}</p>
              <Link href={t.contact} className="btn btn-outline" style={{ width: "100%", justifyContent: "center" }}>{t.qBtn}</Link>
            </div>
          </aside>
        </div>
      </section>

      <style>{`
        .cc-sec { padding: var(--section-py) 0; }
        .cc-layout { display: grid; grid-template-columns: minmax(0, 1fr) 340px; gap: 72px; align-items: start; }
        .cc-lead { font-family: var(--font-display); font-size: clamp(1.5rem, 2.6vw, 2rem); line-height: 1.4; color: var(--color-dark); margin: 0 0 64px; }
        .cc-h2 { font-size: clamp(1.9rem, 3.6vw, 2.6rem); margin: 6px 0 14px; }
        .cc-p { font-size: 1.05rem; line-height: 1.8; color: var(--color-text-muted); margin: 0 0 28px; max-width: 640px; }
        .cc-moments { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; margin: 0 0 72px; }
        .cc-moment { position: relative; aspect-ratio: 3 / 4; margin: 0; overflow: hidden; background: #14100f; }
        .cc-moment::after { content: ""; position: absolute; inset: 0; background: linear-gradient(0deg, rgba(13,11,12,.85) 0%, rgba(13,11,12,0) 55%); }
        .cc-moment figcaption { position: absolute; left: 14px; right: 14px; bottom: 14px; z-index: 1; font-family: var(--font-display); font-size: 1.25rem; line-height: 1.15; color: #f7f4ef; }
        .cc-banner { position: relative; aspect-ratio: 851 / 315; overflow: hidden; margin: 0 0 72px; box-shadow: 0 20px 50px rgba(0,0,0,.12); }
        .cc-steps { list-style: none; margin: 18px 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; }
        .cc-steps li { display: flex; gap: 16px; padding: 24px; background: #fff; border-top: 3px solid var(--color-primary); }
        .cc-step-n { font-family: var(--font-display); font-size: 2.4rem; line-height: 1; color: var(--color-primary); font-variant-numeric: lining-nums; }
        .cc-step-t { font-weight: 600; color: var(--color-dark); margin-bottom: 6px; }
        .cc-step-d { font-size: .9rem; line-height: 1.55; color: var(--color-text-muted); }
        .cc-side { position: sticky; top: 96px; display: flex; flex-direction: column; gap: 16px; }
        .cc-cta { background: #0d0b0c; color: #f5f2ee; padding: 32px 28px; }
        .cc-cta-ico { color: var(--color-primary-light); margin-bottom: 14px; }
        .cc-cta-t { font-family: var(--font-display); font-size: 1.8rem; color: #f7f4ef; margin: 0 0 10px; }
        .cc-cta-p { font-size: .95rem; line-height: 1.6; color: rgba(245,242,238,.72); margin: 0 0 22px; }
        .cc-btn { display: flex; align-items: center; justify-content: center; gap: 10px; min-height: 50px; background: var(--color-primary); color: #fff; font-weight: 600; font-size: .9rem; letter-spacing: .04em; text-decoration: none; transition: background .2s; }
        .cc-btn:hover { background: var(--color-primary-light); }
        .cc-q { background: #fff; padding: 26px 28px; border: 1px solid var(--color-border); }
        .cc-q-t { font-family: var(--font-display); font-size: 1.4rem; margin: 0 0 8px; }
        .cc-q-p { font-size: .9rem; color: var(--color-text-muted); margin: 0 0 18px; }
        @media (max-width: 900px) {
          .cc-layout { grid-template-columns: 1fr; gap: 48px; }
          .cc-side { position: static; }
          .cc-moments { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .cc-steps { grid-template-columns: 1fr; }
          .cc-lead { margin-bottom: 48px; }
        }
      `}</style>
    </>
  );
}
