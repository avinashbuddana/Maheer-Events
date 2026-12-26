"use client";
import { useEffect } from "react";
export default function Interactions({ home = false, studio = false }) {
  useEffect(() => {
    if (studio && !document.getElementById("maheer-studio")) {
      const files = home
        ? ["app", "share", "studio", "motion"]
        : ["share", "studio"];
      for (const file of files) {
        const script = document.createElement("script");
        script.id = "maheer-" + file;
        script.src = "/assets/" + file + ".js";
        script.async = false; // keep execution order
        document.body.append(script);
      }
    }
    if (!home) {
      const m = document.querySelector(".menu-toggle"),
        n = document.querySelector("#nav");
      if (!m || !n) return;
      function toggle() {
        const on = n.classList.toggle("open");
        m.setAttribute("aria-expanded", String(on));
      }
      function close() {
        n.classList.remove("open");
        m.setAttribute("aria-expanded", "false");
      }
      function key(e) {
        if (e.key === "Escape") close();
      }
      function click(e) {
        if (e.target.closest("a")) close();
      }
      m.addEventListener("click", toggle);
      n.addEventListener("click", click);
      document.addEventListener("keydown", key);
      return () => {
        m.removeEventListener("click", toggle);
        n.removeEventListener("click", click);
        document.removeEventListener("keydown", key);
      };
    }
  }, [home, studio]);
  return null;
}
