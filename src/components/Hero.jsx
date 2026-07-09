import { ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-24 md:pt-48 md:pb-32">
      {/* Subtle background glow */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-brand-gold opacity-5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-gold opacity-3 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Eyebrow / Badge */}
        <div className="flex items-center justify-center mb-8">
          <span className="text-xs font-semibold text-brand-gold uppercase tracking-widest">
            Digital Presence, Refined
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="text-5xl md:text-6xl font-heading font-bold text-center mb-6 text-brand-text leading-tight">
          Sharper digital presence for brands ready to look serious.
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-center text-brand-textMuted max-w-3xl mx-auto mb-12">
          Modern websites, strategic branding, and digital systems that make your business look more credible, professional, and worth the trust.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button className="px-8 py-4 bg-brand-gold text-brand-bg font-semibold rounded-lg hover:bg-brand-champagne transition-all duration-300 flex items-center gap-2 group">
            Start a Project
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="px-8 py-4 border border-brand-border text-brand-text hover:bg-brand-card transition-colors rounded-lg font-semibold">
            View Our Work
          </button>
        </div>

        {/* Optional Visual Placeholder */}
        <div className="relative w-full max-w-4xl mx-auto">
          <div className="bg-brand-card border border-brand-border rounded-2xl overflow-hidden h-64 md:h-96 flex items-center justify-center">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 bg-brand-gold opacity-10 rounded-full"></div>
              <p className="text-brand-textFaint text-sm">Featured website mockup goes here</p>
            </div>
          </div>
          {/* Glow effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-brand-gold to-transparent opacity-5 rounded-2xl blur-2xl -z-10"></div>
        </div>
      </div>
    </section>
  )
}
