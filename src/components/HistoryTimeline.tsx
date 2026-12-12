type Step = { year: string; text: string };

export default function HistoryTimeline({ tag, title, titleItalic, steps }: { tag: string; title: string; titleItalic: string; steps: Step[] }) {
  return (
    <section style={{ padding: "var(--section-py-sm) 0", background: "var(--color-bg-alt)" }}>
      <div className="container">
        <span className="section-tag">{tag}</span>
        <h2 style={{ marginBottom: 40 }}>
          {title} <em style={{ fontStyle: "italic", color: "var(--color-primary)" }}>{titleItalic}</em>
        </h2>
        <ol className="hist-line">
          {steps.map((s) => (
            <li key={s.year} className="hist-step">
              <div className="hist-year">{s.year}</div>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
      <style>{`
        .hist-line { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 2px solid var(--color-dark); }
        .hist-step { padding: 20px 20px 0 24px; border-left: 1px solid rgba(26,26,26,0.15); }
        .hist-step:first-child { padding-left: 0; border-left: none; }
        .hist-year { font-family: var(--font-display); font-size: 2.8rem; line-height: 1.1; color: var(--color-primary); }
        .hist-step p { margin: 6px 0 0; font-size: 0.95rem; line-height: 1.55; }
        @media (max-width: 800px) {
          .hist-line { grid-template-columns: 1fr 1fr; }
          .hist-step:nth-child(odd) { padding-left: 0; border-left: none; }
          .hist-step { padding-bottom: 20px; }
        }
      `}</style>
    </section>
  );
}
