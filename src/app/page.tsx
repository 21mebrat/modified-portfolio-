import { CapabilitiesSection } from "@/components/CapabilitiesSection";
import { CaseStudiesSection } from "@/components/CaseStudiesSection";
import { ContactSection } from "@/components/ContactSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { HeroSection } from "@/components/HeroSection";
import { MotionProvider } from "@/components/motion/EditorialReveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SupportingWorkSection } from "@/components/SupportingWorkSection";
import { ArchitecturalReliefShowcase } from "@/components/three/ArchitecturalReliefLoader";
import { getPortfolioContent } from "@/content";
import { siteConfig } from "@/lib/site";

export default function HomePage() {
  const content = getPortfolioContent();

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: siteConfig.role,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Addis Ababa",
      addressCountry: "ET",
    },
    email: `mailto:${siteConfig.email}`,
    sameAs: [siteConfig.github, siteConfig.linkedin, siteConfig.telegram],
    ...(siteConfig.siteUrl ? { url: siteConfig.siteUrl } : {}),
  };

  return (
    <MotionProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <SiteHeader nav={content.nav} />
      <main id="main-content">
        <HeroSection hero={content.hero} />
        <CaseStudiesSection section={content.caseStudiesSection} />
        <SupportingWorkSection section={content.supportingSection} />
        <ExperienceSection section={content.experienceSection} />
        <CapabilitiesSection section={content.capabilitiesSection} />
        <section className="hairline-b py-20 md:py-28" aria-labelledby="system-layers">
          <div className="editorial-container grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent-primary)]">Engineering study</p>
              <h2 id="system-layers" className="mt-4 font-serif text-5xl leading-none">The layers of a system.</h2>
              <p className="mt-5 max-w-md text-[var(--text-secondary)]">Explore the responsibilities behind the interfaces, services and data that make a full-stack application work.</p>
            </div>
            <ArchitecturalReliefShowcase caption={content.hero.sculptureCaption} tiers={content.hero.tiers} />
          </div>
        </section>
        <ContactSection section={content.aboutContactSection} />
      </main>
      <SiteFooter footer={content.footer} />
    </MotionProvider>
  );
}
