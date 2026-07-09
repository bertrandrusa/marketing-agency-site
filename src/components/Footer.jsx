import { Linkedin, Github, Mail } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const navigation = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'Work', href: '#work' },
    { label: 'Process', href: '#process' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <footer className="bg-brand-bgSecondary border-t border-brand-border">
      <div className="max-w-6xl mx-auto px-6 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-heading font-bold text-brand-text mb-2">
              BERTRAND
            </h3>
            <p className="text-sm text-brand-textMuted">
              Digital presence, refined. Modern websites and digital strategy for brands ready to look serious.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-heading font-semibold text-brand-text mb-4">Navigation</h4>
            <ul className="space-y-2">
              {navigation.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-brand-textMuted hover:text-brand-gold transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-heading font-semibold text-brand-text mb-4">Connect</h4>
            <div className="flex gap-4">
              <a
                href="mailto:contact@bertranddigital.com"
                className="w-10 h-10 bg-brand-card border border-brand-border rounded-lg flex items-center justify-center text-brand-gold hover:border-brand-gold hover:bg-brand-gold hover:bg-opacity-10 transition-all"
                title="Email"
              >
                <Mail size={18} />
              </a>
              <a
                href="https://linkedin.com/in/bertrand-rusanganwa"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-brand-card border border-brand-border rounded-lg flex items-center justify-center text-brand-gold hover:border-brand-gold hover:bg-brand-gold hover:bg-opacity-10 transition-all"
                title="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://github.com/bertrandrusanganwa"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-brand-card border border-brand-border rounded-lg flex items-center justify-center text-brand-gold hover:border-brand-gold hover:bg-brand-gold hover:bg-opacity-10 transition-all"
                title="GitHub"
              >
                <Github size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-brand-border mb-8"></div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-brand-textFaint">
          <p>© {currentYear} Bertrand Rusanganwa. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-brand-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
