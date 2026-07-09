export default function About() {
  return (
    <section id="about" className="section-spacing bg-brand-bg">
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-12">
          <span className="text-xs font-semibold text-brand-gold uppercase tracking-widest">About</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mt-4 mb-8 text-brand-text">
            Led by technical expertise. Built for real business results.
          </h2>
        </div>

        <div className="space-y-6 text-brand-textMuted leading-relaxed">
          <p className="text-lg">
            I'm <span className="text-brand-text font-semibold">Bertrand Rusanganwa</span>, a Computer Science graduate from Missouri State University with hands-on experience building web systems, data workflows, backend infrastructure, and digital products. I've worked on everything from ETL pipelines to modern React interfaces—which means I understand both the technical foundations and the user experience that matters.
          </p>

          <p>
            This agency exists because too many small businesses and startups don't have access to serious digital work. They either get overcharged by large agencies or get stuck with templates that don't fit their brand.
          </p>

          <p>
            I build modern, clean, strategic websites and digital experiences that help businesses look the way they should—professional, modern, and worth taking seriously. Every project combines technical rigor with simple, honest communication about what actually works.
          </p>

          <p>
            Whether you're a startup launching something new, a local business updating your web presence, or a professional wanting to be taken more seriously online, you're working with someone who cares about both the code and the business impact.
          </p>
        </div>

        {/* Stats or highlights - optional */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-brand-border">
          <div>
            <div className="text-3xl font-heading font-bold text-brand-gold mb-2">7+</div>
            <p className="text-sm text-brand-textFaint">Years of Technical Experience</p>
          </div>
          <div>
            <div className="text-3xl font-heading font-bold text-brand-gold mb-2">20+</div>
            <p className="text-sm text-brand-textFaint">Projects Built</p>
          </div>
          <div>
            <div className="text-3xl font-heading font-bold text-brand-gold mb-2">100%</div>
            <p className="text-sm text-brand-textFaint">Client Satisfaction</p>
          </div>
          <div>
            <div className="text-3xl font-heading font-bold text-brand-gold mb-2">24h</div>
            <p className="text-sm text-brand-textFaint">Response Time</p>
          </div>
        </div>
      </div>
    </section>
  )
}
