"use client";

import { Activity, Globe2, MonitorSmartphone, TrendingUp, Users } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { PageHeader } from "@/components/shared/ui-bits";
import { StatCard } from "@/components/shared/stat-card";
import { AreaTrend, BarSeries, ChartCard, ChartLegend, DonutChart, LineTrend } from "@/components/shared/charts";
import {
  platformCategoryMix, platformDeviceMix, platformGeography, platformRetention,
  platformRevenueSeries, platformUserGrowth, systemHealth,
} from "@/data/analytics";
import { formatCurrency, formatNumber } from "@/lib/utils";

export default function AdminAnalyticsPage() {
  const latest = platformUserGrowth[platformUserGrowth.length - 1];
  const maxGeo = Math.max(...platformGeography.map((g) => g.students));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Platform analytics"
        description="Growth, retention, geography and device mix across the whole platform."
        eyebrow="Insights"
      >
        <Badge variant="muted">Trailing 12 months</Badge>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Registered learners" value={formatNumber(latest.students)} icon={Users} tone="primary" delta={6} sparkline={platformUserGrowth.map((m) => m.students)} />
        <StatCard label="Monthly active rate" value="47%" icon={Activity} tone="success" delta={4} sparkline={[38, 40, 41, 43, 44, 46, 47]} />
        <StatCard label="Course completion" value="68%" icon={TrendingUp} tone="info" delta={9} sparkline={[52, 55, 58, 61, 64, 66, 68]} />
        <StatCard label="Countries served" value="94" icon={Globe2} tone="warning" delta={2} />
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <ChartCard title="Learner growth" description="Cumulative registrations by month">
          <AreaTrend
            data={platformUserGrowth}
            series={[{ key: "students", label: "Learners", color: "var(--chart-1)" }]}
            yWidth={50}
            yFormatter={(v) => `${v / 1000}k`}
          />
        </ChartCard>

        <ChartCard title="Cohort retention" description="Week-by-week retention for two acquisition cohorts">
          <LineTrend
            data={platformRetention}
            series={[
              { key: "cohortA", label: "Organic cohort", color: "var(--chart-5)" },
              { key: "cohortB", label: "Paid cohort", color: "var(--chart-3)" },
            ]}
            formatter={(v) => `${v}%`}
            domain={[0, 100]}
          />
        </ChartCard>

        <ChartCard title="Revenue vs refunds" description="Monthly gross revenue against refunded value">
          <BarSeries
            data={platformRevenueSeries}
            series={[
              { key: "net", label: "Net", color: "var(--chart-1)" },
              { key: "refunds", label: "Refunds", color: "var(--chart-4)" },
            ]}
            stacked
            yFormatter={(v) => `${v / 1000}k`}
            formatter={(v) => formatCurrency(v)}
          />
        </ChartCard>

        <ChartCard title="Category mix" description="Share of enrolments by subject">
          <DonutChart data={platformCategoryMix} centerValue="34%" centerLabel="web dev" height={210} />
          <div className="px-3 pt-2"><ChartLegend data={platformCategoryMix} /></div>
        </ChartCard>
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.5fr_1fr]">
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-[15px] font-semibold tracking-tight">Top markets</h3>
              <p className="mt-0.5 text-[12.5px] text-muted-foreground">Learners and revenue by country</p>
            </div>
            <Globe2 className="size-4 text-muted-foreground" />
          </div>
          <div className="mt-4 space-y-3.5">
            {platformGeography.map((g) => (
              <div key={g.label}>
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="font-medium">{g.label}</span>
                  <span className="text-muted-foreground">
                    {formatNumber(g.students, true)} learners · {formatCurrency(g.revenue, { compact: true })}
                  </span>
                </div>
                <Progress value={(g.students / maxGeo) * 100} tone="gradient" className="mt-1.5 h-1.5" />
              </div>
            ))}
          </div>
        </Card>

        <div className="space-y-5">
          <ChartCard title="Device mix" description="How learners access the platform">
            <DonutChart data={platformDeviceMix} centerValue="58%" centerLabel="desktop" height={190} />
            <div className="px-3 pt-2"><ChartLegend data={platformDeviceMix} /></div>
          </ChartCard>

          <Card className="p-5">
            <div className="flex items-center gap-2">
              <MonitorSmartphone className="size-4 text-muted-foreground" />
              <h3 className="text-[15px] font-semibold tracking-tight">System health</h3>
            </div>
            <div className="mt-3 space-y-2.5">
              {systemHealth.map((h) => (
                <div key={h.label} className="flex items-center justify-between rounded-lg bg-muted/40 px-3 py-2.5">
                  <span className="text-[12.5px] text-muted-foreground">{h.label}</span>
                  <span className="text-[13px] font-semibold tabular-nums">{h.value}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
