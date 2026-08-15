"use client";

import * as React from "react";
import Link from "next/link";
import { Award, BookOpen, Clock, Flame, Target, TrendingUp, Trophy } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress, ProgressRing } from "@/components/ui/progress";
import { PageHeader, SectionHeader } from "@/components/shared/ui-bits";
import { StatCard } from "@/components/shared/stat-card";
import { AreaTrend, BarSeries, ChartCard, LineTrend, SkillRadar } from "@/components/shared/charts";
import { CourseCover } from "@/components/shared/course-cover";
import { lessonCount } from "@/data/courses";
import { quizById } from "@/data/quizzes";
import { studentMonthlyProgress, studentQuizHistory, studentSkillBreakdown, studentWeeklyActivity } from "@/data/analytics";
import { demoStudent } from "@/data/people";
import { useApp, useEnrolledCourses } from "@/store/app-store";
import { formatDate, formatDuration } from "@/lib/utils";

export default function ProgressPage() {
  const enrolled = useEnrolledCourses();
  const { attempts, certificates, totalLearningMinutes, hydrated } = useApp();

  const completed = enrolled.filter((e) => e.progress === 100).length;
  const lessonsDone = enrolled.reduce((s, e) => s + e.enrollment.completedLessonIds.length, 0);
  const avgScore = attempts.length ? Math.round(attempts.reduce((s, a) => s + a.score, 0) / attempts.length) : 0;
  const passRate = attempts.length ? Math.round((attempts.filter((a) => a.passed).length / attempts.length) * 100) : 0;

  const overall = enrolled.length
    ? Math.round(enrolled.reduce((s, e) => s + e.progress, 0) / enrolled.length)
    : 0;

  return (
    <div className="space-y-8">
      <PageHeader
        title="Your progress"
        description="Every lesson, quiz and certificate tracked across your enrolled courses."
        eyebrow="Analytics"
      >
        <Button asChild variant="outline"><Link href="/student/certificates"><Award /> Certificates</Link></Button>
      </PageHeader>

      {/* summary */}
      <div className="grid gap-5 lg:grid-cols-[320px_1fr]">
        <Card className="flex flex-col items-center justify-center p-6 text-center">
          <ProgressRing value={hydrated ? overall : 0} size={148} stroke={11}>
            <span>
              <span className="block font-display text-3xl font-bold">{hydrated ? overall : 0}%</span>
              <span className="block text-[11px] text-muted-foreground">overall</span>
            </span>
          </ProgressRing>
          <p className="mt-5 text-[14px] font-semibold">Across {enrolled.length} enrolled courses</p>
          <p className="mt-1 text-[12.5px] leading-relaxed text-muted-foreground">
            {completed} completed · {enrolled.length - completed} in flight
          </p>
          <div className="mt-5 flex w-full gap-2">
            <Badge variant="warning" className="flex-1 justify-center py-1.5">
              <Flame className="size-3" /> {demoStudent.streak}-day streak
            </Badge>
            <Badge variant="success" className="flex-1 justify-center py-1.5">
              <Trophy className="size-3" /> {certificates.length} earned
            </Badge>
          </div>
        </Card>

        <div className="grid gap-4 sm:grid-cols-2">
          <StatCard label="Lessons completed" value={hydrated ? lessonsDone : "—"} icon={BookOpen} tone="primary" delta={18} sparkline={[6, 11, 15, 19, 24, 27, lessonsDone || 29]} />
          <StatCard label="Hours learned" value={hydrated ? Math.round(totalLearningMinutes / 60) + demoStudent.learningHours : "—"} icon={Clock} tone="info" delta={9} sparkline={[38, 44, 51, 58, 63, 69, 74]} />
          <StatCard label="Average quiz score" value={hydrated ? `${avgScore}%` : "—"} icon={Target} tone="success" delta={6} sparkline={[68, 74, 71, 83, 88, 90, avgScore || 92]} />
          <StatCard label="Assessment pass rate" value={hydrated ? `${passRate}%` : "—"} icon={TrendingUp} tone="warning" delta={4} sparkline={[70, 75, 80, 85, 90, 95, passRate || 100]} />
        </div>
      </div>

      {/* charts */}
      <div className="grid gap-5 xl:grid-cols-2">
        <ChartCard title="Study time" description="Minutes per day over the last week">
          <AreaTrend
            data={studentWeeklyActivity}
            series={[{ key: "minutes", label: "Minutes", color: "var(--chart-1)" }]}
            formatter={(v) => `${v} min`}
          />
        </ChartCard>

        <ChartCard title="Monthly momentum" description="Hours studied and lessons completed">
          <BarSeries
            data={studentMonthlyProgress}
            series={[
              { key: "hours", label: "Hours", color: "var(--chart-1)" },
              { key: "completed", label: "Lessons", color: "var(--chart-2)" },
            ]}
          />
        </ChartCard>

        <ChartCard title="Quiz performance" description="Average score trend by month">
          <LineTrend
            data={studentQuizHistory}
            series={[{ key: "score", label: "Score", color: "var(--chart-5)" }]}
            formatter={(v) => `${v}%`}
            domain={[50, 100]}
          />
        </ChartCard>

        <ChartCard title="Skill coverage" description="Estimated strength by topic area">
          <SkillRadar data={studentSkillBreakdown} />
        </ChartCard>
      </div>

      {/* per course */}
      <section>
        <SectionHeader title="Course breakdown" description="Progress and remaining work for each enrolment" />
        <div className="space-y-3">
          {enrolled.map(({ course, enrollment, progress }) => {
            const total = lessonCount(course);
            const done = enrollment.completedLessonIds.length;
            return (
              <Card key={course.id} interactive className="p-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <CourseCover hue={course.hue} category={course.category} title={course.title} size="sm" className="h-16 w-full shrink-0 rounded-lg sm:w-28" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link href={`/student/courses/${course.id}`} className="text-[14.5px] font-semibold hover:text-primary">
                        {course.title}
                      </Link>
                      {progress === 100 && <Badge variant="success" size="sm">Completed</Badge>}
                    </div>
                    <p className="mt-0.5 text-[12px] text-muted-foreground">
                      Enrolled {formatDate(enrollment.enrolledAt)} · {done}/{total} lessons · {formatDuration(
                        course.modules.flatMap((m) => m.lessons).filter((l) => enrollment.completedLessonIds.includes(l.id)).reduce((s, l) => s + l.duration, 0),
                      )} studied
                    </p>
                    <div className="mt-2.5 flex items-center gap-3">
                      <Progress value={progress} tone={progress === 100 ? "success" : "gradient"} className="h-2 flex-1" />
                      <span className="shrink-0 text-[12.5px] font-semibold tabular-nums">{progress}%</span>
                    </div>
                  </div>
                  <Button asChild size="sm" variant="outline" className="shrink-0">
                    <Link href={`/student/courses/${course.id}`}>{progress === 100 ? "Review" : "Continue"}</Link>
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* quiz history */}
      <section>
        <SectionHeader title="Assessment history" description="Every attempt, most recent first" />
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-[13.5px]">
              <thead>
                <tr className="border-b border-border bg-muted/40 text-left text-[11.5px] uppercase tracking-wider text-muted-foreground">
                  <th className="px-5 py-3 font-semibold">Assessment</th>
                  <th className="px-5 py-3 font-semibold">Course</th>
                  <th className="px-5 py-3 font-semibold">Date</th>
                  <th className="px-5 py-3 text-right font-semibold">Correct</th>
                  <th className="px-5 py-3 text-right font-semibold">Score</th>
                  <th className="px-5 py-3 text-right font-semibold">Result</th>
                </tr>
              </thead>
              <tbody>
                {attempts.length === 0 ? (
                  <tr><td colSpan={6} className="px-5 py-10 text-center text-muted-foreground">No attempts yet — take a module checkpoint to get started.</td></tr>
                ) : (
                  attempts.map((a) => {
                    const quiz = quizById[a.quizId];
                    return (
                      <tr key={a.id} className="border-b border-border last:border-0 transition-colors hover:bg-accent/40">
                        <td className="px-5 py-3.5 font-medium">
                          <Link href={`/student/quiz/${a.quizId}`} className="hover:text-primary">{quiz?.title ?? a.quizId}</Link>
                        </td>
                        <td className="px-5 py-3.5 text-muted-foreground">{quizById[a.quizId] ? enrolled.find((e) => e.course.id === a.courseId)?.course.title ?? "—" : "—"}</td>
                        <td className="px-5 py-3.5 text-muted-foreground">{formatDate(a.takenAt)}</td>
                        <td className="px-5 py-3.5 text-right tabular-nums text-muted-foreground">{a.correct}/{a.total}</td>
                        <td className="px-5 py-3.5 text-right font-semibold tabular-nums">{a.score}%</td>
                        <td className="px-5 py-3.5 text-right">
                          <Badge variant={a.passed ? "success" : "danger"} size="sm">{a.passed ? "Passed" : "Failed"}</Badge>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </section>
    </div>
  );
}
