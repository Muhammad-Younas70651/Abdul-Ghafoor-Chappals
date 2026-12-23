import { useState } from 'react'
import { PRODUCTS } from '../data.js'
import { byId, colourName, image, tilt } from '../utils.js'
import Swatches from './Swatches.jsx'

export default function ColourStudio({ onOpen }) {
  const [{ id, c }, setPick] = useState({ id: 'peshawari', c: 'brown' })
  const p = byId(id)
  return (
    <section className="look" id="gallery">
      <div className="wrap">
        <div className="title"><span className="kicker">Colour studio</span><h2>Choose your colour</h2></div>
        <div className="studio">
          <div className="stView" id="stView" {...tilt}>
            <img id="stImg" className="in" key={id + c} src={image(id, c)} alt={`${p.name}, ${colourName(id, c)}`} />
          </div>
          <div className="panel">
            <div className="chips" id="stDesigns">
              {PRODUCTS.map((q) => (
                <button key={q.id} className="chip" aria-pressed={q.id === id}
                  onClick={() => setPick({ id: q.id, c: q.colours.includes(c) ? c : q.colours[0] })}>{q.name}</button>
              ))}
            </div>
            <div><h3 id="stName">{p.name}</h3><p id="stColour">{colourName(id, c)}</p></div>
            <Swatches id="stSw" colours={p.colours} value={c} onChange={(next) => setPick({ id, c: next })} />
            <div><button className="btn brass" id="stOpen" onClick={() => onOpen(id, c)}>Order in this colour</button></div>
            <p className="note">Colour pictures are digital previews made from the shop's photos. The shop confirms the colour and shade on WhatsApp.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
