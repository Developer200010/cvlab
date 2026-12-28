import { useState } from "react";
import { Copy, Check, Mail, MapPin, Phone, Download } from "lucide-react";
import { profile } from "../data/portfolio";
import SectionHeading from "./ui/SectionHeading";
import Magnetic from "./ui/Magnetic";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch { /* clipboard unavailable */ }
  };

  const info = [
    { icon: Mail, label: profile.email, action: copyEmail, actionIcon: copied ? Check : Copy, actionLabel: "Copy email" },
    { icon: Phone, label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
    { icon: MapPin, label: profile.location },
  ];

  return (
    <section id="contact" className="scroll-mt-24">
      <SectionHeading index="07" eyebrow="Get in touch" title="Contact" />
      <div className="glass mx-auto max-w-2xl rounded-3xl p-5 text-center sm:p-10 max-sm:-mx-4 max-sm:rounded-none max-sm:border-x-0" data-reveal>
        <div>
          <h3 className="text-xl font-semibold text-white sm:text-2xl">Have a project in mind?</h3>
          <p className="mt-2 mb-6 text-sm leading-relaxed text-slate-400">
            Whether it's a full product, a quick collaboration or a role on your team — my inbox is always open.
          </p>
        <ul className="grid gap-2 text-left">
          {info.map(({ icon: Icon, label, href, action, actionIcon: AIcon, actionLabel }) => (
            <li key={label} className="flex items-center gap-3 rounded-lg border border-white/5 bg-black/20 px-3 py-2.5 text-sm text-slate-300">
              <Icon size={19} className="shrink-0 text-cyan-300" />
              {href ? <a href={href} className="truncate hover:text-white">{label}</a> : <span className="truncate">{label}</span>}
              {action && (
                <button onClick={action} aria-label={actionLabel} className="ml-auto text-slate-500 transition hover:text-cyan-300"><AIcon size={18} /></button>
              )}
            </li>
          ))}
        </ul>
          <Magnetic strength={0.2} className="mt-8">
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn-neon">Download CV <Download size={18} /></a>
          </Magnetic>
        </div>

      </div>
    </section>
  );
}
