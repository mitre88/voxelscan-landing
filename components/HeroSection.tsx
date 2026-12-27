"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowDownToLine,
  BookOpen,
  Check,
  Copy,
  Pause,
  Play,
  Scan,
  Smartphone,
  Tablet,
  Images,
  Film,
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { APP_INFO } from "@/lib/appInfo";
import { AppStoreQrCode } from "./AppStoreQrCode";

type ShowcaseTabId = "iphone" | "duo" | "gallery" | "video";

export function HeroSection() {
  const { t, lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<ShowcaseTabId>("iphone");
  const [copied, setCopied] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const assetLang = lang === "es" ? "es" : "en";
  const currentTab =
    t.hero.tabs.find((item) => item.id === activeTab) ?? t.hero.tabs[0];

  useEffect(() => {
    if (activeTab !== "video") {
      setIsPlaying(false);
      return;
    }
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const vid = videoRef.current;
    if (!vid) return;
    if (!reduced) {
      vid
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, [activeTab]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(APP_INFO.appStoreUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard errors in restricted contexts
    }
  };

  const togglePlayback = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const ids: ShowcaseTabId[] = ["iphone", "duo", "gallery", "video"];
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveTab(ids[(idx + 1) % ids.length]);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveTab(ids[(idx - 1 + ids.length) % ids.length]);
    }
  };

  const tabIcon = (id: ShowcaseTabId) => {
    switch (id) {
      case "iphone":
        return <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />;
      case "duo":
        return <Tablet className="w-3.5 h-3.5" aria-hidden="true" />;
      case "gallery":
        return <Images className="w-3.5 h-3.5" aria-hidden="true" />;
      case "video":
        return <Film className="w-3.5 h-3.5" aria-hidden="true" />;
    }
  };

  return (
    <section className="pt-24 sm:pt-28 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left column — clear hierarchy + single primary action + QR install */}
        <div className="lg:col-span-6 space-y-6">
          <div className="md-hero-enter inline-flex items-center gap-2 rounded-full bg-md-primary-container text-md-on-primary-container px-3.5 py-1.5 text-xs sm:text-sm font-semibold">
            <Scan className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.hero.chip}</span>
          </div>

          <h1 className="md-hero-enter md-hero-enter-d1 md-hero-title text-md-on-surface max-w-[16ch]">
            {t.hero.title}
          </h1>

          <p className="md-hero-enter md-hero-enter-d2 text-base sm:text-lg text-md-on-surface-variant leading-relaxed max-w-[58ch]">
            {t.hero.subtitle}
          </p>

          <div className="md-hero-enter md-hero-enter-d3 flex flex-wrap items-center gap-3 pt-1">
            <a
              href={APP_INFO.appStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="md-btn-filled inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base"
            >
              <ArrowDownToLine className="w-4 h-4" aria-hidden="true" />
              <span>{t.hero.primaryCta}</span>
            </a>

            <a
              href="#guide"
              className="md-btn-tonal inline-flex items-center gap-2 px-5 py-3 text-sm sm:text-base"
            >
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>{t.hero.secondaryCta}</span>
            </a>
          </div>

          {/* Compact Scannable QR Card */}
          <div className="md-hero-enter md-hero-enter-d4 rounded-2xl bg-md-surface-low md-border p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 max-w-lg">
            <AppStoreQrCode
              size={108}
              ariaLabel={t.hero.qrAriaLabel}
              className="flex-shrink-0"
            />
            <div className="min-w-0 space-y-2">
              <p className="font-display text-base font-bold text-md-on-surface leading-tight">
                {t.hero.qrTitle}
              </p>
              <p className="text-sm text-md-on-surface-variant leading-snug">
                {t.hero.qrSubtitle}
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-full bg-md-surface px-3 py-1 text-xs font-semibold text-md-on-surface md-border hover:bg-md-surface-high transition-colors duration-150"
                >
                  {copied ? (
                    <Check
                      className="w-3.5 h-3.5 text-md-tertiary"
                      aria-hidden="true"
                    />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span aria-live="polite">
                    {copied ? t.hero.copied : t.hero.copyLink}
                  </span>
                </button>
                <span className="font-mono text-[11px] text-md-on-surface-variant tabular">
                  id{APP_INFO.appStoreId}
                </span>
              </div>
            </div>
          </div>

          <p className="text-xs font-medium text-md-on-surface-variant">
            {t.hero.formerNameNote}
          </p>
        </div>

        {/* Right column — interactive real device showcase on tonal M3 surface */}
        <div className="lg:col-span-6">
          <div className="rounded-2xl bg-md-surface-low md-border p-4 sm:p-5 space-y-4">
            {/* M3 Segmented Tab Bar */}
            <div
              role="tablist"
              aria-label={t.hero.showcaseLabel}
              className="grid grid-cols-2 sm:grid-cols-4 gap-1 rounded-2xl sm:rounded-full bg-md-surface p-1 md-border-subtle"
            >
              {t.hero.tabs.map((tab, idx) => {
                const selected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`showcase-tab-${tab.id}`}
                    aria-selected={selected}
                    aria-controls={`showcase-panel-${tab.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveTab(tab.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-full px-2.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap ${
                      selected
                        ? "bg-md-surface-lowest text-md-on-surface md-border"
                        : "text-md-on-surface-variant hover:text-md-on-surface hover:bg-md-surface-high"
                    }`}
                  >
                    {tabIcon(tab.id)}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Preview Canvas */}
            <div
              role="tabpanel"
              id={`showcase-panel-${activeTab}`}
              aria-labelledby={`showcase-tab-${activeTab}`}
              className="md-cad-grid rounded-2xl bg-md-surface overflow-hidden min-h-[410px] sm:min-h-[470px] flex flex-col p-4 sm:p-5 gap-3"
              key={activeTab}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="md-badge-float rounded-full text-md-on-surface px-3 py-1 text-[11px] font-semibold">
                  {currentTab.deviceTag}
                </span>
              </div>

              <div className="flex-1 flex items-center justify-center">
              {activeTab === "iphone" && (
                <div className="md-panel-swap relative w-[225px] sm:w-[258px] aspect-[625/1360] rounded-2xl overflow-hidden bg-black md-frame-bezel">
                  <Image
                    src={`/images/screens/iphone-scan-${assetLang}.webp`}
                    alt={currentTab.captionTitle}
                    fill
                    priority
                    sizes="(max-width: 640px) 225px, 258px"
                    className="object-cover"
                  />
                </div>
              )}

              {activeTab === "duo" && (
                <div className="md-panel-swap relative w-full max-w-[540px] aspect-[1360/956] rounded-2xl overflow-hidden bg-black md-frame-bezel">
                  <Image
                    src={`/images/screens/duo-scan-${assetLang}.webp`}
                    alt={currentTab.captionTitle}
                    fill
                    sizes="(max-width: 768px) 100vw, 540px"
                    className="object-cover"
                  />
                </div>
              )}

              {activeTab === "gallery" && (
                <div className="md-panel-swap relative w-full max-w-[540px] aspect-[1360/956] rounded-2xl overflow-hidden bg-black md-frame-bezel">
                  <Image
                    src={`/images/screens/duo-gallery-${assetLang}.webp`}
                    alt={currentTab.captionTitle}
                    fill
                    sizes="(max-width: 768px) 100vw, 540px"
                    className="object-cover"
                  />
                </div>
              )}

              {activeTab === "video" && (
                <div className="md-panel-swap relative w-[225px] sm:w-[248px] aspect-[1320/2868] rounded-2xl overflow-hidden bg-black md-frame-bezel">
                  <video
                    ref={videoRef}
                    src={`/videos/ai-scan-3d-preview-${assetLang}.mp4`}
                    poster={`/images/screens/iphone-scan-${assetLang}.webp`}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label={t.hero.videoLabel}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={togglePlayback}
                    aria-label={isPlaying ? t.hero.pauseVideo : t.hero.playVideo}
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/80 text-white px-3 py-1.5 text-xs font-semibold hover:bg-black transition-colors duration-150"
                  >
                    {isPlaying ? (
                      <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>
                      {isPlaying ? t.hero.pauseVideo : t.hero.playVideo}
                    </span>
                  </button>
                </div>
              )}
              </div>
            </div>

            {/* Caption row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
              <div className="min-w-0">
                <p className="font-display font-bold text-sm sm:text-base text-md-on-surface">
                  {currentTab.captionTitle}
                </p>
                <p className="text-xs sm:text-sm text-md-on-surface-variant">
                  {currentTab.captionBody}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
