import { ArrowUpRight, BedDouble, Coffee, MapPin, Utensils } from "lucide-react";
import PageHeroPhoto from "@/components/PageHeroPhoto";

type Place = { name: string; address: string; url: string };

const bars: Place[] = [
  { name: "Crema & Cioccolato", address: "Via Roma, 101, Francavilla di Sicilia", url: "https://g.co/kgs/AWQ5rmp" },
  { name: "Chiosco bar da Claudia", address: "Via Umberto, 10, Francavilla di Sicilia", url: "https://g.co/kgs/xJ1S8Ko" },
  { name: "Dolce e Salato", address: "Via Cesare Battisti, 60, Francavilla di Sicilia", url: "https://g.co/kgs/gbi7MtZ" },
  { name: "Da Vincenzino", address: "Via Antonio Gramsci, 1, Francavilla di Sicilia", url: "https://g.co/kgs/9DkftBT" },
];

const ristoranti: Place[] = [
  { name: "Trattoria Rapisardi", address: "Via Roma, 63, Francavilla di Sicilia", url: "https://g.co/kgs/Vo2UTCn" },
  { name: "Il Quadrifoglio Blu", address: "Via Regina Margherita, 26, Francavilla di Sicilia", url: "https://g.co/kgs/nh8HQzM" },
  { name: "Le Prelibatezze Dell'Alcantara", address: "Via Regina Elena, Francavilla di Sicilia", url: "https://g.co/kgs/xAKjT9N" },
  { name: "Macelleria Braceria “U Pacciu”", address: "Via Roma, 41, Francavilla di Sicilia", url: "https://g.co/kgs/s4xmszC" },
  { name: "Trattoria Pizzeria I Due Compari", address: "Via Nazionale, 88, Motta Camastra", url: "https://g.co/kgs/dXqvPoU" },
  { name: "iBurger", address: "Via Don Luigi Sturzo, 5, Francavilla di Sicilia", url: "https://g.co/kgs/mxYruFL" },
  { name: "LindiBurger", address: "Via Don Nino Russotti, 11, Francavilla di Sicilia", url: "https://g.co/kgs/ydRDRrW" },
];

const strutture: Place[] = [
  { name: "Casa Catena", address: "Piazza Garibaldi, 22, Francavilla di Sicilia", url: "https://www.booking.com/hotel/it/casa-catena.it.html" },
  { name: "Sweet Home", address: "Via Ariosto, 1, Francavilla di Sicilia", url: "https://www.booking.com/hotel/it/sweet-home-francavilla-di-sicilia.it.html" },
  { name: "Casa Vacanza “Al n° 5”", address: "Via Cesare Battisti, 60, Francavilla di Sicilia", url: "https://www.booking.com/hotel/it/al-numero-5-francavilla-di-sicilia.it.html" },
];

const MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1574.1746744425022!2d15.1367917386376!3d37.898896309510484!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x13141bed56d3417d%3A0xa2015d743755e74f!2sVia%20Filippo%20Romano%2C%2098034%20Francavilla%20di%20Sicilia%20ME!5e0!3m2!1sit!2sit!4v1743381260508!5m2!1sit!2sit";
const MAP_LINK = "https://www.google.com/maps/search/?api=1&query=Via+Filippo+Romano,+98034+Francavilla+di+Sicilia";

