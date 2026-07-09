import { useState } from 'react'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Why from './components/Why'
import Process from './components/Process'
import Work from './components/Work'
import CTA from './components/CTA'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="bg-brand-bg text-brand-text min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <Services />
      <Why />
      <Process />
      <Work />
      <CTA />
      <Contact />
      <Footer />
    </div>
  )
}
