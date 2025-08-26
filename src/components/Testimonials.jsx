import React from 'react'
import { testimonials } from '../data/testimonials'

export default function Testimonials() {
  const Star = ({ filled }) => (
    <svg className={`h-4 w-4 ${filled ? 'text-yellow-500' : 'text-neutral-300'}`} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.967 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.176 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.88 8.72c-.783-.57-.379-1.81.588-1.81H6.93a1 1 0 00.951-.69l1.168-3.292z" />
    </svg>
  )

  return (
    <section className="bg-neutral-50">
      <div className="container-px max-w-7xl mx-auto py-16">
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-8">What runners say</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map(t => (
            <blockquote
              key={t.id}
              className="rounded-2xl bg-white p-6 border border-neutral-100 shadow-sm hover:shadow-lg transition-shadow animate-fade-in-up"
            >
              <div className="flex items-center gap-2" aria-label={`Rating ${t.rating} out of 5`}>
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} filled={i < t.rating} />)}
              </div>
              <p className="mt-3 text-neutral-700">“{t.text}”</p>
              <footer className="mt-4 text-sm font-semibold text-neutral-900">— {t.name}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