const COPY = {
  it: {
    home: "/", homeLabel: "Home", page: "Info utili",
    kicker: "Prepara la tua visita",
    title: "Info utili",
    text: "Dove si svolge la Rappresentazione, dove mangiare e dove dormire a Francavilla di Sicilia.",
    chips: ["Il luogo", "Dove mangiare", "Dove dormire"],
    placeTag: "Il luogo",
    placeTitle: "Il borgo antico diventa teatro",
    placeText: "La Sacra Rappresentazione si svolge nel borgo antico di Francavilla di Sicilia, lungo le vie storiche del centro abitato. Ti consigliamo di arrivare con un po' di anticipo per trovare parcheggio e un buon punto di osservazione.",
    openMaps: "Apri in Google Maps",
    eatTag: "Dove mangiare", eatTitle: "Bar, tavole calde e ristoranti",
    bars: "Bar e tavola calda", rest: "Ristoranti",
    sleepTag: "Dove dormire", sleepTitle: "Strutture ricettive",
    sleepText: "Per vivere l'evento con calma, puoi fermarti a dormire in paese.",
    book: "Vedi su Booking.com", maps: "Apri in Maps",
  },
  en: {
    home: "/en", homeLabel: "Home", page: "Useful info",
    kicker: "Plan your visit",
    title: "Useful info",
    text: "Where the Representation takes place, where to eat and where to stay in Francavilla di Sicilia.",
    chips: ["The venue", "Where to eat", "Where to stay"],
    placeTag: "The venue",
    placeTitle: "The old town becomes a stage",
    placeText: "The Sacred Representation takes place in the old town of Francavilla di Sicilia, along the historic streets of the village. We recommend arriving a little early to find parking and a good viewing spot.",
    openMaps: "Open in Google Maps",
    eatTag: "Where to eat", eatTitle: "Bars, snack bars and restaurants",
    bars: "Bars and snack bars", rest: "Restaurants",
    sleepTag: "Where to stay", sleepTitle: "Accommodation",
    sleepText: "To enjoy the event at a relaxed pace, you can stay overnight in the village.",
    book: "View on Booking.com", maps: "Open in Maps",
  },
};

