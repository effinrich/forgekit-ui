import type { ReactNode } from "react";
import { AiAgentRunInspector } from "./ai-agent-run-inspector/ai-agent-run-inspector";
import { AiChatWorkspace } from "./ai-chat-workspace/ai-chat-workspace";
import { AuthSignIn } from "./auth-sign-in/auth-sign-in";
import { DashboardShell } from "./dashboard-shell/dashboard-shell";
import { DataTableInspector } from "./data-table-inspector/data-table-inspector";
import { MasterDetailWorkspace } from "./master-detail-workspace/master-detail-workspace";
import { OnboardingWizard } from "./onboarding-wizard/onboarding-wizard";
import { PricingSection } from "./pricing-section/pricing-section";
import { SettingsPageSection } from "./settings-page-section/settings-page-section";
import { TwoFactorVerify } from "./two-factor-verify/two-factor-verify";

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
};

export function renderBlockPreview(blockId: string): ReactNode {
  switch (blockId) {
    case "dashboard-shell":
      return <DashboardShell />;
    case "master-detail-workspace":
      return <MasterDetailWorkspace />;
    case "auth-sign-in":
      return <AuthSignIn />;
    case "two-factor-verify":
      return <TwoFactorVerify />;
    case "onboarding-wizard":
      return <OnboardingWizard />;
    case "settings-page-section":
      return <SettingsPageSection />;
    case "pricing-section":
      return <PricingSection />;
    case "data-table-inspector":
      return <DataTableInspector />;
    case "ai-chat-workspace":
      return <AiChatWorkspace />;
    case "ai-agent-run-inspector":
      return <AiAgentRunInspector />;
    default:
      return <DashboardShell />;
  }
}
