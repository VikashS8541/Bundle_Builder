const trianglePath =
  'M4.593 0.57C4.793 0.29 5.208 0.29 5.407 0.57L9.435 6.209C9.672 6.54 9.435 7 9.028 7L0.972 7C0.565 7 0.328 6.54 0.565 6.209L4.593 0.57Z'

export function ChevronIcon({ direction }) {
  const transform = direction === 'up' ? 'translate(1 2)' : 'translate(11 10) scale(-1)'
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
      <path d={trianglePath} transform={transform} fill="currentColor" />
    </svg>
  )
}

export function MinusIcon() {
  return (
    <svg width="8" height="8" viewBox="0 0 8 8" aria-hidden="true">
      <rect y="3.2" width="8" height="1.6" rx="0.8" fill="currentColor" />
    </svg>
  )
}

export function PlusIcon() {
  return (
    <svg width="8" height="8" viewBox="0 0 8 8" aria-hidden="true">
      <rect y="3.33" width="8" height="1.34" rx="0.67" fill="currentColor" />
      <rect x="3.33" width="1.34" height="8" rx="0.67" fill="currentColor" />
    </svg>
  )
}
