"use client";

import { useState } from "react";

/** Anteprima leggera: il player YouTube si carica solo quando l'utente preme play. */
export default function YouTubeLite({ id, title, playLabel }: { id: string; title: string; playLabel: string }) {
  const [play, setPlay] = useState(false);
  return (
    <div style={{ position: "relative", paddingBottom: "56.25%", height: 0, borderRadius: 16, overflow: "hidden", boxShadow: "var(--shadow-xl)", background: "#000" }}>
      {play ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: "none" }}
        />
      ) : (
        <button type="button" onClick={() => setPlay(true)} aria-label={`${playLabel}: ${title}`} className="ytl-btn">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" className="ytl-img" />
          <span className="ytl-play" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
          </span>
        </button>
      )}
      <style>{`
        .ytl-btn { position: absolute; inset: 0; width: 100%; height: 100%; padding: 0; border: 0; cursor: pointer; background: #000; }
        .ytl-img { width: 100%; height: 100%; object-fit: cover; opacity: 0.85; transition: opacity .3s, transform .6s; }
        .ytl-btn:hover .ytl-img { opacity: 1; transform: scale(1.02); }
        .ytl-play { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 76px; height: 76px; border-radius: 50%;
          background: var(--color-primary); color: #fff; display: flex; align-items: center; justify-content: center; box-shadow: 0 8px 30px rgba(0,0,0,.35); transition: transform .3s; }
        .ytl-btn:hover .ytl-play { transform: translate(-50%, -50%) scale(1.08); }
        .ytl-btn:focus-visible { outline: 3px solid var(--color-primary-light); outline-offset: -3px; }
      `}</style>
    </div>
  );
}
