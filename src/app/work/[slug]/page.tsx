import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CaseStudyDetail } from "@/components/CaseStudyDetail";
import { ContactSection } from "@/components/ContactSection";
import { MotionProvider } from "@/components/motion/EditorialReveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getPortfolioContent } from "@/content";

export async function generateStaticParams() {
  const content = getPortfolioContent();
  return content.caseStudiesSection.caseStudies.map((study) => ({
    slug: study.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const content = getPortfolioContent();
  const study = content.caseStudiesSection.caseStudies.find(
    (item) => item.slug === slug
  );

  if (!study) {
    return { title: "Case Study Not Found" };
  }

  return {
    title: `${study.title} — Case Study`,
    description: study.summary,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const content = getPortfolioContent();
  const studies = content.caseStudiesSection.caseStudies;
  const currentIndex = studies.findIndex((item) => item.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const study = studies[currentIndex]!;
  const nextStudy = studies[(currentIndex + 1) % studies.length]!;

  return (
    <MotionProvider>
      <SiteHeader nav={content.nav} />
      <main id="main-content">
        <CaseStudyDetail study={study} nextStudy={nextStudy} />
        <ContactSection section={content.aboutContactSection} />
      </main>
      <SiteFooter footer={content.footer} />
    </MotionProvider>
  );
}
