import { useEffect, useRef, useState } from 'react'
import Logo from './Logo.jsx'

const LINKS = [['designs', 'Designs'], ['shop', 'Shop'], ['online', 'Order online'], ['gallery', 'Colours'],
  ['workshop', 'About'], ['order', 'How to order'], ['contact', 'Contact']]

export default function Header({ count, onBag }) {
  const [menu, setMenu] = useState(false)
  const progress = useRef(null)
  useEffect(() => {
    const scroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight
      progress.current.style.transform = `scaleX(${h ? window.scrollY / h : 0})`
    }
    window.addEventListener('scroll', scroll, { passive: true })
    return () => window.removeEventListener('scroll', scroll)
  }, [])

  return (
    <header>
      <div className="wrap bar">
        <a className="logo" href="#top"><Logo /><span>Abdul Ghafoor<small>CHAPPAL MAKER · 1961</small></span></a>
        <nav id="nav" className={menu ? 'open' : ''} onClick={() => setMenu(false)}>
          {LINKS.map(([id, label]) => <a key={id} href={'#' + id}>{label}</a>)}
        </nav>
        <button className="btn ghost" id="menuBtn" aria-expanded={menu} onClick={() => setMenu(!menu)}>Menu</button>
        <button className="btn" id="bagBtn" onClick={onBag}>Bag <span id="count">{count}</span></button>
      </div>
      <div id="progress" ref={progress} />
    </header>
  )
}
