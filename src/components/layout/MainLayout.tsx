import type { ReactNode } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { JewelleryScrollBackdrop } from '@/components/layout/JewelleryScrollBackdrop'
import { PageTransition } from '@/components/layout/PageTransition'

interface MainLayoutProps {
  children: ReactNode
}

export function MainLayout({ children }: MainLayoutProps) {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  })

  return (
    <div className="relative flex min-h-screen flex-col bg-bg-primary text-text-primary">
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-gold-muted via-gold-primary to-gold-light"
      />

      <JewelleryScrollBackdrop />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-sm focus:bg-gold-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#090909]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="relative z-10 flex-1 pt-20">
        <PageTransition>{children}</PageTransition>
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  )
}
