import type { CrmProvider, LeadSignal } from "@/types";

export const crmHeaders = [
  "Account Name",
  "Website_URL",
  "Opportunity Stage",
  "Closed Lost Reason",
  "Primary CRM Owner",
  "ARR Band",
  "Buying Committee Contact"
];

export const providerMeta: Record<
  CrmProvider,
  {
    tagline: string;
    syncedAccounts: string;
    closeRateLift: string;
    securityNote: string;
  }
> = {
  Salesforce: {
    tagline: "Deep historical opportunity context with admin turnover tracking.",
    syncedAccounts: "1,240 closed-lost accounts",
    closeRateLift: "+18% reactivation lift",
    securityNote: "OAuth scope limited to accounts, stages, and owner metadata."
  },
  HubSpot: {
    tagline: "Faster field mapping for lean RevOps teams and startup GTM motions.",
    syncedAccounts: "860 closed-lost accounts",
    closeRateLift: "+12% faster signal validation",
    securityNote: "Read-only sync with contact, company, and pipeline metadata."
  }
};

export const seededLeads: LeadSignal[] = [
  {
    id: "acme",
    companyName: "Acme Corp",
    domain: "acme.com",
    linkedInUrl: "https://www.linkedin.com/company/acme",
    websiteUrl: "https://acme.com",
    score: 95,
    confidenceLabel: "High",
    incumbent: "Salesforce",
    capturedAtLabel: "2h ago",
    lastUpdatedLabel: "Updated 4 minutes ago",
    industry: "Fintech",
    employeeBand: "201-500 employees",
    headquarters: "New York, US",
    accountOwner: "Priya Raman",
    accountValue: "$84k potential ACV",
    matchedPlaybook: "Closed-lost Salesforce displacement",
    recommendedAction: "Send migration rescue email and route to AE within 30 minutes.",
    contactName: "Daniel Cho",
    contactTitle: "Director of Revenue Systems",
    contactSignal: "Previous admin exited and replacement req opened within 48 hours.",
    priority: "P1",
    evidence: [
      {
        id: "e1",
        date: "Oct 12",
        source: "LinkedIn",
        signalType: "Talent turnover",
        strength: "Confirmed",
        detail: "Senior Salesforce Admin updated profile to Open to Work after 4.1 years in role."
      },
      {
        id: "e2",
        date: "Oct 13",
        source: "Company jobs",
        signalType: "Hiring intent",
        strength: "Confirmed",
        detail: "Acme posted a HubSpot Administrator opening with Marketo migration language."
      },
      {
        id: "e3",
        date: "Oct 14",
        source: "CRM history",
        signalType: "Commercial fit",
        strength: "Correlated",
        detail: "Previous deal marked closed-lost for implementation timing, not competitive loss."
      }
    ],
    rationale: {
      summary:
        "The departure-to-hiring sequence is tight, the old loss reason is recoverable, and the target account already evaluated SwitchSignal seriously enough to be worth immediate outreach.",
      highlights: [
        "Admin turnover and replacement req landed inside a 48-hour window.",
        "Closed-lost reason signals timing friction rather than product rejection.",
        "ACV and team size justify fast manual review."
      ]
    },
    emailDraft: {
      subject: "Acme's CRM transition window looks open",
      body: "Hi Daniel,\n\nI noticed Acme is hiring for a HubSpot administrator right after a long-tenured Salesforce admin exited. Teams usually hit reporting and routing risk right in this handoff window.\n\nSwitchSignal helps RevOps leaders stabilize migrations without pausing outbound execution. If the timing is right, I can share how similar fintech teams used us to protect handoff quality while the new stack came online.\n\nWould a 15-minute review on Thursday be useful?\n\nBest,\nAarav\nSwitchSignal"
    },
    status: "new",
    crmPushed: false,
    slackDelivered: true
  },
  {
    id: "northstar",
    companyName: "Northstar AI",
    domain: "northstar.ai",
    linkedInUrl: "https://www.linkedin.com/company/northstar-ai",
    websiteUrl: "https://northstar.ai",
    score: 88,
    confidenceLabel: "Medium",
    incumbent: "Salesforce",
    capturedAtLabel: "5h ago",
    lastUpdatedLabel: "Updated 12 minutes ago",
    industry: "AI infrastructure",
    employeeBand: "51-200 employees",
    headquarters: "Austin, US",
    accountOwner: "Maya Chen",
    accountValue: "$51k potential ACV",
    matchedPlaybook: "CRM admin turnover + hiring spike",
    recommendedAction: "Warm intro via SDR, then hold for hiring confirmation.",
    contactName: "Emily Park",
    contactTitle: "RevOps Manager",
    contactSignal: "Migration keywords present, but buying authority remains unclear.",
    priority: "P2",
    evidence: [
      {
        id: "e4",
        date: "Oct 10",
        source: "LinkedIn",
        signalType: "Talent turnover",
        strength: "Confirmed",
        detail: "CRM Ops Manager departed and indicated interest in new RevOps roles."
      },
      {
        id: "e5",
        date: "Oct 11",
        source: "Company jobs",
        signalType: "Hiring intent",
        strength: "Confirmed",
        detail: "Open role mentions Marketo, routing cleanup, and workflow rebuild."
      },
      {
        id: "e6",
        date: "Oct 12",
        source: "Funding monitor",
        signalType: "Commercial fit",
        strength: "Emerging",
        detail: "Recent Series B hiring plan suggests budget, but timeline remains moderate."
      }
    ],
    rationale: {
      summary:
        "Northstar has real movement, but this one looks like a nurture-to-meeting play rather than a same-day conversion shot.",
      highlights: [
        "Operational pain is visible, but executive urgency is not yet explicit.",
        "Good fit for SDR personalization before AE involvement.",
        "Keep in active queue if another hiring or ownership signal lands."
      ]
    },
    emailDraft: {
      subject: "Seeing signals that Northstar's RevOps stack is shifting",
      body: "Hi Emily,\n\nA few public signals suggest Northstar may be reworking parts of the CRM and routing stack. When teams hit that moment, reporting quality and outbound orchestration are usually the first things to feel strain.\n\nSwitchSignal helps revenue teams protect operating rhythm during stack change. If helpful, I can share a short walkthrough tailored to high-growth infrastructure teams.\n\nWorth a look next week?\n\nBest,\nAarav\nSwitchSignal"
    },
    status: "new",
    crmPushed: false,
    slackDelivered: false
  }
];

