import React from 'react'

export default function About() {
  const bgUrl = 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1600&auto=format&fit=crop'
  return (
    <section className="relative" aria-label="About Nike">
      <div
        className="relative h-[38rem] w-full bg-center bg-cover"
        style={{ backgroundImage: `url(${bgUrl})` }}
        role="img"
        aria-label="Runner wearing Nike shoes"
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 h-full flex items-center">
          <div className="container-px max-w-5xl mx-auto">
            <h2 className="text-white text-3xl sm:text-5xl font-extrabold leading-tight animate-fade-in-up">
              Designed to move you forward
            </h2>
            <p className="mt-4 max-w-2xl text-neutral-200 animate-fade-in-up">
              From the track to the street, Nike innovates to help athletes of every level reach their potential.
              Lightweight materials, responsive cushioning, and bold design — made to keep you moving.
            </p>
            <a
              href="#products"
              className="inline-flex mt-6 bg-nikeRed text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-transform focus:outline-none focus:ring-2 focus:ring-nikeRed"
            >
              Explore Products
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
