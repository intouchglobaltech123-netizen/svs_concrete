import { useState } from 'react'
import { useLang } from '../lib/hooks'

const CUBIC_FEET_TO_M3 = 0.0283168
const RANGES = { length: [5, 150, 1], width: [5, 100, 1], depth: [3, 24, 0.5] }

export function SlabCalculator({ onUse }) {
  const { t } = useLang()
  const c = t.quote.calc
  const [size, setSize] = useState({ length: '30', width: '20', depth: '5' })
  const [used, setUsed] = useState(false)
  const [l, w, d] = ['length', 'width', 'depth'].map((k) => Math.max(0, parseFloat(size[k]) || 0))
  const volume = l * w * (d / 12) * CUBIC_FEET_TO_M3
  const shown = volume.toFixed(1)

  const set = (k) => (e) => {
    setUsed(false)
    setSize({ ...size, [k]: e.target.value })
  }
  // The slab drawing keeps the proportions that were chosen.
  const max = Math.max(l, w, 1)
  const a = 24 + (l / max) * 132
  const b = 24 + (w / max) * 132
  const h = 6 + Math.min(d, 24) * 1.7
  const px = (x, y, z) => `${150 - (a - b) * 0.41 + (x - y) * 0.82},${20 + (x + y) * 0.42 - z + h}`

  return (
    <div className="flex h-full flex-col rounded-card bg-forest p-6 text-white md:p-8">
      <h3 className="text-[30px]">{c.title}</h3>
      <p className="mt-2 text-white/90">{c.text}</p>
      <svg viewBox="14 14 272 170" className="my-4 h-[170px] w-full" aria-hidden="true">
        <polygon points={[px(0, b, h), px(a, b, h), px(a, b, 0), px(0, b, 0)].join(' ')} fill="#9ba39f" />
        <polygon points={[px(a, 0, h), px(a, b, h), px(a, b, 0), px(a, 0, 0)].join(' ')} fill="#7b8481" />
        <polygon points={[px(0, 0, h), px(a, 0, h), px(a, b, h), px(0, b, h)].join(' ')} fill="#e3e7e5" />
      </svg>
      {Object.entries(RANGES).map(([k, [lo, hi, step]]) => {
        const v = parseFloat(size[k]) || lo
        return (
          <div key={k} className="mb-3">
            <div className="flex items-center justify-between gap-3">
              <label htmlFor={`calc-${k}`} className="font-semibold">{c[k]}</label>
              <input
                id={`calc-${k}`}
                type="number"
                inputMode="decimal"
                min="0"
                step="any"
                value={size[k]}
                onChange={set(k)}
                className="h-11 w-24 rounded-xl bg-white/15 px-3 text-right text-xl font-semibold"
              />
            </div>
            <input
              type="range"
              aria-label={c[k]}
              min={lo}
              max={hi}
              step={step}
              value={Math.min(hi, Math.max(lo, v))}
              onChange={set(k)}
              style={{ '--p': `${Math.min(100, Math.max(0, ((v - lo) / (hi - lo)) * 100))}%` }}
            />
          </div>
        )
      })}
      <p className="mt-3 text-[clamp(64px,7vw,104px)] leading-none font-semibold tracking-[-0.06em] tabular-nums" aria-live="polite">
        {shown}
        <span className="ml-2 text-[0.38em] tracking-[-0.02em]">m³</span>
      </p>
      <button
        type="button"
        disabled={volume <= 0}
        onClick={() => {
          onUse(shown)
          setUsed(true)
        }}
        className="btn btn-white mt-5 self-start disabled:opacity-50"
      >
        {used ? c.used : c.use}
      </button>
      <p className="mt-auto pt-5 text-[14.5px] text-white/90">{c.note}</p>
    </div>
  )
}
