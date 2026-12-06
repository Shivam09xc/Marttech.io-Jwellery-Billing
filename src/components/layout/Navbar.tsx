import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { CalendarCheck, Menu, X } from 'lucide-react'
import { PRIMARY_NAV } from '@/config/navigation'
import { MOTION } from '@/styles/tokens'
import { BrandMark } from '@/components/ui/BrandMark'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Section'

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(
    () => typeof window !== 'undefined' && window.scrollY > 24,
  )
  const [hiddenOnScroll, setHiddenOnScroll] = useState(false)
  const lastScrollY = useRef(0)
  const { scrollY } = useScroll()

  useEffect(() => {
    lastScrollY.current = window.scrollY
  }, [])

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = lastScrollY.current
    lastScrollY.current = latest

    setScrolled(latest > 24)

    if (mobileOpen || latest <= 180) {
      setHiddenOnScroll(false)
      return
    }

    if (latest > previous + 4) {
      setHiddenOnScroll(true)
    } else if (latest < previous - 4) {
      setHiddenOnScroll(false)
    }
  })

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileOpen])

  return (
    <motion.header
      initial={false}
      animate={{
        y: hiddenOnScroll && !mobileOpen ? '-100%' : '0%',
      }}
      transition={{
        duration: 0.28,
        ease: MOTION.easeEditorial,
      }}
      className={`fixed inset-x-0 top-0 z-50 w-full transition-[padding] duration-300 ease-out ${
        scrolled && !mobileOpen ? 'lg:px-6 lg:pt-3' : ''
      }`}
    >
      <div
        className={`mx-auto w-full transition-all duration-300 ease-out ${
          scrolled || mobileOpen
            ? 'max-w-7xl border-b border-gold-primary/30 bg-[#0D0D0D]/80 shadow-[0_16px_48px_-12px_rgba(0,0,0,0.9)] backdrop-blur-xl backdrop-saturate-150 lg:rounded-sm lg:border'
            : 'max-w-full border-b border-white/[0.06] bg-bg-primary/40 backdrop-blur-md'
        }`}
      >
        <Container>
          <div
            className={`flex items-center justify-between gap-6 transition-[height] duration-300 ease-out ${
              scrolled ? 'h-16' : 'h-20'
            }`}
          >
            <BrandMark showDeveloper />

            <nav
              aria-label="Primary Navigation"
              className="hidden items-center gap-4 lg:flex xl:gap-6"
            >
              {PRIMARY_NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `relative whitespace-nowrap py-2 text-[13px] tracking-[0.02em] transition-colors duration-200 xl:text-sm ${
                      isActive
                        ? 'font-medium text-gold-light'
                        : 'text-text-secondary hover:text-text-primary'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-underline"
                          transition={{
                            duration: MOTION.durationBase,
                            ease: MOTION.easeEditorial,
                          }}
                          className="absolute inset-x-0 -bottom-px h-px bg-gold-primary"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              <Button
                to="/demo"
                variant="secondary"
                size="sm"
                leftIcon={<CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />}
              >
                Book Demo
              </Button>
            </div>

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border-subtle bg-bg-secondary/70 text-text-primary backdrop-blur-md transition-colors hover:border-border-gold hover:text-gold-light lg:hidden"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </Container>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{
              duration: MOTION.durationFast,
              ease: MOTION.easeEditorial,
            }}
            className={`fixed inset-x-0 bottom-0 z-40 border-t border-border-subtle bg-[#0A0A0A]/90 backdrop-blur-2xl lg:hidden ${
              scrolled ? 'top-16' : 'top-20'
            }`}
          >
            <Container className="flex h-full flex-col justify-between py-8">
              <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
                {PRIMARY_NAV.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between border-b border-border-subtle py-4 font-display text-2xl transition-colors ${
                        isActive
                          ? 'text-gold-light'
                          : 'text-text-secondary hover:text-text-primary'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-gold-primary" />
                        )}
                      </>
                    )}
                  </NavLink>
                ))}
              </nav>

              <div className="flex flex-col gap-4 border-t border-border-subtle pt-6">
                <Button
                  to="/demo"
                  variant="primary"
                  size="lg"
                  leftIcon={<CalendarCheck className="h-4 w-4" aria-hidden="true" />}
                  className="w-full"
                >
                  Request Demo
                </Button>
                <p className="text-center font-mono-tech text-[11px] uppercase tracking-[0.18em] text-text-muted">
                  Crafted by MartTech
                </p>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
