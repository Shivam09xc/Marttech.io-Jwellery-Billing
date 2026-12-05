import { PageShell } from '@/components/layout/PageShell'

export function NotFoundPage() {
  return (
    <PageShell
      eyebrow="404 — Not Found"
      title="Page Not Found"
      description="The requested route does not exist on this site. Use the navigation above or return to the overview."
      phaseNote="You can navigate back to the home overview or any primary section from the header."
    />
  )
}
