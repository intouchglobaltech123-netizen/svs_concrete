import { useEffect, useRef } from 'react'

export const COLUMNS = 160
const STEP = 1 / 120
const MIN_SECONDS = 2.9
const MAX_SECONDS = 12

// Thick fluid in a mould. `heights` holds the level (0-1) of each column from left to right.
function pourStep(heights, target, nozzle) {
  let level = 0
  for (let i = 0; i < COLUMNS; i++) level += heights[i]
  level /= COLUMNS

  const rate = Math.min(Math.max(0, target - level) * 10, 0.72) * STEP
  const sigma = 10
  for (let i = 0; i < COLUMNS; i++) {
    const d = (i - nozzle * COLUMNS) / sigma
    heights[i] += (rate * COLUMNS * Math.exp(-d * d)) / (sigma * 1.772)
  }
  // Concrete slumps: it only moves where the slope is steeper than it can hold.
  const hold = 0.0011
  for (let pass = 0; pass < 64; pass++) {
    for (let i = 0; i < COLUMNS - 1; i++) {
      const d = heights[i] - heights[i + 1]
      if (Math.abs(d) > hold) {
        const q = (d - Math.sign(d) * hold) * 0.42
        heights[i] -= q
        heights[i + 1] += q
      }
    }
  }
  return level
}

// Runs the pour and calls onFrame({ time, level, heights, nozzle, flow }) on every screen refresh.
// `progress` is a ref with the real loading progress (0-1), so the mould never fills before the site is ready.
export function usePour({ progress, skipped, onFrame, onFull }) {
  const handlers = useRef({})
  handlers.current = { onFrame, onFull }

  useEffect(() => {
    const heights = new Float32Array(COLUMNS)
    const start = performance.now()
    let last = start
    let debt = 0
    let raf = 0

    const nozzleAt = (t) => 0.497 + 0.035 * Math.sin(t * 2.3) + 0.012 * Math.sin(t * 5.1)

    const tick = (now) => {
      const time = (now - start) / 1000
      debt += Math.min(0.12, (now - last) / 1000)
      last = now
      const ready = time > MAX_SECONDS || skipped.current ? 1 : progress.current
      const target = Math.min(ready, Math.max(0, time - 0.35) / (MIN_SECONDS - 0.7)) * 1.07
      let level = 0
      for (; debt > 0; debt -= STEP) level = pourStep(heights, target, nozzleAt(time - debt))
      if (!level) level = heights.reduce((a, b) => a + b, 0) / COLUMNS

      const full = level > 0.992 || skipped.current
      const flow = full ? 0 : Math.min(1, time / 0.42)
      handlers.current.onFrame({ time, level: full ? 1 : level, heights, nozzleAt, flow })
      if (full) {
        handlers.current.onFull()
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [progress, skipped])
}
