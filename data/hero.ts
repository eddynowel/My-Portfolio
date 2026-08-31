export type HeroProofItem = {
  value: string;
  label: string;
};

export type HeroContent = {
  portraitImage: string;
  portraitAlt: string;
  eyebrow: string;
  headline: string;
  summary: string;
  primaryCta: {
    href: string;
    label: string;
  };
  secondaryCta: {
    href: string;
    label: string;
  };
  proofItems: HeroProofItem[];
};

export const heroContent: HeroContent = {
  portraitImage: "/assets/profile/IMG_4459.jpg",
  portraitAlt:
    "Portrait of Eddie Noel, a UX/UI designer.",
  eyebrow: "UX/UI Designer",
  headline: "Hello. I design digital products that feel clear, credible, and considered.",
  summary:
    "I help product teams simplify complex workflows and shape polished interfaces that build trust from first impression to daily use.",
  primaryCta: {
    href: "/work",
    label: "View case studies",
  },
  secondaryCta: {
    href: "/Almonia_Eddie_Noel_Resume.pdf",
    label: "Download resume",
  },
  proofItems: [
    {
      value: "8+ years",
      label: "Product design across fintech, SaaS, and growth tooling",
    },
    {
      value: "3 flagship studies",
      label: "Deep case studies with process, systems thinking, and outcomes",
    },
    {
      value: "Research to UI",
      label: "Comfortable shaping direction from ambiguity through delivery detail",
    },
  ],
};
