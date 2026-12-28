import { useRef } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { about, profile } from "../data/portfolio";
import { gsap, useGSAP } from "../lib/motion";

export default function About() {
  const root = useRef(null);

  useGSAP(
    () => {
      // Count-up stats
      gsap.utils.toArray(".stat-num").forEach((el) => {
        const end = Number(el.dataset.value);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end, duration: 1.8, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => (el.textContent = Math.round(obj.v)),
        });
      });
      gsap.from(".about-img", {
        clipPath: "inset(100% 0 0 0)", scale: 1.2, duration: 1.4, ease: "expo.out",
        scrollTrigger: { trigger: root.current, start: "top 80%" },
      });
    },
    { scope: root }
  );

  return (
    <section id="about" ref={root} className="scroll-mt-24">
      <div className="relative" data-reveal>
        <div className="grid items-center gap-6 sm:grid-cols-[0.8fr_1.2fr] lg:gap-10">
          <div className="about-img relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-cyan-900/30 to-black">
            <img src={profile.aboutPhoto} alt={`${profile.name} working at a laptop`} loading="lazy" className="h-full max-h-80 w-full object-cover object-[40%_30%] lg:max-h-[26rem]" />
            <div className="absolute inset-x-0 bottom-0 flex items-center gap-1.5 bg-gradient-to-t from-black/90 to-transparent p-3 font-mono text-[0.7rem] uppercase tracking-wider text-cyan-200">
              <MapPin size={15} /> Hyderabad, IN
            </div>
          </div>
          <div className="flex flex-col items-center text-center">
            <h2 className="section-title mb-4 text-3xl sm:text-4xl lg:text-5xl">{about.heading}</h2>
            {about.paragraphs.map((p, i) => (
              <p key={i} className="mb-3 text-sm leading-relaxed text-slate-300 lg:text-base">{p}</p>
            ))}
            <div className="mt-2 flex flex-wrap justify-center gap-2">
              {about.focus.map((f) => (
                <span key={f} className="rounded-md border border-cyan-300/20 bg-cyan-300/5 px-2.5 py-1 font-mono text-[0.7rem] uppercase tracking-wider text-cyan-200">{f}</span>
              ))}
            </div>
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn-neon mt-5">Download CV <ArrowUpRight size={18} /></a>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 pt-5 text-center">
          {about.stats.map((s) => (
            <div key={s.label} className="flex flex-col items-center px-1 sm:px-2">
              <p className="font-display text-2xl leading-none text-white sm:text-3xl">
                <span className="stat-num" data-value={s.value}>0</span><span className="text-glow">{s.suffix}</span>
              </p>
              <p className="mt-2 flex min-h-[2.5em] items-start justify-center text-balance font-mono text-[0.58rem] uppercase leading-tight tracking-normal text-slate-400 sm:min-h-0 sm:text-[0.73rem] sm:tracking-wider">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
