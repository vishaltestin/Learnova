"use client";

import Link from "next/link";
import {
  BookOpen, ChevronRight, DollarSign, MessageSquare, Star, TrendingUp, Users,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Avatar } from "@/components/ui/avatar";
import { StatCard } from "@/components/shared/stat-card";
import { PageHeader, SectionHeader } from "@/components/shared/ui-bits";
import { AreaTrend, ChartCard, ChartLegend, DonutChart, LineTrend } from "@/components/shared/charts";
import { CourseCover } from "@/components/shared/course-cover";
import { courseById } from "@/data/courses";
import { demoInstructor } from "@/data/people";
import {
  instructorActivity, instructorCoursePerformance, instructorEngagement,
  instructorQuestions, instructorRevenueSeries, instructorTrafficSources,
} from "@/data/analytics";
import { formatCurrency, formatNumber, relativeTime } from "@/lib/utils";

export default function InstructorDashboard() {
  const totalRevenue = instructorRevenueSeries.reduce((s, m) => s + m.revenue, 0);
  const totalEnrollments = instructorRevenueSeries.reduce((s, m) => s + m.enrollments, 0);
  const unanswered = instructorQuestions.filter((q) => !q.answered);

  return (
    <div className="space-y-8">
      <PageHeader
        title={`Welcome back, ${demoInstructor.name.split(" ")[0]}`}
        description="Your courses added 372 enrolments and $43,900 in revenue this month."
        eyebrow="Instructor"
      >
        <Button asChild variant="outline"><Link href="/instructor/courses">Manage courses</Link></Button>
        <Button asChild variant="gradient"><Link href="/instructor/analytics">View analytics</Link></Button>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total revenue (12mo)" value={formatCurrency(totalRevenue, { compact: true })} icon={DollarSign} tone="success" delta={22} sparkline={instructorRevenueSeries.map((m) => m.revenue)} />
        <StatCard label="Total enrolments" value={formatNumber(totalEnrollments)} icon={Users} tone="primary" delta={14} sparkline={instructorRevenueSeries.map((m) => m.enrollments)} />
        <StatCard label="Average rating" value={demoInstructor.rating} icon={Star} tone="warning" delta={2} deltaLabel="vs last quarter" sparkline={[4.7, 4.75, 4.8, 4.82, 4.86, 4.88, 4.9]} />
        <StatCard label="Open questions" value={unanswered.length} icon={MessageSquare} tone="info" delta={-33} deltaLabel="vs last week" invertDelta />
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.6fr_1fr]">
        <ChartCard
          title="Revenue & enrolments"
          description="Trailing twelve months across both published courses"
          action={<Badge variant="success">+22% YoY</Badge>}
        >
          <AreaTrend
            data={instructorRevenueSeries}
            series={[
              { key: "revenue", label: "Revenue", color: "var(--chart-1)" },
              { key: "enrollments", label: "Enrolments", color: "var(--chart-2)" },
            ]}
            height={268}
            yWidth={52}
            yFormatter={(v) => (v >= 1000 ? `${v / 1000}k` : `${v}`)}
            formatter={(v, k) => (k === "revenue" ? formatCurrency(v) : `${v}`)}
          />
        </ChartCard>

        <ChartCard title="Where learners come from" description="Traffic source mix this month">
          <DonutChart data={instructorTrafficSources} centerValue="38%" centerLabel="organic search" height={196} />
          <div className="px-3 pt-2"><ChartLegend data={instructorTrafficSources} /></div>
        </ChartCard>
      </div>

      {/* course performance */}
      <section>
        <SectionHeader
          title="Course performance"
          description="How each published course is tracking"
          action={<Button asChild variant="ghost" size="sm"><Link href="/instructor/courses">All courses <ChevronRight /></Link></Button>}
        />
        <div className="grid gap-5 lg:grid-cols-2">
          {instructorCoursePerformance.map((p) => {
            const course = courseById[p.courseId];
            return (
              <Card key={p.courseId} interactive className="overflow-hidden">
                <div className="flex gap-4 p-4">
                  <CourseCover hue={course.hue} category={course.category} title={course.title} size="sm" className="h-20 w-28 shrink-0 rounded-lg" />
                  <div className="min-w-0 flex-1">
                    <Link href={`/instructor/courses/${course.id}`} className="line-clamp-1 text-[14.5px] font-semibold hover:text-primary">
                      {course.title}
                    </Link>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-muted-foreground">
                      <span className="inline-flex items-center gap-1 font-medium text-foreground">
                        <Star className="size-3.5 fill-warning text-warning" />{p.rating}
                      </span>
                      <span>{formatNumber(p.enrollments)} learners</span>
                      <Badge variant="success" size="sm"><TrendingUp className="size-3" />{p.trend}%</Badge>
                    </div>
                    <div className="mt-2.5">
                      <div className="flex items-center justify-between text-[11.5px]">
                        <span className="text-muted-foreground">Completion rate</span>
                        <span className="font-semibold tabular-nums">{p.completion}%</span>
                      </div>
                      <Progress value={p.completion} tone="gradient" className="mt-1.5 h-1.5" />
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-3 border-t border-border bg-muted/30 text-center">
                  {[
                    { l: "Revenue", v: formatCurrency(p.revenue, { compact: true }) },
                    { l: "Learners", v: formatNumber(p.enrollments, true) },
                    { l: "Rating", v: p.rating },
                  ].map((s) => (
                    <div key={s.l} className="px-3 py-3">
                      <p className="font-display text-[15px] font-semibold tabular-nums">{s.v}</p>
                      <p className="mt-0.5 text-[11px] text-muted-foreground">{s.l}</p>
                    </div>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      <div className="grid gap-5 xl:grid-cols-[1.4fr_1fr]">
        <ChartCard title="Engagement by week" description="Completion and active engagement through the curriculum">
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

        <Card className="flex flex-col">
          <div className="flex items-center justify-between p-5 pb-3">
            <div>
              <h3 className="text-[15px] font-semibold tracking-tight">Student questions</h3>
              <p className="mt-0.5 text-[12.5px] text-muted-foreground">{unanswered.length} awaiting a reply</p>
            </div>
            <Button asChild variant="ghost" size="sm"><Link href="/instructor/students">All <ChevronRight /></Link></Button>
          </div>
          <div className="flex-1 space-y-1 px-3 pb-4">
            {instructorQuestions.slice(0, 4).map((q) => (
              <div key={q.id} className="flex gap-3 rounded-lg p-2.5 transition-colors hover:bg-accent/50">
                <Avatar name={q.student} hue={q.hue} size="sm" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-[13px] font-medium">{q.student}</p>
                    {!q.answered && <Badge variant="warning" size="sm">New</Badge>}
                  </div>
                  <p className="mt-0.5 line-clamp-2 text-[12px] leading-relaxed text-muted-foreground">{q.question}</p>
                  <p className="mt-1 truncate text-[11px] text-muted-foreground/80">{q.lesson} · {relativeTime(q.at)}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="p-5">
        <h3 className="text-[15px] font-semibold tracking-tight">Recent activity</h3>
        <div className="mt-3 space-y-1">
          {instructorActivity.map((a) => (
            <div key={a.id} className="flex items-center gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-accent/50">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary">
                <BookOpen className="size-3.5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-medium">{a.title}</p>
                <p className="truncate text-[12px] text-muted-foreground">{a.detail}</p>
              </div>
              <span className="shrink-0 text-[11px] text-muted-foreground">{relativeTime(a.at)}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
