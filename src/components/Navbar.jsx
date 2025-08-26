import React from 'react'

export default function Navbar({ sections, active, onNavClick, onShopNow }) {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b border-neutral-100">
      <nav className="container-px max-w-7xl mx-auto flex items-center justify-between h-16" aria-label="Primary">
        <a href="#home" onClick={(e)=>{e.preventDefault(); onNavClick('home')}} className="flex items-center gap-2" aria-label="Nike Home">
          <svg width="28" height="28" viewBox="0 0 100 100" aria-hidden="true">
            <path d="M84 34c-14 9-39 19-55 22-7 2-12 2-16 1 6 3 14 4 24 3 19-2 39-11 51-21 1-1 0-4-4-5z" fill="#000" />
          </svg>
          <span className="sr-only">Nike</span>
        </a>

        <ul className="hidden md:flex items-center gap-6 text-sm font-medium">
          {sections.map(s => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                onClick={(e)=>{e.preventDefault(); onNavClick(s.id)}}
                className={`transition-colors hover:text-nikeRed ${active===s.id ? 'text-nikeRed' : 'text-neutral-800'}`}
                aria-current={active===s.id ? 'page' : undefined}
              >{s.label}</a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button onClick={onShopNow} className="hidden md:inline-flex bg-nikeBlack text-white px-4 py-2 rounded-full text-sm font-semibold transition-transform transform hover:scale-105 hover:shadow-lg" aria-label="Shop Now">
            Shop Now
          </button>
          <button className="md:hidden" onClick={onShopNow} aria-label="Open shop">
            <span className="inline-flex bg-nikeBlack text-white px-3 py-1.5 rounded-full text-xs font-semibold">Shop</span>
          </button>
        </div>
      </nav>
    </header>
  )
}
