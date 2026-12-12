import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import PageHeroPhoto from "@/components/PageHeroPhoto";
import CopyButton from "@/components/CopyButton";

const PHONES = ["+39 348 72 22 126", "+39 393 93 55 516", "+39 393 91 33 663"];
const EMAIL = "s.rappresentazionefrancavilla@gmail.com";
const IBAN = "IT76P0871383930000000434677";
const MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3148.179255361792!2d15.13181517535622!3d37.90287260477162!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x13141bf3ca37dac9%3A0xa645e12bf71cdd50!2sVia%20Alessandro%20Volta%2C%2014%2C%2098034%20Francavilla%20di%20Sicilia%20ME!5e0!3m2!1sit!2sit!4v1741736235837!5m2!1sit!2sit";
const MAP_LINK = "https://www.google.com/maps/search/?api=1&query=Via+Alessandro+Volta+14,+98034+Francavilla+di+Sicilia";

const SOCIAL = [
  { label: "Facebook", href: "https://www.facebook.com/sacrarappresentazionefrancavilladisicilia/" },
  { label: "Instagram", href: "https://www.instagram.com/s.rappresentazionefrancavilla" },
  { label: "YouTube", href: "https://www.youtube.com/@AssociazioneaPASSIONI" },
];

const COPY = {
  it: {
    home: "/", page: "Contatti",
    kicker: "Associazione A Passioni",
    title: "Parliamone",
    text: "Per informazioni su eventi, partecipazione o collaborazioni: chiamaci, scrivici o passa a trovarci.",
    phone: "Chiamaci", email: "Scrivici", seat: "La sede",
    seatLines: ["Via Alessandro Volta, 14", "98034 Francavilla di Sicilia (ME)"],
    directions: "Indicazioni stradali",
    followTag: "Seguici", followTitle: "La comunità, ogni giorno",
    followText: "Foto, prove, dietro le quinte e annunci delle prossime date.",
    supportTag: "Sostienici",
    supportTitle: "Ogni contributo tiene viva la tradizione",
    supportText: "L'associazione è senza scopo di lucro: costumi, scenografie e organizzazione vivono anche grazie al sostegno di chi ama la Passione.",
    holder: "Intestatario", copy: "Copia IBAN", copied: "Copiato",
    mapTitle: "Sede Associazione A Passioni",
  },
  en: {
    home: "/en", page: "Contacts",
    kicker: "A Passioni Association",
    title: "Get in touch",
    text: "For information about events, taking part or collaborations: call us, write to us or come and visit.",
    phone: "Call us", email: "Write to us", seat: "Our office",
    seatLines: ["Via Alessandro Volta, 14", "98034 Francavilla di Sicilia (ME), Italy"],
    directions: "Get directions",
    followTag: "Follow us", followTitle: "The community, every day",
    followText: "Photos, rehearsals, behind the scenes and announcements of upcoming dates.",
    supportTag: "Support us",
    supportTitle: "Every contribution keeps the tradition alive",
    supportText: "The association is non-profit: costumes, sets and organisation are made possible by the support of everyone who loves the Passion.",
    holder: "Account holder", copy: "Copy IBAN", copied: "Copied",
    mapTitle: "A Passioni Association office",
  },
};

