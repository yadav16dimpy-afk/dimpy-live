export const PORTFOLIO = {
  owner: {
    name: "Dimpy Yadav",
    resumeUrl: "./assets/Dimpy_Yadav_CV.pdf",
    linkedinUrl: "https://www.linkedin.com/in/dimpyadav10/",
    email: "dimpy.yadav2027@mastersunion.org",
    greetingText: "Hey, I'm Dimpy! Welcome to my page."
  },

  hero: {
    schoolPill: "Open to HRBP & HR Analytics roles",
    portraitSrc: "./assets/dimpy-studio.jpg",
    notifications: [
      { id: "roomly", projectId: "roomly", title: "Roomly", sub: "My AI room makeover app", badgeTone: "obsidian", iconType: "home" },
      { id: "ether", projectId: "ether", title: "House of Ether", sub: "₹1.3L in 2 months", badgeTone: "emerald", iconType: "trend" }
    ],
    stories: [
      { src: "./assets/dimpy-blazer-1.jpg", title: "Masters' Union '27", meta: "PGP HR · 30% SCHOLARSHIP", pos: "center 20%" },
      { src: "./assets/cyberhub-stall.jpg", title: "House of Ether", meta: "CYBER HUB STALL", pos: "center 55%" },
      { src: "./assets/podcast-shoot.jpg", title: "In the studio", meta: "PODCAST DAY", pos: "center 68%" }
    ]
  },

  ticker: ["Hire", "Onboard", "Engage", "Measure", "Build"],

  about: {
    line: "I help people do their best work. Then I build things on the side.",
    stats: [
      { value: "300+", label: "hires onboarded" },
      { value: "50+", label: "engagement programmes" },
      { value: "30%", label: "operating costs saved" },
      { value: "4+", label: "years of experience" }
    ]
  },

  projects: [
    {
      id: "roomly",
      visual: "room",
      role: "Founder",
      date: "Oct 2026",
      title: "Roomly",
      link: { href: "https://www.myroomly.in/", label: "Visit Roomly" },
      line: "An AI app that gives your room a makeover.",
      metrics: [
        { value: "10+", label: "product iterations" }
      ],
      points: [
        "Built from scratch: product strategy, design and execution.",
        "Ran 10+ product iterations to make it easier to use."
      ]
    },
    {
      id: "ether",
      visual: "stall",
      role: "Co-Founder",
      date: "Jul – Sep 2026",
      title: "House of Ether",
      line: "Started with lifestyle products. Took off with makhana.",
      metrics: [
        { value: "₹1.3L", label: "in 2 months" },
        { value: "₹30K", label: "in one day" }
      ],
      points: [
        "Pivoted from lifestyle products to makhana and reached ₹1.3L revenue in 2 months.",
        "Earned ₹30K in a single day at our Cyber Hub stall.",
        "Tested pricing and managed vendors to improve unit economics."
      ]
    },
    {
      id: "onboarding",
      visual: "path",
      role: "HR Executive, Absolute",
      date: "Dec 2025",
      title: "A better first day",
      line: "Onboarding, redesigned for 300+ new joiners.",
      metrics: [
        { value: "300+", label: "new joiners" }
      ],
      points: [
        "Overhauled induction and communication to get 300+ joiners productive sooner.",
        "Set up peer buddies and structured orientation, company-wide."
      ]
    },
    {
      id: "dashboards",
      visual: "chart",
      role: "HR Executive, Absolute",
      date: "Sep 2025",
      title: "People, in numbers",
      line: "HR dashboards that help leaders decide.",
      metrics: [
        { value: "3", label: "key metrics: headcount, attrition, pulse" }
      ],
      points: [
        "Built interactive dashboards for headcount, attrition and pulse surveys.",
        "Standardised workforce reporting so leaders get answers faster."
      ]
    }
  ],

  experience: [
    {
      company: "Absolute",
      role: "Human Resource Executive",
      period: "Jul 2022 – Jun 2026",
      impact: "Helped the company earn Great Place to Work, two years running.",
      numbers: [
        { value: "300+", label: "hires onboarded" },
        { value: "50+", label: "engagement programmes run" },
        { value: "30%", label: "operating costs saved, across 3 offices" },
        { value: "95%+", label: "participation in Women in Leadership" },
        { value: "90%+", label: "completion of sales training for 50+ people" },
        { value: "4", label: "months to roll out culture integration" }
      ]
    },
    {
      company: "Fly Free Travel",
      role: "Operations Executive",
      period: "Mar – Dec 2021",
      impact: "Kept travel clients happy while making daily operations run smoother.",
      numbers: [
        { value: "200+", label: "itineraries a month" },
        { value: "50+", label: "corporate accounts and vendors" },
        { value: "95%", label: "client satisfaction" }
      ]
    }
  ],

  wins: [
    { value: "2x", title: "Great Place to Work", detail: "Helped secure it, two years running" },
    { value: "2x", title: "Best Performance Award", detail: "Two quarters in a row" },
    { value: "2nd", title: "Startup Weekend", detail: "VC Challenge, Masters' Union" },
    { value: "9+", title: "Donation drives", detail: "With 3 NGOs, plus ₹30K raised" }
  ],

  photos: [
    { src: "./assets/cyberhub-stall.jpg", caption: "Our stall, Cyber Hub", pos: "center 55%" },
    { src: "./assets/podcast-shoot.jpg", caption: "Podcast day", pos: "center 75%" },
    { src: "./assets/dimpy-blazer-2.jpg", caption: "Hi, that's me", pos: "center 18%" },
    { src: "./assets/cyberhub-team.jpg", caption: "Smiles at the stall", pos: "center 45%" }
  ],

  education: [
    { name: "Masters' Union", detail: "PGP, Human Resource & Organisation Behaviour. 30% scholarship", period: "2026 – now" },
    { name: "Aon Learning Center", detail: "HR Analytics Certification", period: "Certified" },
    { name: "GGSIPU, Delhi", detail: "BBA, CGPA 8.07, 1st Division", period: "2018 – 2021" }
  ],

  skills: [
    ["HR Business Partnering", "Talent Acquisition", "Onboarding", "Employee Engagement", "Culture Building", "Performance Management", "Stakeholder Management", "Business Strategy"],
    ["HR Analytics", "Attrition Dashboards", "MS Office", "Keka HRMS", "HRIS & ATS", "Canva", "AI & Automation", "Product Management"]
  ],

  hire: {
    preview: "Why should you hire me? Open to find out.",
    messages: [
      { from: "dimpy", text: "Hey, you made it to the end!" },
      { from: "you", text: "So, why should I hire you?" },
      { from: "dimpy", text: "I know people. 300+ hires onboarded and 50+ engagement programmes run." },
      { from: "dimpy", text: "I know numbers. 30% of operating costs saved across 3 offices." },
      { from: "dimpy", text: "And I build. Roomly, plus a snack venture that made ₹1.3L in 2 months." },
      { from: "dimpy", text: "Shall we talk?" }
    ]
  },

  contact: {
    topics: ["HRBP role", "HR Analytics role", "Roomly or House of Ether", "Just saying hi"]
  }
};
