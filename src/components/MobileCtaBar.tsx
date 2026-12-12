import Link from "next/link";

type Props = { label1: string; label2: string; href1: string; href2: string };

export default function MobileCtaBar({ label1, label2, href1, href2 }: Props) {
  return (
    <div className="m-cta-bar">
      <Link href={href1} className="m-cta m-cta-primary">{label1}</Link>
      <Link href={href2} className="m-cta m-cta-ghost">{label2}</Link>
      <style>{`
        .m-cta-bar { display: none; }
        @media (max-width: 900px) {
          .m-cta-bar {
            display: flex; gap: 12px; position: fixed; left: 0; right: 0; bottom: 0; z-index: 40;
            padding: 12px 16px calc(12px + env(safe-area-inset-bottom)); background: var(--color-primary);
            box-shadow: 0 -4px 20px rgba(0,0,0,0.25);
          }
          .m-cta { flex: 1; text-align: center; padding: 14px 0; min-height: 44px; font-family: var(--font-body); font-size: 0.9rem; font-weight: 600; text-decoration: none; }
          .m-cta-primary { background: #fff; color: #0f6b68; }
          .m-cta-ghost { border: 1px solid #fff; color: #fff; }
          body { padding-bottom: 72px; }
        }
      `}</style>
    </div>
  );
}
