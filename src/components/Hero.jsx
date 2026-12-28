import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { profile } from "../data/portfolio";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "../lib/motion";
import { scrollToHash } from "../lib/useSmoothScroll";
import Magnetic from "./ui/Magnetic";
import { SkillIcon } from "./Skills";

// Tech chips riding the orbit rings: ring 0 = inner, 1 = outer; angle in degrees
const chips = [
  { name: "Flutter", icon: "SiFlutter", color: "#54C5F8", ring: 1, angle: -35 },
  { name: "React.js", icon: "SiReact", color: "#61DAFB", ring: 0, angle: -150 },
  { name: "Node.js", icon: "SiNodedotjs", color: "#5FA04E", ring: 1, angle: 195 },
  { name: "Next.js", icon: "SiNextdotjs", color: "#ffffff", ring: 0, angle: 20 },
  { name: "WordPress", icon: "SiWordpress", color: "#3EA8D8", ring: 1, angle: 125 },
  { name: "Firebase", icon: "SiFirebase", color: "#FFCA28", ring: 0, angle: 100 },
];

/** Type / delete loop through the roles. */
function useTypewriter(words, ready) {
  const [text, setText] = useState("");
  useEffect(() => {
    if (!ready) return;
    if (prefersReducedMotion()) { setText(words[0]); return; }
    let w = 0, i = 0, deleting = false, t;
    const tick = () => {
      const word = words[w];
      i += deleting ? -1 : 1;
      setText(word.slice(0, i));
      let delay = deleting ? 40 : 85;
      if (!deleting && i === word.length) { deleting = true; delay = 1800; }
      else if (deleting && i === 0) { deleting = false; w = (w + 1) % words.length; delay = 350; }
      t = setTimeout(tick, delay);
    };
    t = setTimeout(tick, 900);
    return () => clearTimeout(t);
  }, [words, ready]);
  return text;
}

