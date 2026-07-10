// ─── Landing Page Constants ───────────────────────────────────────────────────
import threeThings1 from "../../assets/landing/threeThings1.png"
import threeThings2 from "../../assets/landing/threeThings2.png"
import threeThings3 from "../../assets/landing/threeThings3.png"
export const NAV_LINKS = [
  { label: 'Overview', href: '#overview' },
  { label: 'Trust', href: '#three-things' },
  { label: 'Process', href: '#process' },
  { label: 'Results', href: '#results' },
]

export const HERO = {
  title: "HOW TOP FINANCIAL ADVISORS ATTRACT HIGH-NET-WORTH CLIENTS IN TODAY'S MARKET",
  subtitle: "The Old Growth Model Is Breaking",
  referrals: [
    { text: "For years, most advisors grew through referrals." },
    { text: "A satisfied client introduced a friend." },
    { text: "A business owner referred a colleague." },
    { text: "A banker sent an opportunity." },
  ],
}

export const MODERN_INVESTOR_JOURNEY = {
  title: "The Modern Investor Journey",
  subtitle: "Before booking a meeting, investors now research extensively.",
  they: "They:",
  checklistItems: [
    "Search your name on Google",
    "Review your LinkedIn profile",
    "Visit your website",
    "Read your content",
    "Watch your videos",
    "Compare you against competitors",
    "Evaluate your credibility",
  ],
  bottomStatement: "Long before they contact you.",
  supportingText: "The first meeting often happens after dozens of digital touchpoints. If those touchpoints don't exist, investors move on.",
}

export const THREE_THINGS = {
  sectionId: "three-things",
  sectionTitle: "The Three Things Every Investor Looks For",
  tabs: [
    {
      id: "expertise",
      label: "1. Expertise",
      body: "Investors want confidence that you understand their financial goals, challenges, and opportunities.",
      highlight: "Generic advisors struggle.\nSpecialists stand out.",
      subheading: "Whether you focus on:",
      listLeft: ["Business owners", "Doctors", "NRIs"],
      listRight: ["Retirees", "Executives", "Entrepreneurs"],
      footer: "Clear specialization increases trust.",
      image: threeThings1
    },
    {
      id: "credibility",
      label: "2. Credibility",
      body: "Investors don't buy promises.",
      highlight: "They buy confidience.",
      subheading: "Your credibility comes from :",
      listLeft: ["Professional positionoing", "Educational content", "Industry insights"],
      listRight: ["Thought leadership", "Consistent visibility"],
      footer: "The more evidence investors see, the easier the decision becomes.",
      image: threeThings2
    },
    {
      id: "trust",
      label: "3. Trust",
      body: "Trust is the ultimate growth driver.",
      highlight: "Before investors move significant assets, they need certainty.",
      subheading: "Trust is built through:",
      listLeft: ["Consistency", "Expertise", "Transparency"],
      listRight: ["Professional presence", "Valuable education"],
      footer: "The advisors who build trust first usually win the client",
      image: threeThings3
    },
  ],
}

export const WHY_STRUGGLE = {
  sectionTitle: "Why Many Advisors Struggle To Grow",
  subtitle: "Most advisors face one or more of these challenges:",
  cards: [
    {
      number: "1",
      icon: "RefreshCw",
      iconBg: "#e6f0fa",
      title: "Inconsistent Referrals",
      description: "Growth depends on factors outside your control.",
    },
    {
      number: "2",
      icon: "Search",
      iconBg: "#fff8ee",
      title: "Low Online Visibility",
      description: "Potential clients never discover you.",
    },
    {
      number: "3",
      icon: "UserX",
      iconBg: "#ffffff",
      title: "Weak Positioning",
      description: "Investors see you as interchangeable.",
    },
    {
      number: "4",
      icon: "Volume2",
      iconBg: "#f3f3f9",
      title: "No Authority System",
      description: "Your expertise remains invisible.",
    },
    {
      number: "5",
      icon: "Filter",
      iconBg: "#e6f0fa",
      title: "Poor Follow-Up Processes",
      description: "Opportunities slip through the cracks.",
    },
    {
      number: "6",
      icon: "Crosshair",
      iconBg: "#fff8ee",
      title: "Limited Differentiation",
      description: "Prospects cannot clearly understand why they should choose you.",
    },
  ],
}

export const ADVISOR_FLYWHEEL = {
  title: 'The Advisor Growth Flywheel',
  body1: 'Successful advisors create a growth cycle.',
  body2: 'This is how sustainable advisory businesses are built.',
  steps: [
    { num: '01', title: 'Step 1 — Position Yourself Clearly', desc: 'Become known for solving a specific financial problem for a specific audience.' },
    { num: '02', title: 'Step 2 — Build Visibility', desc: 'Show up consistently where investors spend their attention.' },
    { num: '03', title: 'Step 3 — Establish Authority', desc: 'Educate, inform, and demonstrate expertise.' },
    { num: '04', title: 'Step 4 — Generate Conversations', desc: 'Create opportunities for qualified prospects to engage.' },
    { num: '05', title: 'Step 5 — Convert Trust Into Clients', desc: 'Use structured consultations and onboarding systems.' },
    { num: '06', title: 'Step 6 — Create Referrals', desc: 'Deliver exceptional client experiences that generate introductions.' },
    { num: '07', title: 'Step 7 — Repeat At Scale', desc: 'Every new client strengthens future growth.' },
  ],
}

export const WHAT_ADVISORS_DO = {
  title: 'What The Most Successful Advisors Do Differently',
  rows: [
    { left: 'They stop thinking like advisors.', right: 'They start thinking like category leaders.' },
    { left: "They don't compete on products.", right: 'They compete on trust.' },
    { left: "They don't chase leads.", right: 'They attract opportunities.' },
    { left: "They don't rely on luck.", right: 'They build systems.' },
  ],
}

export const IMAGINE_BUSINESS = {
  title: 'Imagine Your Business 12 Months From Now',
  body: "Imagine your business 12 months from now. You're recognized as a trusted advisor in your niche, attracting qualified prospects who already value your expertise. With a steady flow of opportunities and growing authority in the market, you've become the obvious choice for the clients you want to serve.",
}

export const READY_CTA = {
  title: 'Ready To Become The Advisor Investors Remember?',
  subtitle: 'Discover the exact growth opportunities hiding inside your business.',
  buttonLabel: 'Book an Advisor Growth Session',
  supportingText: 'Get a personalized roadmap showing how to increase visibility, authority, investor trust, and qualified meetings.',
  image: 'readyCta1',
}

// Footer
export const FOOTER = {
  navLinks: [
    { label: 'Overview', href: '#overview' },
    { label: 'Trust', href: '#three-things' },
    { label: 'Process', href: '#process' },
    { label: 'Results', href: '#results' },
  ],
  legalLinks: [{ label: 'Privacy Policy', href: '#' }],
  copyright: '© 2026 Advisor Growth. All rights reserved.',
}
