"use client";

import { DollarSign, Star, TrendingUp, Users } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { PageHeader } from "@/components/shared/ui-bits";
import { StatCard } from "@/components/shared/stat-card";
import { AreaTrend, BarSeries, ChartCard, ChartLegend, DonutChart, LineTrend } from "@/components/shared/charts";
import { courseById } from "@/data/courses";
import {
  instructorCoursePerformance, instructorEngagement, instructorRatingSpread,
  instructorRevenueSeries, instructorTrafficSources,
} from "@/data/analytics";
import { formatCurrency, formatNumber } from "@/lib/utils";

export default function InstructorAnalyticsPage() {
  const revenue = instructorRevenueSeries.reduce((s, m) => s + m.revenue, 0);
  const enrolments = instructorRevenueSeries.reduce((s, m) => s + m.enrollments, 0);
  const totalReviews = instructorRatingSpread.reduce((s, r) => s + r.value, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Analytics"
        description="Revenue, engagement and learner sentiment across your catalogue."
        eyebrow="Insights"
      >
        <Badge variant="muted">Trailing 12 months</Badge>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Revenue" value={formatCurrency(revenue, { compact: true })} icon={DollarSign} tone="success" delta={22} sparkline={instructorRevenueSeries.map((m) => m.revenue)} />
        <StatCard label="Enrolments" value={formatNumber(enrolments)} icon={Users} tone="primary" delta={14} sparkline={instructorRevenueSeries.map((m) => m.enrollments)} />
        <StatCard label="Avg. completion" value="64%" icon={TrendingUp} tone="info" delta={6} sparkline={[52, 55, 57, 59, 61, 63, 64]} />
        <StatCard label="Reviews received" value={formatNumber(totalReviews)} icon={Star} tone="warning" delta={11} />
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <ChartCard title="Revenue trend" description="Monthly gross revenue before platform fee">
          <AreaTrend
            data={instructorRevenueSeries}
            series={[{ key: "revenue", label: "Revenue", color: "var(--chart-1)" }]}
            yWidth={52}
            yFormatter={(v) => `${v / 1000}k`}
            formatter={(v) => formatCurrency(v)}
          />
        </ChartCard>

        <ChartCard title="Enrolment volume" description="New learners each month">
          <BarSeries data={instructorRevenueSeries} series={[{ key: "enrollments", label: "Enrolments", color: "var(--chart-2)" }]} />
        </ChartCard>

        <ChartCard title="Curriculum drop-off" description="Completion and engagement by course week">
          <LineTrend
            data={instructorEngagement}
            series={[
              { key: "completion", label: "Completion", color: "var(--chart-1)" },
              { key: "engagement", label: "Engagement", color: "var(--chart-5)" },
            ]}
            formatter={(v) => `${v}%`}
            domain={[0, 100]}
          />
        </ChartCard>

        <ChartCard title="Rating distribution" description={`${formatNumber(totalReviews)} reviews across both courses`}>
          <div className="grid items-center gap-4 px-3 sm:grid-cols-[1fr_180px]">
            <DonutChart data={instructorRatingSpread} centerValue="4.9" centerLabel="average" height={200} unit="" />
            <ChartLegend data={instructorRatingSpread} unit="" />
          </div>
        </ChartCard>
      </div>

      <div className="grid gap-5 xl:grid-cols-[1fr_1.4fr]">
        <ChartCard title="Traffic sources" description="How learners discover your courses">
          <DonutChart data={instructorTrafficSources} centerValue="38%" centerLabel="organic" height={200} />
          <div className="px-3 pt-2"><ChartLegend data={instructorTrafficSources} /></div>
        </ChartCard>

        <Card className="overflow-hidden">
          <div className="p-5 pb-3">
            <h3 className="text-[15px] font-semibold tracking-tight">Course comparison</h3>
            <p className="mt-0.5 text-[12.5px] text-muted-foreground">Side by side across the key metrics</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-[13.5px]">
              <thead>
                <tr className="border-y border-border bg-muted/40 text-left text-[11.5px] uppercase tracking-wider text-muted-foreground">
                  <th className="px-5 py-3 font-semibold">Course</th>
                  <th className="px-5 py-3 font-semibold">Completion</th>
                  <th className="px-5 py-3 text-right font-semibold">Learners</th>
                  <th className="px-5 py-3 text-right font-semibold">Rating</th>
                  <th className="px-5 py-3 text-right font-semibold">Revenue</th>
                </tr>
              </thead>
              <tbody>
                {instructorCoursePerformance.map((p) => (
                  <tr key={p.courseId} className="border-b border-border last:border-0">
                    <td className="px-5 py-4 font-medium">{courseById[p.courseId].title}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2.5">
                        <Progress value={p.completion} tone="gradient" className="h-1.5 w-20" />
                        <span className="text-[12px] tabular-nums">{p.completion}%</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-right tabular-nums">{formatNumber(p.enrollments)}</td>
                    <td className="px-5 py-4 text-right tabular-nums">{p.rating}</td>
                    <td className="px-5 py-4 text-right font-semibold tabular-nums">{formatCurrency(p.revenue, { compact: true })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
