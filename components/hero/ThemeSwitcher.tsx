"use client";

import { useRef } from "react";
import { themeOrder, type HeroTheme } from "./themes";

export default function ThemeSwitcher({ theme, labels, label, onChange }: {
  theme: HeroTheme; labels: string[]; label: string; onChange: (theme: HeroTheme) => void;
}) {
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  return (
    <div className="hero-switcher" role="tablist" aria-label={label}>
      {themeOrder.map((item, index) => (
        <button key={item} ref={el => { buttons.current[index] = el; }}
          type="button" role="tab" id={`hero-tab-${item}`}
          aria-selected={theme === item} aria-controls="hero-theme-panel"
          tabIndex={theme === item ? 0 : -1}
          onClick={() => onChange(item)}
          onKeyDown={event => {
            let next = index;
            if (event.key === "ArrowRight") next = (index + 1) % 3;
            else if (event.key === "ArrowLeft") next = (index + 2) % 3;
            else if (event.key === "Home") next = 0;
            else if (event.key === "End") next = 2;
            else return;
            event.preventDefault();
            onChange(themeOrder[next]);
            buttons.current[next]?.focus();
          }}>
          {labels[index]}
        </button>
      ))}
    </div>
  );
}
