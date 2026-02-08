export const siteConfig = {
  brand: {
    name: "Kekosi",
    legalName: "Kekosi Nig.",
    tagline: "The Ear That Listens and The Mind That Solves",
    coreAesthetic: "High-End Minimalist / Monochrome Consultancy",
    primaryLogoDescription: "Stylized ear icon transitioning into neural network nodes",
  },
  nav: {
    items: [
      { label: "Services", href: "/services" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
    action: { label: "Book Session", href: "/book" },
  },
  seo: {
    title: "Kekosi | Strategic Business Transformation & Bespoke Consultancy",
    description:
      "Kekosi provides expert business strategy, financial guidance, and operational optimization to help global enterprises scale efficiently and unlock potential.",
    keywords: [
      "Kekosi consultancy",
      "strategic financial guidance",
      "operational optimization",
      "business growth acceleration",
      "bespoke management solutions",
    ],
  },
  sections: {
    hero: {
      headline: "Architecting Growth through Strategic Precision.",
      subheadline:
        "At Kekosi, we empower global enterprises to thrive through tailored management and bespoke consultancy solutions.",
      image: {
        src: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80",
        alt: "Executive team collaborating in a strategy session",
      },
      ctaPrimary: { label: "Initiate Consultation", href: "/book" },
      ctaSecondary: { label: "Contact Us", href: "/contact" },
      seoFocus: "Strategic Management Solutions and Expert Business Consulting",
    },
    expertiseBanner: {
      header: "Mastering the Pillars of Enterprise Excellence",
      disciplines: [
        "Strategy",
        "Efficiency",
        "Innovation",
        "Scalability",
        "Leadership",
        "Optimization",
        "Success",
      ],
    },
    missionVision: {
      mission: {
        title: "Core Mission",
        content:
          "At Kekosi, we ignite business transformation by delivering bespoke consultancy that optimizes efficiency, sparks innovation, and drives sustainable growth.",
        focusKeywords: [
          "Business Transformation",
          "Bespoke Consultancy",
          "Sustainable Growth",
        ],
      },
      vision: {
        title: "Global Vision",
        content:
          "To be the trusted catalyst for businesses worldwide, inspiring bold strategies and streamlined operations that unlock limitless potential and shape a future of thriving enterprises.",
        cta: { label: "Learn More", href: "/about" },
      },
    },
    services: {
      headline: "Over a Decade of Strategic Intervention",
      items: [
        {
          icon: "finance",
          image: {
            src: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1600&q=80",
            alt: "Financial planning and analysis workspace",
          },
          title: "Strategic Financial Guidance",
          description:
            "Building robust fiscal plans to ensure long-term profitability and sustained financial health.",
        },
        {
          icon: "growth",
          image: {
            src: "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1600&q=80",
            alt: "Professionals discussing growth strategy",
          },
          title: "Growth Acceleration",
          description:
            "Crafting actionable insights and plans to scale efficiently, seize market opportunities, and ensure long-term success.",
        },
        {
          icon: "innovation",
          image: {
            src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80",
            alt: "Team brainstorming innovative solutions",
          },
          title: "Innovative Problem-Solving",
          description:
            "Sparking creative strategies to conquer market challenges with tailored solutions that help your business adapt and thrive.",
        },
        {
          icon: "operations",
          image: {
            src: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1600&q=80",
            alt: "Operational performance dashboards and optimization",
          },
          title: "Operational Optimization",
          description:
            "Refining processes to maximize productivity, minimize waste, and drive measurable results.",
        },
      ],
    },
    socialProof: {
      headline: "What Our Clients Are Saying",
      image: {
        src: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1600&q=80",
        alt: "Client meeting and consultation environment",
      },
      primaryTestimonial: {
        quote: "Kekosi cut our downtime by 50%!",
        author: "Emma Patel",
        title: "COO of Precision Works",
      },
      additionalClients: ["Chinedu Simon", "Musa Abdul"],
    },
    differentiators: {
      headline: "Why Leaders Choose Kekosi",
      points: [
        {
          title: "Tailored Expertise",
          content: "Bespoke strategies incorporating growth, efficiency, and innovation.",
        },
        {
          title: "Proven Results",
          content: "Measurable impact on business transformation.",
        },
        {
          title: "Strategic Approach",
          content: "Methodologies that fuse mission with actionable insight.",
        },
        {
          title: "Market Insights",
          content: "Data-driven perspective for modern scalability.",
        },
      ],
    },
  },
  footer: {
    contact: {
      email: "info@kecosi.com",
      phone: "+234 (0) 7062257387",
    },
    socialMedia: ["X", "Instagram", "Facebook"],
    links: {
      quickLinks: [
        { label: "Home", href: "/" },
        { label: "Services", href: "/services" },
        { label: "About Us", href: "/about" },
        { label: "Contact", href: "/contact" },
      ],
      information: [
        { label: "Cookies", href: "/cookies" },
        { label: "Terms & Condition", href: "/terms" },
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Site Map", href: "/sitemap" },
      ],
    },
  },
} as const;
