import { crmHeaders, queuedLeads, seededLeads } from "@/lib/mock/data";
import { fuzzySelectHeader } from "@/lib/helpers";
import type {
  AppState,
  CrmProvider,
  InboxAction,
  LeadSignal,
  PlaybookConfig,
  ToastItem
} from "@/types";

export type Action =
  | { type: "LOGIN"; payload: { email: string } }
  | { type: "LOGOUT" }
  | { type: "SET_CRM_PROVIDER"; payload: { provider: CrmProvider } }
  | { type: "SET_MAPPING"; payload: { key: "targetCompanyDomain" | "lostDealStage"; value: string } }
  | { type: "START_INGESTION" }
  | { type: "COMPLETE_INGESTION" }
  | {
      type: "UPDATE_PLAYBOOK";
      payload: {
        key: keyof PlaybookConfig;
        value: PlaybookConfig[keyof PlaybookConfig];
      };
    }
  | { type: "ACTIVATE_PLAYBOOK" }
  | { type: "SET_INBOX_LOADING"; payload: { value: boolean } }
  | { type: "SELECT_LEAD"; payload: { id: string } }
  | { type: "UPDATE_LEAD_STATUS"; payload: { id: string; action: InboxAction } }
  | { type: "UPDATE_EMAIL_SUBJECT"; payload: { id: string; subject: string } }
  | { type: "UPDATE_EMAIL_BODY"; payload: { id: string; body: string } }
  | { type: "PUSH_LEAD_TO_CRM"; payload: { id: string } }
  | { type: "SEND_LEAD_TO_SLACK"; payload: { id: string } }
  | { type: "INJECT_SIGNAL" }
  | { type: "COPY_EMAIL"; payload: { id: string } }
  | { type: "CLEAR_COPY" }
  | { type: "PUSH_TOAST"; payload: ToastItem }
  | { type: "POP_TOAST"; payload: { id: string } };

export const initialState: AppState = {
  auth: {
    isLoggedIn: false,
    email: null
  },
  onboarding: {
    crmProvider: null,
    mapping: {
      targetCompanyDomain: fuzzySelectHeader(crmHeaders, "domain"),
      lostDealStage: fuzzySelectHeader(crmHeaders, "stage")
    },
    ingesting: false,
    ingestionComplete: false,
    ingestedAccounts: 1240
  },
  playbook: {
    incumbentTools: "Salesforce",
    turnoverTitles: ["CRM Administrator"],
    hiringKeywords: ["HubSpot Specialist"],
    eventWindowDays: 30,
    confidenceThreshold: 90,
    isActive: false
  },
  inbox: {
    loading: false,
    selectedLeadId: seededLeads[0]?.id ?? null,
    leads: seededLeads,
    copiedLeadId: null,
    injectedLeadCount: 0
  },
  ui: {
    toasts: []
  }
};

export function appReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "LOGIN":
      return {
        ...state,
        auth: { isLoggedIn: true, email: action.payload.email }
      };
    case "LOGOUT":
      return {
        ...initialState
      };
    case "SET_CRM_PROVIDER":
      return {
        ...state,
        onboarding: { ...state.onboarding, crmProvider: action.payload.provider }
      };
    case "SET_MAPPING":
      return {
        ...state,
        onboarding: {
          ...state.onboarding,
          mapping: {
            ...state.onboarding.mapping,
            [action.payload.key]: action.payload.value
          }
        }
      };
    case "START_INGESTION":
      return {
        ...state,
        onboarding: { ...state.onboarding, ingesting: true, ingestionComplete: false }
      };
    case "COMPLETE_INGESTION":
      return {
        ...state,
        onboarding: { ...state.onboarding, ingesting: false, ingestionComplete: true }
      };
    case "UPDATE_PLAYBOOK":
      return {
        ...state,
        playbook: {
          ...state.playbook,
          [action.payload.key]: action.payload.value
        }
      };
    case "ACTIVATE_PLAYBOOK":
      return {
        ...state,
        playbook: {
          ...state.playbook,
          isActive: true
        }
      };
    case "SET_INBOX_LOADING":
      return {
        ...state,
        inbox: { ...state.inbox, loading: action.payload.value }
      };
    case "SELECT_LEAD":
      return {
        ...state,
        inbox: { ...state.inbox, selectedLeadId: action.payload.id }
      };
    case "UPDATE_LEAD_STATUS":
      return {
        ...state,
        inbox: {
          ...state.inbox,
          leads: state.inbox.leads.map((lead) =>
            lead.id === action.payload.id ? { ...lead, status: action.payload.action === "approve" ? "approved" : "rejected" } : lead
          )
        }
      };
    case "UPDATE_EMAIL_SUBJECT":
      return {
        ...state,
        inbox: {
          ...state.inbox,
          leads: state.inbox.leads.map((lead: LeadSignal) =>
            lead.id === action.payload.id
              ? { ...lead, emailDraft: { ...lead.emailDraft, subject: action.payload.subject } }
              : lead
          )
        }
      };
    case "UPDATE_EMAIL_BODY":
      return {
        ...state,
        inbox: {
          ...state.inbox,
          leads: state.inbox.leads.map((lead: LeadSignal) =>
            lead.id === action.payload.id
              ? { ...lead, emailDraft: { ...lead.emailDraft, body: action.payload.body } }
              : lead
          )
        }
      };
    case "PUSH_LEAD_TO_CRM":
      return {
        ...state,
        inbox: {
          ...state.inbox,
          leads: state.inbox.leads.map((lead: LeadSignal) =>
            lead.id === action.payload.id ? { ...lead, crmPushed: true, status: "approved" } : lead
          )
        }
      };
    case "SEND_LEAD_TO_SLACK":
      return {
        ...state,
        inbox: {
          ...state.inbox,
          leads: state.inbox.leads.map((lead: LeadSignal) =>
            lead.id === action.payload.id ? { ...lead, slackDelivered: true } : lead
          )
        }
      };
    case "INJECT_SIGNAL": {
      const nextLead = queuedLeads[state.inbox.injectedLeadCount % queuedLeads.length];
      const deduped = state.inbox.leads.filter((lead) => lead.id !== nextLead.id);
      return {
        ...state,
        inbox: {
          ...state.inbox,
          leads: [nextLead, ...deduped],
          selectedLeadId: nextLead.id,
          injectedLeadCount: state.inbox.injectedLeadCount + 1
        }
      };
    }
    case "COPY_EMAIL":
      return {
        ...state,
        inbox: {
          ...state.inbox,
          copiedLeadId: action.payload.id
        }
      };
    case "CLEAR_COPY":
      return {
        ...state,
        inbox: {
          ...state.inbox,
          copiedLeadId: null
        }
      };
    case "PUSH_TOAST":
      return {
        ...state,
        ui: {
          ...state.ui,
          toasts: [...state.ui.toasts, action.payload]
        }
      };
    case "POP_TOAST":
      return {
        ...state,
        ui: {
          ...state.ui,
          toasts: state.ui.toasts.filter((toast) => toast.id !== action.payload.id)
        }
      };
    default:
      return state;
  }
}
