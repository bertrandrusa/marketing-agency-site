import { ArrowRight } from 'lucide-react'

export default function CTA() {
  return (
    <section className="section-spacing bg-brand-bg">
      <div className="max-w-4xl mx-auto px-6 text-center">
        {/* Background glow */}
        <div className="absolute inset-0 bg-brand-gold opacity-5 rounded-full blur-3xl -z-10 w-96 h-96 mx-auto"></div>

        <h2 className="text-4xl md:text-5xl font-heading font-bold text-brand-text mb-6">
          Your website should earn trust before you ever speak.
        </h2>

        <p className="text-lg text-brand-textMuted mb-12 max-w-2xl mx-auto">
          If your site looks outdated, unclear, or unprofessional—let's fix that. Modern digital presence starts here.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="px-8 py-4 bg-brand-gold text-brand-bg font-semibold rounded-lg hover:bg-brand-champagne transition-all duration-300 flex items-center gap-2 group">
            Start a Project
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="px-8 py-4 border border-brand-border text-brand-text hover:bg-brand-card transition-colors rounded-lg font-semibold">
            Request a Website Audit
          </button>
        </div>

        {/* Timeline note */}
        <p className="text-sm text-brand-textFaint mt-12">
          Most projects start within 2 weeks. Let's talk about your timeline and goals.
        </p>
      </div>
    </section>
  )
}
