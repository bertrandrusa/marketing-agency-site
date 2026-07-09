import { Compass, Brain, Palette, Code, Rocket } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: Compass,
    title: 'Discover',
    description: 'We talk to you about your business, your customers, what you offer, and where you want to be. No assumptions.'
  },
  {
    number: '02',
    icon: Brain,
    title: 'Strategy',
    description: 'We map out the messaging, structure, and visual direction. You see the plan before we design anything.'
  },
  {
    number: '03',
    icon: Palette,
    title: 'Design',
    description: 'Clean, minimal layouts that feel premium and professional. Every element serves a purpose.'
  },
  {
    number: '04',
    icon: Code,
    title: 'Build',
    description: 'We code it with modern, clean code. Responsive, fast, accessible. You get a site you can actually update.'
  },
  {
    number: '05',
    icon: Rocket,
    title: 'Launch & Optimize',
    description: 'We deploy it, test everywhere, connect your forms and analytics, and set you up for the future.'
  }
]

export default function Process() {
  return (
    <section id="process" className="section-spacing bg-brand-bg">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <span className="text-xs font-semibold text-brand-gold uppercase tracking-widest">Our Process</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mt-4 text-brand-text">
            Five steps. One clear goal: Your website works.
          </h2>
        </div>

        {/* Steps */}
        <div className="space-y-8">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div key={index} className="flex gap-8 items-start">
                {/* Number and Icon */}
                <div className="flex-shrink-0">
                  <div className="relative">
                    <div className="text-5xl font-heading font-bold text-brand-gold opacity-20">
                      {step.number}
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-12 h-12 bg-brand-card border border-brand-border rounded-lg flex items-center justify-center">
                        <Icon size={24} className="text-brand-gold" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 pt-4">
                  <h3 className="text-2xl font-heading font-bold text-brand-text mb-3">
                    {step.title}
                  </h3>
                  <p className="text-brand-textMuted text-lg leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Connector */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute left-20 w-0.5 h-32 bg-gradient-to-b from-brand-gold to-transparent mt-32 opacity-30"></div>
                )}
              </div>
            )
          })}
        </div>

        {/* CTA */}
        <div className="mt-16 pt-16 border-t border-brand-border">
          <p className="text-lg text-brand-textMuted mb-6">
            Ready to start? Let's schedule a discovery call and see how we can build your digital presence.
          </p>
          <button className="px-8 py-4 bg-brand-gold text-brand-bg font-semibold rounded-lg hover:bg-brand-champagne transition-colors">
            Schedule a Discovery Call
          </button>
        </div>
      </div>
    </section>
  )
}
