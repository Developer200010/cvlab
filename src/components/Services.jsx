import { BrainCircuit, Cloud, Code2, Smartphone, Check, LayoutTemplate } from "lucide-react";
import { services } from "../data/portfolio";
import SectionHeading from "./ui/SectionHeading";

const icons = { code: Code2, mobile: Smartphone, ai: BrainCircuit, cloud: Cloud, wp: LayoutTemplate };

export default function Services() {


  return (
    <section id="services" className="scroll-mt-24">
      <SectionHeading index="04" eyebrow="What I do" title="Services" />
      <div className="grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5" data-reveal>
        {services.map((s, i) => {
          const Icon = icons[s.icon];
          return (
            <article key={s.title} className="svc-card glass glass-hover group flex h-full flex-col overflow-hidden rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-1.5 sm:p-6">
              <div className="mb-4 flex items-center justify-between">
                <div className="relative grid h-14 w-14 place-items-center rounded-xl border border-cyan-300/30 bg-gradient-to-br from-cyan-400/20 to-transparent text-cyan-200 shadow-[inset_0_0_20px_rgba(34,229,255,0.2)] transition duration-500 group-hover:shadow-[0_0_30px_rgba(34,229,255,0.5)]">
                  <Icon size={30} strokeWidth={1.5} />
                </div>
                <span className="font-display text-3xl text-white/5 transition group-hover:text-cyan-300/20">0{i + 1}</span>
              </div>
              <h3 className="font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-[0.8rem] leading-relaxed text-slate-400">{s.description}</p>
              <ul className="mt-auto space-y-1 pt-4">
                {s.points.map((p) => (
                  <li key={p} className="flex items-center gap-2 font-mono text-[0.73rem] text-slate-300"><Check size={15} className="text-cyan-300" />{p}</li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
