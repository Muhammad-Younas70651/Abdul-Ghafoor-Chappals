import { useState } from 'react'
import { COLOURS, PRICES, SHOP } from '../data.js'
import { byId, copyText, image, money, price, validPhone, whatsapp } from '../utils.js'
import Modal from './Modal.jsx'

const EMPTY = { name: '', phone: '', city: '', address: '', note: '' }

export default function BagDrawer({ open, onClose, bag, setBag, toast }) {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState(EMPTY)
  const [error, setError] = useState(false)
  const current = bag.length ? step : 1

  const count = bag.reduce((n, i) => n + i.qty, 0)
  const allPriced = bag.every((i) => PRICES[i.id])
  const total = bag.reduce((n, i) => n + (PRICES[i.id] || 0) * i.qty, 0)
  const valid = bag.length > 0 && form.name.trim() && validPhone(form.phone) && form.city.trim() && form.address.trim()

  const text = [
    `New order for ${SHOP.name}`, '',
    ...bag.map((i, n) => `${n + 1}. ${byId(i.id).name}, colour: ${COLOURS[i.c][0]} (${byId(i.id).material}), size ${i.size}, qty ${i.qty}`),
    ...(allPriced && total ? ['', `Total: ${money(total)} (before delivery)`] : []),
    '', `Name: ${form.name}`, `Phone: ${form.phone}`, `City: ${form.city}`, `Address: ${form.address}`,
    ...(form.note.trim() ? [`Note: ${form.note}`] : []),
  ].join('\n')

  const field = (key) => ({ value: form[key], onChange: (e) => { setForm({ ...form, [key]: e.target.value }); setError(false) } })
  const change = (index, d) => setBag(bag.map((i, n) => (n === index ? { ...i, qty: d ? i.qty + d : 0 } : i)).filter((i) => i.qty > 0))
  const send = (e) => { if (!valid) { e.preventDefault(); setError(true) } }
  const copy = () => {
    if (!valid) return setError(true)
    copyText(text, () => toast('Order copied'), () => toast('Copying is not available here'))
  }

  return (
    <Modal id="bag" open={open} onClose={onClose} aria-labelledby="bagTitle">
      <button className="x" data-close aria-label="Close bag" style={{ top: 'calc(14px + env(safe-area-inset-top,0px))' }} onClick={onClose}>×</button>
      <h2 id="bagTitle">Your bag</h2>
      {bag.length > 0 && (
        <div id="steps">
          <button data-step="1" aria-pressed={current === 1} onClick={() => setStep(1)}>1. Your bag</button>
          <button data-step="2" aria-pressed={current === 2} onClick={() => setStep(2)}>2. Your details</button>
        </div>
      )}
      {current === 1 && (
        <div id="items">
          {bag.length === 0 && <p style={{ marginTop: 16 }}>Your bag is empty. Pick a design, colour and size to start your order.</p>}
          {bag.map((i, n) => (
            <div className="item" key={i.id + i.c + i.size}>
              <img src={image(i.id, i.c)} alt="" />
              <div>
                <b>{byId(i.id).name}</b><br />{COLOURS[i.c][0]} · Size {i.size} · {price(i.id)}
                <div className="row qty">
                  <button data-d="-1" aria-label="One less" onClick={() => change(n, -1)}>−</button>
                  <span>{i.qty}</span>
                  <button data-d="1" aria-label="One more" onClick={() => change(n, 1)}>+</button>
                  <button className="link" onClick={() => change(n, 0)}>Remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      {bag.length > 0 && (
        <div id="sum"><span>{count} {count === 1 ? 'pair' : 'pairs'}</span><b>{allPriced && total ? money(total) : 'Price confirmed on WhatsApp'}</b></div>
      )}
      {current === 1 && bag.length > 0 && <button className="btn" id="toDetails" onClick={() => setStep(2)}>Continue to details</button>}
      {current === 2 && (
        <form className="f" id="form" noValidate onSubmit={(e) => e.preventDefault()}>
          <input id="cName" placeholder="Your name" aria-label="Your name" autoComplete="name" {...field('name')} />
          <input id="cPhone" type="tel" placeholder="Phone number" aria-label="Phone number" autoComplete="tel" {...field('phone')} />
          <input id="cCity" placeholder="City" aria-label="City" {...field('city')} />
          <textarea id="cAddr" rows="2" placeholder="Delivery address" aria-label="Delivery address" {...field('address')} />
          <textarea id="cNote" rows="2" placeholder="Note: colour, foot length in cm…" aria-label="Order note" {...field('note')} />
          <p id="err" role="alert">{error && !valid ? 'Fill in your name, a full phone number, city and address.' : ''}</p>
          <a className="btn wa" id="send" href={valid ? whatsapp(text) : '#'} target="_blank" rel="noopener" onClick={send}>Send order on WhatsApp</a>
          <button type="button" className="btn ghost" id="copy" onClick={copy}>Copy order text</button>
          <button type="button" className="link" id="back" onClick={() => setStep(1)}>Back to bag</button>
        </form>
      )}
    </Modal>
  )
}
