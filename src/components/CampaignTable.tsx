import { CheckCircle2, CirclePause, FilePenLine } from "lucide-react";
import { campaigns } from "@/lib/mock-data";
import type { CampaignStatus } from "@/lib/types";

const statusStyles: Record<CampaignStatus, string> = {
  draft: "bg-sky text-ink",
  published: "bg-mint text-moss",
  paused: "bg-amber/30 text-ink"
};

const statusIcons = {
  draft: FilePenLine,
  published: CheckCircle2,
  paused: CirclePause
};

export function CampaignTable() {
  return (
    <section className="rounded-lg border border-ink/10 bg-white shadow-sm">
      <div className="flex flex-col gap-2 border-b border-ink/10 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-ink">Campaigns</h2>
          <p className="text-sm text-ink/60">Reusable landing pages for telecom offers and subscription flows.</p>
        </div>
        <button className="focus-ring inline-flex w-fit items-center rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white">
          New campaign
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
          <thead className="bg-paper text-ink/60">
            <tr>
              <th className="px-4 py-3 font-semibold">Name</th>
              <th className="px-4 py-3 font-semibold">Operator</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold">Visits</th>
              <th className="px-4 py-3 font-semibold">Conversion</th>
              <th className="px-4 py-3 font-semibold">Performance</th>
            </tr>
          </thead>
          <tbody>
            {campaigns.map((campaign) => {
              const Icon = statusIcons[campaign.status];

              return (
                <tr key={campaign.id} className="border-t border-ink/10">
                  <td className="px-4 py-4">
                    <p className="font-semibold text-ink">{campaign.name}</p>
                    <p className="text-xs text-ink/50">Updated {campaign.updatedAt}</p>
                  </td>
                  <td className="px-4 py-4 text-ink/70">
                    {campaign.operator} / {campaign.country}
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold capitalize ${statusStyles[campaign.status]}`}
                    >
                      <Icon aria-hidden="true" size={14} />
                      {campaign.status}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-ink/70">{campaign.visits.toLocaleString()}</td>
                  <td className="px-4 py-4 text-ink/70">{campaign.conversionRate}%</td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-24 rounded-full bg-ink/10">
                        <div
                          className="h-2 rounded-full bg-coral"
                          style={{ width: `${campaign.performanceScore}%` }}
                        />
                      </div>
                      <span className="text-ink/70">{campaign.performanceScore}</span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
