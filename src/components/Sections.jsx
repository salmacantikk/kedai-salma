
import { TESTIMONI_URL } from '../data/config.js'
import { waLink } from '../utils.js'
import Img from './Img.jsx'

export const Testimonials = () => (
  <section id="testimoni" className="panel center">
    <h2>Kata Mereka tentang Kedai Salma ♡</h2>
    <a className="btn" href={TESTIMONI_URL} target="_blank" rel="noreferrer">
      Lihat Semua Testimoni
    </a>
  </section>
)

export const Loyalty = () => (
  <section id="loyalty" className="panel center">
    <h2>☁️ LOYALTY CARD ♡</h2>
    <Img file="loyaltycard.jpg" alt="Loyalty card" className="loyalty" />
    <p>Setiap transaksi minimal Rp15.000 = 1 stamp.</p>
    <p>Kumpulkan 10 stamp untuk mendapatkan 1 aplikasi premium GRATIS!</p>
    <small>Stamp dicatat manual oleh admin.</small>
  </section>
)

export const Help = () => (
  <section id="bantuan" className="panel center">
    <h2>☁️ Butuh Bantuan?</h2>
    <p>Ada kendala saat order? Hubungi aku melalui WhatsApp, ya!</p>
    <a className="btn" href={waLink()} target="_blank" rel="noreferrer">
      Chat Admin via WhatsApp ♡
    </a>
  </section>
)
