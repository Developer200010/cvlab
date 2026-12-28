import { useRef } from "react";
import { BadgeCheck, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { certificates } from "../data/portfolio";
import { gsap, useGSAP } from "../lib/motion";
import SectionHeading from "./ui/SectionHeading";

export default function Certifications() {
  const root = useRef(null);
  const track = useRef(null);

  useGSAP(
    () => {
      gsap.from(".cert-card", {
        x: 80, opacity: 0, stagger: 0.08, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 80%" },
      });
    },
    { scope: root }
  );

  const scrollBy = (dir) => track.current?.scrollBy({ left: dir * (track.current.clientWidth * 0.8), behavior: "smooth" });

  return (
    <section id="certifications" ref={root} className="scroll-mt-24">
      <SectionHeading index="06" eyebrow="Verified learning" title="Certifications" />
      <div className="relative">
        <div ref={track} className="scrollbar-none -mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-2">
          {certificates.map((c) => (
            <a key={c.title} href={c.link} target="_blank" rel="noopener noreferrer"
              className="cert-card glass glass-hover group w-[78%] shrink-0 snap-start overflow-hidden rounded-2xl sm:w-[46%] lg:w-[31.5%]" data-cursor>
              <div className="relative aspect-[4/3] overflow-hidden bg-[#081218]">
                {c.img ? (
                  <img src={c.img} alt={`${c.title} certificate`} loading="lazy" className="h-full w-full object-contain p-3 transition duration-700 group-hover:scale-105" />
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
                <div>
                  <p className="text-sm font-semibold text-white">{c.title}</p>
                  <p className="mt-0.5 flex items-center gap-1 font-mono text-[0.68rem] uppercase tracking-wider text-cyan-300/80"><BadgeCheck size={15} /> {c.issuer}</p>
                </div>
                <ExternalLink size={18} className="mt-1 shrink-0 text-slate-500 transition group-hover:text-cyan-300" />
              </div>
            </a>
          ))}
        </div>
        <div className="mt-4 flex justify-center gap-2">
          <button onClick={() => scrollBy(-1)} aria-label="Previous certificates" className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-slate-300 transition hover:border-cyan-300 hover:text-cyan-200"><ChevronLeft size={20} /></button>
          <button onClick={() => scrollBy(1)} aria-label="Next certificates" className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-slate-300 transition hover:border-cyan-300 hover:text-cyan-200"><ChevronRight size={20} /></button>
        </div>
      </div>
    </section>
  );
}
