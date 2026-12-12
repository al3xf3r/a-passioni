"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Camera } from "lucide-react";

const TARGET = new Date("March 21, 2027 15:00:00");

function getTimeLeft() {
  const diff = TARGET.getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((diff % (1000 * 60)) / 1000),
  };
}

type Copy = {
  kicker: string;
  titleTop: string;
  titleAccent: string;
  text: string;
  cta1: string;
  cta2: string;
  href1: string;
  href2: string;
  next: string;
  dateLabel: string;
  units: [string, string, string, string];
  alt: string;
};

export default function HeroEditorial({ copy }: { copy: Copy }) {
  const [time, setTime] = useState(getTimeLeft());
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
    const t = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(t);
  }, []);

  const values = [time.days, time.hours, time.minutes, time.seconds];

  return (
    <section className="ed-hero">
      <div className={`ed-hero-main container ${loaded ? "is-visible" : ""}`}>
        <div className="ed-hero-text">
          <span className="ed-kicker">{copy.kicker}</span>
          <h1 className="ed-title">
            {copy.titleTop}
            <br />
            <em>{copy.titleAccent}</em>
          </h1>
          <p className="ed-text">{copy.text}</p>
          <div className="ed-cta-row">
            <Link href={copy.href1} className="ed-btn ed-btn-primary">
              {copy.cta1} <ArrowRight size={16} />
            </Link>
            <Link href={copy.href2} className="ed-btn ed-btn-ghost">
              <Camera size={15} /> {copy.cta2}
            </Link>
          </div>
        </div>
        <div className="ed-hero-photo">
          <Image
            src="/images/galleria/unoo.webp"
            alt={copy.alt}
            fill
            sizes="(max-width: 900px) 100vw, 45vw"
            style={{ objectFit: "cover", objectPosition: "65% center" }}
            priority
          />
        </div>
      </div>

      <div className="ed-strip">
        <div className="container ed-strip-inner">
          <div>
            <div className="ed-strip-label">{copy.next}</div>
            <div className="ed-strip-date">{copy.dateLabel}</div>
          </div>
          {loaded && (
            <div className="ed-count" aria-label={copy.next}>
              {values.map((v, i) => (
                <div key={i} className="ed-count-unit">
                  <span className="ed-count-value">{String(v).padStart(2, "0")}</span>
                  <span className="ed-count-label">{copy.units[i]}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <style>{`
        .ed-hero { background: #0d0b0c; color: #f5f2ee; padding-top: 110px; }
        .ed-hero-main {
          display: grid; grid-template-columns: 1.05fr 0.95fr; gap: 56px; align-items: center;
          padding-top: 24px; padding-bottom: 56px;
          opacity: 0; transform: translateY(14px); transition: opacity 0.8s ease, transform 0.8s ease;
        }
        .ed-hero-main.is-visible { opacity: 1; transform: none; }
        .ed-kicker { display: block; font-family: var(--font-body); font-size: 0.78rem; font-weight: 600; letter-spacing: 0.26em; text-transform: uppercase; color: var(--color-primary-light); margin-bottom: 22px; }
        .ed-title { font-family: var(--font-display); font-weight: 500; color: #f7f4ef; font-size: clamp(2.8rem, 6.4vw, 5.4rem); line-height: 0.98; margin: 0 0 24px; }
        .ed-title em { font-style: italic; color: var(--color-primary-light); }
        .ed-text { font-family: var(--font-body); font-weight: 300; font-size: clamp(1rem, 1.5vw, 1.18rem); line-height: 1.65; color: #d9d4cd; max-width: 480px; margin: 0 0 32px; }
        .ed-cta-row { display: flex; gap: 14px; flex-wrap: wrap; }
        .ed-btn { display: inline-flex; align-items: center; gap: 9px; padding: 15px 28px; font-family: var(--font-body); font-size: 0.8rem; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; text-decoration: none; white-space: nowrap; transition: all 0.3s ease; border-radius: 2px; }
        .ed-btn-primary { background: var(--color-primary); color: #fff; }
        .ed-btn-primary:hover { background: var(--color-primary-light); transform: translateY(-2px); }
        .ed-btn-ghost { border: 1px solid rgba(245,242,238,0.4); color: #f5f2ee; }
        .ed-btn-ghost:hover { border-color: #f5f2ee; transform: translateY(-2px); }
        .ed-hero-photo { position: relative; width: 100%; aspect-ratio: 4 / 5; max-height: 640px; overflow: hidden; background: #14383a; }
        .ed-strip { background: #14100f; border-top: 1px solid rgba(255,255,255,0.12); }
        .ed-strip-inner { display: flex; align-items: center; justify-content: space-between; gap: 24px; flex-wrap: wrap; padding-top: 26px; padding-bottom: 26px; }
        .ed-strip-label { font-family: var(--font-body); font-size: 0.7rem; font-weight: 600; letter-spacing: 0.24em; text-transform: uppercase; color: var(--color-primary-light); }
        .ed-strip-date { font-family: var(--font-display); font-size: 1.9rem; margin-top: 4px; color: #f7f4ef; }
        .ed-count { display: flex; gap: 32px; align-items: baseline; }
        .ed-count-unit { display: flex; align-items: baseline; gap: 8px; }
        .ed-count-value { font-family: var(--font-display); font-size: 3rem; font-weight: 500; line-height: 1; color: #f7f4ef; }
        .ed-count-label { font-family: var(--font-body); font-size: 0.68rem; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; color: #bdb7ae; }

        @media (max-width: 900px) {
          .ed-hero { padding-top: 84px; }
          .ed-hero-main { grid-template-columns: 1fr; gap: 20px; padding-bottom: 24px; }
          .ed-hero-photo { order: -1; aspect-ratio: 16 / 10; }
          .ed-cta-row { display: none; }
          .ed-text { margin-bottom: 0; }
          .ed-strip-inner { flex-direction: column; align-items: flex-start; gap: 14px; }
          .ed-count { gap: 20px; width: 100%; }
          .ed-count-unit { flex-direction: column; align-items: flex-start; gap: 4px; }
          .ed-count-value { font-size: 2.3rem; }
          .ed-strip-date { font-size: 1.5rem; }
        }
        @media (prefers-reduced-motion: reduce) { .ed-hero-main { transition: none; } }
      `}</style>
    </section>
  );
}
