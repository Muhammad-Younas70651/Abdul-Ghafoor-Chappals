import { useState } from 'react'
import { COLOURS, EXTRA_PRODUCTS, PRICES, PRODUCTS, SHOP, SIZES } from '../data.js'
import { byId, copyText, image, money, validPhone, whatsapp } from '../utils.js'

const EMPTY = { colour: '', custom: '', size: '', qty: '1', name: '', phone: '', city: '', address: '', note: '' }

export default function OnlineOrder({ item, setItem, toast }) {
  const [form, setForm] = useState(EMPTY)
  const [error, setError] = useState(false)
  const p = byId(item)
  const name = p ? p.name : EXTRA_PRODUCTS[item]
  const key = p ? (p.colours.includes(form.colour) ? form.colour : p.colours[0]) : ''
  const colour = p ? COLOURS[key][0] : form.custom.trim()
  const size = item === 'wallet' ? '' : form.size
  const qty = Math.floor(Number(form.qty))
  const okQty = qty >= 1 && qty <= 50
  const valid = okQty && (item === 'wallet' || size) && form.name.trim() && validPhone(form.phone) && form.city.trim() && form.address.trim()

  const text = [
    `Online order for ${SHOP.name}`, '', `Product: ${name}`,
    colour && `Colour: ${colour}`, size && `Size: ${size}`, `Quantity: ${qty}`, null,
    `Name: ${form.name}`, `Phone: ${form.phone}`, `City: ${form.city}`, `Address: ${form.address}`,
    form.note.trim() && `Note: ${form.note}`,
  ].filter((line, i) => line || i === 1 || line === null).map((line) => line ?? '').join('\n')

  const field = (k) => ({ value: form[k], onChange: (e) => { setForm({ ...form, [k]: e.target.value }); setError(false) } })
  const send = (e) => { if (!valid) { e.preventDefault(); setError(true) } }
  const copy = () => {
    if (!valid) return setError(true)
    copyText(text, () => toast('Order copied'), () => toast('Copying is not available here'))
  }

  return (
    <section className="online" id="online">
      <div className="wrap">
        <div className="title"><span className="kicker">Online order</span><h2>Order from home</h2><p>Fill in the form and send it to the shop on WhatsApp.</p></div>
        <div className="orderBox">
          <form id="oForm" noValidate onSubmit={(e) => e.preventDefault()}>
            <label className="full">Product
              <select id="oItem" value={item} onChange={(e) => setItem(e.target.value)}>
                {PRODUCTS.map((q) => <option key={q.id} value={q.id}>{q.name}</option>)}
                {Object.entries(EXTRA_PRODUCTS).map(([k, label]) => <option key={k} value={k}>{label}</option>)}
              </select>
            </label>
            {p ? (
              <label>Colour
                <select id="oCol" {...field('colour')} value={key}>
                  {p.colours.map((c) => <option key={c} value={c}>{COLOURS[c][0]}</option>)}
                </select>
              </label>
            ) : (
              <label>Colour wanted<input id="oColText" placeholder="For example, brown" {...field('custom')} /></label>
            )}
            {item !== 'wallet' && (
              <label>Size
                <select id="oSize" {...field('size')}>
                  <option value="">Select size</option>
                  {SIZES.map((s) => <option key={s}>{s}</option>)}
                  <option value="Custom">Custom (foot length in note)</option>
                </select>
              </label>
            )}
            <label>Quantity<input id="oQty" type="number" min="1" max="50" {...field('qty')} /></label>
            <label>Your name<input id="oName" autoComplete="name" {...field('name')} /></label>
            <label>Phone number<input id="oPhone" type="tel" autoComplete="tel" {...field('phone')} /></label>
            <label>City<input id="oCity" {...field('city')} /></label>
            <label className="full">Delivery address<textarea id="oAddr" rows="2" {...field('address')} /></label>
            <label className="full">Note (optional)<textarea id="oNote" rows="2" placeholder="Style details or foot length in cm" {...field('note')} /></label>
            {error && !valid && <p id="oErr" className="full" role="alert">Fill in size, quantity, name, a full phone number, city and address.</p>}
            <div className="row full">
              <a className="btn" id="oSend" href={valid ? whatsapp(text) : '#'} target="_blank" rel="noopener" onClick={send}>Send order on WhatsApp</a>
              <button type="button" className="btn ghost" id="oCopy" onClick={copy}>Copy order</button>
            </div>
          </form>
          <aside className="summary">
            <h3>Your order</h3>
            {p && <img id="oImg" src={image(item, key)} alt={name} />}
            <dl id="oSum">
              <dt>Product</dt><dd>{name}</dd>
              <dt>Colour</dt><dd>{colour || 'To confirm'}</dd>
              {item !== 'wallet' && <><dt>Size</dt><dd>{size || 'Not selected'}</dd></>}
              <dt>Quantity</dt><dd>{okQty ? qty : '-'}</dd>
              <dt>Price</dt><dd>{p && PRICES[item] && okQty ? money(PRICES[item] * qty) : 'On WhatsApp'}</dd>
            </dl>
            <p className="note">The shop confirms price, delivery charges and payment with you on WhatsApp.</p>
          </aside>
        </div>
      </div>
    </section>
  )
}
