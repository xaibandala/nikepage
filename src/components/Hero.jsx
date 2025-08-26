import React, { useEffect, useRef } from 'react'

export default function Hero({ onCTAClick }) {
  const titleRef = useRef(null)
  const subRef = useRef(null)

  useEffect(() => {
    const els = [titleRef.current, subRef.current]
    els.forEach((el, i) => {
      if (!el) return
      el.style.opacity = 0
      const t = setTimeout(() => {
        el.classList.add('animate-fade-in-up')
        el.style.opacity = 1
      }, 120 + i * 120)
      return () => clearTimeout(t)
    })
  }, [])

  return (
    <div className="bg-neutral-50">
      <div className="container-px max-w-7xl mx-auto grid md:grid-cols-2 gap-8 items-center py-16 md:py-24">
        <div>
          <h1 ref={titleRef} className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-nikeBlack">
            Elevate Your Game.
          </h1>
          <p ref={subRef} className="mt-4 text-lg text-neutral-700 max-w-prose">
            Discover the latest Nike shoes engineered for speed, comfort, and style. Built to perform, designed to stand out.
          </p>
          <div className="mt-8 flex gap-3">
            <button onClick={onCTAClick} className="bg-nikeRed text-white font-semibold px-6 py-3 rounded-full shadow-lg transition-transform hover:scale-105 hover:shadow-xl active:scale-95" aria-label="Shop Now">
              Shop Now
            </button>
            <a href="#products" onClick={(e)=>{e.preventDefault(); onCTAClick?.()}} className="inline-flex items-center font-semibold text-nikeBlack hover:text-nikeRed transition-colors" aria-label="View products">View Products →</a>
          </div>
        </div>
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1600&auto=format&fit=crop"
            alt="Bold Nike running shoe floating on a clean background"
            className="w-full h-auto rounded-2xl shadow-xl transform transition-transform hover:scale-[1.02]"
            loading="eager"
          />
          <div className="absolute -z-10 inset-0 bg-gradient-to-tr from-nikeRed/10 to-transparent rounded-2xl blur-2xl"></div>
        </div>
      </div>
    </div>
  )
}
