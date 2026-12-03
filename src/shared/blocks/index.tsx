import type { ReactNode } from "react"
import {
  AiAgentRunInspector,
  type AgentStepStatus,
  type AgentTraceStep,
  type AiAgentRunInspectorProps,
} from "./ai-agent-run-inspector/ai-agent-run-inspector"
import {
  AiChatWorkspace,
  type AiChatWorkspaceProps,
  type AiModelOption,
  type ChatMessage,
  type CitationSource,
} from "./ai-chat-workspace/ai-chat-workspace"
import {
  AuthSignIn,
  type AuthSignInProps,
  type AuthSignInProvider,
  type AuthSignInSubmitPayload,
} from "./auth-sign-in/auth-sign-in"
import {
  DashboardShell,
  type DashboardAccountAction,
  type DashboardDeploymentRow,
  type DashboardMetric,
  type DashboardNavItem,
  type DashboardShellProps,
  type DashboardUser,
} from "./dashboard-shell/dashboard-shell"
import {
  DataTableInspector,
  type AuditRecord,
  type DataTableInspectorProps,
} from "./data-table-inspector/data-table-inspector"
import {
  MasterDetailWorkspace,
  type MasterDetailItem,
  type MasterDetailWorkspaceProps,
} from "./master-detail-workspace/master-detail-workspace"
import {
  OnboardingWizard,
  type OnboardingRegionOption,
  type OnboardingResult,
  type OnboardingWizardProps,
} from "./onboarding-wizard/onboarding-wizard"
import {
  PricingSection,
  type BillingPeriod,
  type PricingSectionProps,
  type PricingTier,
} from "./pricing-section/pricing-section"
import {
  SettingsPageSection,
  type SettingsPageSectionProps,
  type SettingsProfileValues,
} from "./settings-page-section/settings-page-section"
import { TwoFactorVerify, type TwoFactorVerifyProps } from "./two-factor-verify/two-factor-verify"

export {
  AiAgentRunInspector,
  AiChatWorkspace,
  AuthSignIn,
  DashboardShell,
  DataTableInspector,
  MasterDetailWorkspace,
  OnboardingWizard,
  PricingSection,
  SettingsPageSection,
  TwoFactorVerify,
  type AgentStepStatus,
  type AgentTraceStep,
  type AiAgentRunInspectorProps,
  type AiChatWorkspaceProps,
  type AiModelOption,
  type AuditRecord,
  type AuthSignInProps,
  type AuthSignInProvider,
  type AuthSignInSubmitPayload,
  type BillingPeriod,
  type ChatMessage,
  type CitationSource,
  type DashboardAccountAction,
  type DashboardDeploymentRow,
  type DashboardMetric,
  type DashboardNavItem,
  type DashboardShellProps,
  type DashboardUser,
  type DataTableInspectorProps,
  type MasterDetailItem,
  type MasterDetailWorkspaceProps,
  type OnboardingRegionOption,
  type OnboardingResult,
  type OnboardingWizardProps,
  type PricingSectionProps,
  type PricingTier,
  type SettingsPageSectionProps,
  type SettingsProfileValues,
  type TwoFactorVerifyProps,
}

export function renderBlockPreview(blockId: string): ReactNode {
  switch (blockId) {
    case "dashboard-shell":
      return <DashboardShell />
    case "master-detail-workspace":
      return <MasterDetailWorkspace />
    case "auth-sign-in":
      return <AuthSignIn />
    case "two-factor-verify":
      return <TwoFactorVerify />
    case "onboarding-wizard":
      return <OnboardingWizard />
    case "settings-page-section":
      return <SettingsPageSection />
    case "pricing-section":
      return <PricingSection />
    case "data-table-inspector":
      return <DataTableInspector />
    case "ai-chat-workspace":
      return <AiChatWorkspace />
    case "ai-agent-run-inspector":
      return <AiAgentRunInspector />
    default:
      return <DashboardShell />
  }
}
