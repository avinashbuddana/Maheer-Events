"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import dynamic from "next/dynamic";
import ThemeSwitcher from "./ThemeSwitcher";
import SceneFallback from "./SceneFallback";
import { heroCopy, themeOrder, type HeroLocale, type HeroTheme } from "./themes";

const Scene3D = dynamic(() => import("./Scene3D"), {
  ssr: false,
  loading: () => <div className="hero-scene-loading" aria-hidden="true" />,
});

export default function HeroSection({ locale = "en" }: { locale?: HeroLocale }) {
  const [theme, setTheme] = useState<HeroTheme>("wedding");
  const [visible, setVisible] = useState(true);
  const [mobile, setMobile] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [paused, setPaused] = useState(false);
  const hero = useRef<HTMLElement>(null);
  const [reduced, setReduced] = useState(false);
  const copy = heroCopy[locale];
  const index = themeOrder.indexOf(theme);
  useEffect(() => {
    setMounted(true);
    const media = window.matchMedia("(max-width: 767px)");
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReduced(motionPreference.matches);
    updateMotion();
    motionPreference.addEventListener("change", updateMotion);
    const resize = () => setMobile(media.matches);
    resize(); media.addEventListener("change", resize);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .01 });
    if (hero.current) observer.observe(hero.current);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", resize);
      motionPreference.removeEventListener("change", updateMotion);
    };
  }, []);
  return <section ref={hero} className={`premium-hero theme-${theme}`} aria-label="Maheer Events">
    <div className="hero-mesh" aria-hidden="true" />
    <div className="premium-hero-inner tw-mx-auto tw-grid tw-w-full tw-items-center">
      <div className="premium-hero-copy">
        <p className="premium-eyebrow"><span aria-hidden="true" />{copy.eyebrow}</p>
        <ThemeSwitcher theme={theme} labels={copy.labels} label={copy.switcher} onChange={setTheme} />
        <div id="hero-theme-panel" role="tabpanel" aria-labelledby={`hero-tab-${theme}`}>
          <h1 className="premium-headline">
            {copy.headlines[index].split(" ").map((word, i) =>
              <span key={`${theme}-${i}`} className="hero-word"
                style={{ "--word-delay": `${i*.045}s` } as CSSProperties}>
                {word}{i < copy.headlines[index].split(" ").length-1 ? "\u00a0" : ""}
              </span>)}
          </h1>
            <p key={theme} className="premium-description">
              {copy.descriptions[index]}
            </p>
        </div>
        <div className="premium-actions tw-flex tw-flex-wrap tw-items-center">
          <a className="premium-primary" href={`/${locale}?event=${theme}#contact`}>{copy.plan} <span aria-hidden="true">↗</span></a>
          <a className="premium-secondary" href={`/${locale}#gallery`}>{copy.portfolio} <span aria-hidden="true">→</span></a>
        </div>
        <ul className="premium-trust" aria-label={locale === "en" ? "Our approach" : undefined}>
          {copy.trust.map((item,i) => <li key={item}><span aria-hidden="true">{["✧","◇","✦"][i]}</span>{item}</li>)}
        </ul>
      </div>
      <div className="premium-scene">
        <div className="scene-halo" aria-hidden="true" />
        {mounted && !reduced && !paused ? <Scene3D theme={theme} label={`${copy.sceneNames[index]}`} hint={copy.hint}
          active={visible} mobile={mobile} /> : <SceneFallback theme={theme} />}
        <div className="scene-caption" aria-hidden="true"><span className="scene-dot" />{copy.labels[index]} <span>·</span> 3D</div>
        {mounted && !reduced && !paused && <span className="scene-hint" aria-hidden="true">↔ {copy.hint}</span>}
        {mounted && !reduced && <button type="button" className="scene-pause"
          onClick={() => setPaused(value => !value)}>
          {locale === "en" ? (paused ? "Resume 3D" : "Pause 3D") :
            locale === "nl" ? (paused ? "3D hervatten" : "3D pauzeren") :
              (paused ? "3D fortsetzen" : "3D pausieren")}
        </button>}
      </div>
    </div>
  </section>;
}
