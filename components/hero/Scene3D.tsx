"use client";

import { useEffect, useRef, useState } from "react";
import SceneFallback from "./SceneFallback";
import type { HeroTheme } from "./themes";

type HeroRenderer = {
  setTheme: (theme: HeroTheme) => void;
  setActive: (active: boolean) => void;
  dispose: () => void;
};

declare global {
  interface Window {
    THREE?: unknown;
    createMaheerHeroScene?: (canvas: HTMLCanvasElement, options: {
      theme: HeroTheme; active: boolean; onFailure: () => void;
    }) => HeroRenderer;
  }
}

const scripts = new Map<string, Promise<void>>();
function loadScript(src: string): Promise<void> {
  const existing = scripts.get(src);
  if (existing) return existing;
  const promise = new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => resolve();
    script.onerror = () => { script.remove(); scripts.delete(src); reject(new Error("Scene asset unavailable")); };
    document.head.appendChild(script);
  });
  scripts.set(src, promise);
  return promise;
}

export default function Scene3D({ theme, label, hint, active }: {
  theme: HeroTheme; label: string; hint: string; active: boolean; mobile: boolean;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const renderer = useRef<HeroRenderer | null>(null);
  const latest = useRef({ theme, active });
  latest.current = { theme, active };
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function start() {
      try {
        if (!window.THREE) await loadScript("/assets/three.min.js");
        if (!window.createMaheerHeroScene) await loadScript("/assets/hero-scene.js");
        if (cancelled || !canvas.current || !window.createMaheerHeroScene) return;
        renderer.current = window.createMaheerHeroScene(canvas.current, {
          ...latest.current, onFailure: () => { if (!cancelled) setFailed(true); },
        });
        setReady(true);
      } catch {
        if (!cancelled) setFailed(true);
      }
    }
    void start();
    return () => { cancelled = true; renderer.current?.dispose(); renderer.current = null; };
  }, []);

  useEffect(() => { renderer.current?.setTheme(theme); }, [theme]);
  useEffect(() => { renderer.current?.setActive(active); }, [active]);

  return <div className="hero-canvas-interaction">
    {(!ready || failed) && <SceneFallback theme={theme} />}
    {!failed && <canvas ref={canvas} className="hero-live-canvas" style={{ visibility: ready ? "visible" : "hidden" }}
      role="img" tabIndex={ready ? 0 : -1}
      aria-label={`${label}. ${hint}. Use left and right arrow keys to rotate.`} />}
  </div>;
}
