import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import type { SoftwareScreen } from '@/data/screenshots'
import { MOTION } from '@/styles/tokens'
import { AppMockupPreview } from '@/components/ui/AppMockupPreview'
import { Tilt3DCard } from '@/components/ui/Tilt3DCard'

interface ScreenshotGalleryProps {
  screens: SoftwareScreen[]
}

export function ScreenshotGallery({ screens }: ScreenshotGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const activeScreen = selectedIndex !== null ? screens[selectedIndex] : null

  useEffect(() => {
    if (selectedIndex === null) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null)
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev !== null ? (prev + 1) % screens.length : null,
        )
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev !== null ? (prev - 1 + screens.length) % screens.length : null,
        )
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedIndex, screens.length])

  return (
    <>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {screens.map((screen, index) => (
          <Tilt3DCard
            key={screen.id}
            intensity={4}
            className={index === 0 ? 'md:col-span-2 lg:col-span-2' : ''}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(index)}
              className="glass-panel group flex h-full w-full flex-col overflow-hidden rounded-sm text-left transition-colors duration-200 hover:border-border-gold focus-visible:outline-none"
            >
            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border-subtle bg-[#0B0B0B]">
              {screen.imageSrc ? (
                <img
                  src={screen.imageSrc}
                  alt={`${screen.title} — Jewellery Billing Software interface`}
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
                  loading="lazy"
                />
              ) : (
                <div className="h-full w-full p-3 sm:p-4">
                  <AppMockupPreview screenId={screen.id} compact />
                </div>
              )}

              <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-sm border border-border-subtle bg-bg-primary/90 px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-wider text-text-secondary opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <Maximize2 className="h-3 w-3 text-gold-primary" aria-hidden="true" />
                Inspect
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-gold-primary">
                    {screen.category}
                  </span>
                  <span className="font-mono-tech text-[10px] text-text-muted">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-1.5 font-display text-2xl font-semibold text-text-primary transition-colors group-hover:text-gold-light">
                  {screen.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {screen.caption}
                </p>
              </div>
            </div>
            </button>
          </Tilt3DCard>
        ))}
      </div>

      <AnimatePresence>
        {activeScreen && selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeScreen.title} full-size preview`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: MOTION.durationFast }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
            onClick={() => setSelectedIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 8 }}
              transition={{
                duration: MOTION.durationBase,
                ease: MOTION.easeEditorial,
              }}
              onClick={(e) => e.stopPropagation()}
              className="flex w-full max-w-5xl flex-col overflow-hidden rounded-sm border border-border-gold/50 bg-bg-secondary shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-border-subtle px-5 py-4">
                <div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-gold-primary">
                    {activeScreen.category} &bull;{' '}
                    {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                    {String(screens.length).padStart(2, '0')}
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-text-primary">
                    {activeScreen.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + screens.length) % screens.length,
                      )
                    }
                    aria-label="Previous screenshot"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-border-subtle bg-bg-card text-text-secondary transition-colors hover:border-border-gold hover:text-gold-light"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % screens.length)
                    }
                    aria-label="Next screenshot"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-border-subtle bg-bg-card text-text-secondary transition-colors hover:border-border-gold hover:text-gold-light"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(null)}
                    aria-label="Close lightbox"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-border-subtle bg-bg-card text-text-secondary transition-colors hover:border-border-gold hover:text-gold-light"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="aspect-[16/10] w-full bg-[#090909] p-4 sm:p-6">
                {activeScreen.imageSrc ? (
                  <img
                    src={activeScreen.imageSrc}
                    alt={`${activeScreen.title} — Jewellery Billing Software`}
                    className="h-full w-full rounded-sm object-contain"
                  />
                ) : (
                  <AppMockupPreview screenId={activeScreen.id} />
                )}
              </div>

              <div className="border-t border-border-subtle px-5 py-3.5 text-sm text-text-secondary">
                {activeScreen.caption}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
