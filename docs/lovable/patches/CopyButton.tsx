// Copy button for the footer email and phone (Dipesh, 19 Dec 2026). A small "Copied" hint shows
// for a moment, and the same word is announced to screen readers through the status region.
import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

async function writeText(value: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(value);
  } catch {
    const area = document.createElement("textarea");
    area.value = value;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
  }
}

export function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    await writeText(value);
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <span className={copied ? "copy-wrap is-copied" : "copy-wrap"}>
      <button type="button" className="copy-button" onClick={copy} aria-label={`Copy ${label}`}>
        {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
      </button>
      <span className="copy-hint" role="status">{copied ? "Copied" : ""}</span>
    </span>
  );
}
