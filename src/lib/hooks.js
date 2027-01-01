import { createContext, useContext, useEffect, useRef, useState } from 'react'

export const LangContext = createContext(null)
export const useLang = () => useContext(LangContext)

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Calls back with 0-1 as an element travels up the screen, from `from` to `to` (fractions of the screen height).
export function useScrollProgress(callback, from = 0.85, to = 0.35) {
  const ref = useRef(null)
  const cb = useRef(callback)
  cb.current = callback
  useEffect(() => {
    if (reducedMotion()) {
      cb.current(1)
      return
    }
    let raf = 0
    const update = () => {
      raf = 0
      const box = ref.current?.getBoundingClientRect()
      if (!box) return
      const start = from * window.innerHeight
      const end = to * window.innerHeight - box.height
      cb.current(Math.max(0, Math.min(1, (start - box.top) / (start - end))))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [from, to])
  return ref
}

// Form values that survive a reload in the same tab.
export function useDraft(key, initial) {
  const [values, setValues] = useState(() => {
    try {
      return { ...initial, ...JSON.parse(sessionStorage.getItem(key) || '{}') }
    } catch {
      return initial
    }
  })
  useEffect(() => {
    try {
      sessionStorage.setItem(key, JSON.stringify(values))
    } catch {
      /* storage is optional */
    }
  }, [key, values])
  return [values, setValues]
}

export function todayLocal() {
  const d = new Date()
  const p = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}

export const isIndianMobile = (value) => /^(?:91|0)?[6-9]\d{9}$/.test(value.replace(/\D/g, ''))
