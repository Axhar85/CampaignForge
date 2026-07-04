import { Activity, BarChart3, Gauge, Users } from "lucide-react";
import { AnalyticsPanel } from "@/components/AnalyticsPanel";
import { Builder } from "@/components/Builder";
import { CampaignTable } from "@/components/CampaignTable";
import { MetricCard } from "@/components/MetricCard";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-5 sm:px-6 lg:px-8">
      <header className="flex flex-col gap-4 border-b border-ink/10 pb-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-normal text-coral">Telecom campaign workspace</p>
          <h1 className="mt-2 text-4xl font-black leading-tight text-ink sm:text-5xl">CampaignForge</h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-ink/68">
            Build, preview, publish, and monitor mobile-first landing pages with a realistic subscription flow.
          </p>
        </div>
        <nav className="flex flex-wrap gap-2 text-sm font-semibold">
          <a className="focus-ring rounded-md bg-white px-3 py-2 text-ink ring-1 ring-ink/10" href="#builder">
            Builder
          </a>
          <a className="focus-ring rounded-md bg-white px-3 py-2 text-ink ring-1 ring-ink/10" href="#analytics">
            Analytics
          </a>
        </nav>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Campaign metrics">
        <MetricCard label="Total visits" value="286K" helper="+18.4% over previous period" icon={Activity} />
        <MetricCard label="Conversion rate" value="7.6%" helper="Across published campaigns" icon={BarChart3} />
        <MetricCard label="Subscriptions" value="20.8K" helper="Successful operator callbacks" icon={Users} />
        <MetricCard label="Lighthouse score" value="94" helper="Mobile performance average" icon={Gauge} />
      </section>

      <CampaignTable />
      <Builder />

      <section id="analytics" className="space-y-4">
        <div>
          <h2 className="text-xl font-black text-ink">Analytics Dashboard</h2>
          <p className="text-sm text-ink/60">Mock campaign intelligence for business and performance review.</p>
        </div>
        <AnalyticsPanel />
      </section>
    </main>
  );
}
