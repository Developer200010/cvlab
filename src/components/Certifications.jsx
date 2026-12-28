import { useEffect, useRef } from "react";
import { BadgeCheck, ExternalLink } from "lucide-react";
import { certificates } from "../data/portfolio";
import { gsap, prefersReducedMotion } from "../lib/motion";
import SectionHeading from "./ui/SectionHeading";

const AUTO_SPEED = 45; // px per second of auto-scroll

function CertCard({ c, hidden }) {
  return (
    <li className="cert-item" aria-hidden={hidden || undefined}>
      <a href={c.link} target="_blank" rel="noopener noreferrer" tabIndex={hidden ? -1 : undefined} draggable={false}
        className="cert-card glass glass-hover group block h-full overflow-hidden rounded-2xl">
        <div className="relative aspect-[4/3] overflow-hidden bg-[#081218]">
          {c.img ? (
            <img src={c.img} alt={`${c.title} certificate`} loading="lazy" draggable={false} className="pointer-events-none h-full w-full select-none object-contain p-3 transition duration-700 group-hover:scale-105" />
          ) : (
            <div className="grid h-full place-items-center p-4 text-center">
              <div>
                <span className="mx-auto mb-2 grid h-12 w-12 place-items-center rounded-full bg-black font-display text-emerald-400 ring-4 ring-emerald-500/20">HR</span>
                <p className="font-mono text-[0.63rem] uppercase tracking-[0.25em] text-slate-400">Certificate of Accomplishment</p>
                <p className="mt-2 text-sm font-semibold text-white">{c.title}</p>
              </div>
            </div>
          )}
        </div>
        <div className="flex items-start justify-between gap-2 border-t border-white/5 p-4">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">{c.title}</p>
            <p className="mt-0.5 flex items-center gap-1 font-mono text-[0.68rem] uppercase tracking-wider text-cyan-300/80"><BadgeCheck size={14} /> {c.issuer}</p>
          </div>
          <ExternalLink size={18} className="mt-1 shrink-0 text-slate-500 transition group-hover:text-cyan-300" />
        </div>
      </a>
    </li>
  );
}

/**
 * Infinite marquee that auto-scrolls AND can be dragged (mouse), swiped (touch)
 * or moved with a horizontal trackpad swipe. Releasing a drag keeps momentum.
 */
export default function Certifications() {
  const wrap = useRef(null);
  const track = useRef(null);

  useEffect(() => {
    const el = wrap.current;
    const tr = track.current;
    let setW = tr.scrollWidth / 2;
    let x = 0;
    let velocity = 0;       // px/s, from drag release or wheel
    let dragging = false;
    let paused = false;     // hover / keyboard focus
    let startX = 0, lastX = 0, lastT = 0, moved = 0;
    const auto = prefersReducedMotion() ? 0 : AUTO_SPEED;
    const wrapX = (v) => gsap.utils.wrap(-setW, 0, v);

    const tick = (_time, deltaMs) => {
      const dt = Math.min(deltaMs, 50) / 1000;
      if (!dragging) {
        x -= (paused ? 0 : auto) * dt;
        x += velocity * dt;
        velocity *= Math.pow(0.04, dt); // ease momentum out
        if (Math.abs(velocity) < 2) velocity = 0;
      }
      x = wrapX(x);
      tr.style.transform = `translate3d(${x}px,0,0)`;
    };
    gsap.ticker.add(tick);

    const down = (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      dragging = true;
      moved = 0;
      velocity = 0;
      startX = lastX = e.clientX;
      lastT = performance.now();
    };
    const move = (e) => {
      if (!dragging) return;
      const now = performance.now();
      const dx = e.clientX - lastX;
      x += dx;
      moved = Math.max(moved, Math.abs(e.clientX - startX));
      // only treat it as a drag once it actually moves — plain clicks still open the certificate
      if (moved > 6 && !el.classList.contains("is-dragging")) {
        el.setPointerCapture?.(e.pointerId);
        el.classList.add("is-dragging");
      }
      const dt = Math.max(1, now - lastT) / 1000;
      velocity = dx / dt;
      lastX = e.clientX;
      lastT = now;
    };
    const up = (e) => {
      if (!dragging) return;
      dragging = false;
      if (el.hasPointerCapture?.(e.pointerId)) el.releasePointerCapture(e.pointerId);
      el.classList.remove("is-dragging");
      if (performance.now() - lastT > 80) velocity = 0; // held still before release → no fling
      velocity = gsap.utils.clamp(-2500, 2500, velocity);
    };
    // A drag shouldn't trigger the link underneath
    const clickGuard = (e) => {
      if (moved > 6) { e.preventDefault(); e.stopPropagation(); }
    };
    // Horizontal trackpad swipe / shift+wheel
    const wheel = (e) => {
      const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
      if (!dx) return;
      e.preventDefault();
      e.stopPropagation();
      x -= dx;
    };
    const enter = () => (paused = true);
    const leave = () => (paused = false);
    const onResize = () => (setW = tr.scrollWidth / 2);

    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("click", clickGuard, true);
    el.addEventListener("wheel", wheel, { passive: false });
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("focusin", enter);
    el.addEventListener("focusout", leave);
    window.addEventListener("resize", onResize);
    // images load lazily → width can change after first paint
    const ro = new ResizeObserver(onResize);
    ro.observe(tr);

    return () => {
      gsap.ticker.remove(tick);
      ro.disconnect();
      window.removeEventListener("resize", onResize);
      ["pointerdown", "pointermove", "pointerup", "pointercancel", "pointerenter", "pointerleave", "focusin", "focusout"].forEach((t) =>
        el.removeEventListener(t, { pointerdown: down, pointermove: move, pointerup: up, pointercancel: up, pointerenter: enter, pointerleave: leave, focusin: enter, focusout: leave }[t])
      );
      el.removeEventListener("click", clickGuard, true);
      el.removeEventListener("wheel", wheel);
    };
  }, []);

  return (
    <section id="certifications" className="scroll-mt-24">
      <SectionHeading title="Certifications" />
      <div ref={wrap} className="cert-marquee" data-reveal aria-label="Certifications — drag or swipe to browse">
        <ul ref={track} className="cert-track">
          {/* second copy only completes the loop */}
          {[...certificates, ...certificates].map((c, i) => (
            <CertCard key={i} c={c} hidden={i >= certificates.length} />
          ))}
        </ul>
      </div>
      <p className="mt-3 text-center font-mono text-[0.66rem] uppercase tracking-[0.25em] text-slate-500">Drag or swipe to browse</p>
    </section>
  );
}
