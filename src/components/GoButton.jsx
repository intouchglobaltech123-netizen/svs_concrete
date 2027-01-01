import { ArrowUpRight } from 'lucide-react'

export function GoButton({ children, tone = 'btn-red', className = '', ...props }) {
  return (
    <a {...props} className={`btn btn-go ${tone} ${className}`}>
      {children}
      <span className="dot"><ArrowUpRight className="size-5" aria-hidden="true" /></span>
    </a>
  )
}
