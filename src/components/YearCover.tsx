"use client";

import { useEffect, useState } from "react";

const CLOUD = "dseuqftys";

type Resource = { public_id: string; format: string; version: number };

/**
 * Copertina di una galleria: prende la prima foto con il tag dell'anno da Cloudinary
 * (la stessa lista usata dal widget della galleria). Se non è disponibile non mostra nulla
 * e resta visibile lo sfondo della card.
 */
export default function YearCover({ year, width = 900, height = 675 }: { year: string; width?: number; height?: number }) {
  const [src, setSrc] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(`https://res.cloudinary.com/${CLOUD}/image/list/${year}.json`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { resources?: Resource[] } | null) => {
        const first = data?.resources?.[0];
        if (!first || cancelled) return;
        setSrc(
          `https://res.cloudinary.com/${CLOUD}/image/upload/c_fill,g_auto,w_${width},h_${height},q_auto,f_auto/v${first.version}/${first.public_id}.${first.format}`
        );
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [year, width, height]);

  if (!src) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      loading="lazy"
      onLoad={() => setLoaded(true)}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: loaded ? 1 : 0, transition: "opacity .6s ease, transform .8s ease" }}
      className="year-cover-img"
    />
  );
}
