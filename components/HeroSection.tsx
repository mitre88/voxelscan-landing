"use client";

import { ArrowDown, ArrowUpRight, Layers, Ruler, ScanLine, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { APP_INFO } from "@/lib/appInfo";
import { studio } from "@/lib/studio";
import { AppStoreCopy } from "./AppStoreCopy";
import { AppStoreQrCode } from "./AppStoreQrCode";
import { VasePreview } from "./VasePreview";

export function HeroSection() {
  const { t, lang } = useLanguage();
  const copy = studio[lang];
  return (
    <section className="product-intro">
      <div className="product-wrap">
        <div className="product-hero">
          <div className="hero-copy">
            <a className="section-kicker" href="#compatibility">
              <ScanLine size={20} aria-hidden /> {t.hero.chip}
            </a>
            <h1>{copy.lead} <span>{copy.focus}</span></h1>
            <p>{copy.body}</p>
            <div className="hero-actions">
              <a href={APP_INFO.appStoreUrl} target="_blank" rel="noopener noreferrer" className="store-action">
                {copy.action}<ArrowUpRight size={19} aria-hidden />
              </a>
              <a href="#projects" className="guide-action">{copy.learn}<ArrowDown size={18} aria-hidden /></a>
            </div>
            <div className="mobile-price">{copy.price}</div>
          </div>
          <VasePreview />
          <div className="hero-qr">
            <a className="shrink-0" href={APP_INFO.appStoreUrl} target="_blank" rel="noopener noreferrer">
              <AppStoreQrCode size={106} ariaLabel={t.hero.qrAriaLabel} />
            </a>
            <div className="min-w-0"><strong>{copy.qr}</strong><p>{copy.price}</p><AppStoreCopy compact /></div>
          </div>
        </div>
        <div className="benefit-row">
          {[Ruler, Layers, ShieldCheck].map((Icon,i) =>
            <a href={["#features","#export","#privacy-feature"][i]} key={i}>
              <span className="benefit-symbol"><Icon size={23} strokeWidth={1.8} aria-hidden /></span>
              <div><h2>{copy.features[i]}</h2><p>{copy.captions[i]}</p></div>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
