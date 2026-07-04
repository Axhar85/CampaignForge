export type CampaignStatus = "draft" | "published" | "paused";

export type ThemeName = "emerald" | "coral" | "midnight";

export type LanguageCode = "en" | "ar" | "fr";

export type Campaign = {
  id: string;
  name: string;
  operator: string;
  country: string;
  status: CampaignStatus;
  visits: number;
  conversionRate: number;
  subscriptions: number;
  failures: number;
  performanceScore: number;
  updatedAt: string;
};

export type LandingPageDraft = {
  campaignName: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  bannerUrl: string;
  theme: ThemeName;
  language: LanguageCode;
  price: string;
};

export type SubscriptionResult =
  | "success"
  | "already_subscribed"
  | "incorrect_pin"
  | "insufficient_funds"
  | "user_blocked"
  | "timeout";
