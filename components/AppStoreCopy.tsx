"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { APP_INFO } from "@/lib/appInfo";

export function AppStoreCopy({ compact = false }: { compact?: boolean }) {
  const { t } = useLanguage();
  const [state, setState] = useState<"idle" | "copied" | "manual">("idle");

  useEffect(() => {
    if (state !== "copied") return;
    const timer = window.setTimeout(() => setState("idle"), 2400);
    return () => window.clearTimeout(timer);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(APP_INFO.appStoreUrl);
      setState("copied");
    } catch {
      setState("manual");
    }
  }

  const Icon = state === "copied" ? Check : Copy;
  return (
    <>
      <button type="button" onClick={copy}
        className={compact ? "copy-compact" : "md-btn-outlined inline-flex items-center gap-2 px-5 py-3 text-sm bg-md-surface-lowest"}>
        <Icon aria-hidden size={16} className="shrink-0" />
        <span aria-live="polite">{state === "copied" ? t.download.copied : t.download.ctaCopy}</span>
      </button>
      {state === "manual" && <input autoFocus readOnly aria-label={t.download.directLinkLabel}
        className="w-full min-w-0 bg-md-surface p-2 text-sm rounded-lg"
        onFocus={event => event.target.select()} value={APP_INFO.appStoreUrl} />}
    </>
  );
}
