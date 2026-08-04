export default function Specimen({ label, note, code, align, children }) {
  return (
    <figure className="rounded-lg bg-brand-platinum bg-opacity-5 overflow-hidden h-full flex flex-col">
      <figcaption className="flex flex-wrap items-baseline gap-x-3 gap-y-1 px-5 py-3 border-b border-white border-opacity-10">
        <span className="text-xs font-bold tracking-wider uppercase">
          {label}
        </span>
        {note && <span className="text-xs text-gray-400">{note}</span>}
      </figcaption>
      <div
        className={`flex-1 p-5 md:p-8 flex flex-wrap gap-5 ${
          align === "center" ? "items-center justify-center" : "items-start"
        }`}
      >
        {children}
      </div>
      {code && (
        <p className="px-5 py-3 border-t border-white border-opacity-10 font-mono text-[11px] leading-relaxed text-gray-400 overflow-x-auto whitespace-pre">
          {code}
        </p>
      )}
    </figure>
  );
}
