import { COLOURS } from '../data.js'

export default function Swatches({ colours, value, onChange, ...rest }) {
  return (
    <div className="swatches" {...rest}>
      {colours.map((c) => (
        <button key={c} type="button" className="sw" data-c={c} style={{ '--c': COLOURS[c][1] }}
          aria-label={COLOURS[c][0]} title={COLOURS[c][0]} aria-pressed={c === value} onClick={() => onChange(c)} />
      ))}
    </div>
  )
}
