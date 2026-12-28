import { skillGroups } from "../data/portfolio";
import { SkillIcon } from "./Skills";

export default function TechMarquee() {
  const all = skillGroups.flatMap((g) => g.items);
  const loop = [...all, ...all];
  return (
    <div className="marquee relative mx-auto mt-10 mb-4 max-w-6xl overflow-hidden px-4 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)] sm:px-6" aria-hidden>
      <div className="marquee-track gap-10 py-2">
        {loop.map((s, i) => (
          <span key={i} className="flex shrink-0 items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-slate-500 transition hover:text-cyan-200">
            <SkillIcon name={s.icon} size={20} />
            {s.name}
            <span className="ml-8 text-cyan-300/40">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
