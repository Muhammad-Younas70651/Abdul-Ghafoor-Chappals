import { SHOP } from '../data.js'
import { copyText, hello } from '../utils.js'
import Logo from './Logo.jsx'

export default function Footer({ toast }) {
  const copy = () => copyText(SHOP.phone.replace(/^92/, '0'), () => toast('Number copied'), () => toast('Number: ' + SHOP.phoneShown))
  return (
<footer id="contact">
 <div className="wrap cta">
<div>
<h2>Your next pair, made in Charsadda</h2>
<p>Handmade since 1961.</p>
</div>
<div className="row">
<a className="btn brass" href="#online">Order online</a>
<a className="btn line" href={hello} target="_blank" rel="noopener">Chat on WhatsApp</a>
</div>
</div>
 <div className="wrap cols">
  <div className="about-f">
<Logo />
<h3>Abdul Ghafoor Chappal Maker</h3>
<p>Founded by Haji Abdul Ghafoor. Premium handmade shoes, chappals, wallets and open chappals.</p>
</div>
  <div className="links">
<h4>Explore</h4>
<a href="#workshop">About us</a>
<a href="#designs">Collections</a>
<a href="#shop">Shop</a>
<a href="#online">Order online</a>
<a href="#gallery">Colours</a>
<a href="#help">Questions</a>
</div>
  <div className="links">
<h4>Visit us</h4>
<p>16 Ghafoor Market<br />Charsadda, Khyber Pakhtunkhwa<br />Pakistan</p>
<a href="https://www.google.com/maps/search/?api=1&query=Abdul+Ghafoor+Chappal+Maker%2C+16+Ghafoor+Market%2C+Charsadda" target="_blank" rel="noopener">Open in Google Maps</a>
</div>
  <div className="links">
<h4>Contact</h4>
<p className="num">0343 1561608</p>
<a href={hello} target="_blank" rel="noopener">WhatsApp</a>
<a href="https://www.instagram.com/abdulghafoorchappal" target="_blank" rel="noopener">Instagram</a>
<button className="btn line" id="copyNum" onClick={copy}>Copy number</button>
</div>
 </div>
 <div className="wordmark" aria-hidden="true">Abdul Ghafoor</div>
 <div className="wrap legal">
<span>© 2026 Abdul Ghafoor Chappal Maker</span>
<a href="#top">Back to top ↑</a>
</div>
</footer>
  )
}
