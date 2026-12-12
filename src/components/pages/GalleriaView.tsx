import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHeroPhoto from "@/components/PageHeroPhoto";
import YearCover from "@/components/YearCover";

type Edition = { year: string; it: string; en: string };

const RECENT: Edition[] = [
  { year: "2026", it: "L'edizione 2026 della Sacra Rappresentazione della Passione di Cristo.", en: "The 2026 edition of the Sacred Representation of the Passion of Christ." },
  { year: "2025", it: "L'edizione 2025 della Sacra Rappresentazione della Passione di Cristo.", en: "The 2025 edition of the Sacred Representation of the Passion of Christ." },
  { year: "2024", it: "La rappresentazione nel borgo antico, ancora più viva.", en: "The representation in the old town, more alive than ever." },
  { year: "2023", it: "Il ritorno con la formula rinnovata e il debutto dell'Associazione.", en: "The return with the renewed format and the debut of the Association." },
];

const HISTORIC: Edition[] = [
  { year: "1990", it: "Tra le edizioni più ricche di partecipazione comunitaria.", en: "Among the editions richest in community participation." },
  { year: "1987", it: "Due anni dopo, la Rappresentazione coinvolge di nuovo centinaia di francavillesi.", en: "Two years later, the Representation again involves hundreds of people from Francavilla." },
  { year: "1985", it: "La grande ripresa della tradizione, voluta dal sindaco Salvatore Puglisi.", en: "The great revival of the tradition, championed by Mayor Salvatore Puglisi." },
];

const COPY = {
  it: {
    home: "/", base: "/galleria", page: "Archivio fotografico",
    kicker: "Dal 1985 al 2026",
    title: "Archivio fotografico",
    text: "Quattro decenni di storia, fede e comunità raccontati attraverso le immagini.",
    stats: [["7", "edizioni in archivio"], ["41", "anni di immagini"], ["1790", "l'inizio della tradizione"]],
    recentTag: "Edizioni recenti", recentTitle: "La Passione oggi",
    historicTag: "Archivio storico", historicTitle: "Le edizioni del passato",
    historicText: "Le fotografie delle edizioni storiche, custodite e digitalizzate per non perderne la memoria.",
    open: "Sfoglia la galleria", edition: "Edizione",
  },
  en: {
    home: "/en", base: "/en/galleria", page: "Photo archive",
    kicker: "From 1985 to 2026",
    title: "Photo archive",
    text: "Four decades of history, faith and community told through images.",
    stats: [["7", "editions in the archive"], ["41", "years of images"], ["1790", "when the tradition began"]],
    recentTag: "Recent editions", recentTitle: "The Passion today",
    historicTag: "Historic archive", historicTitle: "Editions of the past",
    historicText: "Photographs of the historic editions, preserved and digitised so their memory is not lost.",
    open: "Browse the gallery", edition: "Edition",
  },
};

