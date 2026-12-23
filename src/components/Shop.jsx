import { useState } from 'react'
import { COLOURS, PRODUCTS } from '../data.js'
import { colourName, image, price } from '../utils.js'
import Swatches from './Swatches.jsx'

const FILTERS = [['all', 'All'], ['leather', 'Leather'], ['suede', 'Suede'], ['sandals', 'Sandals']]

function Card({ p, onOpen }) {
  const [colour, setColour] = useState(p.colours[0])
  const [changed, setChanged] = useState(false)
  const [flipped, setFlipped] = useState(false)
  return (
    <article className={'card' + (flipped ? ' on' : '')}>
      <div className="flip">
        <div className="face front" inert={flipped}>
          <button className="pic" aria-label={'View ' + p.name} onClick={() => onOpen(p.id, colour)}>
            <img key={colour} className={changed ? 'in' : ''} src={image(p.id, colour)} alt={`${p.name}, ${colourName(p.id, colour)}`} />
          </button>
          <div className="meta"><h3>{p.name}</h3><span className="price">{price(p.id)}</span></div>
          <div className="swRow">
            <Swatches colours={p.colours} value={colour} onChange={(c) => { setColour(c); setChanged(true) }} />
            <span className="cName">{COLOURS[colour][0]}</span>
          </div>
          <div className="acts">
            <button className="btn choose" onClick={() => onOpen(p.id, colour)}>Choose size</button>
            <button className="btn ghost" data-flip onClick={() => setFlipped(true)}>Details</button>
          </div>
        </div>
        <div className="face back" inert={!flipped}>
          <h3>{p.name}</h3>
          <p>{p.description}</p>
          <p>Material: {p.material}. Colours: {p.colours.map((c) => COLOURS[c][0]).join(', ')}.</p>
          <div className="acts">
            <button className="btn brass choose" onClick={() => onOpen(p.id, colour)}>Choose size</button>
            <button className="btn line" data-flip onClick={() => setFlipped(false)}>Back</button>
          </div>
        </div>
      </div>
    </article>
  )
}

export default function Shop({ filter, setFilter, search, setSearch, onOpen }) {
  const q = search.trim().toLowerCase()
  const found = PRODUCTS.filter((p) => (filter === 'all' || p.tags.includes(filter)) &&
    [p.name, p.material, ...p.colours.map((c) => COLOURS[c][0])].join(' ').toLowerCase().includes(q))
  return (
    <section id="shop">
      <div className="wrap">
        <div className="head">
          <div><span className="kicker">The shop</span><h2>Shop all chappals</h2><p>Tap a colour dot to change the chappal. Tap "Details" to turn a card over.</p></div>
          <div className="row">
            <div className="chips" id="chips">
              {FILTERS.map(([k, label]) => <button key={k} className="chip" data-k={k} aria-pressed={k === filter} onClick={() => setFilter(k)}>{label}</button>)}
            </div>
            <input id="search" type="search" placeholder="Search a design" aria-label="Search a design" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
        </div>
        <div className="grid" id="grid">{found.map((p) => <Card key={p.id} p={p} onOpen={onOpen} />)}</div>
        {found.length === 0 && <p id="none">No design matches that. Clear the search, or ask us on WhatsApp.</p>}
      </div>
    </section>
  )
}
