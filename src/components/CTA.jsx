import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { profile } from "../data/portfolio";
import { gsap, useGSAP } from "../lib/motion";
import Magnetic from "./ui/Magnetic";

export default function CTA() {
  const root = useRef(null);

  useGSAP(
    () => {
      gsap.to(".cta-sweep", { xPercent: 250, duration: 3.5, repeat: -1, ease: "power2.inOut", repeatDelay: 1.5 });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="glass relative mx-auto max-w-4xl overflow-hidden rounded-3xl p-8 text-center sm:p-14 max-sm:-mx-4 max-sm:rounded-none max-sm:border-x-0" data-reveal>
      <span className="cta-sweep pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-cyan-200/10 to-transparent" />
      <p className="eyebrow mb-2">Open to freelance & full-time</p>
      <h3 className="text-2xl font-semibold uppercase tracking-wide text-white sm:text-4xl">
        Let's build something <span className="text-glow">great</span> together
      </h3>
      <p className="mx-auto mt-2 max-w-sm text-sm text-slate-400">Have a product idea or a role in mind? I usually reply within 24 hours.</p>
      <Magnetic className="mt-5">
        <a href={`mailto:${profile.email}`} className="btn-neon">Start a project <ArrowUpRight size={18} /></a>
      </Magnetic>
    </section>
  );
}
