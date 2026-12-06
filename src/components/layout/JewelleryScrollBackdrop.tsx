import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { prefersReducedMotion, ScrollTrigger } from '@/lib/gsap'

const TOTAL_FRAMES = 95
const MAX_CONCURRENT_PRELOAD = 6

function shouldUseCompactFrames(): boolean {
  if (typeof window === 'undefined') return false
  const nav = navigator as Navigator & {
    deviceMemory?: number
    connection?: { saveData?: boolean }
  }
  if (nav.connection?.saveData) return true
  if (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 4) return true
  return window.innerWidth < 768
}

function getFramePath(index: number, compact: boolean): string {
  const padded = String(Math.min(Math.max(index + 1, 1), TOTAL_FRAMES)).padStart(
    4,
    '0',
  )
  const dir = compact ? '/scroll-frames-mobile' : '/scroll-frames'
  return `${dir}/frame-${padded}.webp`
}

export function JewelleryScrollBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { pathname } = useLocation()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return

    let disposed = false
    const compact = shouldUseCompactFrames()
    const images: HTMLImageElement[] = new Array(TOTAL_FRAMES)
    const state = { frame: 0 }
    let lastDrawn = -1
    let rafId: number | null = null

    const drawFrame = (index: number, force = false) => {
      if (disposed || document.hidden) return
      const idx = Math.min(Math.max(Math.round(index), 0), TOTAL_FRAMES - 1)
      if (!force && idx === lastDrawn) return

      let img = images[idx]
      if (!img || !img.complete || img.naturalWidth === 0) {
        for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
          const prev = images[idx - offset]
          if (prev && prev.complete && prev.naturalWidth > 0) {
            img = prev
            break
          }
          const next = images[idx + offset]
          if (next && next.complete && next.naturalWidth > 0) {
            img = next
            break
          }
        }
      }
      if (!img || !img.complete || img.naturalWidth === 0) return

      const width = window.innerWidth
      const height = window.innerHeight

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width
        canvas.height = height
      }

      const scale = Math.max(width / img.naturalWidth, height / img.naturalHeight)
      const drawW = img.naturalWidth * scale
      const drawH = img.naturalHeight * scale
      const dx = (width - drawW) * 0.5
      const dy = (height - drawH) * 0.5

      ctx.drawImage(img, dx, dy, drawW, drawH)
      lastDrawn = idx
    }

    const scheduleDraw = (index: number) => {
      if (rafId !== null) return
      rafId = window.requestAnimationFrame(() => {
        rafId = null
        drawFrame(index)
      })
    }

    const handleResize = () => {
      drawFrame(lastDrawn >= 0 ? lastDrawn : state.frame, true)
      ScrollTrigger.refresh()
    }

    window.addEventListener('resize', handleResize, { passive: true })

    const loadFrame = (i: number): Promise<void> =>
      new Promise((resolve) => {
        if (disposed || images[i]) {
          resolve()
          return
        }
        const img = new Image()
        img.decoding = 'async'
        img.onload = () => {
          if (!disposed && i === 0) drawFrame(0, true)
          resolve()
        }
        img.onerror = () => resolve()
        img.src = getFramePath(i, compact)
        images[i] = img
      })

    void loadFrame(0)

    if (!prefersReducedMotion()) {
      let nextToLoad = 1
      const runWorker = async () => {
        while (!disposed && nextToLoad < TOTAL_FRAMES) {
          const current = nextToLoad++
          await loadFrame(current)
        }
      }
      for (let w = 0; w < MAX_CONCURRENT_PRELOAD; w++) {
        void runWorker()
      }
    }

    const trigger = prefersReducedMotion()
      ? null
      : ScrollTrigger.create({
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.35,
          onUpdate: (self) => {
            state.frame = self.progress * (TOTAL_FRAMES - 1)
            scheduleDraw(state.frame)
          },
        })

    return () => {
      disposed = true
      window.removeEventListener('resize', handleResize)
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      trigger?.kill()
    }
  }, [pathname])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        className="h-full w-full opacity-45"
        style={{ willChange: 'contents' }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, rgba(9,9,9,0.28) 0%, rgba(9,9,9,0.72) 75%, rgba(9,9,9,0.92) 100%)',
        }}
      />
    </div>
  )
}
