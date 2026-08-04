export default function Swatch({ name, token, value, usage, contrast, swatchClass }) {
  return (
    <div className="rounded-lg bg-brand-platinum bg-opacity-5 overflow-hidden flex flex-col h-full">
      <div
        className={`h-24 w-full ${swatchClass} border-b border-white border-opacity-10`}
      />
      <div className="p-4 flex-1 flex flex-col">
        <p className="text-sm font-semibold">{name}</p>
        <p className="font-mono text-[11px] text-gray-400 mt-1 break-all">
          {token}
        </p>
        <p className="font-mono text-[11px] text-gray-400 uppercase">{value}</p>
        {usage && <p className="text-xs text-gray-300 mt-3 flex-1">{usage}</p>}
        {contrast && (
          <p className="text-[11px] text-gray-400 mt-3 pt-3 border-t border-white border-opacity-10">
            {contrast}
          </p>
        )}
      </div>
    </div>
  );
}
