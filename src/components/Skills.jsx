import { useEffect, useRef, useState } from "react";
import {
  SiReact, SiNextdotjs, SiTypescript, SiJavascript, SiTailwindcss, SiRedux, SiHtml5, SiCss3,
  SiNodedotjs, SiExpress, SiMongodb, SiPostman, SiGit, SiFlutter, SiDart, SiFirebase,
  SiDocker, SiGooglecloud, SiVercel, SiOpenai, SiClaude, SiAndroid, SiWordpress, SiStripe,
  SiShopify, SiGoogleplay,
} from "react-icons/si";
import { MousePointer2 } from "lucide-react";
import { skillGroups } from "../data/portfolio";
import { gsap, useGSAP } from "../lib/motion";
import SectionHeading from "./ui/SectionHeading";

// Explicit map keeps the bundle small (no wildcard import of the whole icon set)
const Si = {
  SiReact, SiNextdotjs, SiTypescript, SiJavascript, SiTailwindcss, SiRedux, SiHtml5, SiCss3,
  SiNodedotjs, SiExpress, SiMongodb, SiPostman, SiGit, SiFlutter, SiDart, SiFirebase,
  SiDocker, SiGooglecloud, SiVercel, SiOpenai, SiClaude, SiAndroid, SiWordpress, SiStripe,
  SiShopify, SiGoogleplay,
  Cursor: MousePointer2, // no Cursor brand icon in react-icons; generic pointer
};

export function SkillIcon({ name, ...props }) {
  const Icon = Si[name];
  return Icon ? <Icon {...props} /> : null;
}

const tabs = [{ name: "All", items: skillGroups.flatMap((g) => g.items) }, ...skillGroups];

/** "All" tab: two moving rows with even counts (keeps zigzag seamless) — each skill appears once. */
function marqueeRows(items) {
  let first = Math.ceil(items.length / 2);
  if (first % 2) first++;
  return [items.slice(0, first), items.slice(first)].filter((r) => r.length);
}

/** Category tabs: static rows, max per row by screen width (odd → mirrored zigzag). */
function useMaxPerRow() {
  const get = () => (window.innerWidth >= 1024 ? 9 : window.innerWidth >= 640 ? 5 : 3);
  const [max, setMax] = useState(get);
  useEffect(() => {
    const onResize = () => setMax(get());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return max;
}

function staticRows(items, max) {
  const r = Math.ceil(items.length / max);
  const size = Math.ceil(items.length / r);
  return Array.from({ length: r }, (_, i) => items.slice(i * size, (i + 1) * size)).filter((x) => x.length);
}

function HexTile({ s, hidden }) {
  return (
    <li className="hex-tile group" data-cursor aria-hidden={hidden || undefined}>
      <div className="hex-inner">
        <div className="hex grid h-full w-full place-items-center bg-cyan-300/25 p-[1px] transition duration-500 group-hover:bg-cyan-300/80">
          <div className="hex grid h-full w-full place-items-center bg-[#071116]/95 transition duration-500 group-hover:bg-[#0b2229]">
            <div className="flex flex-col items-center gap-1 px-2 text-center">
              <SkillIcon name={s.icon} size={30} style={{ color: s.color }} className="drop-shadow-[0_0_8px_rgba(34,229,255,0.35)] transition-transform duration-500 group-hover:scale-125" />
              <span className="font-mono text-[0.6rem] uppercase leading-tight tracking-wider text-slate-400 group-hover:text-white sm:text-[0.63rem]">{s.name}</span>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

export default function Skills() {
  const [tab, setTab] = useState(0);
  const root = useRef(null);
  const grid = useRef(null);
  const first = useRef(true);

  useGSAP(
    () => {
      const hexes = grid.current.querySelectorAll(".hex-inner");
      if (first.current) {
        first.current = false;
        gsap.from(hexes, {
          scale: 0, rotate: -30, opacity: 0, stagger: { amount: 0.8, from: "center" }, duration: 0.7, ease: "back.out(1.7)",
          scrollTrigger: { trigger: grid.current, start: "top 85%" },
        });
      } else {
        gsap.fromTo(hexes, { scale: 0.4, opacity: 0, rotate: 20 }, { scale: 1, opacity: 1, rotate: 0, stagger: { amount: 0.5, from: "center" }, duration: 0.55, ease: "back.out(1.7)" });
      }
    },
    { scope: root, dependencies: [tab] }
  );

  const max = useMaxPerRow();
  const isAll = tab === 0;
  const items = tabs[tab].items;

  return (
    <section id="skills" ref={root} className="scroll-mt-24">
      <div data-reveal>
        <SectionHeading index="03" eyebrow="Toolbox" title="Technical Skills" />
        <div role="tablist" aria-label="Skill categories" className="scrollbar-none -mx-1 mb-10 flex gap-2 overflow-x-auto px-1 sm:justify-center">
          {tabs.map((g, i) => (
            <button key={g.name} role="tab" aria-selected={tab === i} onClick={() => setTab(i)}
              className={`shrink-0 rounded-md border px-3 py-1.5 font-mono text-[0.73rem] uppercase tracking-[0.15em] transition ${tab === i ? "border-cyan-300/70 bg-cyan-300/10 text-cyan-200 shadow-[0_0_14px_rgba(34,229,255,0.3)]" : "border-white/10 text-slate-400 hover:text-white"}`}>
              {g.name}
            </button>
          ))}
        </div>

        <div ref={grid} className="flex flex-col gap-2">
          {isAll
            ? marqueeRows(items).map((row, ri) => (
                <div key={`all-${ri}`} className="hex-marquee">
                  <ul className="hex-track" style={{ "--dur": `${row.length * 3}s`, animationDirection: ri % 2 ? "reverse" : "normal" }}>
                    {/* second copy only completes the loop; the row is wider than the screen so no skill shows twice at once */}
                    {[...row, ...row].map((s, i) => <HexTile key={i} s={s} hidden={i >= row.length} />)}
                  </ul>
                </div>
              ))
            : staticRows(items, max).map((row, ri) => (
                <ul key={`${tab}-${ri}`} className="hex-static">
                  {row.map((s) => <HexTile key={s.name} s={s} />)}
                </ul>
              ))}
        </div>
      </div>
    </section>
  );
}
