import { useState } from 'react'
import { image } from '../utils.js'

const PARTS = [
  ['Crossed front straps', 'Two broad straps cross over the foot, the mark of this style.', '70%', '48%'],
  ['Back strap and buckle', 'Holds the heel so the chappal stays on while you walk.', '57%', '17%'],
  ['Toe shape', 'A squared, pointed toe on the Panjedar.', '86%', '80%'],
  ['Sole', 'A layered sole under a brown leather insole.', '22%', '91%'],
]

export default function CloserLook() {
  const [part, setPart] = useState(0)
  return (
    <section className="anatomy" id="details">
      <div className="wrap">
        <div className="shot">
          <img src={image('panjedar')} alt="Brown Panjedar chappal pair with numbered parts" />
          {PARTS.map(([title, , left, top], i) => (
            <button key={title} className="dot" data-part={i} aria-label={title} aria-pressed={i === part} style={{ left, top }} onClick={() => setPart(i)}>{i + 1}</button>
          ))}
        </div>
        <div>
          <h2>A closer look</h2>
          <div className="parts">
            {PARTS.map(([title, text], i) => (
              <button key={title} data-part={i} aria-pressed={i === part} onClick={() => setPart(i)}><b>{i + 1}. {title}</b><span>{text}</span></button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
