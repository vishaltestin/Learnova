"use client";

import Link from "next/link";
import {
  Activity, AlertTriangle, BookOpen, ChevronRight, DollarSign, GraduationCap,
  ShieldCheck, TrendingUp, Users,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { PageHeader, SectionHeader } from "@/components/shared/ui-bits";
import { StatCard } from "@/components/shared/stat-card";
import { AreaTrend, ChartCard, ChartLegend, DonutChart, LineTrend } from "@/components/shared/charts";
import { courses } from "@/data/courses";
import { instructors } from "@/data/people";
import {
  adminActivity, moderationQueue, platformCategoryMix, platformRevenueSeries,
  platformUserGrowth, systemHealth,
} from "@/data/analytics";
import { formatCurrency, formatNumber, relativeTime } from "@/lib/utils";

export default function AdminDashboard() {
  const net = platformRevenueSeries.reduce((s, m) => s + m.net, 0);
  const latest = platformUserGrowth[platformUserGrowth.length - 1];
  const topCourses = [...courses].sort((a, b) => b.studentCount - a.studentCount).slice(0, 5);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Platform overview"
        description="Learnova is serving 131,900 learners across 327 instructors and 12 published programmes."
        eyebrow="Administration"
      >
        <Button asChild variant="outline"><Link href="/admin/revenue">Revenue detail</Link></Button>
        <Button asChild variant="gradient"><Link href="/admin/analytics">Full analytics</Link></Button>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Net revenue (12mo)" value={formatCurrency(net, { compact: true })} icon={DollarSign} tone="success" delta={26} sparkline={platformRevenueSeries.map((m) => m.net)} />
        <StatCard label="Total learners" value={formatNumber(latest.students)} icon={Users} tone="primary" delta={6} sparkline={platformUserGrowth.map((m) => m.students)} />
        <StatCard label="Active instructors" value={latest.instructors} icon={GraduationCap} tone="info" delta={3} sparkline={platformUserGrowth.map((m) => m.instructors)} />
        <StatCard label="Moderation queue" value={moderationQueue.length} icon={ShieldCheck} tone="warning" deltaLabel="items awaiting review" />
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.6fr_1fr]">
        <ChartCard
          title="Revenue"
          description="Gross and net revenue over the trailing twelve months"
          action={<Badge variant="success">+26% YoY</Badge>}
        >
          <AreaTrend
            data={platformRevenueSeries}
            series={[
              { key: "revenue", label: "Gross", color: "var(--chart-1)" },
              { key: "net", label: "Net", color: "var(--chart-5)" },
            ]}
            height={268}
            yWidth={54}
            yFormatter={(v) => `${v / 1000}k`}
            formatter={(v) => formatCurrency(v)}
          />
        </ChartCard>

        <ChartCard title="Category mix" description="Share of enrolments by subject area">
          <DonutChart data={platformCategoryMix} centerValue="34%" centerLabel="web dev" height={190} />
          <div className="px-3 pt-2"><ChartLegend data={platformCategoryMix} /></div>
        </ChartCard>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <ChartCard title="Learner growth" description="Cumulative registered learners">
          <AreaTrend
            data={platformUserGrowth}
            series={[{ key: "students", label: "Learners", color: "var(--chart-2)" }]}
            yWidth={50}
            yFormatter={(v) => `${v / 1000}k`}
          />
        </ChartCard>
        <ChartCard title="Instructor growth" description="Approved instructors on the platform">
          <LineTrend data={platformUserGrowth} series={[{ key: "instructors", label: "Instructors", color: "var(--chart-3)" }]} />
        </ChartCard>
      </div>

      {/* system health */}
      <section>
        <SectionHeader title="System health" description="Trailing 30 days" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {systemHealth.map((h) => (
            <Card key={h.label} className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-[12.5px] font-medium text-muted-foreground">{h.label}</p>
                <Activity className="size-4 text-success" />
              </div>
              <p className="mt-2 font-display text-2xl font-semibold tracking-tight tabular-nums">{h.value}</p>
              <Badge variant={h.good ? "success" : "danger"} size="sm" className="mt-2">
                {h.delta === 0 ? "Stable" : `${h.delta > 0 ? "+" : ""}${h.delta}% vs last month`}
              </Badge>
            </Card>
          ))}
        </div>
      </section>

      <div className="grid gap-5 xl:grid-cols-[1.3fr_1fr]">
        {/* top courses */}
        <Card className="overflow-hidden">
          <div className="flex items-center justify-between p-5 pb-3">
            <div>
              <h3 className="text-[15px] font-semibold tracking-tight">Top courses by enrolment</h3>
              <p className="mt-0.5 text-[12.5px] text-muted-foreground">Across the whole platform</p>
            </div>
            <Button asChild variant="ghost" size="sm"><Link href="/admin/courses">All <ChevronRight /></Link></Button>
          </div>
          <div className="space-y-1 px-3 pb-4">
            {topCourses.map((c, i) => (
              <Link key={c.id} href="/admin/courses" className="flex items-center gap-3 rounded-lg p-2.5 transition-colors hover:bg-accent/50">
                <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-muted text-[12px] font-semibold text-muted-foreground">{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13.5px] font-medium">{c.title}</p>
                  <div className="mt-1.5 flex items-center gap-2.5">
                    <Progress value={(c.studentCount / topCourses[0].studentCount) * 100} tone="gradient" className="h-1.5 flex-1" />
                    <span className="shrink-0 text-[11.5px] tabular-nums text-muted-foreground">{formatNumber(c.studentCount, true)}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Card>

        {/* moderation */}
        <Card className="flex flex-col">
          <div className="flex items-center justify-between p-5 pb-3">
            <div>
              <h3 className="text-[15px] font-semibold tracking-tight">Needs attention</h3>
              <p className="mt-0.5 text-[12.5px] text-muted-foreground">{moderationQueue.length} open items</p>
            </div>
            <Button asChild variant="ghost" size="sm"><Link href="/admin/moderation">Review <ChevronRight /></Link></Button>
          </div>
          <div className="flex-1 space-y-1 px-3 pb-4">
            {moderationQueue.map((m) => (
              <div key={m.id} className="flex gap-3 rounded-lg p-2.5 transition-colors hover:bg-accent/50">
                <span className={`mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg ${
                  m.severity === "High" ? "bg-destructive/12 text-destructive" : m.severity === "Medium" ? "bg-warning/16 text-warning" : "bg-info/12 text-info"
                }`}>
                  <AlertTriangle className="size-3.5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-[13px] font-medium">{m.subject}</p>
                    <Badge variant="muted" size="sm">{m.kind}</Badge>
                  </div>
                  <p className="mt-0.5 truncate text-[12px] text-muted-foreground">{m.reason}</p>
                  <p className="mt-1 text-[11px] text-muted-foreground/80">{relativeTime(m.at)}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* instructors + activity */}
      <div className="grid gap-5 xl:grid-cols-[1.3fr_1fr]">
        <Card className="overflow-hidden">
          <div className="flex items-center justify-between p-5 pb-3">
            <h3 className="text-[15px] font-semibold tracking-tight">Top instructors</h3>
            <Button asChild variant="ghost" size="sm"><Link href="/admin/instructors">All <ChevronRight /></Link></Button>
          </div>
          <div className="space-y-1 px-3 pb-4">
            {[...instructors].sort((a, b) => b.revenue - a.revenue).slice(0, 5).map((i) => (
              <div key={i.id} className="flex items-center gap-3 rounded-lg p-2.5 transition-colors hover:bg-accent/50">
                <Avatar name={i.name} hue={i.hue} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13.5px] font-medium">{i.name}</p>
                  <p className="truncate text-[11.5px] text-muted-foreground">{i.courses} courses · {formatNumber(i.students, true)} learners</p>
                </div>
                <span className="shrink-0 text-[13px] font-semibold tabular-nums">{formatCurrency(i.revenue, { compact: true })}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="text-[15px] font-semibold tracking-tight">Platform activity</h3>
          <div className="mt-3 space-y-1">
            {adminActivity.map((a) => (
              <div key={a.id} className="flex items-start gap-3 rounded-lg p-2.5 transition-colors hover:bg-accent/50">
                <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary">
                  <BookOpen className="size-3.5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-medium leading-snug">{a.title}</p>
                  <p className="mt-0.5 truncate text-[12px] text-muted-foreground">{a.detail}</p>
                </div>
                <span className="shrink-0 text-[11px] text-muted-foreground">{relativeTime(a.at)}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
