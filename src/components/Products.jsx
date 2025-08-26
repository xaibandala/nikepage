import React from 'react'
import { products } from '../data/products'

export default function Products({ onAdd }) {
  const Star = ({ filled }) => (
    <svg
      className={`h-4 w-4 ${filled ? 'text-yellow-500' : 'text-neutral-300'}`}
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.967 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.176 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.88 8.72c-.783-.57-.379-1.81.588-1.81H6.93a1 1 0 00.951-.69l1.168-3.292z" />
    </svg>
  )

  return (
    <div className="container-px max-w-7xl mx-auto py-16">
      <div className="flex items-end justify-between mb-8">
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Featured Products</h2>
        <a href="#home" className="hidden sm:inline-block text-nikeRed font-semibold hover:underline">
          See all
        </a>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((p) => {
          const filled = Math.round(p.rating ?? 0)
          return (
            <article
              key={p.id}
              className="group rounded-2xl border border-neutral-100 overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 animate-fade-in-up"
            >
              <div className="aspect-square overflow-hidden bg-neutral-50">
                <img
                  src={p.image}
                  alt={`${p.name} product image`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              <div className="p-4">
                <h3 className="font-semibold text-neutral-900">{p.name}</h3>
                <div className="mt-1 flex items-center gap-1" aria-label={`Rating ${p.rating} out of 5`}>
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} filled={i < filled} />)}
                  <span className="ml-1 text-xs text-neutral-500">{p.rating?.toFixed(1)}</span>
                </div>
                <p className="mt-2 text-lg font-bold text-neutral-900">₱{(p.price * 58).toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>

                <button
                  onClick={() => onAdd?.(p.name)}
                  className="mt-4 w-full bg-nikeBlack text-white py-2 rounded-full font-semibold transition-transform hover:scale-105 hover:shadow-lg active:scale-95 focus:outline-none focus:ring-2 focus:ring-nikeRed"
                  aria-label={`Add ${p.name} to cart`}
                >
                  Add to Cart
                </button>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}