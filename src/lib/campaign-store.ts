"use client";

import { create } from "zustand";
import { defaultDraft } from "./mock-data";
import type { LandingPageDraft } from "./types";

type CampaignStore = {
  draft: LandingPageDraft;
  published: boolean;
  updateDraft: (patch: Partial<LandingPageDraft>) => void;
  saveDraft: () => void;
  publish: () => void;
};

export const useCampaignStore = create<CampaignStore>((set) => ({
  draft: defaultDraft,
  published: false,
  updateDraft: (patch) =>
    set((state) => ({
      draft: {
        ...state.draft,
        ...patch
      },
      published: false
    })),
  saveDraft: () => set({ published: false }),
  publish: () => set({ published: true })
}));
