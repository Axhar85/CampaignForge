"use client";

import Image from "next/image";
import type { LandingPageDraft, ThemeName } from "@/lib/types";
import { SubscriptionFlow } from "./SubscriptionFlow";

const themeClasses: Record<ThemeName, string> = {
  emerald: "bg-moss text-white",
  coral: "bg-coral text-white",
  midnight: "bg-ink text-white"
};

export function LandingPreview({ draft, mode }: { draft: LandingPageDraft; mode: "mobile" | "desktop" }) {
  return (
    <article className={mode === "mobile" ? "phone-shell mx-auto w-full max-w-[340px] overflow-hidden bg-white" : "overflow-hidden rounded-lg border border-ink/10 bg-white shadow-sm"}>
      <div className={`relative ${mode === "mobile" ? "min-h-[610px]" : "grid min-h-[430px] grid-cols-[1fr_390px]"}`}>
        <div className="relative min-h-[250px]">
          <Image
            src={draft.bannerUrl}
            alt=""
            fill
            className="object-cover"
            sizes={mode === "mobile" ? "340px" : "55vw"}
            priority={mode === "desktop"}
          />
        </div>
        <div className={`flex flex-col justify-between p-6 ${themeClasses[draft.theme]}`}>
          <div>
            <span className="inline-flex rounded-md bg-white/18 px-3 py-1 text-xs font-bold uppercase tracking-normal">
              {draft.price}
            </span>
            <h3 className={`${mode === "mobile" ? "text-3xl" : "text-4xl"} mt-5 font-black leading-tight`}>
              {draft.title}
            </h3>
            <p className="mt-4 text-sm leading-6 text-white/82">{draft.subtitle}</p>
          </div>
          <div className="mt-6">
            <SubscriptionFlow ctaLabel={draft.ctaLabel} />
          </div>
        </div>
      </div>
    </article>
  );
}
