import Image from "next/image";
import Link from "next/link";

type Crumb = { label: string; href?: string };

/** Intestazione di pagina con foto, coerente con la hero della home. */
export default function PageHeroPhoto({
  crumbs,
  kicker,
  title,
  text,
  image,
  imagePosition = "center",
  overlap = false,
  children,
}: {
  crumbs: Crumb[];
  kicker: string;
  title: string;
  text: string;
  image: string;
  imagePosition?: string;
  /** Spazio extra in basso quando il contenuto successivo si sovrappone alla foto */
  overlap?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <section className={`php${overlap ? " php-overlap" : ""}`}>
      <Image src={image} alt="" fill priority sizes="100vw" style={{ objectFit: "cover", objectPosition: imagePosition }} />
      <div className="php-shade" />
      <div className="container php-inner">
        <nav className="php-crumbs" aria-label="Breadcrumb">
          {crumbs.map((c, i) => (
            <span key={i}>
              {i > 0 && <span className="php-sep">/</span>}
              {c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
            </span>
          ))}
        </nav>
        <span className="php-kicker">{kicker}</span>
        <h1 className="php-title">{title}</h1>
        <p className="php-text">{text}</p>
        {children}
      </div>
      <style>{`
        .php { position: relative; min-height: 520px; display: flex; align-items: flex-end; background: #0d0b0c; color: #f5f2ee; overflow: hidden; }
        .php-shade { position: absolute; inset: 0; background:
          linear-gradient(90deg, rgba(13,11,12,.92) 0%, rgba(13,11,12,.7) 45%, rgba(13,11,12,.25) 100%),
          linear-gradient(0deg, rgba(13,11,12,.9) 0%, rgba(13,11,12,0) 55%); }
        .php-inner { position: relative; z-index: 1; padding-top: 150px; padding-bottom: 64px; width: 100%; }
        .php-overlap .php-inner { padding-bottom: 170px; }
        .php-crumbs { display: flex; flex-wrap: wrap; gap: 8px; font-family: var(--font-body); font-size: .78rem; letter-spacing: .08em; text-transform: uppercase; color: rgba(245,242,238,.55); margin-bottom: 28px; }
        .php-crumbs a { color: rgba(245,242,238,.75); text-decoration: none; }
        .php-crumbs a:hover { color: #fff; }
        .php-sep { margin-right: 8px; opacity: .5; }
        .php-kicker { display: block; font-family: var(--font-body); font-size: .76rem; font-weight: 600; letter-spacing: .26em; text-transform: uppercase; color: var(--color-primary-light); margin-bottom: 14px; }
        .php-title { font-family: var(--font-display); font-weight: 500; font-size: clamp(2.6rem, 6vw, 4.6rem); line-height: 1; color: #f7f4ef; margin: 0 0 18px; max-width: 760px; }
        .php-text { font-family: var(--font-body); font-weight: 300; font-size: clamp(1rem, 1.5vw, 1.15rem); line-height: 1.65; color: #d9d4cd; max-width: 560px; margin: 0; }
        @media (max-width: 768px) {
          .php { min-height: 440px; }
          .php-inner { padding-top: 120px; padding-bottom: 44px; }
          .php-overlap .php-inner { padding-bottom: 100px; }
          .php-shade { background: linear-gradient(0deg, rgba(13,11,12,.95) 0%, rgba(13,11,12,.55) 60%, rgba(13,11,12,.35) 100%); }
        }
      `}</style>
    </section>
  );
}
