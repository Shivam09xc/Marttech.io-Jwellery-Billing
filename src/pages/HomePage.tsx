import { HeroSection } from '@/components/home/HeroSection'
import { TrustIntroSection } from '@/components/home/TrustIntroSection'
import { FeaturesShowcaseSection } from '@/components/home/FeaturesShowcaseSection'
import { ScreenshotsSection } from '@/components/home/ScreenshotsSection'
import { HowItWorksSection } from '@/components/home/HowItWorksSection'
import { SecuritySection } from '@/components/home/SecuritySection'
import { CustomSoftwareSection } from '@/components/home/CustomSoftwareSection'
import { FinalCtaSection } from '@/components/home/FinalCtaSection'

export function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustIntroSection />
      <FeaturesShowcaseSection />
      <ScreenshotsSection />
      <HowItWorksSection />
      <SecuritySection />
      <CustomSoftwareSection />
      <FinalCtaSection />
    </>
  )
}
