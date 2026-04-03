import ProjectLayout from '../layouts/ProjectLayout'
import SectionLabel from '../components/SectionLabel'
import ImagePlaceholder from '../components/ImagePlaceholder'

export default function OpenCyber() {
  return (
    <ProjectLayout accent="#00c2ff">
      {/* Hero */}
      <header className="pt-12 pb-16">
        <span className="font-display text-sm font-semibold tracking-widest uppercase" style={{ color: '#00c2ff' }}>02 / Project</span>
        <h1 className="font-display text-4xl md:text-6xl font-bold mt-4 leading-tight">
          Open Cyber AI
        </h1>
        <p className="text-text-muted text-lg mt-4 max-w-xl">
          Designing complex learning flows inside a fast-moving AI startup. 2.5 years of product clarity at scale.
        </p>
      </header>

      <ImagePlaceholder label="Product hero" aspect="wide" />

      {/* Context */}
      <section className="mt-20">
        <SectionLabel number="01" label="Context" />
        <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
          AI learning at scale.
        </h2>
        <p className="text-text-muted text-base leading-relaxed">
          Open Cyber AI is an AI-powered learning platform tackling cybersecurity education.
          Fast-moving startup pace, complex user flows, and the pressure of building for
          enterprise clients who need clarity in a domain defined by chaos.
        </p>
      </section>

      {/* Role */}
      <section className="mt-20">
        <SectionLabel number="02" label="Role" />
        <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
          UX Designer & Researcher.
        </h2>
        <p className="text-text-muted text-base leading-relaxed">
          Owned the end-to-end learning experience: from onboarding to course flows to
          assessment systems. Conducted user research, ran usability testing, and pushed for
          behavioural UX patterns that kept learners engaged across multi-week programmes.
        </p>
      </section>

      {/* What I Did */}
      <section className="mt-20">
        <SectionLabel number="03" label="What I did" />
        <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
          Designed for complexity.
        </h2>
        <p className="text-text-muted text-base leading-relaxed mb-4">
          Translated dense cybersecurity curriculum into clear, navigable learning paths.
          Built systems for progress tracking, adaptive difficulty, and team-based learning.
          Every decision balanced pedagogical best practice with startup speed.
        </p>
        <div className="mt-8 grid grid-cols-2 gap-4">
          <ImagePlaceholder label="Learning flow" />
          <ImagePlaceholder label="Dashboard" />
        </div>
      </section>

      {/* Outcome */}
      <section className="mt-20">
        <SectionLabel number="04" label="Outcome" />
        <div className="bg-surface-light border border-white/5 rounded-xl p-8">
          <p className="font-display text-xl md:text-2xl font-bold" style={{ color: '#00c2ff' }}>
            "Shipped the core learning experience that scaled to enterprise clients — clarity in a domain defined by chaos."
          </p>
        </div>
      </section>

      {/* Visuals */}
      <section className="mt-20">
        <SectionLabel number="05" label="Visuals" />
        <div className="space-y-4">
          <ImagePlaceholder label="Product screen 1" aspect="wide" />
          <div className="grid grid-cols-2 gap-4">
            <ImagePlaceholder label="Product screen 2" />
            <ImagePlaceholder label="Flow diagram" />
          </div>
        </div>
      </section>
    </ProjectLayout>
  )
}
