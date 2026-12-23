import { goTo, image } from '../utils.js'

const TILES = [['leather', 'Leather', 'Shop now', 'leather'], ['suede', 'Suede', 'Shop now', 'kaptaan'],
  ['sandals', 'Sandals', 'Shop now', 'sandal'], ['all', 'All designs', 'View all six', 'peshawari']]

export default function Collections({ onPick }) {
  return (
    <section id="designs">
      <div className="wrap">
        <div className="title"><span className="kicker">Explore</span><h2>Our collections</h2><p>Tap a collection to see its designs.</p></div>
        <div className="tiles">
          {TILES.map(([key, label, sub, id]) => (
            <button key={key} className="col" data-filter={key} onClick={() => { onPick(key); goTo('shop') }}>
              <img src={image(id)} alt="" />
              <div><b>{label}</b><span>{sub}</span></div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
