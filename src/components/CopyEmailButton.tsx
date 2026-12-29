"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface CopyEmailButtonProps {
  email: string;
  label?: string;
  className?: string;
}

export function CopyEmailButton({
  email,
  label = "Copy email",
  className = "",
}: CopyEmailButtonProps) {
  const [state, setState] = useState<"idle" | "copied" | "error">("idle");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = email;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        copied = document.execCommand("copy");
        document.body.removeChild(textarea);
      } catch {
        copied = false;
      }
    }

    setState(copied ? "copied" : "error");
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setState("idle"), 2400);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className={`inline-flex items-center gap-2 border border-hairline bg-surface px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-ink cursor-pointer ${className}`}
    >
      {state === "copied" ? (
        <>
          <Check className="h-4 w-4 text-accent" aria-hidden="true" />
          <span>Copied</span>
        </>
      ) : state === "error" ? (
        <>
          <Copy className="h-4 w-4 text-accent" aria-hidden="true" />
          <span>Select to copy</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4 text-ink-muted" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
