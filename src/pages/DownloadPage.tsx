import { useEffect, useState } from 'react'
import { Download, HardDrive, Info, Monitor, Terminal } from 'lucide-react'
import { RELEASES_CONFIG } from '@/config/releases'
import { fetchLatestReleases, trackDownloadEvent, type ReleasesManifest } from '@/services/api'
import { trackAnalyticsEvent } from '@/services/analytics'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Container, Section, SectionHeader } from '@/components/ui/Section'

export function DownloadPage() {
  const [releases, setReleases] = useState<ReleasesManifest>(
    RELEASES_CONFIG as unknown as ReleasesManifest,
  )

  useEffect(() => {
    let active = true
    void fetchLatestReleases().then((manifest) => {
      if (active) setReleases(manifest)
    })
    return () => {
      active = false
    }
  }, [])

  const handleDownloadClick = (platform: 'windows' | 'linux') => {
    trackDownloadEvent(platform, releases.currentVersion)
    trackAnalyticsEvent('software_download', {
      platform,
      version: releases.currentVersion,
    })
  }

  return (
    <>
      <Section className="pb-14 sm:pb-16">
        <Container>
          <div className="max-w-3xl">
            <Badge>
              <span>Desktop Distribution</span>
              <span className="text-gold-primary/60">&bull;</span>
              <span>{releases.currentVersion}</span>
            </Badge>
            <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl lg:text-6xl lg:leading-[1.06]">
              Download Jewellery Billing Software for Windows &amp; Linux.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-text-secondary sm:text-lg">
              Install the native desktop application on your showroom
              workstation. Every installer is packaged by MartTech for
              offline-first SQLite operation.
            </p>
          </div>
        </Container>
      </Section>

      <Section surface="secondary" bordered>
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {releases.platforms.map((item) => {
              const Icon = item.id === 'windows' ? Monitor : Terminal
              const isPublished = Boolean(item.downloadUrl)

              return (
                <div
                  key={item.id}
                  id={item.id}
                  className="glass-panel flex flex-col justify-between rounded-sm p-7 sm:p-9"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border-gold/40 bg-bg-secondary text-gold-light">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <h2 className="font-display text-3xl font-semibold text-text-primary">
                            {item.platform}
                          </h2>
                          <p className="font-mono-tech text-[11px] text-text-muted">
                            {item.architecture} &bull; {item.packageFormat}
                          </p>
                        </div>
                      </div>
                      <Badge tone="neutral">{releases.currentVersion}</Badge>
                    </div>

                    <div className="mt-7 border-t border-border-subtle pt-6">
                      <h3 className="font-mono-tech text-xs uppercase tracking-[0.18em] text-gold-primary">
                        Installation Instructions
                      </h3>
                      <ol className="mt-4 space-y-2.5 text-sm text-text-secondary">
                        {item.installSteps.map((step, index) => (
                          <li key={step} className="flex gap-3">
                            <span className="font-mono-tech text-xs text-gold-light">
                              {String(index + 1).padStart(2, '0')}.
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>

                  <div className="mt-8 border-t border-border-subtle pt-6">
                    {isPublished && item.downloadUrl ? (
                      <div className="space-y-3">
                        <a
                          href={item.downloadUrl}
                          onClick={() => handleDownloadClick(item.id)}
                          className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-sm border border-gold-primary bg-gold-primary px-7 text-sm font-semibold tracking-[0.04em] text-[#090909] transition-all duration-200 hover:bg-gold-light"
                        >
                          <Download className="h-4 w-4" aria-hidden="true" />
                          <span>
                            Download for {item.platform} ({releases.currentVersion})
                          </span>
                        </a>
                        {item.sha256 && (
                          <p className="break-all font-mono-tech text-[10px] text-text-muted">
                            SHA-256: {item.sha256}
                          </p>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="flex items-start gap-2.5 rounded-sm border border-border-subtle bg-bg-secondary px-4 py-3 text-xs text-text-secondary">
                          <Info
                            className="mt-0.5 h-4 w-4 shrink-0 text-gold-primary"
                            aria-hidden="true"
                          />
                          <span>
                            Public download URL is not yet configured for{' '}
                            {item.platform}. Request the verified{' '}
                            {releases.currentVersion} installer directly from
                            MartTech.
                          </span>
                        </div>
                        <Button
                          to="/contact"
                          variant="secondary"
                          size="md"
                          className="w-full"
                        >
                          Request {item.platform} Installer
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </Container>
      </Section>

      <Section id="requirements" bordered>
        <Container>
          <SectionHeader
            eyebrow="Workstation Specs"
            title="System Requirements"
            description="Minimum and recommended specifications for smooth showroom billing and local SQLite performance."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {releases.platforms.map((item) => (
              <div
                key={item.id}
                className="rounded-sm border border-border-subtle bg-bg-card p-7"
              >
                <div className="flex items-center gap-3 border-b border-border-subtle pb-4">
                  <HardDrive
                    className="h-4 w-4 text-gold-primary"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-2xl font-semibold text-text-primary">
                    {item.platform} Requirements
                  </h3>
                </div>
                <dl className="mt-5 space-y-3 text-sm">
                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-3">
                    <dt className="font-mono-tech text-xs text-text-muted">
                      Operating System
                    </dt>
                    <dd className="text-text-primary sm:col-span-2">
                      {item.requirements.os}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-3">
                    <dt className="font-mono-tech text-xs text-text-muted">
                      Processor
                    </dt>
                    <dd className="text-text-primary sm:col-span-2">
                      {item.requirements.cpu}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-3">
                    <dt className="font-mono-tech text-xs text-text-muted">
                      Memory
                    </dt>
                    <dd className="text-text-primary sm:col-span-2">
                      {item.requirements.ram}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-3">
                    <dt className="font-mono-tech text-xs text-text-muted">
                      Storage
                    </dt>
                    <dd className="text-text-primary sm:col-span-2">
                      {item.requirements.storage}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-3">
                    <dt className="font-mono-tech text-xs text-text-muted">
                      Display
                    </dt>
                    <dd className="text-text-primary sm:col-span-2">
                      {item.requirements.display}
                    </dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="release-notes" surface="secondary" bordered>
        <Container narrow>
          <SectionHeader
            eyebrow="Changelog"
            title="Release Notes"
            description="Summary of recent capabilities and stability updates across MartTech Jewellery Billing desktop builds."
          />

          <div className="mt-12 space-y-6">
            {releases.releaseNotes.map((release) => (
              <div
                key={release.version}
                className="rounded-sm border border-border-subtle bg-bg-card p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-4">
                  <span className="font-display text-2xl font-semibold text-gold-light">
                    {release.version}
                  </span>
                  <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-text-muted">
                    {release.date}
                  </span>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-text-secondary">
                  {release.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold-primary" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  )
}
