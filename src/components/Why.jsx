import { CheckCircle } from 'lucide-react'

const reasons = [
  'Technical Foundation — I build with modern code and real web systems, not just pretty templates.',
  'Clean Modern Design — Everything is designed for simplicity, speed, and trust.',
  'Clear Communication — No jargon. You\'ll understand every decision.',
  'Mobile-First — Your site works perfectly on every device, every time.',
  'Strategy First — We plan before we build. Visuals serve the business goal.',
  'Honest Process — You know what you\'re paying for and why.',
  'Long-Term Thinking — Websites should be easy to update, improve, and grow.',
  'Small Business Focus — I understand your budget and your real constraints.'
]

export default function Why() {
  return (
    <section className="section-spacing bg-brand-bgSecondary border-y border-brand-border">
      <div className="max-w-5xl mx-auto px-6">
        <div className="mb-16">
          <span className="text-xs font-semibold text-brand-gold uppercase tracking-widest">Why Choose Us</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mt-4 text-brand-text">
            You're not just getting a designer. You're getting a technical partner.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reasons.map((reason, index) => (
            <div key={index} className="flex gap-4 items-start">
              <CheckCircle size={24} className="text-brand-gold flex-shrink-0 mt-1" />
              <p className="text-brand-textMuted leading-relaxed">
                {reason}
              </p>
            </div>
          ))}
        </div>

        {/* Trust section */}
        <div className="mt-16 pt-16 border-t border-brand-border">
          <p className="text-lg text-brand-textMuted italic">
            "I believe in building websites that don't just look good—they work hard for your business. Every project is an opportunity to prove that serious design, honest communication, and technical skill actually matter."
          </p>
          <p className="text-sm text-brand-textFaint mt-4">— Bertrand Rusanganwa</p>
        </div>
      </div>
    </section>
  )
}
