export const site = {
  name: "GatekeeperIO",
  url: "https://gatekeeperio.com",
  email: "support@gatekeeperio.com",
  engineer: "Caleb Klobe",
  tagline: "AI does the heavy lifting. A real engineer signs off.",
  description:
    "AI-delivered IT services for small businesses, verified by a real engineer. Fixed-price Microsoft 365 security and AI rollout services. AI agents scan and draft. Caleb Klobe verifies every result.",
} as const;

export const mailto = `mailto:${site.email}`;

export const upwork = {
  audit:
    "https://www.upwork.com/services/product/development-it-a-read-only-microsoft-365-and-entra-id-security-audit-2130121305587290779",
  aiRollout:
    "https://www.upwork.com/services/product/development-it-a-safe-ai-rollout-for-copilot-or-claude-in-microsoft-365-2130122009590408798",
} as const;

export const steps = [
  {
    who: "You",
    title: "You request",
    body: "Pick a service and book it. Tell me which Microsoft 365 tenant it is for and who should be the contact.",
    human: false,
  },
  {
    who: "AI agents",
    title: "AI agents scan and draft",
    body: "Agents work through the checks, collect the evidence and write a first draft of the findings or the rollout plan.",
    human: false,
  },
  {
    who: "Engineer",
    title: "I verify everything",
    body: "I review every finding and every recommendation myself. Anything wrong or unclear gets fixed or removed before you see it.",
    human: true,
  },
  {
    who: "You",
    title: "You get a verified result",
    body: "You receive a findings report and prioritized fix plan, or an AI readiness review and pilot plan, checked by a human who stands behind it.",
    human: false,
  },
] as const;

export type Tier = {
  level: "Starter" | "Standard" | "Advanced";
  name: string;
  price: string;
  days: string;
  size: string;
  items: readonly string[];
  featured?: boolean;
};

export const audit = {
  url: upwork.audit,
  title: "Microsoft 365 and Entra ID security audit",
  desc: "A read-only review of your Microsoft 365 and Entra ID tenant, with a clear, prioritized fix plan.",
  tiers: [
    {
      level: "Starter",
      name: "Identity Snapshot",
      price: "$249",
      days: "4 days",
      size: "1 tenant, up to 25 users",
      items: [
        "MFA and authentication review",
        "Conditional Access review",
        "Findings report with evidence for each item",
        "Findings ranked by risk and effort to fix",
        "Prioritized fix plan",
      ],
    },
    {
      level: "Standard",
      name: "Full Security Audit",
      price: "$549",
      days: "7 days",
      size: "1 tenant, up to 100 users",
      featured: true,
      items: [
        "Everything in Starter",
        "Privileged access review (admin roles, Global Admins, PIM)",
        "Guest and external accounts review",
        "Mail flow review (transport rules, external forwarding, SPF/DKIM/DMARC)",
        "App permissions and admin consent review",
      ],
    },
    {
      level: "Advanced",
      name: "Full Audit + Exec Review",
      price: "$999",
      days: "10 days",
      size: "1 tenant, up to 250 users",
      items: [
        "Everything in Standard",
        "Archiving and journaling review",
        "45-minute findings walkthrough call, included",
      ],
    },
  ] as const satisfies readonly Tier[],
  addons: [
    "Implement agreed fixes: +$499 (adds 5 days)",
    "Additional 50 users: +$100 (adds 1 day)",
    "45-minute findings walkthrough call for Starter and Standard: +$75 (adds 1 day)",
  ],
} as const;

