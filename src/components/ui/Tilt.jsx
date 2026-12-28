import { useEffect, useRef } from "react";
import { gsap } from "../../lib/motion";

/** 3D perspective tilt with a moving specular glare. */
export default function Tilt({ children, className = "", max = 8, as: Tag = "div", ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;
    const glare = el.querySelector("[data-glare]");
    const move = (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(el, { rotateY: px * max, rotateX: -py * max, transformPerspective: 900, duration: 0.5, ease: "power2.out" });
      if (glare) gsap.to(glare, { opacity: 1, x: px * r.width * 0.6, y: py * r.height * 0.6, duration: 0.5 });
    };
    const leave = () => {
      gsap.to(el, { rotateX: 0, rotateY: 0, duration: 0.8, ease: "elastic.out(1, 0.5)" });
      if (glare) gsap.to(glare, { opacity: 0, duration: 0.5 });
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [max]);

  return (
    <Tag ref={ref} className={`relative [transform-style:preserve-3d] ${className}`} {...rest}>
      <span
        data-glare
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 z-10 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-200/10 opacity-0 blur-3xl"
      />
      {children}
    </Tag>
  );
}
