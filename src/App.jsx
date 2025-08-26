import React, { useEffect, useMemo, useRef, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Products from './components/Products.jsx'
import Testimonials from './components/Testimonials.jsx'
import About from './components/About.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const sections = useMemo(() => ([
    { id: 'home', label: 'Home' },
    { id: 'products', label: 'Products' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ]), [])

  const refs = useRef(Object.fromEntries(sections.map(s => [s.id, React.createRef()])))
  const [active, setActive] = useState('home')

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActive(entry.target.id)
        }
      })
    }, { rootMargin: '-40% 0px -50% 0px', threshold: [0, 0.25, 0.5, 1] })

    sections.forEach(s => {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [sections])

  const handleNavClick = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleCTA = (label) => {
    // Placeholder interactivity
    console.log(`${label} clicked`)
    alert(`${label} clicked`)
  }

  return (
    <div className="font-sans">
      <Navbar sections={sections} active={active} onNavClick={handleNavClick} onShopNow={() => handleNavClick('products')} />

      <main>
        <section id="home" ref={refs.current.home} aria-label="Hero" className="relative">
          <Hero onCTAClick={() => handleCTA('Shop Now')} />
        </section>

        <section id="products" ref={refs.current.products} aria-label="Featured products" className="bg-white">
          <Products onAdd={(name) => handleCTA(`Add ${name} to cart`)} />
        </section>

        <section id="about" ref={refs.current.about} aria-label="About Nike" className="relative">
          <About />
        </section>

        <section id="contact" ref={refs.current.contact} aria-label="Contact">
          <Testimonials />
        </section>
      </main>

      <Footer />

      {/* Sticky mobile Shop button */}
      <div className="fixed bottom-4 inset-x-0 flex justify-center sm:hidden z-40">
        <button
          onClick={() => handleNavClick('products')}
          className="bg-nikeRed text-white font-semibold px-6 py-3 rounded-full shadow-lg active:scale-95 transition-transform"
          aria-label="Shop Now sticky button"
        >
          Shop Now
        </button>
      </div>
    </div>
  )
}
