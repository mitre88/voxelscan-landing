"use client";

import Image from "next/image";
import { useState } from "react";
import { Aperture, Box, Film, Globe, Images, Lock, Share2, Smartphone, Tablet, Waypoints } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { studio } from "@/lib/studio";
import type { ShowcaseTabCopy } from "@/lib/i18n";

const screens = {
  model: { file: "viewer-01", icon: Box },
  mesh: { file: "viewer-02", icon: Waypoints },
  share: { file: "viewer-03", icon: Share2 },
  iphone: { file: "iphone-scan", icon: Smartphone },
  duo: { file: "duo-scan", icon: Tablet },
  gallery: { file: "duo-gallery", icon: Images },
  video: { file: "iphone-scan", icon: Film },
};

export function BenefitsBentoSection() {
  const { t, lang } = useLanguage();
  const [id, setId] = useState<ShowcaseTabCopy["id"]>("model");
  const tab = t.hero.tabs.find(item => item.id === id)!;
  const wide = id === "duo" || id === "gallery";
  const asset = lang === "es" ? "es" : "en";
  const src = `/images/screens/${screens[id].file}-${asset}.webp`;

  return (
    <section id="features" className="product-tour">
      <div className="product-wrap tour-layout">
        <div className="tour-copy">
          <p className="section-kicker"><Aperture size={18} aria-hidden />{studio[lang].tour}</p>
          <h2 className="md-section-title">{t.benefits.title}</h2>
          <p className="field-intro">{t.benefits.subtitle}</p>
          <div role="group" className="tour-options" aria-label={t.hero.showcaseLabel}>
            {t.hero.tabs.map(item => {
              const Icon = screens[item.id].icon;
              return (
                <button type="button" key={item.id} aria-pressed={id === item.id} aria-controls="tour-description"
                  onClick={() => setId(item.id)}>
                  <Icon size={17} aria-hidden />{item.label}
                </button>
              );
            })}
          </div>
        </div>
        <figure className="tour-screen">
          <div className={wide ? "tour-landscape" : "tour-portrait"} key={id}>
            {id === "video" ? (
              <video controls playsInline muted preload="none" poster={src} aria-label={t.hero.videoLabel}
                src={`/videos/ai-scan-3d-preview-${asset}.mp4`} />
            ) : (
              <Image src={src} fill sizes={wide ? "(max-width: 880px) 90vw, 540px" : "244px"}
                alt={tab.deviceTag} className="object-contain" />
            )}
          </div>
        </figure>
        <div className="tour-detail">
          <div id="tour-description" aria-live="polite">
            <h3>{tab.captionTitle}</h3><p>{tab.captionBody}</p>
          </div>
          <div id="privacy-feature" className="scroll-mt-28">
            <p><Lock size={19} aria-hidden />{t.benefits.privacy}</p>
            <p><Globe size={19} aria-hidden />{t.benefits.languages}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
