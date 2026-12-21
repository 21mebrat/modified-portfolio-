export interface NavLinkItem {
  label: string;
  href: string;
}

export interface SchematicNode {
  id: string;
  step: string;
  label: string;
  sublabel: string;
  detail: string;
  modules: string[];
}

export interface SystemTierCopy {
  id: "client" | "service" | "persistence";
  code: string;
  label: string;
  summary: string;
}

export interface CaseStudy {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  contextBadge: string;
  summary: string;
  problem: string;
  role: string;
  constraints: string[];
  decisions: Array<{
    title: string;
    rationale: string;
  }>;
  implementation: string[];
  outcome: string;
  evidenceNote: string;
  stack: string[];
  liveUrl?: string;
  codeUrl?: string;
  previewImage?: string;
  previewAlt?: string;
  isConfidential: boolean;
  diagramTitle: string;
  diagramCaption: string;
  diagramLayers: SchematicNode[];
}

export interface SupportingClientProject {
  title: string;
  liveUrl: string;
  domainLabel: string;
  previewImage: string;
  previewAlt: string;
  summary: string;
  scope: string[];
  stack: string[];
}

export interface SystemLedgerEntry {
  title: string;
  context?: string;
  summary: string;
  stack: string[];
}

export interface ExperienceItem {
  organization: string;
  role: string;
  period: string;
  summary: string;
  contributions: string[];
  stack?: string[];
}

export interface EngineeringDecisionPrinciple {
  index: string;
  title: string;
  evidenceProject: string;
  explanation: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface PortfolioContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    brand: string;
    links: NavLinkItem[];
    cvLabel: string;
  };
  hero: {
    eyebrow: string;
    coordinates: string;
    headlineStart: string;
    headlineEmphasis: string;
    headlineEnd: string;
    intro: string;
    primaryCta: string;
    secondaryCta: string;
    portraitAlt: string;
    sculptureCaption: string;
    availabilityLabel: string;
    availabilityDetail: string;
    tiers: SystemTierCopy[];
  };
  caseStudiesSection: {
    eyebrow: string;
    title: string;
    description: string;
    readCaseStudy: string;
    liveLabel: string;
    codeLabel: string;
    confidentialLabel: string;
    caseStudies: CaseStudy[];
  };
  supportingSection: {
    eyebrow: string;
    title: string;
    description: string;
    visitSiteLabel: string;
    clientProjects: SupportingClientProject[];
    systemsIndexTitle: string;
    systemsIndexNote: string;
    systemsLedger: SystemLedgerEntry[];
  };
  experienceSection: {
    eyebrow: string;
    title: string;
    description: string;
    experience: ExperienceItem[];
    educationTitle: string;
    education: {
      degree: string;
      period: string;
      note: string;
    };
    decisionsTitle: string;
    decisions: EngineeringDecisionPrinciple[];
  };
  capabilitiesSection: {
    eyebrow: string;
    title: string;
    description: string;
    skillGroups: SkillGroup[];
  };
  aboutContactSection: {
    eyebrow: string;
    title: string;
    narrative: string[];
    contactEyebrow: string;
    contactTitle: string;
    contactDescription: string;
    copyEmailLabel: string;
    copiedEmailLabel: string;
    openMailLabel: string;
    downloadCvLabel: string;
    channelsLabel: string;
  };
  footer: {
    rights: string;
    location: string;
  };
}
