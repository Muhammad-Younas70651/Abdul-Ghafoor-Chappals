import { COLOURS, PRICES, PRODUCTS, SHOP } from './data.js'

export const byId = (id) => PRODUCTS.find((p) => p.id === id)
export const image = (id, colour) => `./images/${id}-${colour || byId(id).colours[0]}.webp`
export const colourName = (id, colour) => `${COLOURS[colour][0]} ${byId(id).material}`
export const money = (n) => 'Rs. ' + n.toLocaleString('en-PK')
export const price = (id) => (PRICES[id] ? money(PRICES[id]) : 'Price on WhatsApp')
export const whatsapp = (text) => `https://wa.me/${SHOP.phone}?text=${encodeURIComponent(text)}`
export const hello = whatsapp('Assalam o alaikum, I want to ask about your chappals.')
export const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' })
export const validPhone = (v) => v.replace(/\D/g, '').length >= 10

export function copyText(text, onDone, onFail) {
  if (!navigator.clipboard) return onFail()
  navigator.clipboard.writeText(text).then(onDone, onFail)
}

// Tilts an image towards the mouse inside its box.
export const tilt = {
  onPointerMove(e) {
    if (calm()) return
    const r = e.currentTarget.getBoundingClientRect()
    const img = e.currentTarget.querySelector('img')
    img.style.transform = `rotateY(${((e.clientX - r.left) / r.width - 0.5) * 40}deg) rotateX(${(0.5 - (e.clientY - r.top) / r.height) * 22}deg)`
  },
  onPointerLeave(e) { e.currentTarget.querySelector('img').style.transform = '' },
}
