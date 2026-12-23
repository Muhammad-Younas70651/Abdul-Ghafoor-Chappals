import { useEffect, useState } from 'react'
import { COLOURS, SIZES } from '../data.js'
import { byId, colourName, image, price, tilt, whatsapp } from '../utils.js'
import Modal from './Modal.jsx'
import Swatches from './Swatches.jsx'

export default function ProductDialog({ product, setProduct, onAdd }) {
  const [size, setSize] = useState('')
  const [warn, setWarn] = useState(false)
  useEffect(() => { setSize(''); setWarn(false) }, [product?.id])
  const p = product && byId(product.id)
  const close = () => setProduct(null)

  return (
    <Modal id="product" open={!!p} onClose={close} aria-labelledby="pName">
      {p && (
        <>
          <button className="x" data-close aria-label="Close" onClick={close}>×</button>
          <div className="pd">
            <div className="view" id="view" {...tilt}>
              <img id="pImg" className="in" key={product.colour} src={image(p.id, product.colour)} alt={`${p.name}, ${colourName(p.id, product.colour)}`} />
              <small>Move to tilt. Colours are digital previews.</small>
            </div>
            <div className="pdi">
              <h2 id="pName">{p.name}</h2>
              <p>{p.description}</p>
              <p className="price" id="pPrice">{warn ? 'Please select a size first.' : price(p.id)}</p>
              <div>
                <p>Colour: <b id="pColour">{COLOURS[product.colour][0]}</b></p>
                <Swatches id="pSw" style={{ marginTop: 8 }} colours={p.colours} value={product.colour} onChange={(colour) => setProduct({ id: p.id, colour })} />
              </div>
              <label htmlFor="size">Size (Pakistan / UK)</label>
              <select id="size" value={size} onChange={(e) => { setSize(e.target.value); setWarn(false) }}>
                <option value="">Select your size</option>
                {SIZES.map((s) => <option key={s}>{s}</option>)}
                <option value="Custom">Custom (write foot length in note)</option>
              </select>
              <button className="btn" id="add" onClick={() => (size ? onAdd(p.id, product.colour, size) : setWarn(true))}>Add to bag</button>
              <a className="btn ghost" id="ask" target="_blank" rel="noopener"
                href={whatsapp(`Assalam o alaikum, I want to ask about the ${p.name} in ${colourName(p.id, product.colour)}.`)}>Ask about this design</a>
            </div>
          </div>
        </>
      )}
    </Modal>
  )
}
