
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
  const [now, setNow] = useState(() => new Date())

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

    requestAnimationFrame(() => {
      document
        .getElementById('checkout')
        ?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
    })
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
            Halo, welcome to Kedainya Salma!
          </p>

          <p className="welcome-description">
            Trusted since 2023, bergaransi, dan fast process.
            Yuk, jajan di sini!
          </p>

          <button
            onClick={() => {
              setEntered(true)
              window.scrollTo({
                top: 0,
                behavior: 'smooth',
              })
            }}
          >
            Buka Kedai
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
          ['profil', 'Profil'],
          ['katalog', 'Katalog'],
          ['checkout', 'Checkout'],
          ['pembayaran', 'Pembayaran'],
          ['testimoni', 'Testimoni'],
          ['loyalty', 'Loyalty'],
          ['bantuan', 'Bantuan'],
        ].map(([id, label]) => (
          <a key={id} href={`#${id}`}>
            {label}
          </a>
        ))}
      </nav>

      <header id="profil" className="panel profile">
        <Img
          file="headerama.png"
          alt="Header Kedai Salma"
          className="banner"
        />

        <div className="ava">
          <i className="cloud mini" />

          <Img
            file="avaama.png"
            alt="Foto profil Kedai Salma"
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
          <p>
            We will be available again at 07.00 WIB.
          </p>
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

      <footer>
        Kedai Salma © 2027
      </footer>
    </div>
  )
}
