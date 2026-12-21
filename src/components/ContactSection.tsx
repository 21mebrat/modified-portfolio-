import { ArrowUpRight, Download, Mail } from "lucide-react";

import { CopyEmailButton } from "@/components/CopyEmailButton";
import { EditorialReveal, MagneticWrapper } from "@/components/motion/EditorialReveal";
import type { PortfolioContent } from "@/lib/i18n/types";
import { siteConfig } from "@/lib/site";

interface ContactSectionProps {
  section: PortfolioContent["aboutContactSection"];
}

export function ContactSection({ section }: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="bg-[var(--bg-ink)] py-20 text-[var(--text-on-ink)] md:py-28"
    >
      <div className="editorial-container">
        <EditorialReveal>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-on-ink)]">
                {section.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.06] tracking-[-0.02em] text-[var(--text-on-ink)]">
                {section.title}
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--text-muted-on-ink)]">
                {section.narrative.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between border-t border-[var(--border-hairline-on-ink)] pt-8 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-on-ink)]">
                  {section.contactEyebrow}
                </p>
                <h3 className="mt-2 font-serif text-3xl text-[var(--text-on-ink)]">
                  {section.contactTitle}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted-on-ink)] md:text-base">
                  {section.contactDescription}
                </p>

                <div className="mt-7 border-y border-[var(--border-hairline-on-ink)] py-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted-on-ink)]">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="mt-1 inline-block font-serif text-3xl text-[var(--text-on-ink)] underline decoration-[var(--accent-on-ink)] underline-offset-4 transition-colors hover:text-[var(--accent-on-ink)] md:text-4xl"
                  >
                    {siteConfig.email}
                  </a>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <MagneticWrapper strength={0.16}>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] bg-[var(--accent-fill)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-fill-hover)]"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>{section.openMailLabel}</span>
                      </a>
                    </MagneticWrapper>

                    <CopyEmailButton
                      email={siteConfig.email}
                      label={section.copyEmailLabel}
                      copiedLabel={section.copiedEmailLabel}
                    />

                    <a
                      href={siteConfig.cvPath}
                      download
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-[var(--border-hairline-on-ink)] px-4 py-2.5 text-sm font-semibold text-[var(--text-on-ink)] transition-colors hover:border-[var(--accent-on-ink)] hover:text-[var(--accent-on-ink)]"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>{section.downloadCvLabel}</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted-on-ink)]">
                  {section.channelsLabel}
                </span>
                <div className="flex flex-wrap items-center gap-6">
                  <a
                    href={siteConfig.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[var(--text-on-ink)] transition-colors hover:text-[var(--accent-on-ink)]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={siteConfig.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[var(--text-on-ink)] transition-colors hover:text-[var(--accent-on-ink)]"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={siteConfig.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-[var(--text-on-ink)] transition-colors hover:text-[var(--accent-on-ink)]"
                  >
                    <span>Telegram</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
