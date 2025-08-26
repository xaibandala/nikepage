import React from 'react'

export default function Footer() {
  const onSubmit = (e) => {
    e.preventDefault()
    const email = new FormData(e.currentTarget).get('email')
    console.log('Newsletter signup:', email)
    alert('Thanks for subscribing!')
    e.currentTarget.reset()
  }

  return (
    <footer className="bg-black text-white">
      <div className="container-px max-w-7xl mx-auto py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <svg width="28" height="28" viewBox="0 0 100 100" aria-hidden="true">
                <path d="M84 34c-14 9-39 19-55 22-7 2-12 2-16 1 6 3 14 4 24 3 19-2 39-11 51-21 1-1 0-4-4-5z" fill="#fff" />
              </svg>
              <span className="sr-only">Nike</span>
            </div>
            <p className="mt-3 text-sm text-neutral-300">Innovating to bring inspiration to every athlete in the world.</p>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Follow us</h3>
            <ul className="space-y-2 text-neutral-300">
              <li><a className="hover:text-white" href="#" aria-label="Visit Nike on Twitter">Twitter</a></li>
              <li><a className="hover:text-white" href="#" aria-label="Visit Nike on Instagram">Instagram</a></li>
              <li><a className="hover:text-white" href="#" aria-label="Visit Nike on YouTube">YouTube</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Newsletter</h3>
            <form onSubmit={onSubmit} className="flex gap-2">
              <label htmlFor="newsletter-email" className="sr-only">Email address</label>
              <input
                id="newsletter-email"
                name="email"
                type="email"
                required
                placeholder="Email address"
                className="flex-1 rounded-full px-4 py-2 text-black focus:outline-none focus:ring-2 focus:ring-nikeRed"
              />
              <button
                type="submit"
                className="bg-nikeRed text-white px-5 py-2 rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-transform"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-sm text-neutral-400">
          © {new Date().getFullYear()} Nike. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
