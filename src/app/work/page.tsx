import type { Metadata } from "next";

import { CaseStudiesSection } from "@/components/CaseStudiesSection";
import { ContactSection } from "@/components/ContactSection";
import { MotionProvider } from "@/components/motion/EditorialReveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SupportingWorkSection } from "@/components/SupportingWorkSection";
import { getPortfolioContent } from "@/content";

export const metadata: Metadata = {
  title: "Selected Work & Systems Archive",
  description:
    "Flagship engineering case studies, public client websites, and institutional systems delivered by Mebrat Matebie.",
};

export default function WorkIndexPage() {
  const content = getPortfolioContent();

  return (
    <MotionProvider>
      <SiteHeader nav={content.nav} />
      <main id="main-content">
        <CaseStudiesSection section={content.caseStudiesSection} />
        <SupportingWorkSection section={content.supportingSection} />
        <ContactSection section={content.aboutContactSection} />
      </main>
      <SiteFooter footer={content.footer} />
    </MotionProvider>
  );
}
