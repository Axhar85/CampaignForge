"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, Languages, Monitor, Save, Send, Smartphone } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useCampaignStore } from "@/lib/campaign-store";
import type { LandingPageDraft } from "@/lib/types";
import { LandingPreview } from "./LandingPreview";

const schema = z.object({
  campaignName: z.string().min(3, "Campaign name is required"),
  title: z.string().min(8, "Title should be clear and campaign-ready"),
  subtitle: z.string().min(20, "Subtitle should explain the offer"),
  ctaLabel: z.string().min(3, "CTA label is required"),
  bannerUrl: z.string().url("Use a valid image URL"),
  theme: z.enum(["emerald", "coral", "midnight"]),
  language: z.enum(["en", "ar", "fr"]),
  price: z.string().min(2, "Price is required")
});

const fieldClass = "focus-ring w-full rounded-md border border-ink/15 bg-white px-3 py-2 text-sm text-ink";

export function Builder() {
  const { draft, updateDraft, saveDraft, publish, published } = useCampaignStore();
  const [previewMode, setPreviewMode] = useState<"mobile" | "desktop">("mobile");
  const {
    register,
    watch,
    formState: { errors, isValid }
  } = useForm<LandingPageDraft>({
    resolver: zodResolver(schema),
    defaultValues: draft,
    mode: "onChange"
  });

  const values = watch();

  return (
    <section className="grid gap-5 xl:grid-cols-[430px_1fr]" id="builder">
      <div className="rounded-lg border border-ink/10 bg-white p-4 shadow-sm">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-ink">Landing Page Builder</h2>
            <p className="text-sm text-ink/60">Create mobile-first campaign pages with validated reusable fields.</p>
          </div>
          <span className="rounded-md bg-mint p-2 text-moss">
            <Eye aria-hidden="true" size={20} />
          </span>
        </div>

        <form className="mt-5 space-y-4">
          <label className="block text-sm font-semibold text-ink">
            Campaign name
            <input className={`${fieldClass} mt-2`} {...register("campaignName")} />
            {errors.campaignName && <span className="mt-1 block text-xs text-coral">{errors.campaignName.message}</span>}
          </label>

          <label className="block text-sm font-semibold text-ink">
            Hero title
            <input className={`${fieldClass} mt-2`} {...register("title")} />
            {errors.title && <span className="mt-1 block text-xs text-coral">{errors.title.message}</span>}
          </label>

          <label className="block text-sm font-semibold text-ink">
            Subtitle
            <textarea className={`${fieldClass} mt-2 min-h-24 resize-y`} {...register("subtitle")} />
            {errors.subtitle && <span className="mt-1 block text-xs text-coral">{errors.subtitle.message}</span>}
          </label>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-sm font-semibold text-ink">
              CTA
              <input className={`${fieldClass} mt-2`} {...register("ctaLabel")} />
            </label>
            <label className="block text-sm font-semibold text-ink">
              Price
              <input className={`${fieldClass} mt-2`} {...register("price")} />
            </label>
          </div>

          <label className="block text-sm font-semibold text-ink">
            Banner image URL
            <input className={`${fieldClass} mt-2`} {...register("bannerUrl")} />
            {errors.bannerUrl && <span className="mt-1 block text-xs text-coral">{errors.bannerUrl.message}</span>}
          </label>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-sm font-semibold text-ink">
              Theme
              <select className={`${fieldClass} mt-2`} {...register("theme")}>
                <option value="emerald">Emerald</option>
                <option value="coral">Coral</option>
                <option value="midnight">Midnight</option>
              </select>
            </label>
            <label className="block text-sm font-semibold text-ink">
              Language
              <span className="mt-2 flex items-center gap-2">
                <Languages aria-hidden="true" size={18} />
                <select className={fieldClass} {...register("language")}>
                  <option value="en">English</option>
                  <option value="ar">Arabic</option>
                  <option value="fr">French</option>
                </select>
              </span>
            </label>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            <button
              className="focus-ring inline-flex items-center gap-2 rounded-md bg-white px-4 py-2 text-sm font-bold text-ink ring-1 ring-ink/15"
              onClick={() => {
                updateDraft(values);
                saveDraft();
              }}
              type="button"
            >
              <Save aria-hidden="true" size={16} />
              Save draft
            </button>
            <button
              className="focus-ring inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2 text-sm font-bold text-white disabled:cursor-not-allowed disabled:bg-ink/35"
              disabled={!isValid}
              onClick={() => {
                updateDraft(values);
                publish();
              }}
              type="button"
            >
              <Send aria-hidden="true" size={16} />
              Publish
            </button>
          </div>
          {published && <p className="rounded-md bg-mint px-3 py-2 text-sm font-semibold text-moss">Campaign published to mock API.</p>}
        </form>
      </div>

      <div className="rounded-lg border border-ink/10 bg-white/70 p-4 shadow-sm">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold text-ink">Live Preview</h2>
            <p className="text-sm text-ink/60">{values.campaignName}</p>
          </div>
          <div className="inline-grid w-fit grid-cols-2 rounded-md border border-ink/10 bg-white p-1">
            <button
              className={`focus-ring inline-flex items-center gap-2 rounded px-3 py-2 text-sm font-semibold ${previewMode === "mobile" ? "bg-ink text-white" : "text-ink/70"}`}
              onClick={() => setPreviewMode("mobile")}
              type="button"
            >
              <Smartphone aria-hidden="true" size={16} />
              Mobile
            </button>
            <button
              className={`focus-ring inline-flex items-center gap-2 rounded px-3 py-2 text-sm font-semibold ${previewMode === "desktop" ? "bg-ink text-white" : "text-ink/70"}`}
              onClick={() => setPreviewMode("desktop")}
              type="button"
            >
              <Monitor aria-hidden="true" size={16} />
              Desktop
            </button>
          </div>
        </div>
        <LandingPreview draft={values} mode={previewMode} />
      </div>
    </section>
  );
}
