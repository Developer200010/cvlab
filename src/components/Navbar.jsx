import { useEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { ArrowUpRight, Mail, Menu, X } from "lucide-react";
import { nav, profile } from "../data/portfolio";
import { gsap, useGSAP } from "../lib/motion";
import { scrollToHash } from "../lib/useSmoothScroll";

export const socialIcon = { github: FaGithub, linkedin: FaLinkedinIn, mail: Mail };

export default function Navbar({ ready }) {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const bar = useRef(null);
  const menu = useRef(null);
  const progress = useRef(null);

  // Scroll-spy + scrolled state + progress bar
  useEffect(() => {
    const ids = ["top", ...nav.map((n) => n.href.slice(1))];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${h > 0 ? window.scrollY / h : 0})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useGSAP(() => {
    // fromTo guarantees the bar always ends fully visible (never stuck hidden)
    if (ready) gsap.fromTo(bar.current, { y: -40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.3, clearProps: "transform,opacity" });
  }, [ready]);

  useGSAP(() => {
    if (!menu.current) return;
    if (open) {
      gsap.to(menu.current, { clipPath: "circle(150% at 100% 0%)", duration: 0.7, ease: "power3.inOut" });
      gsap.fromTo(".m-link", { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06, delay: 0.25, duration: 0.5, ease: "power3.out" });
    } else {
      gsap.to(menu.current, { clipPath: "circle(0% at 100% 0%)", duration: 0.5, ease: "power3.inOut" });
    }
  }, [open]);

  const go = (e, href) => {
    e.preventDefault();
    setOpen(false);
    scrollToHash(href);
  };


  return (
    <>
      <div className="fixed left-0 top-0 z-[70] h-[2px] w-full origin-left bg-gradient-to-r from-cyan-300 to-teal-300 shadow-[0_0_10px_#22e5ff]" ref={progress} style={{ transform: "scaleX(0)" }} />
      <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-5 sm:px-6">
        <div
          ref={bar}
          className={`glass backdrop-blur-md mx-auto flex max-w-6xl items-center justify-between rounded-xl px-4 py-2.5 transition-all duration-500 sm:px-6 ${scrolled ? "bg-black/40" : ""}`}
        >
          <a href="#top" onClick={(e) => go(e, "#top")} aria-label={`${profile.name} — home`} className="font-display text-xl font-extrabold tracking-wider sm:text-2xl">
            <span className="text-white">C</span><span className="text-glow">V</span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex xl:gap-7">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={(e) => go(e, n.href)}
                className={`relative py-1 font-mono text-[0.78rem] tracking-[0.18em] uppercase transition-colors ${active === n.href ? "text-cyan-300" : "text-slate-300 hover:text-white"}`}
              >
                {n.label}
                <span className={`absolute -bottom-[11px] left-0 h-[2px] w-full origin-left rounded bg-cyan-300 shadow-[0_0_10px_#22e5ff] transition-transform duration-500 ${active === n.href ? "scale-x-100" : "scale-x-0"}`} />
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2 xl:flex">
            {profile.socials.map((s) => {
              const Icon = socialIcon[s.key];
              return (
                <a key={s.key} href={s.href} target={s.key === "mail" ? undefined : "_blank"} rel="noopener noreferrer" aria-label={s.label}
                  className="grid h-8 w-8 place-items-center rounded-full border border-white/10 text-slate-300 transition hover:border-cyan-300/60 hover:text-cyan-200 hover:shadow-[0_0_14px_rgba(34,229,255,0.4)]">
                  <Icon size={18} />
                </a>
              );
            })}
          </div>

          <button onClick={() => setOpen((o) => !o)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}
            className="relative z-[60] grid h-9 w-9 place-items-center rounded-lg border border-white/15 text-white lg:hidden">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <div ref={menu} style={{ clipPath: "circle(0% at 100% 0%)" }}
        className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-[#03070b] px-6 pb-10 pt-28 lg:hidden" aria-hidden={!open}>
        <nav aria-label="Mobile" className="border-t border-white/10">
          {[{ label: "Home", href: "#top" }, ...nav].map((n) => {
            const isActive = active === n.href;
            return (
              <a key={n.href} href={n.href} onClick={(e) => go(e, n.href)} tabIndex={open ? 0 : -1}
                className="m-link group flex items-center justify-between border-b border-white/10 py-4">
                <span className={`font-sans text-2xl font-semibold transition-colors ${isActive ? "text-glow" : "text-white group-active:text-cyan-200"}`}>{n.label}</span>
                <ArrowUpRight size={20} className={`transition ${isActive ? "text-cyan-300" : "text-slate-500"}`} />
              </a>
            );
          })}
        </nav>

        <div className="m-link mt-auto pt-10">
          <p className="mb-3 font-mono text-[0.68rem] uppercase tracking-[0.25em] text-slate-500">Connect</p>
          <div className="flex gap-3">
            {profile.socials.map((s) => {
              const Icon = socialIcon[s.key];
              return (
                <a key={s.key} href={s.href} target={s.key === "mail" ? undefined : "_blank"} rel="noopener noreferrer" aria-label={s.label} tabIndex={open ? 0 : -1}
                  className="grid h-11 w-11 place-items-center rounded-full border border-cyan-300/30 text-cyan-200">
                  <Icon size={20} />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
