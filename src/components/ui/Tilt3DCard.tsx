import { useRef, type MouseEvent, type ReactNode } from 'react'

interface Tilt3DCardProps {
  children: ReactNode
  className?: string
  intensity?: number
}

export function Tilt3DCard({
  children,
  className = '',
  intensity = 6,
}: Tilt3DCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const sheenRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number | null>(null)

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current
    if (!el) return

    const clientX = e.clientX
    const clientY = e.clientY

    if (rafRef.current !== null) return
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null
      const rect = el.getBoundingClientRect()
      const px = (clientX - rect.left) / rect.width
      const py = (clientY - rect.top) / rect.height

      const ry = (px - 0.5) * intensity * 2
      const rx = (0.5 - py) * intensity * 2

      el.style.transition = 'transform 0.12s ease-out'
      el.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(0)`

      if (sheenRef.current) {
        sheenRef.current.style.opacity = '1'
        sheenRef.current.style.background = `radial-gradient(420px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(243, 217, 139, 0.11), transparent 55%)`
      }
    })
  }

  const handleMouseLeave = () => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    if (cardRef.current) {
      cardRef.current.style.transition =
        'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)'
      cardRef.current.style.transform =
        'perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0)'
    }
    if (sheenRef.current) {
      sheenRef.current.style.opacity = '0'
    }
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0)',
        transformStyle: 'preserve-3d',
      }}
      className={`relative ${className}`}
    >
      <div
        ref={sheenRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 rounded-sm opacity-0 transition-opacity duration-300"
      />
      {children}
    </div>
  )
}