export default function ContattiView({ lang }: { lang: "it" | "en" }) {
  const t = COPY[lang];
  return (
    <>
      <PageHeroPhoto
        crumbs={[{ label: "Home", href: t.home }, { label: t.page }]}
        kicker={t.kicker}
        title={t.title}
        text={t.text}
        image="/images/galleria/-5996802801361076283_121.webp"
        imagePosition="center 35%"
        overlap
      />

      <section className="ct-sec" style={{ background: "var(--color-bg)" }}>
        <div className="container">
          <div className="ct-cards">
            <div className="ct-card">
              <Phone size={22} className="ct-ico" aria-hidden="true" />
              <div className="ct-label">{t.phone}</div>
              {PHONES.map((p) => (
                <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="ct-big">{p}</a>
              ))}
            </div>
            <div className="ct-card">
              <Mail size={22} className="ct-ico" aria-hidden="true" />
              <div className="ct-label">{t.email}</div>
              <a href={`mailto:${EMAIL}`} className="ct-big ct-mail">{EMAIL.split("@")[0]}@<wbr />{EMAIL.split("@")[1]}</a>
            </div>
            <div className="ct-card">
              <MapPin size={22} className="ct-ico" aria-hidden="true" />
              <div className="ct-label">{t.seat}</div>
              {t.seatLines.map((l) => <div key={l} className="ct-line">{l}</div>)}
              <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className="ct-link">
                {t.directions} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="ct-split">
            <div className="ct-map">
              <iframe src={MAP_EMBED} title={t.mapTitle} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
            </div>
            <div className="ct-follow">
              <span className="section-tag">{t.followTag}</span>
              <h2 className="ct-h2">{t.followTitle}</h2>
              <p className="ct-p">{t.followText}</p>
              <div className="ct-social">
                {SOCIAL.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="ct-soc">
                    {s.label} <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ct-support">
        <div className="container ct-support-in">
          <div>
            <span className="ct-tag-light">{t.supportTag}</span>
            <h2 className="ct-h2" style={{ color: "#fff" }}>{t.supportTitle}</h2>
            <p className="ct-p" style={{ color: "rgba(255,255,255,.82)" }}>{t.supportText}</p>
          </div>
          <div className="ct-iban">
            <div className="ct-iban-k">{t.holder}</div>
            <div className="ct-iban-v">Associazione &ldquo;a Passioni&rdquo;</div>
            <div className="ct-iban-k" style={{ marginTop: 16 }}>IBAN</div>
            <div className="ct-iban-code">{IBAN}</div>
            <CopyButton value={IBAN} label={t.copy} done={t.copied} />
          </div>
        </div>
      </section>

      <style>{`
        .ct-sec { padding: var(--section-py) 0; }
        .ct-cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; margin-top: -120px; position: relative; z-index: 2; }
        .ct-card { background: #fff; padding: 32px 30px; box-shadow: 0 20px 50px rgba(0,0,0,.1); display: flex; flex-direction: column; gap: 6px; min-width: 0; }
        .ct-ico { color: var(--color-primary); margin-bottom: 10px; }
        .ct-label { font-family: var(--font-body); font-size: .74rem; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; color: var(--color-text-muted); margin-bottom: 6px; }
        .ct-big { font-family: var(--font-display); font-size: 1.55rem; font-weight: 600; color: var(--color-dark); text-decoration: none; line-height: 1.3; font-variant-numeric: lining-nums; }
        .ct-big:hover { color: var(--color-primary); }
        .ct-mail { font-size: 1.2rem; overflow-wrap: break-word; }
        .ct-line { font-size: 1rem; color: var(--color-dark); line-height: 1.5; }
        .ct-link { margin-top: 12px; display: inline-flex; align-items: center; gap: 6px; font-size: .88rem; font-weight: 600; color: var(--color-primary); text-decoration: none; }
        .ct-split { display: grid; grid-template-columns: 1.2fr 1fr; gap: 64px; align-items: center; margin-top: 80px; }
        .ct-map { position: relative; aspect-ratio: 4 / 3; overflow: hidden; box-shadow: 0 24px 60px rgba(0,0,0,.12); }
        .ct-map iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }
        .ct-h2 { font-size: clamp(2rem, 4vw, 2.8rem); margin: 6px 0 14px; }
        .ct-p { font-size: 1.05rem; line-height: 1.75; color: var(--color-text-muted); margin: 0 0 24px; max-width: 520px; }
        .ct-social { display: flex; flex-wrap: wrap; gap: 10px; }
        .ct-soc { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 0 20px; border: 1px solid var(--color-primary); color: var(--color-primary); font-size: .9rem; font-weight: 600; text-decoration: none; transition: background .2s, color .2s; }
        .ct-soc:hover { background: var(--color-primary); color: #fff; }
        .ct-support { background: var(--color-primary); padding: var(--section-py) 0; }
        .ct-support-in { display: grid; grid-template-columns: 1.2fr 1fr; gap: 64px; align-items: center; }
        .ct-tag-light { font-family: var(--font-body); font-size: .76rem; font-weight: 600; letter-spacing: .24em; text-transform: uppercase; color: rgba(255,255,255,.75); }
        .ct-iban { background: rgba(0,0,0,.18); border: 1px solid rgba(255,255,255,.25); padding: 30px; color: #fff; }
        .ct-iban-k { font-size: .72rem; letter-spacing: .18em; text-transform: uppercase; color: rgba(255,255,255,.65); }
        .ct-iban-v { font-family: var(--font-display); font-size: 1.4rem; margin-top: 4px; }
        .ct-iban-code { font-family: ui-monospace, Menlo, monospace; font-size: 1.05rem; letter-spacing: .06em; margin: 6px 0 20px; overflow-wrap: anywhere; }
        @media (max-width: 900px) {
          .ct-cards { grid-template-columns: 1fr; margin-top: -60px; }
          .ct-split, .ct-support-in { grid-template-columns: 1fr; gap: 36px; }
          .ct-split { margin-top: 56px; }
        }
      `}</style>
    </>
  );
}
