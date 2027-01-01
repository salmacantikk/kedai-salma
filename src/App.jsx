
import { useEffect, useState } from 'react'

import Catalog from './components/Catalog.jsx'
import Checkout from './components/Checkout.jsx'
import Img from './components/Img.jsx'
import {
  Testimonials,
  Loyalty,
  Help,
} from './components/Sections.jsx'

import { PRODUCTS } from './data/products.js'
import { BIO } from './data/config.js'
import { isOpen } from './utils.js'

function Clouds() {
  return (
    <div className="sky" aria-hidden="true">
      <i className="cloud c1" />
      <i className="cloud c2" />
      <i className="cloud c3" />
      <i className="cloud c4" />
    </div>
  )
}

export default function App() {
  const [entered, setEntered] = useState(false)
  const [now, setNow] = useState(new Date())
  const [choice, setChoice] = useState({
    product: PRODUCTS[0],
    pi: 0,
    oi: 0,
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date())
    }, 15000)

    return () => clearInterval(timer)
  }, [])

  const buy = (selectedProduct) => {
    setChoice(selectedProduct)

    setTimeout(() => {
      document
        .getElementById('checkout')
        ?.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }

  const open = isOpen(now)

  if (!entered) {
    return (
      <main className="welcome">
        <Clouds />

        <div className="hello">
          <p className="welcome-label">
            PREMIUM DIGITAL SERVICES
          </p>

          <h1>Kedai Salma</h1>

          <p className="welcome-tagline">
            Your Destination for Premium Apps.
          </p>

          <p className="welcome-description">
            Premium digital services, carefully selected
            to make your everyday experience better.
          </p>

          <div className="welcome-features">
            <span>Trusted Since 2023</span>
            <span>Warranty on Every Order</span>
            <span>Fast and Responsive Service</span>
          </div>

          <button
            onClick={() => {
              setEntered(true)
              window.scrollTo(0, 0)
            }}
          >
            Explore Store
          </button>

          <p className="welcome-footer">
            Thank you for visiting Kedai Salma.
          </p>
        </div>
      </main>
    )
  }

  return (
    <div className="page">
      <Clouds />

      <nav>
        {[
          ['profil', 'Profile'],
          ['katalog', 'Catalog'],
          ['checkout', 'Checkout'],
          ['pembayaran', 'Payment'],
          ['testimoni', 'Testimonials'],
          ['loyalty', 'Loyalty'],
          ['bantuan', 'Help'],
        ].map(([id, label]) => (
          <a key={id} href={`#${id}`}>
            {label}
          </a>
        ))}
      </nav>

      <header id="profil" className="panel profile">
        <Img
          file="headerama.png"
          alt="Kedai Salma Header"
          className="banner"
        />

        <div className="ava">
          <i className="cloud mini" />
          <Img
            file="avaama.png"
            alt="Kedai Salma Profile"
          />
        </div>

        <h1>Kedai Salma</h1>

        <p className="bio">{BIO}</p>

        <p
          className={`status ${open ? 'open' : 'closed'}`}
          role="status"
        >
          {open ? 'OPEN' : 'CLOSED'} · 07.00–22.00 WIB
        </p>

        {!open && (
          <p>We will be available again at 07.00 WIB.</p>
        )}
      </header>

      <Catalog onBuy={buy} />

      <Checkout
        choice={choice}
        setChoice={setChoice}
        now={now}
      />

      <Testimonials />
      <Loyalty />
      <Help />

      <footer>Kedai Salma © 2027</footer>
    </div>
  )
}
