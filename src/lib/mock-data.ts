import type { Campaign, LandingPageDraft, SubscriptionResult } from "./types";

export const campaigns: Campaign[] = [
  {
    id: "cf-201",
    name: "Ramadan Stream Plus",
    operator: "Zain",
    country: "KSA",
    status: "published",
    visits: 128430,
    conversionRate: 8.7,
    subscriptions: 11175,
    failures: 2430,
    performanceScore: 96,
    updatedAt: "2026-06-29"
  },
  {
    id: "cf-187",
    name: "Football Highlights Daily",
    operator: "Orange",
    country: "EG",
    status: "published",
    visits: 87320,
    conversionRate: 6.9,
    subscriptions: 6025,
    failures: 1518,
    performanceScore: 92,
    updatedAt: "2026-06-24"
  },
  {
    id: "cf-166",
    name: "Kids Learning Bundle",
    operator: "Ooredoo",
    country: "QA",
    status: "draft",
    visits: 21400,
    conversionRate: 4.2,
    subscriptions: 899,
    failures: 422,
    performanceScore: 89,
    updatedAt: "2026-06-18"
  },
  {
    id: "cf-141",
    name: "Fitness Coach Trial",
    operator: "Vodafone",
    country: "UK",
    status: "paused",
    visits: 49310,
    conversionRate: 5.4,
    subscriptions: 2663,
    failures: 994,
    performanceScore: 84,
    updatedAt: "2026-06-02"
  }
];

export const defaultDraft: LandingPageDraft = {
  campaignName: "Football Highlights Daily",
  title: "Watch every goal in minutes",
  subtitle: "Daily match clips, live alerts, and exclusive football moments on your mobile.",
  ctaLabel: "Subscribe now",
  bannerUrl:
    "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&w=1200&q=80",
  theme: "emerald",
  language: "en",
  price: "AED 3/day"
};

export const subscriptionStatuses: Record<SubscriptionResult, string> = {
  success: "Subscription activated",
  already_subscribed: "User is already subscribed",
  incorrect_pin: "Incorrect PIN entered",
  insufficient_funds: "Insufficient prepaid balance",
  user_blocked: "User is blocked by operator",
  timeout: "Operator timeout, retry required"
};

export const deviceBreakdown = [
  { label: "Android", value: 62 },
  { label: "iOS", value: 28 },
  { label: "Desktop", value: 10 }
];

export const operatorBreakdown = [
  { label: "Zain KSA", value: 38 },
  { label: "Orange EG", value: 31 },
  { label: "Ooredoo QA", value: 18 },
  { label: "Vodafone UK", value: 13 }
];
