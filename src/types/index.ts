export type CrmProvider = "Salesforce" | "HubSpot";

export interface AuthState {
  isLoggedIn: boolean;
  email: string | null;
}

export interface MappingConfig {
  targetCompanyDomain: string;
  lostDealStage: string;
}

export interface PlaybookConfig {
  incumbentTools: string;
  turnoverTitles: string[];
  hiringKeywords: string[];
  eventWindowDays: number;
  confidenceThreshold: number;
  isActive: boolean;
}

export interface EvidenceEvent {
  id: string;
  date: string;
  source: string;
  signalType: string;
  strength: "Confirmed" | "Correlated" | "Emerging";
  detail: string;
}

export interface AgentRationale {
  summary: string;
  highlights: string[];
}

export interface EmailDraft {
  subject: string;
  body: string;
}

export type LeadStatus = "new" | "approved" | "rejected";
export type ConfidenceLabel = "High" | "Medium" | "Emerging";
export type LeadPriority = "P1" | "P2" | "P3";

export interface LeadSignal {
  id: string;
  companyName: string;
  domain: string;
  linkedInUrl: string;
  websiteUrl: string;
  score: number;
  confidenceLabel: ConfidenceLabel;
  incumbent: string;
  capturedAtLabel: string;
  lastUpdatedLabel: string;
  industry: string;
  employeeBand: string;
  headquarters: string;
  accountOwner: string;
  accountValue: string;
  matchedPlaybook: string;
  recommendedAction: string;
  contactName: string;
  contactTitle: string;
  contactSignal: string;
  priority: LeadPriority;
  evidence: EvidenceEvent[];
  rationale: AgentRationale;
  emailDraft: EmailDraft;
  status: LeadStatus;
  crmPushed: boolean;
  slackDelivered: boolean;
}

export type InboxAction = "approve" | "reject";

export interface ThemeDepthToken {
  surface: "glass-soft" | "glass-strong";
  control: "skeuo-soft" | "skeuo-strong";
}

export interface ToastItem {
  id: string;
  title: string;
  tone: "success" | "info" | "alert";
}

export interface AppState {
  auth: AuthState;
  onboarding: {
    crmProvider: CrmProvider | null;
    mapping: MappingConfig;
    ingesting: boolean;
    ingestionComplete: boolean;
    ingestedAccounts: number;
  };
  playbook: PlaybookConfig;
  inbox: {
    loading: boolean;
    selectedLeadId: string | null;
    leads: LeadSignal[];
    copiedLeadId: string | null;
    injectedLeadCount: number;
  };
  ui: {
    toasts: ToastItem[];
  };
}
