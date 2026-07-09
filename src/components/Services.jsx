import { Code, Zap, Palette, Share2, Search, Lightbulb, RefreshCw, Audit } from 'lucide-react'

const services = [
  {
    icon: Code,
    title: 'Website Design & Development',
    description: 'Custom websites built clean, fast, and mobile-first. We design for how people actually use the web, then build it with modern code that\'s easy to update and scale.',
    benefit: 'Result: Your site converts, ranks, and stays fast.'
  },
  {
    icon: Zap,
    title: 'Landing Pages',
    description: 'High-converting landing pages designed to turn visitors into leads. Clean layout, clear messaging, and strategic CTAs.',
    benefit: 'Perfect for campaigns, product launches, or lead generation.'
  },
  {
    icon: Palette,
    title: 'Brand Identity Direction',
    description: 'Visual direction that feels intentional, not borrowed. Color system, typography guidance, and a visual strategy.',
    benefit: 'Works across your website, socials, and marketing materials.'
  },
  {
    icon: Share2,
    title: 'Social Media Content Systems',
    description: 'A simple framework for consistent, on-brand content. We help you plan what to post and how to talk about it.',
    benefit: 'Identify which platforms actually matter for your business.'
  },
  {
    icon: Search,
    title: 'SEO Basics',
    description: 'Technical SEO, strategic keywords, and structure that helps people find you. We don\'t promise magic—we deliver realistic, sustainable visibility.',
    benefit: 'Organic traffic that converts to real business results.'
  },
  {
    icon: Lightbulb,
    title: 'Digital Strategy',
    description: 'A real plan before you build. We audit your current presence, define your goals, and map out the digital work that matters.',
    benefit: 'Clear roadmap for long-term digital growth.'
  },
  {
    icon: RefreshCw,
    title: 'Website Redesigns',
    description: 'Your current site is outdated? We modernize it. New design, faster code, better user experience, same domain.',
    benefit: 'Handle the migration professionally with zero downtime.'
  },
  {
    icon: Audit,
    title: 'Business Presence Audit',
    description: 'Honest feedback on your website, branding, messaging, and digital presence—plus a clear plan to improve.',
    benefit: 'Diagnose what\'s working and what\'s not.'
  }
]

export default function Services() {
  return (
    <section id="services" className="section-spacing bg-brand-bg">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <span className="text-xs font-semibold text-brand-gold uppercase tracking-widest">What We Do</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mt-4 text-brand-text">
            Premium Services for Serious Brands
          </h2>
          <p className="text-brand-textMuted mt-4 text-lg max-w-2xl">
            Strategic digital work that builds credibility and drives real business results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="group p-6 bg-brand-card border border-brand-border rounded-xl hover:border-brand-gold hover:bg-opacity-50 transition-all duration-300 cursor-pointer"
              >
                {/* Icon */}
                <div className="mb-4">
                  <div className="w-12 h-12 bg-brand-gold bg-opacity-20 rounded-lg flex items-center justify-center group-hover:bg-opacity-30 transition-all">
                    <Icon size={24} className="text-brand-gold" />
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-lg font-heading font-semibold text-brand-text mb-3">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-brand-textMuted mb-4 leading-relaxed">
                  {service.description}
                </p>

                {/* Benefit */}
                <p className="text-xs font-semibold text-brand-gold uppercase tracking-widest">
                  {service.benefit}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