export const queuedLeads: LeadSignal[] = [
  {
    id: "latticeworks",
    companyName: "LatticeWorks",
    domain: "latticeworks.io",
    linkedInUrl: "https://www.linkedin.com/company/latticeworks",
    websiteUrl: "https://latticeworks.io",
    score: 93,
    confidenceLabel: "High",
    incumbent: "Salesforce",
    capturedAtLabel: "Just now",
    lastUpdatedLabel: "Fresh signal injected",
    industry: "Developer tooling",
    employeeBand: "201-500 employees",
    headquarters: "Seattle, US",
    accountOwner: "Jonah Price",
    accountValue: "$73k potential ACV",
    matchedPlaybook: "Competitor replacement radar",
    recommendedAction: "Move to AE immediately and send Slack alert to team channel.",
    contactName: "Nina Patel",
    contactTitle: "Head of Revenue Operations",
    contactSignal: "Executive-level owner involvement raises urgency and fit.",
    priority: "P1",
    evidence: [
      {
        id: "e7",
        date: "Today",
        source: "LinkedIn",
        signalType: "Leadership turnover",
        strength: "Confirmed",
        detail: "Director of GTM Systems left within the last 24 hours."
      },
      {
        id: "e8",
        date: "Today",
        source: "Company jobs",
        signalType: "Hiring intent",
        strength: "Confirmed",
        detail: "Role opened for HubSpot migration lead with attribution cleanup requirements."
      },
      {
        id: "e9",
        date: "Today",
        source: "Website traffic monitor",
        signalType: "Buyer intent",
        strength: "Correlated",
        detail: "Multiple visits from the RevOps team hit pricing and security pages this morning."
      }
    ],
    rationale: {
      summary:
        "This is the closest thing to a live-fire handoff: leadership turnover, migration role creation, and product research all arrived inside the same day.",
      highlights: [
        "Executive ownership suggests budget and urgency.",
        "Pricing-page activity raises commercial confidence.",
        "Best candidate for demo-mode injection and SDR follow-up."
      ]
    },
    emailDraft: {
      subject: "LatticeWorks may be entering an active CRM switch window",
      body: "Hi Nina,\n\nIt looks like LatticeWorks is entering an unusually tight systems transition window: leadership change, a new HubSpot migration role, and active research on vendors all surfaced at once.\n\nSwitchSignal is designed for exactly this moment. We help RevOps teams keep routing, reporting, and handoffs stable while the stack changes underneath them.\n\nIf it helps, I can share a focused migration-readiness walkthrough for your team.\n\nBest,\nAarav\nSwitchSignal"
    },
    status: "new",
    crmPushed: false,
    slackDelivered: false
  }
];
