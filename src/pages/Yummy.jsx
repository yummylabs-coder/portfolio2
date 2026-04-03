import ProjectLayout from '../layouts/ProjectLayout'
import SectionLabel from '../components/SectionLabel'
import ImagePlaceholder from '../components/ImagePlaceholder'

export default function Yummy() {
  return (
    <ProjectLayout accent="#b366ff">
      {/* Hero */}
      <header className="pt-12 pb-16">
        <span className="font-display text-sm font-semibold tracking-widest uppercase" style={{ color: '#b366ff' }}>03 / Project</span>
        <h1 className="font-display text-4xl md:text-6xl font-bold mt-4 leading-tight">
          Yummy Design
          <br />
          <span style={{ color: '#b366ff' }}>+ Labs</span>
        </h1>
        <p className="text-text-muted text-lg mt-4 max-w-xl">
          One arc: agency to accelerator. Training the next generation of designers on AI-native workflows.
        </p>
      </header>

      <ImagePlaceholder label="Studio / Labs hero" aspect="wide" />

      {/* Chapter 1: Studio */}
      <section className="mt-20">
        <SectionLabel number="01" label="Chapter 1 — Studio" />
        <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
          Built the studio from scratch.
        </h2>
        <p className="text-text-muted text-base leading-relaxed mb-4">
          Founded Yummy Design to serve early-stage startups who needed more than a freelancer
          but couldn't afford an agency. Ran design sprints, built systems, and operated as an
          embedded creative director across multiple products.
        </p>
        <p className="text-text-muted text-base leading-relaxed">
          Clients ranged from pre-seed founders to Series A teams. The work was fast, scrappy,
          and always tied to business outcomes — not just pixels.
        </p>
        <div className="mt-8">
          <ImagePlaceholder label="Studio work samples" />
        </div>
      </section>

      {/* The Pivot */}
      <section className="mt-20">
        <SectionLabel number="02" label="The pivot" />
        <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
          The gap nobody was filling.
        </h2>
        <p className="text-text-muted text-base leading-relaxed">
          After years in the startup world, a pattern emerged: junior designers were graduating
          with portfolios full of concept work but zero ability to operate in the real world.
          Meanwhile, AI was reshaping every creative workflow. The gap between education and
          industry was growing, not shrinking.
        </p>
      </section>

      {/* Chapter 2: Accelerator */}
      <section className="mt-20">
        <SectionLabel number="03" label="Chapter 2 — Accelerator" />
        <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
          Enter Yummy Labs.
        </h2>
        <p className="text-text-muted text-base leading-relaxed mb-4">
          Built a cohort-based accelerator pairing junior designers with real startup challenges.
          Not mock projects — real founders, real constraints, real deadlines. The programme
          bridges the gap between what schools teach and what startups actually need.
        </p>
        <div className="mt-8 grid grid-cols-2 gap-4">
          <ImagePlaceholder label="Cohort session" />
          <ImagePlaceholder label="Programme structure" />
        </div>
      </section>

      {/* AI Angle */}
      <section className="mt-20">
        <SectionLabel number="04" label="The AI angle" />
        <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
          AI-native from day one.
        </h2>
        <p className="text-text-muted text-base leading-relaxed mb-4">
          Every designer in the programme learns to work at the intersection of AI and product.
          Not just using AI tools — understanding how AI changes the design process, the user
          experience, and the business model.
        </p>
        <div className="mt-8 bg-surface-light border border-white/5 rounded-xl p-8">
          <p className="font-display text-xl md:text-2xl font-bold" style={{ color: '#b366ff' }}>
            "Training the next generation to build with AI, not just design around it."
          </p>
        </div>
      </section>

      {/* Visuals */}
      <section className="mt-20">
        <SectionLabel number="05" label="Visuals" />
        <div className="grid grid-cols-2 gap-4">
          <ImagePlaceholder label="Studio work" />
          <ImagePlaceholder label="Accelerator" />
          <ImagePlaceholder label="Workshop" />
          <ImagePlaceholder label="Cohort photo" />
        </div>
      </section>
    </ProjectLayout>
  )
}
