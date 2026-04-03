import ProjectCard from '../components/ProjectCard'

const projects = [
  {
    to: '/outline',
    number: '01',
    title: 'Outline Montreal',
    tagline: 'From a park bench to 50+ countries. LED masks, Kickstarter, Belvedere Vodka, and $640K raised.',
    accent: '#ff4d00',
  },
  {
    to: '/opencyber',
    number: '02',
    title: 'Open Cyber AI',
    tagline: 'Designing complex learning flows inside a fast-moving AI startup. 2.5 years of product clarity.',
    accent: '#00c2ff',
  },
  {
    to: '/yummy',
    number: '03',
    title: 'Yummy Design + Labs',
    tagline: 'Agency to accelerator. Training the next generation of designers on AI-native workflows.',
    accent: '#b366ff',
  },
]

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="px-6 pt-32 pb-20 md:pt-44 md:pb-28 max-w-4xl mx-auto">
        <p className="font-display text-accent text-sm font-semibold tracking-widest uppercase mb-6">
          Alexandre L'Herbette
        </p>
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight">
          Creative director
          <br />
          <span className="text-accent">with founder DNA.</span>
        </h1>
        <p className="mt-8 text-text-muted text-lg md:text-xl leading-relaxed max-w-2xl">
          I build, ship, and operate. From bootstrapped hardware startups to AI product design
          to training the next generation of creative technologists. Based in Montreal.
        </p>
      </section>

      {/* Projects */}
      <section className="px-6 pb-24 max-w-4xl mx-auto">
        <div className="grid gap-6">
          {projects.map((p) => (
            <ProjectCard key={p.to} {...p} />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 px-6 py-16 max-w-4xl mx-auto">
        <p className="font-display text-2xl md:text-3xl font-bold mb-4">
          Let's talk.
        </p>
        <p className="text-text-muted mb-8 max-w-lg">
          Looking for a cross-functional creative who builds, not just designs.
          Open to roles at AI-first companies.
        </p>
        <div className="flex flex-wrap gap-6">
          <a
            href="mailto:alex@example.com"
            className="text-accent hover:text-accent-light transition-colors font-medium"
          >
            Email
          </a>
          <a
            href="https://linkedin.com/in/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:text-accent-light transition-colors font-medium"
          >
            LinkedIn
          </a>
        </div>
        <p className="mt-12 text-text-dim text-xs">
          &copy; {new Date().getFullYear()} Alexandre L'Herbette
        </p>
      </footer>
    </main>
  )
}
