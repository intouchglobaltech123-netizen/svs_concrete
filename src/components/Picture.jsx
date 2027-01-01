// /public/images holds NAME.webp (1200 px) and NAME-sm.webp (640 px). Replace both to use a real photograph.
export function Picture({ name, alt, className = '', sizes = '100vw', eager = false }) {
  const img = (
    <img
      src={`./images/${name}.webp`}
      srcSet={`./images/${name}-sm.webp 640w, ./images/${name}.webp 1200w`}
      sizes={sizes}
      width="1200"
      height="800"
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className="size-full object-cover"
    />
  )
  return (
    <div className={`overflow-hidden ${className}`}>
      {img}
    </div>
  )
}
