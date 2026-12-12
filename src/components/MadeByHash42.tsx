import Image from "next/image";

/** Firma "Realizzato da Hash42 Labs" in evidenza nel footer. */
export default function MadeByHash42({ label, href }: { label: string; href: string }) {
  return (
    <div className="h42-wrap">
      <div className="h42-label">{label}</div>
      <a href={href} target="_blank" rel="noopener" className="h42-pill" aria-label={`${label} Hash42 Labs`}>
        <Image src="/images/hash42-mark.png" alt="" width={38} height={32} className="h42-mark" />
        <span className="h42-name">Hash42 Labs</span>
      </a>
      <style>{`
        .h42-wrap { display: flex; flex-direction: column; align-items: center; gap: 14px; padding: 36px 0 8px; }
        .h42-label { font-family: var(--font-body); font-size: 0.72rem; font-weight: 500; letter-spacing: 0.32em; text-transform: uppercase; color: rgba(255,255,255,0.7); }
        .h42-pill {
          display: inline-flex; align-items: center; gap: 14px; padding: 12px 28px 12px 22px; border-radius: 999px;
          background: rgba(0,0,0,0.16); border: 1px solid rgba(255,255,255,0.28); color: #fff; text-decoration: none;
          transition: background .25s, border-color .25s, transform .25s;
        }
        .h42-pill:hover { background: rgba(0,0,0,0.28); border-color: rgba(255,255,255,0.6); transform: translateY(-2px); }
        .h42-pill:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
        .h42-mark { height: 26px; width: auto; }
        .h42-name { font-family: var(--font-body); font-size: 1.15rem; font-weight: 500; letter-spacing: 0.02em; }
      `}</style>
    </div>
  );
}
