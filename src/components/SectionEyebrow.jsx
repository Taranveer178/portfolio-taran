const SectionEyebrow = ({ number, label, accent = false }) => {
  return (
    <div className="inline-flex items-center gap-2.5 bg-brand-card/90 border border-zinc-300/80 p-1 pr-3 rounded-[5px]">
      <span
        className={`px-1.5 py-0.5 rounded-[3px] text-[11px] font-mono font-bold text-white leading-none ${
          accent ? 'bg-brand-red' : 'bg-brand-dark'
        }`}
      >
        {number}
      </span>
      <span className="text-xs font-semibold text-brand-dark tracking-tight leading-none">
        {label}
      </span>
    </div>
  );
};

export default SectionEyebrow;