export default function Hero({ ready }) {
  const root = useRef(null);
  const visual = useRef(null);
  const role = useTypewriter(profile.roles, ready);
  const [first, ...rest] = profile.name.split(" ");

  useGSAP(
    () => {
      if (!ready || prefersReducedMotion()) return;
      const split = SplitText.create(".hero-name", { type: "chars" });
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.from(".hero-eyebrow", { y: 20, opacity: 0, duration: 0.7 }, 0.1)
        .from(split.chars, { yPercent: 60, opacity: 0, rotateX: -60, stagger: 0.03, duration: 0.9, onComplete: () => split.revert() }, 0.2)
        .from(".hero-fade", { y: 24, opacity: 0, stagger: 0.09, duration: 0.8 }, 0.6)
        .from(".hero-ring", { scale: 0.6, opacity: 0, stagger: 0.12, duration: 1.4, ease: "expo.out" }, 0.2)
        .from(".hero-photo", { y: 60, opacity: 0, scale: 0.94, duration: 1.3 }, 0.35)
        .from(".chip-pill", { scale: 0, opacity: 0, stagger: 0.08, duration: 0.7, ease: "back.out(2)" }, 1);

      // Orbits spin; chips counter-rotate so labels stay upright
      [["0", 60], ["1", -90]].forEach(([ring, dur]) => {
        gsap.to(`.orbit-${ring}`, { rotate: dur > 0 ? 360 : -360, duration: Math.abs(dur), repeat: -1, ease: "none" });
        gsap.to(`.orbit-${ring} .chip-upright`, { rotate: dur > 0 ? -360 : 360, duration: Math.abs(dur), repeat: -1, ease: "none" });
      });

      // Mouse parallax on the visual
      const el = visual.current;
      const xTo = gsap.quickTo(".hero-photo", "x", { duration: 0.8 });
      const yTo = gsap.quickTo(".hero-photo", "y", { duration: 0.8 });
      const rxTo = gsap.quickTo(".hero-rings", "x", { duration: 1.2 });
      const ryTo = gsap.quickTo(".hero-rings", "y", { duration: 1.2 });
      const move = (e) => {
        const px = e.clientX / window.innerWidth - 0.5;
        const py = e.clientY / window.innerHeight - 0.5;
        xTo(px * 18); yTo(py * 12); rxTo(px * -26); ryTo(py * -18);
      };
      window.addEventListener("pointermove", move, { passive: true });

      // Scroll-out
      gsap.to(el, { yPercent: 12, opacity: 0.4, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
      return () => { window.removeEventListener("pointermove", move); split.revert(); };
    },
    { scope: root, dependencies: [ready] }
  );

  const go = (e, h) => { e.preventDefault(); scrollToHash(h); };

  return (
    <section id="top" ref={root} className="relative mx-auto max-w-6xl px-4 pt-24 sm:px-6 sm:pt-28">
      <div className="relative py-4">
        <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-[100px]" />

        <div className="relative grid items-center gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
          {/* ===== Left: intro ===== */}
          <div className="relative z-10 text-center lg:text-left">
            <p className="hero-eyebrow eyebrow mb-4">Hello, I'm</p>
            <h1 className="hero-name whitespace-nowrap font-sans text-[8vw] font-bold leading-[1.05] tracking-tight text-white sm:text-[7vw] lg:text-[4vw] xl:text-[3rem]">
              {first} <span className="text-glow">{rest.join(" ")}</span>
            </h1>
            <p className="hero-fade mt-4 h-8 whitespace-nowrap font-mono text-[4.2vw] text-slate-200 sm:text-xl" aria-label={profile.role}>
              {role}
              <span className="ml-0.5 inline-block w-[2px] animate-pulse bg-cyan-300 align-middle" style={{ height: "1.1em" }} />
            </p>
            <p className="hero-fade mx-auto mt-5 max-w-lg text-sm leading-relaxed text-slate-400 sm:text-base lg:mx-0">{profile.tagline}</p>

            <div className="hero-fade mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Magnetic>
                <a href="#contact" onClick={(e) => go(e, "#contact")}
                  className="inline-flex items-center gap-2 rounded-lg bg-cyan-300 px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#031014] shadow-[0_0_30px_rgba(34,229,255,0.45)] transition hover:bg-white">
                  Hire Me <ArrowUpRight size={18} />
                </a>
              </Magnetic>
              <Magnetic><a href="#projects" onClick={(e) => go(e, "#projects")} className="btn-ghost !px-6 !py-3">View My Work</a></Magnetic>
            </div>

            {profile.available && (
              <p className="hero-fade mt-6 flex items-center justify-center gap-2 font-mono text-[0.76rem] uppercase tracking-[0.2em] text-slate-400 lg:justify-start">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Available for freelance
              </p>
            )}

          </div>

          {/* ===== Right: portrait with orbit rings ===== */}
          <div ref={visual} className="relative order-first mx-auto aspect-square w-[72%] lg:order-none max-w-[340px] sm:w-[80%] sm:max-w-[440px] lg:w-full lg:max-w-[520px]">
            {/* glow behind portrait */}
            <div className="absolute inset-[18%] rounded-full bg-cyan-400/25 blur-[70px]" />

            {/* portrait — circular headshot framed by the orbit */}
            <div className="hero-photo absolute inset-[22%] rounded-full p-[3px] bg-gradient-to-br from-cyan-300 via-cyan-500/40 to-teal-300 shadow-[0_0_60px_rgba(34,229,255,0.45)]">
              <img src={profile.photo} alt={profile.name} fetchPriority="high"
                className="h-full w-full rounded-full object-cover object-[50%_20%]" />
            </div>

            {/* orbit rings + chips sit in front of the portrait */}
            <div className="hero-rings pointer-events-none absolute inset-0 z-20">
              {/* inner ring */}
              <div className="hero-ring orbit-0 absolute inset-[14%] rounded-full border border-cyan-300/30 shadow-[0_0_40px_rgba(34,229,255,0.15),inset_0_0_40px_rgba(34,229,255,0.08)]">
                {chips.filter((c) => c.ring === 0).map((c) => <Chip key={c.name} chip={c} />)}
              </div>
              {/* outer ring with glowing arc */}
              <div className="hero-ring orbit-1 absolute inset-[2%] rounded-full border border-white/10">
                <div className="absolute inset-[-1px] rounded-full border-2 border-transparent border-t-cyan-300/80 border-r-cyan-300/30 [filter:drop-shadow(0_0_8px_#22e5ff)]" />
                {chips.filter((c) => c.ring === 1).map((c) => <Chip key={c.name} chip={c} />)}
              </div>
            </div>

          </div>
        </div>
      </div>

      <div className="hero-fade mt-2 flex items-center justify-center gap-3 font-mono text-[0.73rem] uppercase tracking-[0.3em] text-slate-500">
        <span className="h-8 w-[1px] animate-pulse bg-gradient-to-b from-cyan-300 to-transparent" /> Scroll to explore
      </div>
    </section>
  );
}

/** A chip pinned to the ring's edge at a given angle. */
function Chip({ chip }) {
  const rad = (chip.angle * Math.PI) / 180;
  const left = 50 + 50 * Math.cos(rad);
  const top = 50 + 50 * Math.sin(rad);
  return (
    <div className="hero-chip absolute z-20" style={{ left: `${left}%`, top: `${top}%`, transform: "translate(-50%, -50%)" }}>
      <div className="chip-upright">
        <span className="chip-pill glass flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2 py-1 font-mono text-[0.6rem] text-slate-200 sm:px-2.5 sm:py-1.5 sm:text-[0.76rem]">
          <SkillIcon name={chip.icon} size={16} style={{ color: chip.color }} />
          {chip.name}
        </span>
      </div>
    </div>
  );
}
