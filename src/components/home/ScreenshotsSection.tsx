import { SOFTWARE_SCREENS } from '@/data/screenshots'
import { Container, Section, SectionHeader } from '@/components/ui/Section'
import { ScreenshotGallery } from '@/components/ui/ScreenshotGallery'

export function ScreenshotsSection() {
  return (
    <Section id="screenshots" surface="secondary" bordered>
      <Container>
        <SectionHeader
          eyebrow="Product Gallery"
          title="Inside the Jewellery Billing Desktop Workspace"
          description="Explore every core screen—from daily billing and inventory to invoice layout and license verification. Select any screen to inspect full-size."
        />

        <div className="mt-12">
          <ScreenshotGallery screens={SOFTWARE_SCREENS} />
        </div>
      </Container>
    </Section>
  )
}
