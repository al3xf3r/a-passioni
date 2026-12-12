"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopyButton({ value, label, done }: { value: string; label: string; done: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard non disponibile: nessuna azione */
    }
  };
  return (
    <button type="button" onClick={copy} className="copy-btn" aria-live="polite">
      {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
      {copied ? done : label}
      <style>{`
        .copy-btn { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 18px; background: #fff; color: #0f6b68;
          border: 0; font-family: var(--font-body); font-size: .85rem; font-weight: 600; cursor: pointer; transition: background .2s; }
        .copy-btn:hover { background: #e8f5f4; }
        .copy-btn:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
      `}</style>
    </button>
  );
}
