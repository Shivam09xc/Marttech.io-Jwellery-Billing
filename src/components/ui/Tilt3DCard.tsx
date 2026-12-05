import { useRef, useState, type MouseEvent, type ReactNode } from 'react'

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
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false })

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height

    const ry = (px - 0.5) * intensity * 2
    const rx = (0.5 - py) * intensity * 2

    setTilt({
      rx,
      ry,
      gx: px * 100,
      gy: py * 100,
      active: true,
    })
  }

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false })
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(0)`,
        transition: tilt.active
          ? 'transform 0.12s ease-out'
          : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
        transformStyle: 'preserve-3d',
      }}
      className={`relative ${className}`}
    >
      {/* Subtle cursor-tracked gold specular sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 rounded-sm transition-opacity duration-300"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${tilt.gx}% ${tilt.gy}%, rgba(243, 217, 139, 0.11), transparent 55%)`,
        }}
      />
      {children}
    </div>
  )
}
