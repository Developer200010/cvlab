import { useRef } from "react";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { experience } from "../data/portfolio";
import { gsap, useGSAP } from "../lib/motion";
import SectionHeading from "./ui/SectionHeading";
import Tilt from "./ui/Tilt";

const initials = (name) => name.split(/\s+/).filter((w) => /^[A-Za-z]/.test(w)).map((w) => w[0]).join("").slice(0, 2).toUpperCase();

export default function Experience() {
  const root = useRef(null);

  useGSAP(
    () => {
      gsap.fromTo(".exp-line", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top 70%", end: "bottom 60%", scrub: 0.6 } });
      gsap.utils.toArray(".exp-item").forEach((item) => {
        gsap.from(item.querySelector(".exp-dot"), { scale: 0, duration: 0.5, ease: "back.out(2.5)", scrollTrigger: { trigger: item, start: "top 80%" } });
        gsap.from(item.querySelector(".exp-card"), { x: 60, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: item, start: "top 80%" } });
      });
    },
    { scope: root }
  );

  return (
    <section id="experience" ref={root} className="scroll-mt-24">
      <SectionHeading title="Experience" />
      <ol className="relative mx-auto max-w-4xl pl-10 sm:pl-14">
        <span className="absolute bottom-4 left-[15px] top-4 w-px bg-white/10 sm:left-[23px]" />
        <span className="exp-line absolute bottom-4 left-[15px] top-4 w-px origin-top bg-cyan-300 shadow-[0_0_10px_#22e5ff] sm:left-[23px]" />

        {experience.map((e, i) => (
          <li key={e.company + e.role} className="exp-item relative pb-8 last:pb-0">
            <span className={`exp-dot absolute -left-10 top-6 grid h-8 w-8 place-items-center rounded-full border-2 bg-[#04070c] sm:-left-14 sm:h-12 sm:w-12 ${i === 0 ? "border-cyan-300 shadow-[0_0_16px_#22e5ff]" : "border-cyan-300/40"}`}>
              <Briefcase size={i === 0 ? 18 : 16} className={i === 0 ? "text-cyan-300" : "text-slate-400"} />
            </span>

            <Tilt max={4} className="exp-card glass glass-hover rounded-2xl p-5 sm:p-7">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl border border-cyan-300/30 bg-gradient-to-br from-cyan-400/20 to-transparent font-display text-base text-white">
                  {initials(e.company)}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
                    <h3 className="text-lg font-semibold text-white sm:text-xl">{e.role}</h3>
                    {i === 0 && <span className="rounded-md border border-emerald-400/40 bg-emerald-400/10 px-2 py-0.5 font-mono text-[0.68rem] uppercase tracking-wider text-emerald-300">Latest</span>}
                  </div>
                  <p className="mt-0.5 text-sm text-cyan-200 sm:text-base">
                    {e.company}{e.type && <span className="text-slate-400"> · {e.type}</span>}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[0.73rem] text-slate-400">
                    <span className="flex items-center gap-1.5"><Calendar size={14} className="text-cyan-300/70" />{e.period} · {e.duration}</span>
                    {e.location && <span className="flex items-center gap-1.5"><MapPin size={14} className="text-cyan-300/70" />{e.location}</span>}
                  </div>
                  {e.points.length > 0 && (
                    <ul className="mt-4 space-y-2">
                      {e.points.map((pt) => (
                        <li key={pt} className="flex gap-2.5 text-sm leading-relaxed text-slate-300">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />{pt}
                        </li>
                      ))}
                    </ul>
                  )}
                  {e.skills.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {e.skills.map((sk) => (
                        <li key={sk} className="rounded-md border border-cyan-300/20 bg-cyan-300/5 px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-wider text-cyan-200">{sk}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </Tilt>
          </li>
        ))}
      </ol>
    </section>
  );
}
