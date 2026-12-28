import { useLayoutEffect, useRef, useState } from "react";
import { Globe, LayoutTemplate, Smartphone, Layers, Plus } from "lucide-react";
import { projects, projectCategories } from "../data/portfolio";
import { gsap, useGSAP } from "../lib/motion";
import SectionHeading from "./ui/SectionHeading";
import Tilt from "./ui/Tilt";
import ProjectModal from "./ProjectModal";

const catIcon = { all: Layers, web: Globe, mobile: Smartphone, wordpress: LayoutTemplate };
const catLabel = { web: "Web App", mobile: "Mobile App", wordpress: "WordPress" };

const host = (url) => {
  try { return new URL(url).hostname.replace(/^www\./, ""); } catch { return ""; }
};

export function ProjectVisual({ project, className = "", showHost = true }) {
  if (project.image) {
    return <img src={project.image} alt={`${project.title} preview`} loading="lazy" className={`h-full w-full object-cover object-top ${className}`} />;
  }
  const Icon = catIcon[project.category] || Globe;
  return (
    <div role="img" aria-label={`${project.title} preview`} className={`relative grid h-full w-full place-items-center overflow-hidden bg-[radial-gradient(circle_at_30%_20%,rgba(34,229,255,0.3),transparent_60%),linear-gradient(135deg,#062a33,#03080c)] ${className}`}>
      <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:28px_28px]" />
      <div className="relative text-center">
        <div className="mx-auto mb-3 grid h-14 w-14 place-items-center rounded-xl border border-cyan-200/40 bg-white/10 font-display text-lg text-white shadow-[0_0_30px_rgba(34,229,255,0.4)]">
          {project.title.split(/\s+/).filter((w) => /\w/.test(w)).map((w) => w[0]).join("").slice(0, 2).toUpperCase()}
        </div>
        <span className="block px-4 font-display text-sm tracking-[0.2em] text-cyan-100 sm:text-base">{project.title.toUpperCase()}</span>
        {showHost && <span className="mt-1.5 inline-flex items-center gap-1 font-mono text-[0.66rem] text-slate-400"><Icon size={12} /> {host(project.website || project.link)}</span>}
      </div>
    </div>
  );
}

export default function FeaturedProjects() {
  const root = useRef(null);
  const grid = useRef(null);
  const tabsRef = useRef(null);
  const indicator = useRef(null);
  const [cat, setCat] = useState("all");
  const [active, setActive] = useState(null);
  const firstRun = useRef(true);

  const list = cat === "all" ? projects : projects.filter((p) => p.category === cat);
  const count = (key) => (key === "all" ? projects.length : projects.filter((p) => p.category === key).length);

  // Slide the highlight pill under the active tab
  useLayoutEffect(() => {
    const move = () => {
      const btn = tabsRef.current?.querySelector(`[data-key="${cat}"]`);
      if (!btn || !indicator.current) return;
      gsap.to(indicator.current, { x: btn.offsetLeft, width: btn.offsetWidth, duration: firstRun.current ? 0 : 0.5, ease: "power3.out" });
    };
    move();
    window.addEventListener("resize", move);
    return () => window.removeEventListener("resize", move);
  }, [cat]);

  useGSAP(
    () => {
      const cards = grid.current.querySelectorAll(".pj-card");
      if (firstRun.current) {
        firstRun.current = false;
        gsap.from(cards, { y: 60, opacity: 0, stagger: 0.08, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: grid.current, start: "top 85%" } });
      } else {
        gsap.fromTo(cards, { y: 40, opacity: 0, scale: 0.96 }, { y: 0, opacity: 1, scale: 1, stagger: 0.06, duration: 0.6, ease: "power3.out" });
      }
    },
    { scope: root, dependencies: [cat] }
  );

  return (
    <section id="projects" ref={root} className="scroll-mt-24">
      <SectionHeading index="02" eyebrow="Selected work" title="Projects" />

      {/* Sub-navbar */}
      <div className="sticky top-20 z-30 mb-8 flex justify-center sm:top-24">
        <div ref={tabsRef} role="tablist" aria-label="Project categories"
          className="glass scrollbar-none relative flex max-w-full gap-1 overflow-x-auto rounded-xl bg-black/50 p-1.5">
          <span ref={indicator} aria-hidden className="absolute left-0 top-1.5 bottom-1.5 rounded-lg border border-cyan-300/60 bg-cyan-300/10 shadow-[0_0_18px_rgba(34,229,255,0.35)]" />
          {projectCategories.map(({ key, label }) => {
            const Icon = catIcon[key];
            return (
              <button key={key} data-key={key} role="tab" aria-selected={cat === key} onClick={() => setCat(key)}
                className={`relative z-10 flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 font-mono text-[0.73rem] uppercase tracking-[0.14em] transition-colors sm:px-4 ${cat === key ? "text-cyan-100" : "text-slate-400 hover:text-white"}`}>
                <Icon size={16} />
                {label}
                <span className={`rounded px-1.5 text-[0.66rem] ${cat === key ? "bg-cyan-300/20 text-cyan-200" : "bg-white/5 text-slate-500"}`}>{count(key)}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div ref={grid} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <Tilt key={p.title} as="button" type="button" max={6} onClick={() => setActive(p)}
            aria-label={`View details for ${p.title}`} aria-haspopup="dialog"
            className="pj-card glass glass-hover group block w-full overflow-hidden rounded-2xl text-left" data-cursor>
            <div className="relative aspect-[16/10] overflow-hidden">
              <ProjectVisual project={p} showHost={false} className="transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute left-3 top-3 rounded bg-black/70 px-2 py-0.5 font-mono text-[0.66rem] uppercase tracking-wider text-cyan-200">{catLabel[p.category]}</span>
              <span className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center gap-1.5 bg-gradient-to-t from-black/90 to-transparent pb-4 pt-10 font-mono text-[0.72rem] uppercase tracking-[0.18em] text-cyan-200 transition-transform duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0">
                View details <Plus size={14} />
              </span>
            </div>
          </Tilt>
        ))}
      </div>

      {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
    </section>
  );
}
