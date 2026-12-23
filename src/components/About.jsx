import { goTo, image } from '../utils.js'

export default function About({ onOrder }) {
  const order = (item) => { onOrder(item); goTo('online') }
  return (
<section className="about" id="workshop">
<div className="wrap">
 <div className="story">
  <div className="media">
<img src={image('suede')} alt="Black suede chappal pair" />
<div className="since">
<small>Since</small>
<b>1961</b>
</div>
</div>
  <div>
   <span className="kicker">About us</span>
   <h2>Crafting excellence since 1961</h2>
   <p className="lead">Founded by Haji Abdul Ghafoor in 1961, Abdul Ghafoor Chappal Maker has been a symbol of craftsmanship and tradition for decades.</p>
   <p>Located at 16 Ghafoor Market, Charsadda, we specialize in premium handmade shoes, chappals, wallets and open chappals, crafted with precision and passion.</p>
   <dl>
<div>
<dt>1961</dt>
<dd>Founded by Haji Abdul Ghafoor</dd>
</div>
<div>
<dt>65</dt>
<dd>Years of craftsmanship</dd>
</div>
<div>
<dt>16</dt>
<dd>Ghafoor Market, Charsadda</dd>
</div>
</dl>
  </div>
 </div>
 <ul className="makes">
<li>
<svg viewBox="0 0 24 24" aria-hidden="true">
<path d="M8 3h8c2 5 2 7 1 11 0 4-2 7-5 7s-5-3-5-7C6 10 6 8 8 3zM8 8l8 6M16 8l-8 6"/>
</svg>
<h3>Chappals</h3>
<p>Traditional designs in leather and suede.</p>
<button className="btn ghost" data-order="peshawari" onClick={() => order('peshawari')}>Order</button>
</li>
<li>
<svg viewBox="0 0 24 24" aria-hidden="true">
<path d="M3 17V8l6 1c1 3 4 4 8 5 3 .5 4 2 4 4v1H3z"/>
<path d="M11 11l-1 2m4-1-1 2"/>
</svg>
<h3>Shoes</h3>
<p>Premium handmade shoes.</p>
<button className="btn ghost" data-order="shoes" onClick={() => order('shoes')}>Order</button>
</li>
<li>
<svg viewBox="0 0 24 24" aria-hidden="true">
<path d="M3 6h15v3h3v11H3zM3 9h15M16 14.5h2"/>
</svg>
<h3>Wallets</h3>
<p>Handmade wallets.</p>
<button className="btn ghost" data-order="wallet" onClick={() => order('wallet')}>Order</button>
</li>
<li>
<svg viewBox="0 0 24 24" aria-hidden="true">
<path d="M7 4h9c2 6 2 9 0 13-1 3-3 4-5 4s-4-2-5-5c-1-5-1-8 1-12zM6 10c4 0 7 2 10 5M17 9c-4 1-8 3-10 8"/>
</svg>
<h3>Open chappals</h3>
<p>Easy open-back styles.</p>
<button className="btn ghost" data-order="open" onClick={() => order('open')}>Order</button>
</li>
</ul>
</div>
</section>
  )
}
