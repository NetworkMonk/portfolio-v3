export default function HowItPlays({
  title,
  rules,
  className = "bg-orbital-text text-[#0b1a22]",
}) {
  return (
    <section className={`focus-dark px-gutter py-24 ${className}`}>
      <div className="flex flex-wrap gap-x-20 gap-y-10">
        <h2 className="min-w-0 flex-[2_1_320px] text-[clamp(44px,5vw,72px)] font-extrabold leading-none tracking-[-0.02em]">
          {title}
        </h2>
        <div className="flex min-w-0 max-w-[34em] flex-[3_1_460px] flex-col gap-7 text-[22px]">
          {rules.map(({ lead, text }) => (
            <p key={lead}>
              <strong>{lead}</strong> {text}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