export default function GalleriaView({ lang }: { lang: "it" | "en" }) {
  const t = COPY[lang];
  return (
    <>
      <PageHeroPhoto
        crumbs={[{ label: "Home", href: t.home }, { label: t.page }]}
        kicker={t.kicker}
        title={t.title}
        text={t.text}
        image="/images/galleria/unooo.webp"
        imagePosition="center 60%"
      />

      <div className="ga-stats">
        <div className="container ga-stats-in">
          {t.stats.map(([n, l]) => (
            <div key={l} className="ga-stat">
              <span className="ga-stat-n">{n}</span>
              <span className="ga-stat-l">{l}</span>
            </div>
          ))}
        </div>
      </div>

      <section className="ga-sec" style={{ background: "var(--color-bg)" }}>
        <div className="container">
          <span className="section-tag">{t.recentTag}</span>
          <h2 className="ga-h2">{t.recentTitle}</h2>
          <div className="ga-recent">
            {RECENT.map((e, i) => (
              <Link key={e.year} href={`${t.base}/${e.year}`} className={`ga-card${i === 0 ? " ga-card-feat" : ""}`}>
                <YearCover year={e.year} width={i === 0 ? 1400 : 900} height={i === 0 ? 900 : 675} />
                <span className="ga-card-shade" />
                <span className="ga-card-body">
                  <span className="ga-card-k">{t.edition}</span>
                  <span className="ga-card-y">{e.year}</span>
                  <span className="ga-card-d">{lang === "it" ? e.it : e.en}</span>
                  <span className="ga-card-cta">{t.open} <ArrowRight size={15} aria-hidden="true" /></span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="ga-sec ga-hist">
        <div className="container">
          <span className="section-tag" style={{ color: "#8a6a3f" }}>{t.historicTag}</span>
          <h2 className="ga-h2">{t.historicTitle}</h2>
          <p className="ga-p">{t.historicText}</p>
          <div className="ga-hist-grid">
            {HISTORIC.map((e) => (
              <Link key={e.year} href={`${t.base}/${e.year}`} className="ga-h-card">
                <span className="ga-h-photo">
                  <YearCover year={e.year} width={800} height={560} />
                  <span className="ga-h-y">{e.year}</span>
                </span>
                <span className="ga-h-body">
                  <span className="ga-h-d">{lang === "it" ? e.it : e.en}</span>
                  <span className="ga-h-cta">{t.open} <ArrowRight size={15} aria-hidden="true" /></span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .ga-stats { background: #14100f; border-top: 1px solid rgba(255,255,255,.1); color: #f5f2ee; }
        .ga-stats-in { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); }
        .ga-stat { display: flex; align-items: baseline; gap: 12px; padding: 26px 0; }
        .ga-stat + .ga-stat { padding-left: 28px; border-left: 1px solid rgba(255,255,255,.1); }
        .ga-stat-n { font-family: var(--font-display); font-size: 2.6rem; line-height: 1; font-variant-numeric: lining-nums; color: #f7f4ef; }
        .ga-stat-l { font-size: .74rem; font-weight: 600; letter-spacing: .16em; text-transform: uppercase; color: rgba(245,242,238,.6); }
        .ga-sec { padding: var(--section-py) 0; }
        .ga-h2 { font-size: clamp(2rem, 4vw, 3rem); margin: 6px 0 28px; }
        .ga-p { font-size: 1.05rem; line-height: 1.75; color: var(--color-text-muted); max-width: 560px; margin: -12px 0 32px; }
        .ga-recent { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); grid-auto-rows: 300px; gap: 16px; }
        .ga-card { position: relative; overflow: hidden; display: block; text-decoration: none; color: #f5f2ee;
          background: radial-gradient(120% 90% at 20% 10%, #1d4b49 0%, #0f2e2d 45%, #0d0b0c 100%); }
        .ga-card-feat { grid-column: span 2; grid-row: span 2; }
        .ga-card:last-child:not(.ga-card-feat) { grid-column: 1 / -1; }
        .ga-card-shade { position: absolute; inset: 0; background: linear-gradient(0deg, rgba(13,11,12,.9) 0%, rgba(13,11,12,.25) 55%, rgba(13,11,12,.1) 100%); }
        .ga-card:hover .year-cover-img, .ga-h-card:hover .year-cover-img { transform: scale(1.04); }
        .ga-card-body { position: absolute; left: 0; right: 0; bottom: 0; padding: 26px 28px; display: flex; flex-direction: column; gap: 4px; }
        .ga-card-k { font-size: .7rem; font-weight: 600; letter-spacing: .24em; text-transform: uppercase; color: var(--color-primary-light); }
        .ga-card-y { font-family: var(--font-display); font-size: 4rem; line-height: .95; font-variant-numeric: lining-nums; color: #f7f4ef; }
        .ga-card-feat .ga-card-y { font-size: clamp(5rem, 9vw, 8rem); }
        .ga-card-d { font-size: .92rem; line-height: 1.5; color: rgba(245,242,238,.8); max-width: 420px; }
        .ga-card-cta { margin-top: 10px; display: inline-flex; align-items: center; gap: 6px; font-size: .85rem; font-weight: 600; color: #fff; }
        .ga-card:hover .ga-card-cta svg, .ga-h-card:hover .ga-h-cta svg { transform: translateX(3px); }
        .ga-card-cta svg, .ga-h-cta svg { transition: transform .2s; }
        .ga-hist { background: #efe7da; }
        .ga-hist-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; }
        .ga-h-card { display: flex; flex-direction: column; background: #f8f3ea; text-decoration: none; color: var(--color-dark); box-shadow: 0 12px 30px rgba(80,60,30,.12); transition: transform .3s, box-shadow .3s; }
        .ga-h-card:hover { transform: translateY(-4px); box-shadow: 0 20px 44px rgba(80,60,30,.18); }
        .ga-h-photo { position: relative; aspect-ratio: 10 / 7; overflow: hidden; background: linear-gradient(135deg, #b89a6e, #6f5634); margin: 12px 12px 0; }
        .ga-h-photo .year-cover-img { filter: sepia(.35) contrast(1.05); }
        .ga-h-y { position: absolute; left: 16px; bottom: 10px; font-family: var(--font-display); font-size: 3.6rem; line-height: 1; color: #fff; text-shadow: 0 2px 16px rgba(0,0,0,.45); font-variant-numeric: lining-nums; }
        .ga-h-body { padding: 18px 22px 22px; display: flex; flex-direction: column; gap: 12px; flex: 1; }
        .ga-h-d { font-size: .95rem; line-height: 1.6; color: #5a4a36; flex: 1; }
        .ga-h-cta { display: inline-flex; align-items: center; gap: 6px; font-size: .85rem; font-weight: 600; color: #8a6a3f; }
        @media (max-width: 900px) {
          .ga-recent { grid-template-columns: 1fr 1fr; grid-auto-rows: 240px; }
          .ga-card-feat { grid-column: span 2; grid-row: span 1; }
          .ga-card:last-child:not(.ga-card-feat) { grid-column: span 2; }
          .ga-hist-grid { grid-template-columns: 1fr; }
          .ga-stats-in { grid-template-columns: 1fr; }
          .ga-stat { padding: 16px 0; }
          .ga-stat + .ga-stat { padding-left: 0; border-left: 0; border-top: 1px solid rgba(255,255,255,.1); }
        }
        @media (max-width: 560px) {
          .ga-recent { grid-template-columns: 1fr; }
          .ga-card-feat, .ga-card:last-child:not(.ga-card-feat) { grid-column: span 1; }
          .ga-card-y { font-size: 3.2rem; }
        }
      `}</style>
    </>
  );
}
