export default function SectionLabel({ number, label }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className="text-accent font-display font-bold text-sm">{number}</span>
      <span className="text-text-dim text-xs font-semibold tracking-widest uppercase">{label}</span>
    </div>
  )
}
