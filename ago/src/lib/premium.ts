/**
 * Premium boundary for the future App Store purchase integration.
 * The current implementation is intentionally visual only: swap the stub
 * methods for StoreKit/RevenueCat calls without changing the paywall UI.
 */
export type PremiumPlan = "monthly" | "yearly";
export type PremiumFeature = "profiles" | "unlimitedItems" | "widget" | "appIcons";
export type PremiumStatus = "active" | "inactive";
export type PremiumResult = "active" | "cancelled" | "unavailable";

export const PREMIUM_FEATURES: PremiumFeature[] = ["profiles", "unlimitedItems", "widget", "appIcons"];

export interface PremiumProvider {
  getStatus(): Promise<PremiumStatus>;
  purchase(plan: PremiumPlan): Promise<PremiumResult>;
  restore(): Promise<PremiumResult>;
}

/** Replace this provider when in-app purchases are configured. */
export const premiumProvider: PremiumProvider = {
  async getStatus() {
    return "inactive";
  },
  async purchase(_plan) {
    return "unavailable";
  },
  async restore() {
    return "unavailable";
  },
};
