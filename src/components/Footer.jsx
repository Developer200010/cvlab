import { ArrowUp } from "lucide-react";
import { profile, nav } from "../data/portfolio";
import { scrollToHash } from "../lib/useSmoothScroll";
import { socialIcon } from "./Navbar";

export default function Footer() {
  const go = (e, h) => { e.preventDefault(); scrollToHash(h); };

  return (
    <footer className="mx-auto mt-6 max-w-6xl px-4 pb-8 sm:px-6">
      <div className="glass rounded-2xl px-5 py-8 sm:px-8 max-sm:-mx-4 max-sm:rounded-none max-sm:border-x-0">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <a href="#top" onClick={(e) => go(e, "#top")} aria-label={`${profile.name} — back to top`} className="font-display text-2xl font-extrabold tracking-wider">
            <span className="text-white">C</span><span className="text-glow">V</span>
          </a>
          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-5">
            {nav.map((n) => (
              <a key={n.href} href={n.href} onClick={(e) => go(e, n.href)} className="font-mono text-[0.73rem] uppercase tracking-[0.18em] text-slate-400 transition hover:text-cyan-200">{n.label}</a>
            ))}
          </nav>
          <div className="flex gap-2">
            {profile.socials.map((s) => {
              const Icon = socialIcon[s.key];
              return (
                <a key={s.key} href={s.href} target={s.key === "mail" ? undefined : "_blank"} rel="noopener noreferrer" aria-label={s.label}
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-slate-300 transition hover:border-cyan-300/60 hover:text-cyan-200">
                  <Icon size={19} />
                </a>
              );
            })}
            <button onClick={(e) => go(e, "#top")} aria-label="Back to top" className="grid h-9 w-9 place-items-center rounded-full border border-cyan-300/40 text-cyan-200 transition hover:bg-cyan-300 hover:text-black">
              <ArrowUp size={19} />
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-center md:flex-row md:text-left">
          <p className="font-mono text-[0.73rem] tracking-wider text-slate-500">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>

        </div>
      </div>
    </footer>
  );
}
