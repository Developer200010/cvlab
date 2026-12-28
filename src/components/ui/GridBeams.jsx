import { useEffect, useRef } from "react";

const CELL = 56; // must match .atmosphere::after background-size
const DIRS = ["right", "left", "down", "up"];
const rand = (min, max) => min + Math.random() * (max - min);

/**
 * Glowing beams that travel along the grid lines in all four directions.
 * After each pass a beam jumps to a new random line + direction, so the pattern never repeats.
 * Pure CSS transforms — no re-renders, no repaint of the grid.
 */
export default function GridBeams() {
  const root = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const count = window.innerWidth < 768 ? 6 : 12;
    const beams = [];

    const place = (el, first) => {
      const dir = DIRS[Math.floor(Math.random() * DIRS.length)];
      const horizontal = dir === "left" || dir === "right";
      const lines = Math.floor((horizontal ? window.innerHeight : window.innerWidth) / CELL);
      const line = Math.floor(rand(1, Math.max(2, lines))) * CELL;
      el.className = `beam ${horizontal ? "beam-h" : "beam-v"} beam-${dir}`;
      el.style.top = horizontal ? `${line}px` : "0";
      el.style.left = horizontal ? "0" : `${line}px`;
      el.style.animationDuration = `${rand(4, 9).toFixed(2)}s`;
      el.style.animationDelay = first ? `${rand(0, 6).toFixed(2)}s` : `${rand(0, 2).toFixed(2)}s`;
      // restart the animation with the new settings
      el.style.animationName = "none";
      void el.offsetWidth;
      el.style.animationName = "";
    };

    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.setAttribute("aria-hidden", "true");
      el.addEventListener("animationiteration", () => place(el, false));
      root.current.appendChild(el);
      place(el, true);
      beams.push(el);
    }
    return () => beams.forEach((el) => el.remove());
  }, []);

  return <div ref={root} className="grid-beams" aria-hidden />;
}
