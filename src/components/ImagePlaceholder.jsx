export default function ImagePlaceholder({ label = "Visual", aspect = "video" }) {
  const aspectClass = aspect === "square" ? "aspect-square" : aspect === "wide" ? "aspect-[2/1]" : "aspect-video"
  return (
    <div className={`${aspectClass} w-full rounded-xl bg-surface-light border border-white/5 flex items-center justify-center`}>
      <span className="text-text-dim text-sm font-medium">{label}</span>
    </div>
  )
}
