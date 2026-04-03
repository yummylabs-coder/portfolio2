import { Link } from 'react-router-dom'

export default function BackButton() {
  return (
    <Link
      to="/"
      className="inline-flex items-center gap-2 text-text-muted hover:text-accent transition-colors text-sm font-medium tracking-wide uppercase"
    >
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 4L6 10L12 16" />
      </svg>
      Back
    </Link>
  )
}
