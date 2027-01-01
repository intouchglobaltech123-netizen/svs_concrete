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

  return (
    <div className="calc flex h-full flex-col rounded-card bg-forest p-5 text-white md:p-[clamp(22px,3.2svh,36px)]">
      <h3 className="text-[20px] leading-tight">{c.title}</h3>
      <div className="mt-3 flex flex-1 flex-col justify-evenly">
        {Object.entries(RANGES).map(([k, [lo, hi, step]]) => {
          const v = parseFloat(size[k]) || lo
          return (
            <div key={k} className="calc-row mb-1">
              <div className="calc-head flex items-center justify-between gap-3">
                <label htmlFor={`calc-${k}`} className="text-[15px] font-semibold">{c[k]}</label>
                <input
                  id={`calc-${k}`}
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="any"
                  value={size[k]}
                  onChange={set(k)}
                  className="h-9 w-20 rounded-lg bg-white/15 px-2.5 text-right text-lg font-semibold"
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
      </div>
      <div className="calc-sum mt-auto flex flex-wrap items-end justify-between gap-3 pt-3">
        <p className="text-[clamp(38px,3.3vw,56px)] leading-none font-semibold tracking-[-0.06em] tabular-nums" aria-live="polite">
          {shown}
          <span className="ml-1.5 text-[0.4em] tracking-[-0.02em]">m³</span>
        </p>
        <button
          type="button"
          disabled={volume <= 0}
          onClick={() => {
            onUse(shown)
            setUsed(true)
          }}
          className="btn btn-white min-h-11! px-4! text-[14.5px]! disabled:opacity-50"
        >
          {used ? c.used : c.use}
        </button>
      </div>
      <p className="calc-note mt-3 text-[13.5px] leading-snug text-white/90">{c.note}</p>
    </div>
  )
}
