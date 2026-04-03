import { Link } from 'react-router-dom'

export default function ProjectCard({ to, number, title, tagline, accent }) {
  return (
    <Link
      to={to}
      className="group block relative overflow-hidden rounded-2xl bg-surface border border-white/5 p-8 md:p-10 transition-all duration-300 hover:border-white/10 hover:bg-surface-light"
    >
      <div className="absolute top-0 left-0 w-full h-1 transition-all duration-300 group-hover:h-1.5" style={{ backgroundColor: accent }} />

      <span className="font-display text-text-dim text-sm font-semibold tracking-widest uppercase">
        {number}
      </span>

      <h3 className="font-display text-2xl md:text-3xl font-bold mt-3 mb-3 group-hover:text-white transition-colors">
        {title}
      </h3>

      <p className="text-text-muted text-base leading-relaxed">
        {tagline}
      </p>

      <div className="mt-6 flex items-center gap-2 text-sm font-medium transition-colors" style={{ color: accent }}>
        Read the story
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="transition-transform group-hover:translate-x-1">
          <path d="M3 8H13M9 4L13 8L9 12" />
        </svg>
      </div>
    </Link>
  )
}
