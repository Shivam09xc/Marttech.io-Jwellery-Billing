import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Container, Section } from '@/components/ui/Section'

interface PageShellProps {
  eyebrow: string
  title: string
  description: string
  phaseNote?: string
  children?: ReactNode
}

export function PageShell({
  eyebrow,
  title,
  description,
  phaseNote = 'Route and responsive layout shell established in Phase 1. Detailed content modules will be built in Phase 2.',
  children,
}: PageShellProps) {
  return (
    <Section>
      <Container>
        <div className="max-w-3xl">
          <Badge>{eyebrow}</Badge>
          <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl lg:text-6xl lg:leading-[1.06]">
            {title}
          </h1>
          <p className="mt-6 text-base leading-relaxed text-text-secondary sm:text-lg">
            {description}
          </p>
        </div>

        <div className="hairline-gold my-12" />

        {children ?? (
          <div className="rounded-sm border border-border-subtle bg-bg-card p-8 sm:p-10">
            <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-gold-primary">
              Foundation Ready
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-secondary">
              {phaseNote}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button
                to="/"
                variant="secondary"
                size="sm"
                rightIcon={<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
              >
                Return to Overview
              </Button>
            </div>
          </div>
        )}
      </Container>
    </Section>
  )
}
