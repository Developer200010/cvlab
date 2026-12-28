import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../../lib/motion";

export default function Preloader({ onDone }) {
  const root = useRef(null);
  const counter = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        onDone();
        return;
      }
      document.documentElement.style.overflow = "hidden";
      const obj = { v: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          document.documentElement.style.overflow = "";
          onDone();
        },
      });
      tl.from(".pl-line", { scaleX: 0, transformOrigin: "left", duration: 1.6, ease: "power3.inOut" }, 0)
        .to(obj, {
          v: 100,
          duration: 1.6,
          ease: "power3.inOut",
          onUpdate: () => {
            if (counter.current) counter.current.textContent = String(Math.round(obj.v)).padStart(3, "0");
          },
        }, 0)
        .from(".pl-name span", { yPercent: 120, stagger: 0.04, duration: 0.8, ease: "power4.out" }, 0.1)
        .to(".pl-name span", { yPercent: -120, stagger: 0.02, duration: 0.5, ease: "power3.in" }, 1.7)
        .to(root.current, { clipPath: "inset(0 0 100% 0)", duration: 0.9, ease: "expo.inOut" }, 1.9);
    },
    { scope: root }
  );

  const name = "CHANDAN.DEV";
  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#03060a]"
      style={{ clipPath: "inset(0 0 0% 0)" }}
    >
      <div className="pl-name flex overflow-hidden font-display text-3xl tracking-[0.2em] text-white sm:text-5xl">
        {name.split("").map((c, i) => (
          <span key={i} className={`inline-block ${c === "." ? "text-glow" : ""}`}>
            {c}
          </span>
        ))}
      </div>
      <div className="mt-8 h-px w-56 bg-white/10 sm:w-80">
        <div className="pl-line h-full w-full bg-gradient-to-r from-cyan-300 to-teal-300 shadow-[0_0_12px_#22e5ff]" />
      </div>
      <p className="mt-4 font-mono text-xs tracking-[0.3em] text-cyan-200/70">
        LOADING <span ref={counter}>000</span>%
      </p>
    </div>
  );
}
