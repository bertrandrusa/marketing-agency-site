import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  const links = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'Work', href: '#work' },
    { label: 'Process', href: '#process' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ]

  const handleNavClick = () => {
    setIsOpen(false)
  }

  return (
    <nav className="sticky top-0 z-50 bg-brand-bgSecondary border-b border-brand-border backdrop-blur-xs">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="font-heading font-bold text-xl text-brand-text hover:text-brand-gold transition-colors">
            BERTRAND
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-brand-textMuted hover:text-brand-text transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA Button - Desktop */}
          <button className="hidden md:block px-6 py-2 bg-brand-gold text-brand-bg font-semibold rounded-lg hover:bg-brand-champagne transition-colors text-sm">
            Start a Project
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-brand-text"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pt-4 border-t border-brand-border mt-4">
            <div className="flex flex-col gap-4">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={handleNavClick}
                  className="text-sm text-brand-textMuted hover:text-brand-text transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <button className="w-full px-6 py-2 bg-brand-gold text-brand-bg font-semibold rounded-lg hover:bg-brand-champagne transition-colors text-sm">
                Start a Project
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