export const aiRollout = {
  url: upwork.aiRollout,
  title: "Safe AI rollout for Copilot or Claude in Microsoft 365",
  desc: "Roll out Copilot or Claude to a pilot group safely, with the right consent, meeting and data access controls in place first.",
  tiers: [
    {
      level: "Starter",
      name: "AI Readiness Review",
      price: "$649",
      days: "5 days",
      size: "1 tenant, pilot up to 25 users",
      items: [
        "Data access review: SharePoint, OneDrive and Teams sharing, organization-wide links, guest access and overshared content",
        "Teams meeting settings: transcription, recording and transcript access",
        "Review and planning only, nothing in your tenant changes",
      ],
    },
    {
      level: "Standard",
      name: "Pilot Rollout Plan",
      price: "$1,249",
      days: "8 days",
      size: "1 tenant, pilot up to 50 users",
      featured: true,
      items: [
        "Everything in Starter",
        "Scoped admin consent review for Copilot or the Claude Microsoft 365 connector",
        "Short pilot plan: pilot group, success criteria, timeline and checks before expanding",
        "Review and planning only, nothing in your tenant changes",
      ],
    },
    {
      level: "Advanced",
      name: "Pilot Setup + Governance",
      price: "$2,199",
      days: "12 days",
      size: "1 tenant, pilot up to 100 users",
      items: [
        "Everything in Standard",
        "AI acceptable use policy draft",
        "Pilot configuration applied only with your written approval",
      ],
    },
  ] as const satisfies readonly Tier[],
  addons: [
    "Apply scoped pilot configuration: +$499 (adds 4 days)",
    "Second AI tool review: +$300 (adds 3 days)",
    "Additional 50 pilot users: +$150 (adds 1 day)",
  ],
} as const;

export const comingSoon = [
  {
    title: "Intune device baseline",
    body: "Standard security settings for laptops and phones, applied consistently.",
  },
  {
    title: "Backup and recovery check",
    body: "Confirm your Microsoft 365 data can actually be restored when something goes wrong.",
  },
  {
    title: "Phishing-resistant MFA rollout",
    body: "Move your team to stronger sign-in methods, with a plan that does not lock anyone out.",
  },
  {
    title: "Email security setup",
    body: "SPF, DKIM and DMARC configured so your domain is harder to spoof.",
  },
] as const;

export const whyPoints = [
  {
    title: "A real engineer checks every output",
    body: "AI agents scan and draft. I read and verify each finding and recommendation before it reaches you.",
  },
  {
    title: "No hourly billing",
    body: "You see the price before you book. Work is billed as a fixed fee, not by the hour.",
  },
  {
    title: "No long contracts",
    body: "Every service is a single engagement. Come back when you need something else.",
  },
  {
    title: "Security first",
    body: "I ask for the least access I need, tell you what I touch and why, and keep your data out of places it does not belong.",
  },
] as const;

export const faq: readonly {
  q: string;
  a: string;
  emphasize?: string;
}[] = [
  {
    q: "What does the AI do, and what do you do?",
    a: "The AI agents handle the repetitive work: scanning settings, collecting evidence and drafting the first version of the report or plan. I do the judgment work. I check each result against your actual setup, remove anything that is wrong, and decide what matters for your business.",
    emphasize: "I do the judgment work.",
  },
  {
    q: "Do you need admin access, and how is it handled?",
    a: "No. All audit tiers are read-only. For the audit, you give me a read-only Global Reader or Security Reader account, added as a guest in your tenant or through delegated admin access, and you can remove it as soon as the audit is done. For the safe AI rollout, Starter and Standard use read-only Global Reader access, or for Claude, read-only admin visibility or screenshots of the connector and access settings. In Advanced, I only make changes you approve in writing.",
  },
  {
    q: "What will I receive?",
    a: "For audits, a findings report with evidence for each item, each finding ranked by risk and by effort to fix, and a prioritized fix plan with licensing notes where a control needs Entra ID P1/P2 or Purview. For the safe AI rollout, a review of data access, consent and Teams meeting settings, plus a short pilot plan. The AI acceptable use policy draft is included in Advanced.",
  },
  {
    q: "How long does it take?",
    a: "Most audits are delivered in 4 to 10 days, depending on the tier: Starter in 4 days, Standard in 7 days and Advanced in 10 days. The safe AI rollout takes 5 to 12 days: Starter in 5 days, Standard in 8 days and Advanced in 12 days. Delivery time starts once I receive your requirements, and some add-ons add days.",
  },
  {
    q: "What happens to my data?",
    a: "All audit tiers are read-only, so nothing in your tenant changes. You give me a read-only Global Reader or Security Reader account, added as a guest or through delegated admin access, and you can remove it as soon as the audit is done. This is a technical security review, not a compliance certification or penetration test.",
  },
  {
    q: "How do I book?",
    a: `Choose a tier above and click Book on Upwork. If you have a question first, email ${site.email} and I will reply personally.`,
  },
];

export const footerFine =
  "Microsoft 365, Entra ID and Copilot are trademarks of Microsoft. Claude is a trademark of Anthropic. GatekeeperIO is independent and not affiliated with either company.";
