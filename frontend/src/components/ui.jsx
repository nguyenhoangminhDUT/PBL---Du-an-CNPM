const buttonVariants = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  danger: 'btn-danger',
}

export function Button({ as: Component = 'button', variant = 'primary', className = '', ...props }) {
  return <Component className={`${buttonVariants[variant] || buttonVariants.primary} ${className}`} {...props} />
}

export function Card({ as: Component = 'div', className = '', ...props }) {
  return <Component className={`card ${className}`} {...props} />
}

export function Badge({ as: Component = 'span', className = '', ...props }) {
  return <Component className={`badge ${className}`} {...props} />
}

export function Input({ as: Component = 'input', className = '', ...props }) {
  return <Component className={`input ${className}`} {...props} />
}

export function Tabs({ className = '', label, ...props }) {
  const handleKeyDown = event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    const tabs = [...event.currentTarget.querySelectorAll('[role="tab"]')]
    const currentIndex = tabs.indexOf(event.target)
    if (currentIndex < 0 || tabs.length === 0) return
    event.preventDefault()
    const direction = event.key === 'ArrowRight' ? 1 : -1
    tabs[(currentIndex + direction + tabs.length) % tabs.length].focus()
  }

  return <div role="tablist" aria-label={label} className={className} onKeyDown={handleKeyDown} {...props} />
}
