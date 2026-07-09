import { useState } from 'react'
import { Mail, Linkedin, Github, ArrowRight } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    business: '',
    projectType: 'website-design',
    budget: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Here you would typically send the form data to a backend
    console.log('Form submitted:', formData)
    setSubmitted(true)
    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        business: '',
        projectType: 'website-design',
        budget: '',
        message: ''
      })
      setSubmitted(false)
    }, 3000)
  }

  return (
    <section id="contact" className="section-spacing bg-brand-bgSecondary border-t border-brand-border">
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-16">
          <span className="text-xs font-semibold text-brand-gold uppercase tracking-widest">Get In Touch</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mt-4 text-brand-text">
            Let's build your presence.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div>
            {submitted ? (
              <div className="bg-brand-card border border-brand-gold border-opacity-50 rounded-lg p-8 text-center">
                <div className="w-12 h-12 bg-brand-gold bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ArrowRight size={24} className="text-brand-gold" />
                </div>
                <h3 className="text-xl font-heading font-bold text-brand-text mb-2">
                  Message Sent!
                </h3>
                <p className="text-brand-textMuted">
                  Thanks for reaching out. I'll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-semibold text-brand-text mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-brand-bg border border-brand-border rounded-lg text-brand-text placeholder-brand-textFaint focus:outline-none focus:border-brand-gold transition-colors"
                    placeholder="Your name"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-brand-text mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-brand-bg border border-brand-border rounded-lg text-brand-text placeholder-brand-textFaint focus:outline-none focus:border-brand-gold transition-colors"
                    placeholder="your@email.com"
                  />
                </div>

                {/* Business Name */}
                <div>
                  <label className="block text-sm font-semibold text-brand-text mb-2">
                    Business / Brand Name
                  </label>
                  <input
                    type="text"
                    name="business"
                    value={formData.business}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-brand-bg border border-brand-border rounded-lg text-brand-text placeholder-brand-textFaint focus:outline-none focus:border-brand-gold transition-colors"
                    placeholder="Your business name"
                  />
                </div>

                {/* Project Type */}
                <div>
                  <label className="block text-sm font-semibold text-brand-text mb-2">
                    Project Type
                  </label>
                  <select
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-brand-bg border border-brand-border rounded-lg text-brand-text focus:outline-none focus:border-brand-gold transition-colors"
                  >
                    <option value="website-design">Website Design</option>
                    <option value="website-redesign">Website Redesign</option>
                    <option value="landing-page">Landing Page</option>
                    <option value="branding">Branding</option>
                    <option value="digital-strategy">Digital Strategy</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Budget */}
                <div>
                  <label className="block text-sm font-semibold text-brand-text mb-2">
                    Budget Range (Optional)
                  </label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-brand-bg border border-brand-border rounded-lg text-brand-text focus:outline-none focus:border-brand-gold transition-colors"
                  >
                    <option value="">Select a budget</option>
                    <option value="2k-5k">$2,000 - $5,000</option>
                    <option value="5k-10k">$5,000 - $10,000</option>
                    <option value="10k-plus">$10,000+</option>
                    <option value="not-sure">Not sure yet</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-semibold text-brand-text mb-2">
                    Project Details
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full px-4 py-3 bg-brand-bg border border-brand-border rounded-lg text-brand-text placeholder-brand-textFaint focus:outline-none focus:border-brand-gold transition-colors resize-none"
                    placeholder="Tell us about your project, goals, and timeline..."
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-brand-gold text-brand-bg font-semibold rounded-lg hover:bg-brand-champagne transition-colors flex items-center justify-center gap-2 group"
                >
                  Send Project Request
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div className="space-y-12">
            {/* Email */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-brand-gold bg-opacity-20 rounded-lg flex items-center justify-center">
                  <Mail size={20} className="text-brand-gold" />
                </div>
                <h3 className="text-lg font-heading font-bold text-brand-text">Email</h3>
              </div>
              <p className="text-brand-textMuted mb-2">
                For quick inquiries or project details:
              </p>
              <a href="mailto:contact@bertranddigital.com" className="text-brand-gold hover:text-brand-champagne font-semibold">
                contact@bertranddigital.com
              </a>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-lg font-heading font-bold text-brand-text mb-4">
                Connect on Social
              </h3>
              <div className="space-y-3">
                <a
                  href="https://linkedin.com/in/bertrand-rusanganwa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-brand-textMuted hover:text-brand-gold transition-colors group"
                >
                  <Linkedin size={20} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://github.com/bertrandrusanganwa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-brand-textMuted hover:text-brand-gold transition-colors group"
                >
                  <Github size={20} />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            {/* Location */}
            <div>
              <h3 className="text-lg font-heading font-bold text-brand-text mb-2">
                Based In
              </h3>
              <p className="text-brand-textMuted">
                Mishawaka, Indiana
              </p>
              <p className="text-sm text-brand-textFaint mt-2">
                Working with clients worldwide
              </p>
            </div>

            {/* Response Time */}
            <div className="bg-brand-card border border-brand-border rounded-lg p-6">
              <p className="text-sm text-brand-textFaint mb-1">Average Response Time</p>
              <p className="text-2xl font-heading font-bold text-brand-gold">24 Hours</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
