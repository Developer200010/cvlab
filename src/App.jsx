import { useCallback, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "./lib/motion";
import useSmoothScroll from "./lib/useSmoothScroll";
import Preloader from "./components/ui/Preloader";
import GridBeams from "./components/ui/GridBeams";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TechMarquee from "./components/TechMarquee";
import About from "./components/About";
import Experience from "./components/Experience";
import FeaturedProjects from "./components/FeaturedProjects";
import Skills from "./components/Skills";
import Services from "./components/Services";
import Process from "./components/Process";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import CTA from "./components/CTA";
import Footer from "./components/Footer";


// Shared full-width section container
function Block({ children, className = "" }) {
  return <div className={`mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10 ${className}`}>{children}</div>;
}

export default function App() {
  const [ready, setReady] = useState(false);
  const main = useRef(null);
  useSmoothScroll();
  const onDone = useCallback(() => setReady(true), []);

  // Generic scroll reveal for anything tagged data-reveal
  useGSAP(
    () => {
      if (!ready || prefersReducedMotion()) return;
      gsap.set("[data-reveal]", { y: 50, opacity: 0 });
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 88%",
        once: true,
        onEnter: (els) => gsap.fromTo(els, { y: 50, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, duration: 1, ease: "power3.out", overwrite: true }),
      });
      ScrollTrigger.refresh();
    },
    { scope: main, dependencies: [ready] }
  );

  return (
    <>
      <div className="atmosphere" />
      <GridBeams />
      {!ready && <Preloader onDone={onDone} />}
      <Navbar ready={ready} />

      <main ref={main} className={ready ? "" : "invisible"}>
        <Hero ready={ready} />
        <TechMarquee />

        {/* One full-width block per section, stacked top to bottom */}
        <Block><About /></Block>
        <Block><Experience /></Block>
        <Block><FeaturedProjects /></Block>
        <Block><Skills /></Block>
        <Block><Services /></Block>
        <Block><Process /></Block>
        <Block><Certifications /></Block>
        <Block><Contact /></Block>
        <Block className="!pt-0"><CTA /></Block>
      </main>
      <Footer />
    </>
  );
}
