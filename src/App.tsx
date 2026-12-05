import { Suspense, lazy, useEffect } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { initAnalytics } from '@/services/analytics'
import { SeoHead } from '@/components/seo/SeoHead'
import { MainLayout } from '@/components/layout/MainLayout'
import { HomePage } from '@/pages/HomePage'

const FeaturesPage = lazy(() =>
  import('@/pages/FeaturesPage').then((m) => ({ default: m.FeaturesPage })),
)
const PricingPage = lazy(() =>
  import('@/pages/PricingPage').then((m) => ({ default: m.PricingPage })),
)
const DownloadPage = lazy(() =>
  import('@/pages/DownloadPage').then((m) => ({ default: m.DownloadPage })),
)
const LicenseSystemPage = lazy(() =>
  import('@/pages/LicenseSystemPage').then((m) => ({
    default: m.LicenseSystemPage,
  })),
)
const AboutPage = lazy(() =>
  import('@/pages/AboutPage').then((m) => ({ default: m.AboutPage })),
)
const ContactPage = lazy(() =>
  import('@/pages/ContactPage').then((m) => ({ default: m.ContactPage })),
)
const CustomSoftwarePage = lazy(() =>
  import('@/pages/CustomSoftwarePage').then((m) => ({
    default: m.CustomSoftwarePage,
  })),
)
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
)

function RouteFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-gold-primary">
        Loading...
      </span>
    </div>
  )
}

export function App() {
  useEffect(() => {
    initAnalytics()
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <SeoHead />
        <MainLayout>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/features" element={<FeaturesPage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/download" element={<DownloadPage />} />
              <Route path="/license" element={<LicenseSystemPage />} />
              <Route path="/custom-software" element={<CustomSoftwarePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </MainLayout>
      </BrowserRouter>
    </MotionConfig>
  )
}

export default App
