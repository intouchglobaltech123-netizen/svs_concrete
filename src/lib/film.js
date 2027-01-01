import manifest from '../data/film.json'

// The lorry film is pre-rendered. Its frames sit on a few picture sheets, listed in film.json.
// The first sheets hold the arrival and the turning drum, and the loading page waits for those.
// The scroll frames are spread evenly over the other sheets, so even one sheet covers the whole move.
// Slow or data-saving connections get the lighter set.
const net = navigator.connection
const small = Boolean(net && (net.saveData || /2g|3g/.test(net.effectiveType || '')))
const folder = small ? 'sm' : 'lg'
const scale = small ? manifest.smallScale : 1

export const film = {
  w: manifest.w,
  h: manifest.h,
  plate: { ...manifest.plate },
  arrive: manifest.arrive.map((f) => ({ ...f })),
  loop: manifest.loop.map((f) => ({ ...f })),
  scroll: manifest.scroll.map((f, i) => ({ ...f, id: i })),
}

const allFrames = [film.plate, ...film.arrive, ...film.loop, ...film.scroll]

const loadSheet = (index) =>
  new Promise((resolve) => {
    const img = new Image()
    img.onload = async () => {
      try {
        await img.decode()
      } catch {
        /* the picture still draws, only a little later */
      }
      allFrames.forEach((f) => {
        if (f.sheet === index) f.img = img
      })
      resolve()
    }
    img.onerror = resolve
    img.src = `./film/${folder}/${manifest.sheets[index]}`
  })

let started = null
let share = 0
const listeners = new Set()
export function loadFilm(onProgress) {
  if (onProgress) {
    listeners.add(onProgress)
    onProgress(share)
  }
  if (started) return started
  const count = manifest.firstSheets
  let done = 0
  started = Promise.all(
    Array.from({ length: count }, (_, i) => loadSheet(i).then(() => {
      share = ++done / count
      listeners.forEach((fn) => fn(share))
    })),
  ).then(async () => {
    for (let i = count; i < manifest.sheets.length; i += 2) {
      await Promise.all([loadSheet(i), i + 1 < manifest.sheets.length && loadSheet(i + 1)])
    }
  })
  return started
}

export function drawFrame(ctx, f, x, y, s) {
  // Trim the rim of each cell so its neighbour on the sheet never bleeds in.
  const t = 2
  ctx.drawImage(
    f.img,
    (f.sx + t) * scale, (f.sy + t) * scale, (f.w - 2 * t) * scale, (f.h - 2 * t) * scale,
    x + (f.x + t) * s, y + (f.y + t) * s, (f.w - 2 * t) * s, (f.h - 2 * t) * s,
  )
}

export function nearestLoaded(frames, i) {
  for (let d = 0; d < frames.length; d++) {
    if (frames[i - d]?.img) return frames[i - d]
    if (frames[i + d]?.img) return frames[i + d]
  }
  return null
}
