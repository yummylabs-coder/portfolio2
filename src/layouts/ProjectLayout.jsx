import BackButton from '../components/BackButton'

export default function ProjectLayout({ children, accent = '#ff4d00' }) {
  return (
    <main className="min-h-screen">
      <nav className="px-6 pt-8 pb-4 max-w-3xl mx-auto">
        <BackButton />
      </nav>
      <article className="px-6 pb-24 max-w-3xl mx-auto">
        {children}
      </article>
      <footer className="border-t border-white/5 px-6 py-12 max-w-3xl mx-auto">
        <BackButton />
      </footer>
    </main>
  )
}