function PlaceList({ places, label }: { places: Place[]; label: string }) {
  return (
    <ul className="iu-list">
      {places.map((p, i) => (
        <li key={p.name}>
          <a href={p.url} target="_blank" rel="noopener noreferrer" className="iu-row" aria-label={`${p.name}, ${label}`}>
            <span className="iu-num">{String(i + 1).padStart(2, "0")}</span>
            <span className="iu-main">
              <span className="iu-name">{p.name}</span>
              <span className="iu-addr"><MapPin size={13} aria-hidden="true" /> {p.address}</span>
            </span>
            <ArrowUpRight size={18} className="iu-arrow" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function InfoUtiliView({ lang }: { lang: "it" | "en" }) {
  const t = COPY[lang];
  const ids = ["luogo", "mangiare", "dormire"];
  return (
    <>
      <PageHeroPhoto
        crumbs={[{ label: t.homeLabel, href: t.home }, { label: t.page }]}
        kicker={t.kicker}
        title={t.title}
        text={t.text}
        image="/images/galleria/quattro.webp"
        imagePosition="center 40%"
      >
        <div className="iu-chips">
          {t.chips.map((c, i) => (
            <a key={c} href={`#${ids[i]}`} className="iu-chip">{c}</a>
          ))}
        </div>
      </PageHeroPhoto>

      {/* Il luogo */}
      <section id="luogo" className="iu-sec" style={{ background: "var(--color-bg)" }}>
        <div className="container iu-place">
          <div>
            <span className="section-tag">{t.placeTag}</span>
            <h2 className="iu-h2">{t.placeTitle}</h2>
            <p className="iu-lead">{t.placeText}</p>
            <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <MapPin size={16} /> {t.openMaps}
            </a>
          </div>
          <div className="iu-map">
            <iframe src={MAP_EMBED} title={t.placeTitle} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          </div>
        </div>
      </section>

      {/* Dove mangiare */}
      <section id="mangiare" className="iu-sec" style={{ background: "var(--color-bg-alt)" }}>
        <div className="container">
          <span className="section-tag">{t.eatTag}</span>
          <h2 className="iu-h2">{t.eatTitle}</h2>
          <div className="iu-eat">
            <div>
              <h3 className="iu-h3"><Coffee size={18} aria-hidden="true" /> {t.bars}</h3>
              <PlaceList places={bars} label={t.maps} />
            </div>
            <div>
              <h3 className="iu-h3"><Utensils size={18} aria-hidden="true" /> {t.rest}</h3>
              <PlaceList places={ristoranti} label={t.maps} />
            </div>
          </div>
        </div>
      </section>

      {/* Dove dormire */}
      <section id="dormire" className="iu-sec" style={{ background: "#0d0b0c", color: "#f5f2ee" }}>
        <div className="container">
          <span className="section-tag" style={{ color: "var(--color-primary-light)" }}>{t.sleepTag}</span>
          <h2 className="iu-h2" style={{ color: "#f7f4ef" }}>{t.sleepTitle}</h2>
          <p className="iu-lead" style={{ color: "#d9d4cd" }}>{t.sleepText}</p>
          <div className="iu-stays">
            {strutture.map((s) => (
              <div key={s.name} className="iu-stay">
                <BedDouble size={22} className="iu-stay-ico" aria-hidden="true" />
                <div className="iu-stay-name">{s.name}</div>
                <div className="iu-stay-addr">{s.address}</div>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="iu-stay-btn">
                  {t.book} <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .iu-chips { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 28px; }
        .iu-chip { padding: 10px 18px; min-height: 44px; display: inline-flex; align-items: center; border: 1px solid rgba(245,242,238,.35); border-radius: 999px; color: #f5f2ee; font-family: var(--font-body); font-size: .85rem; text-decoration: none; transition: background .2s, border-color .2s; }
        .iu-chip:hover { background: rgba(255,255,255,.1); border-color: #f5f2ee; }
        .iu-sec { padding: var(--section-py) 0; scroll-margin-top: 70px; }
        .iu-h2 { font-size: clamp(2rem, 4vw, 3rem); margin: 6px 0 18px; }
        .iu-h3 { display: flex; align-items: center; gap: 10px; font-family: var(--font-body); font-size: .8rem; font-weight: 600; letter-spacing: .16em; text-transform: uppercase; color: var(--color-primary); margin: 0 0 12px; }
        .iu-lead { font-size: 1.05rem; line-height: 1.75; color: var(--color-text-muted); max-width: 560px; margin: 0 0 28px; }
        .iu-place { display: grid; grid-template-columns: 1fr 1.15fr; gap: 64px; align-items: center; }
        .iu-map { position: relative; aspect-ratio: 4 / 3; border-radius: 4px; overflow: hidden; box-shadow: 0 24px 60px rgba(0,0,0,.15); }
        .iu-map iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }
        .iu-eat { display: grid; grid-template-columns: 1fr 1fr; gap: 56px; margin-top: 28px; }
        .iu-list { list-style: none; margin: 0; padding: 0; border-top: 1px solid rgba(26,26,26,.15); }
        .iu-row { display: flex; align-items: center; gap: 18px; padding: 18px 4px; border-bottom: 1px solid rgba(26,26,26,.12); text-decoration: none; color: var(--color-dark); transition: background .2s, padding .2s; }
        .iu-row:hover { background: rgba(24,139,135,.06); padding-left: 12px; }
        .iu-num { font-family: var(--font-display); font-size: 1.1rem; color: var(--color-primary); font-variant-numeric: lining-nums; min-width: 26px; }
        .iu-main { flex: 1; display: flex; flex-direction: column; gap: 3px; min-width: 0; }
        .iu-name { font-family: var(--font-display); font-size: 1.35rem; font-weight: 600; line-height: 1.2; }
        .iu-addr { display: flex; align-items: center; gap: 5px; font-size: .85rem; color: var(--color-text-muted); }
        .iu-arrow { color: var(--color-primary); flex-shrink: 0; transition: transform .2s; }
        .iu-row:hover .iu-arrow { transform: translate(2px, -2px); }
        .iu-stays { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; margin-top: 12px; }
        .iu-stay { border: 1px solid rgba(255,255,255,.14); background: rgba(255,255,255,.03); padding: 28px; display: flex; flex-direction: column; gap: 8px; }
        .iu-stay-ico { color: var(--color-primary-light); margin-bottom: 8px; }
        .iu-stay-name { font-family: var(--font-display); font-size: 1.6rem; color: #f7f4ef; line-height: 1.15; }
        .iu-stay-addr { font-size: .9rem; color: rgba(245,242,238,.65); flex: 1; }
        .iu-stay-btn { margin-top: 16px; display: inline-flex; align-items: center; gap: 8px; align-self: flex-start; min-height: 44px; padding: 0 18px; background: var(--color-primary); color: #fff; font-size: .85rem; font-weight: 600; text-decoration: none; transition: background .2s; }
        .iu-stay-btn:hover { background: var(--color-primary-light); }
        @media (max-width: 900px) {
          .iu-place, .iu-eat { grid-template-columns: 1fr; gap: 36px; }
          .iu-stays { grid-template-columns: 1fr; }
        }
      `}</style>
    </>
  );
}
