import ProjectLayout from '../layouts/ProjectLayout'
import SectionLabel from '../components/SectionLabel'
import ImagePlaceholder from '../components/ImagePlaceholder'

export default function Outline() {
  return (
    <ProjectLayout accent="#ff4d00">
      {/* Hero */}
      <header className="pt-12 pb-16">
        <span className="text-accent font-display text-sm font-semibold tracking-widest uppercase">01 / Project</span>
        <h1 className="font-display text-4xl md:text-6xl font-bold mt-4 leading-tight">
          Outline Montreal
        </h1>
        <p className="text-text-muted text-lg mt-4 max-w-xl">
          Reactive LED masks that went from a park bench prototype to 50+ countries, Vice coverage, and $640K+ raised.
        </p>
      </header>

      <ImagePlaceholder label="Hero — masks in action" aspect="wide" />

      {/* The Observation */}
      <section className="mt-20">
        <SectionLabel number="01" label="The observation" />
        <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
          People wanted more than a party.
        </h2>
        <p className="text-text-muted text-base leading-relaxed mb-4">
          At every event, the same thing happened: people wanted memorabilia, a way to connect,
          something to stand out with. Not just a good time — a symbol of it. The observation
          was simple, but nobody was building for it.
        </p>
        <p className="text-text-muted text-base leading-relaxed">
          That gap became Outline — reactive LED masks designed for music culture.
        </p>
      </section>

      {/* The Build */}
      <section className="mt-20">
        <SectionLabel number="02" label="The build" />
        <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
          Bootstrapped from zero.
        </h2>
        <p className="text-text-muted text-base leading-relaxed mb-4">
          No funding. No team. Learned Adobe on the fly. Recorded the first campaign video in a park
          with borrowed equipment. Designed the product, the brand, the packaging, and the go-to-market
          strategy — all from scratch.
        </p>
        <div className="mt-8 grid grid-cols-2 gap-4">
          <ImagePlaceholder label="Campaign shoot" />
          <ImagePlaceholder label="Packaging design" />
        </div>
      </section>

      {/* The Growth */}
      <section className="mt-20">
        <SectionLabel number="03" label="The growth" />
        <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
          $40K. Then $600K. Then the world.
        </h2>
        <p className="text-text-muted text-base leading-relaxed mb-4">
          The first Kickstarter raised $40K. That validated everything. Then came the Belvedere Vodka
          partnership, the second campaign at $600K+, sales in 50+ countries, and coverage by Vice.
        </p>
        <div className="mt-8 grid grid-cols-3 gap-4">
          <div className="bg-surface-light rounded-xl p-6 text-center border border-white/5">
            <p className="font-display text-3xl font-bold text-accent">$640K+</p>
            <p className="text-text-dim text-xs mt-1 uppercase tracking-wider">Raised</p>
          </div>
          <div className="bg-surface-light rounded-xl p-6 text-center border border-white/5">
            <p className="font-display text-3xl font-bold text-accent">50+</p>
            <p className="text-text-dim text-xs mt-1 uppercase tracking-wider">Countries</p>
          </div>
          <div className="bg-surface-light rounded-xl p-6 text-center border border-white/5">
            <p className="font-display text-3xl font-bold text-accent">2</p>
            <p className="text-text-dim text-xs mt-1 uppercase tracking-wider">Campaigns</p>
          </div>
        </div>
      </section>

      {/* The Leverage */}
      <section className="mt-20">
        <SectionLabel number="04" label="The leverage" />
        <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
          From maker to advisor.
        </h2>
        <p className="text-text-muted text-base leading-relaxed mb-4">
          Turned the Kickstarter expertise into consulting. Helped 10+ other founders raise on
          Kickstarter and GoFundMe — including nonprofits. The skillset wasn't just design;
          it was storytelling, positioning, and execution under pressure.
        </p>
      </section>

      {/* Visuals */}
      <section className="mt-20">
        <SectionLabel number="05" label="Visuals" />
        <div className="grid grid-cols-2 gap-4">
          <ImagePlaceholder label="Product shot" />
          <ImagePlaceholder label="Press feature" />
          <ImagePlaceholder label="Campaign assets" />
          <ImagePlaceholder label="Partnership" />
        </div>
      </section>
    </ProjectLayout>
  )
}
