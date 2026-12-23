import { useCallback, useEffect, useRef, useState } from 'react'
import { byId, calm, hello } from './utils.js'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Collections from './components/Collections.jsx'
import Shop from './components/Shop.jsx'
import OnlineOrder from './components/OnlineOrder.jsx'
import ColourStudio from './components/ColourStudio.jsx'
import CloserLook from './components/CloserLook.jsx'
import About from './components/About.jsx'
import Info from './components/Info.jsx'
import Footer from './components/Footer.jsx'
import ProductDialog from './components/ProductDialog.jsx'
import BagDrawer from './components/BagDrawer.jsx'

function loadBag() {
  try {
    return (JSON.parse(localStorage.getItem('gcm-bag')) || [])
      .filter((i) => byId(i.id)?.colours.includes(i.c) && i.qty > 0)
  } catch { return [] }
}

// 3D lean on product cards and collection tiles
function useLean() {
  useEffect(() => {
    if (calm()) return
    let last = null
    const move = (e) => {
      const el = e.target.closest?.('.card:not(.on), .col')
      if (last && last !== el) last.style.transform = ''
      last = el
      if (!el || e.pointerType !== 'mouse') return
      const r = el.getBoundingClientRect()
      el.style.animation = 'none'
      el.style.transform = `perspective(1000px) rotateY(${((e.clientX - r.left) / r.width - 0.5) * 9}deg) rotateX(${(0.5 - (e.clientY - r.top) / r.height) * 7}deg) translateY(-4px)`
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])
}

export default function App() {
  const [bag, setBag] = useState(loadBag)
  const [bagOpen, setBagOpen] = useState(false)
  const [product, setProduct] = useState(null) // { id, colour }
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [orderItem, setOrderItem] = useState('peshawari')
  const [message, setMessage] = useState('')
  const timer = useRef()
  useLean()

  useEffect(() => { try { localStorage.setItem('gcm-bag', JSON.stringify(bag)) } catch { /* private mode */ } }, [bag])

  const toast = useCallback((text) => {
    setMessage(text)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setMessage(''), 2200)
  }, [])

  const open = useCallback((id, colour) => setProduct({ id, colour: colour || byId(id).colours[0] }), [])

  const add = (id, c, size) => {
    setBag((items) => items.some((i) => i.id === id && i.c === c && i.size === size)
      ? items.map((i) => (i.id === id && i.c === c && i.size === size ? { ...i, qty: i.qty + 1 } : i))
      : [...items, { id, c, size, qty: 1 }])
    setProduct(null)
    toast(byId(id).name + ' added to bag')
  }

  return (
    <>
      <div className="notice">Handmade chappals from Charsadda. Order on WhatsApp <span className="num">0343 1561608</span></div>
      <Header count={bag.reduce((n, i) => n + i.qty, 0)} onBag={() => setBagOpen(true)} />
      <Hero onOpen={open} />
      <main>
        <Collections onPick={(k) => { setFilter(k); setSearch('') }} />
        <Shop filter={filter} setFilter={setFilter} search={search} setSearch={setSearch} onOpen={open} />
        <OnlineOrder item={orderItem} setItem={setOrderItem} toast={toast} />
        <ColourStudio onOpen={open} />
        <CloserLook />
        <About onOrder={setOrderItem} />
        <Info />
      </main>
      <Footer toast={toast} />
      <a className="btn wa float" href={hello} target="_blank" rel="noopener">WhatsApp us</a>
      <ProductDialog product={product} setProduct={setProduct} onAdd={add} />
      <BagDrawer open={bagOpen} onClose={() => setBagOpen(false)} bag={bag} setBag={setBag} toast={toast} />
      {message && <div id="toast" role="status">{message}</div>}
    </>
  )
}
