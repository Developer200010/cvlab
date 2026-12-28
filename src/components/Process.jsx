import { useRef } from "react";
import { process } from "../data/portfolio";
import { gsap, useGSAP } from "../lib/motion";
import SectionHeading from "./ui/SectionHeading";

export default function Process() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        gsap.fromTo(".proc-line", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top 75%", end: "center 45%", scrub: 0.6 } });
      });
      mm.add("(max-width: 767px)", () => {
        gsap.fromTo(".proc-line-v", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top 75%", end: "bottom 60%", scrub: 0.6 } });
      });
      gsap.from(".proc-node", {
        scale: 0, opacity: 0, stagger: 0.15, duration: 0.6, ease: "back.out(2)",
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });
    },
    { scope: root }
  );

  return (
    <section id="process" ref={root} className="scroll-mt-24">
      <div>
        <SectionHeading index="05" eyebrow="How I work" title="Work Process" />

        {/* Desktop / tablet: horizontal timeline with alternating labels */}
        <div className="relative hidden md:block">
          <div className="absolute left-[10%] right-[10%] top-1/2 h-px bg-white/10" />
          <div className="proc-line absolute left-[10%] right-[10%] top-1/2 h-px origin-left bg-cyan-300 shadow-[0_0_10px_#22e5ff]" />
          <ol className="relative grid grid-cols-5">
            {process.map((p, i) => {
              const up = i % 2 === 0;
              return (
                <li key={p.step} className="flex flex-col items-center text-center">
                  <div className={`flex h-28 flex-col justify-end pb-3 ${up ? "" : "invisible"}`}>
                    <span className="proc-node mb-2 inline-grid h-8 w-10 place-items-center self-center rounded-md border border-cyan-300/50 bg-cyan-300/5 font-mono text-xs text-cyan-200">{p.step}</span>
                    <p className="text-xs font-semibold text-white lg:text-sm">{p.title}</p>
                    <p className="mx-auto max-w-[11rem] text-[0.7rem] lg:text-xs leading-snug text-slate-400">{p.text}</p>
                  </div>
                  <span className="proc-node relative h-3.5 w-3.5 rounded-full border-2 border-cyan-300 bg-[#04070c] shadow-[0_0_12px_#22e5ff]">
                    <span className="absolute inset-0.5 rounded-full bg-cyan-300" />
                  </span>
                  <div className={`flex h-28 flex-col justify-start pt-3 ${up ? "invisible" : ""}`}>
                    <span className="proc-node mb-2 inline-grid h-8 w-10 place-items-center self-center rounded-md border border-cyan-300/50 bg-cyan-300/5 font-mono text-xs text-cyan-200">{p.step}</span>
                    <p className="text-xs font-semibold text-white lg:text-sm">{p.title}</p>
                    <p className="mx-auto max-w-[11rem] text-[0.7rem] lg:text-xs leading-snug text-slate-400">{p.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Mobile: vertical timeline */}
        <ol className="relative space-y-6 pl-8 md:hidden">
          <span className="absolute bottom-2 left-[11px] top-2 w-px bg-white/10" />
          <span className="proc-line-v absolute bottom-2 left-[11px] top-2 w-px origin-top bg-cyan-300 shadow-[0_0_10px_#22e5ff]" />
          {process.map((p) => (
            <li key={p.step} className="relative">
              <span className="proc-node absolute -left-8 top-0.5 grid h-6 w-6 place-items-center rounded-full border border-cyan-300 bg-[#04070c] font-mono text-[0.63rem] text-cyan-200">{p.step}</span>
              <p className="text-sm font-semibold text-white">{p.title}</p>
              <p className="text-xs text-slate-400">{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
