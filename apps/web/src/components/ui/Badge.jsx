export function Badge({ children, tone = "purple", className = "" }) {
  const tones = {
    purple: "bg-purple-100 text-purple-800 border-purple-200/70",
    blue: "bg-sky-100 text-sky-800 border-sky-200/70",
    neutral: "bg-slate-100 text-slate-700 border-slate-200",
    emerald: "bg-emerald-100 text-emerald-800 border-emerald-200/70"
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${tones[tone] || tones.neutral} ${className}`}
    >
      {children}
    </span>
  );
}
