import { ExternalLink } from 'lucide-react'

const projects = [
  {
    name: 'Luxury Restaurant Landing',
    type: 'Web Design',
    description: 'Elegant website for upscale dining. Focus: Reservations, menu, brand trust.',
    status: 'Concept'
  },
  {
    name: 'Real Estate Agent Hub',
    type: 'Web Development',
    description: 'Modern property showcase site. Focus: Lead generation, property search, credibility.',
    status: 'Concept'
  },
  {
    name: 'Fitness Coach Brand',
    type: 'Branding & Web',
    description: 'Personal trainer website. Focus: Services, testimonials, online booking.',
    status: 'Concept'
  },
  {
    name: 'Consulting Firm Redesign',
    type: 'Web Design',
    description: 'Professional services site. Focus: Services, team, thought leadership.',
    status: 'Concept'
  },
  {
    name: 'E-Commerce Refresh',
    type: 'Full Stack',
    description: 'Product store modernization. Focus: UX, conversion, mobile performance.',
    status: 'Concept'
  },
  {
    name: 'Startup Digital Presence',
    type: 'Web Development',
    description: 'SaaS company website. Focus: Product clarity, demo, customer trust.',
    status: 'Concept'
  }
]

export default function Work() {
  return (
    <section id="work" className="section-spacing bg-brand-bgSecondary border-t border-brand-border">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <span className="text-xs font-semibold text-brand-gold uppercase tracking-widest">Featured Work</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mt-4 text-brand-text">
            Selected Concepts & Case Studies
          </h2>
          <p className="text-brand-textMuted mt-4 text-lg">
            Real examples of strategic design and technical execution. These concepts showcase the approach we bring to every project.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group border border-brand-border rounded-xl overflow-hidden hover:border-brand-gold transition-all duration-300 bg-brand-card hover:bg-opacity-80 h-full flex flex-col"
            >
              {/* Image Placeholder */}
              <div className="w-full h-48 bg-gradient-to-br from-brand-gold opacity-10 to-transparent flex items-center justify-center group-hover:opacity-20 transition-opacity">
                <div className="text-center">
                  <div className="w-16 h-16 bg-brand-gold opacity-20 rounded-lg mx-auto"></div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col">
                {/* Type Badge */}
                <span className="text-xs font-semibold text-brand-gold uppercase tracking-widest mb-3">
                  {project.type}
                </span>

                {/* Title */}
                <h3 className="text-xl font-heading font-bold text-brand-text mb-2">
                  {project.name}
                </h3>

                {/* Description */}
                <p className="text-sm text-brand-textMuted mb-6 flex-grow">
                  {project.description}
                </p>

                {/* Status and CTA */}
                <div className="flex items-center justify-between pt-6 border-t border-brand-border">
                  <span className="text-xs font-semibold text-brand-textFaint uppercase tracking-widest">
                    {project.status}
                  </span>
                  <button className="text-brand-gold hover:text-brand-champagne transition-colors flex items-center gap-1">
                    <span className="text-xs font-semibold">View</span>
                    <ExternalLink size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More */}
        <div className="mt-16 text-center">
          <p className="text-brand-textMuted mb-6">
            Have a project concept? Let's turn it into reality.
          </p>
          <button className="px-8 py-4 bg-brand-gold text-brand-bg font-semibold rounded-lg hover:bg-brand-champagne transition-colors">
            Tell Us About Your Project
          </button>
        </div>
      </div>
    </section>
  )
}
