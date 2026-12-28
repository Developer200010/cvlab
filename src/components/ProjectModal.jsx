import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, X } from "lucide-react";
import { SiGoogleplay } from "react-icons/si";
import { gsap } from "../lib/motion";
import { getLenis } from "../lib/useSmoothScroll";
import { ProjectVisual } from "./FeaturedProjects";

const catLabel = { web: "Web App", mobile: "Mobile App", wordpress: "WordPress" };

/** Accessible project details dialog: Esc / backdrop / ✕ to close, focus + scroll locked while open. */
export default function ProjectModal({ project, onClose }) {
  const overlay = useRef(null);
  const panel = useRef(null);
  const closeBtn = useRef(null);
  const closing = useRef(false);

  const close = () => {
    if (closing.current) return;
    closing.current = true;
    gsap.to(panel.current, { y: 30, scale: 0.96, opacity: 0, duration: 0.25, ease: "power2.in" });
    gsap.to(overlay.current, { opacity: 0, duration: 0.3, onComplete: onClose });
  };

  useEffect(() => {
    const prevFocus = document.activeElement;
    const lenis = getLenis();
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";

    gsap.fromTo(overlay.current, { opacity: 0 }, { opacity: 1, duration: 0.3 });
    gsap.fromTo(panel.current, { y: 40, scale: 0.95, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.5, ease: "power3.out" });
    closeBtn.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab") {
        // keep focus inside the dialog
        const f = panel.current.querySelectorAll("a, button");
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      lenis?.start();
      prevFocus?.focus?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const p = project;

  return createPortal(
    <div ref={overlay} onMouseDown={(e) => e.target === overlay.current && close()}
      className="fixed inset-0 z-[90] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-6">
      <div ref={panel} role="dialog" aria-modal="true" aria-labelledby="pm-title"
        className="glass relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl sm:rounded-3xl" data-lenis-prevent>
        <button ref={closeBtn} onClick={close} aria-label="Close project details"
          className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-black/60 text-slate-200 transition hover:border-cyan-300 hover:text-cyan-200">
          <X size={18} />
        </button>

        <div className="relative aspect-[16/7] overflow-hidden border-b border-white/10">
          <ProjectVisual project={p} />
          <span className="absolute left-4 top-4 rounded bg-black/70 px-2 py-0.5 font-mono text-[0.66rem] uppercase tracking-wider text-cyan-200">{catLabel[p.category]}</span>
        </div>

        <div className="p-6 sm:p-8">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-cyan-300/80">{p.kicker}</p>
          <h3 id="pm-title" className="mt-1 text-2xl font-bold text-white sm:text-3xl">{p.title}</h3>
          <p className="mt-4 leading-relaxed text-slate-300">{p.description}</p>

          <p className="mt-6 font-mono text-[0.66rem] uppercase tracking-[0.2em] text-slate-500">Built with</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {p.tech.map((t) => (<li key={t} className="rounded-md border border-cyan-300/20 bg-cyan-300/5 px-2.5 py-1 font-mono text-[0.7rem] text-cyan-100">{t}</li>))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            {p.store === "play" ? (
              <a href={p.link} target="_blank" rel="noopener noreferrer" className="btn-neon"><SiGoogleplay size={15} /> Google Play</a>
            ) : (
              <a href={p.link} target="_blank" rel="noopener noreferrer" className="btn-neon">Visit live site <ArrowUpRight size={16} /></a>
            )}
            {p.website && (
              <a href={p.website} target="_blank" rel="noopener noreferrer" className="btn-ghost">Website <ArrowUpRight size={16} /></a>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
