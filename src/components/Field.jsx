export function Field({ id, label, error, hint, children, className = '' }) {
  return (
    <div className={`field ${className}`}>
      <label htmlFor={id}>
        {label}
        {hint && <span className="font-normal opacity-80"> ({hint})</span>}
      </label>
      {children({
        id,
        name: id,
        'aria-invalid': error ? 'true' : undefined,
        'aria-describedby': error ? `${id}-error` : undefined,
      })}
      {error && <span className="err" id={`${id}-error`}>{error}</span>}
    </div>
  )
}

// One-tap choices in place of a dropdown. options: [[value, label], ...]
export function Chips({ id, label, error, options, value, onChange, className = '' }) {
  return (
    <fieldset className={`field m-0 min-w-0 border-0 p-0 ${className}`} aria-describedby={error ? `${id}-error` : undefined}>
      <legend className="mb-2">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map(([v, text], i) => (
          <label key={v} className="chip">
            <input type="radio" id={i === 0 ? id : `${id}-${i}`} name={id} value={v} checked={value === v} onChange={onChange} />
            <span>{text}</span>
          </label>
        ))}
      </div>
      {error && <span className="err" id={`${id}-error`}>{error}</span>}
    </fieldset>
  )
}
