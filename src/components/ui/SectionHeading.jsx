export default function SectionHeading({ title, align = "center" }) {
  return (
    <div className={`mb-6 sm:mb-10 ${align === "center" ? "text-center" : ""}`} data-reveal>
      <h2 className="section-title text-3xl sm:text-4xl lg:text-5xl">{title}</h2>
    </div>
  );
}
