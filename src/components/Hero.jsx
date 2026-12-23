import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { COLOURS, PRODUCTS } from '../data.js'
import { calm, colourName, hello, image } from '../utils.js'
import Swatches from './Swatches.jsx'

const NAMES = ['Peshawari Chappal', 'Kaptaan', 'Panjedar', 'Suede Chappal', 'Leather Chappal', 'Sandals']

export default function Hero({ onOpen }) {
  const [{ design, angle }, setShow] = useState({ design: 0, angle: 0 })
  const [radius, setRadius] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [restart, setRestart] = useState(0)
  const prism = useRef(null)
  const holder = useRef(null)
  const drag = useRef({ x: null, moved: 0 })
  const hover = useRef(false)

  const p = PRODUCTS[design]
  const n = p.colours.length
  const step = 360 / n
  const front = ((Math.round(-angle / step) % n) + n) % n
  const colour = p.colours[front]

  const show = (i) => { setShow({ design: (i + PRODUCTS.length) % PRODUCTS.length, angle: 0 }); setRestart((r) => r + 1) }
  const rotate = (fn) => setShow((s) => ({ ...s, angle: fn(s.angle) }))
  const turnTo = (c) => {
    let d = p.colours.indexOf(c) - front
    if (d > n / 2) d -= n
    if (d < -n / 2) d += n
    rotate((a) => Math.round(a / step) * step - d * step)
    setRestart((r) => r + 1)
  }

  useLayoutEffect(() => {
    const measure = () => setRadius(prism.current.clientWidth / 2 / Math.tan(Math.PI / n) + 14)
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [design, n])

  useEffect(() => {
    if (calm()) return
    const t = setInterval(() => {
      if (!hover.current && drag.current.x === null && !document.hidden && !document.querySelector('dialog[open]')) rotate((a) => a - step)
    }, 3200)
    return () => clearInterval(t)
  }, [step, restart])

  useEffect(() => {
    const move = (e) => {
      const d = drag.current
      if (d.x === null) return
      const dx = e.clientX - d.x
      d.x = e.clientX
      d.moved += Math.abs(dx)
      if (d.moved > 8) { setDragging(true); rotate((a) => a + dx * 0.45) }
    }
    const up = () => {
      if (drag.current.x === null) return
      drag.current.x = null
      setDragging(false)
      if (drag.current.moved > 8) rotate((a) => Math.round(a / step) * step)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
    }
  }, [step])

  const parallax = (e) => {
    if (calm() || e.pointerType !== 'mouse' || drag.current.x !== null) return
    const r = e.currentTarget.getBoundingClientRect()
    holder.current.style.transform = `rotateY(${((e.clientX - r.left) / r.width - 0.5) * 14}deg) rotateX(${(0.5 - (e.clientY - r.top) / r.height) * 8}deg)`
  }

  return (
    <>
      <div className="hero" id="top" onPointerMove={parallax} onPointerLeave={() => { holder.current.style.transform = '' }}>
        <div className="wrap">
          <div>
            <h1>Charsadda's chappal, <em>made by hand</em></h1>
            <p>Peshawari, Kaptaan, Panjedar and more, from Abdul Ghafoor Chappal Maker, crafting by hand since 1961.</p>
            <div className="row">
              <a className="btn brass" href="#online">Order online</a>
              <a className="btn line" href="#shop">Shop the designs</a>
              <a className="btn line" href={hello} target="_blank" rel="noopener">Chat on WhatsApp</a>
            </div>
            <div className="heroBadge">Since 1961 · 16 Ghafoor Market, Charsadda</div>
          </div>
          <div>
            <div className="stage" id="stage" aria-label="3D showcase. Drag to turn and see each colour."
              onPointerDown={(e) => { drag.current = { x: e.clientX, moved: 0 } }}
              onPointerEnter={(e) => { hover.current = e.pointerType === 'mouse' }}
              onPointerLeave={() => { hover.current = false }}>
              <div className="holder in" key={design} ref={holder}>
                <div className={'prism' + (dragging ? ' snap' : '')} ref={prism}
                  style={{ transform: `translateZ(${-radius}px) rotateY(${angle}deg)` }}>
                  {p.colours.map((c, i) => (
                    <button key={c} className={'side' + (i === front ? ' front' : '')} data-c={c} tabIndex={i === front ? 0 : -1}
                      aria-label={`View ${p.name} in ${COLOURS[c][0]}`}
                      style={{ transform: `rotateY(${i * step}deg) translateZ(${radius}px)` }}
                      onClick={() => { if (drag.current.moved <= 8) i === front ? onOpen(p.id, c) : turnTo(c) }}>
                      <img src={image(p.id, c)} alt="" draggable="false" />
                      <span><i style={{ '--c': COLOURS[c][1] }} />{COLOURS[c][0]}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="floor" />
            <div className="turn">
              <button id="prev" aria-label="Previous design" onClick={() => show(design - 1)}>‹</button>
              <span id="heroName">{p.name}</span>
              <button id="next" aria-label="Next design" onClick={() => show(design + 1)}>›</button>
            </div>
            <Swatches id="heroSw" colours={p.colours} value={colour} onChange={turnTo} />
            <div className="sub" id="heroColour">{colourName(p.id, colour)}</div>
            <div className="heroActs">
              <button className="btn line" id="turnBtn" onClick={() => { rotate((a) => a - step); setRestart((r) => r + 1) }}>Turn colour</button>
              <button className="btn brass" id="heroView" onClick={() => onOpen(p.id, colour)}>Order this pair</button>
            </div>
            <div className="thumbs" id="thumbs">
              {PRODUCTS.map((q, i) => (
                <button key={q.id} aria-label={'Show ' + q.name} aria-pressed={i === design} onClick={() => show(i)}>
                  <img src={image(q.id)} alt="" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="ribbon" aria-hidden="true">
        <div>{[...NAMES, ...NAMES].map((name, i) => <span key={i}>{name}</span>)}</div>
      </div>
    </>
  )
}
