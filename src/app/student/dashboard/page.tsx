"use client";

import * as React from "react";
import Link from "next/link";
import {
  Activity, Award, BookOpen, Calendar, ChevronRight, Clock, Flame, Play,
  Sparkles, Target, TrendingUp, Trophy,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress, ProgressRing } from "@/components/ui/progress";
import { Separator } from "@/components/ui/misc";
import { StatCard } from "@/components/shared/stat-card";
import { CourseCard, CourseRow } from "@/components/shared/course-card";
import { SectionHeader } from "@/components/shared/ui-bits";
import { AreaTrend, ChartCard } from "@/components/shared/charts";
import { CourseCover } from "@/components/shared/course-cover";
import { courseById, courses, allLessons, lessonCount } from "@/data/courses";
import { instructorById, demoStudent } from "@/data/people";
import { studentActivity, studentWeeklyActivity } from "@/data/analytics";
import { useApp, useEnrolledCourses } from "@/store/app-store";
import { formatDuration, relativeTime } from "@/lib/utils";

const activityIcon = {
  lesson: BookOpen,
  quiz: Target,
  certificate: Award,
  enrollment: Sparkles,
  streak: Flame,
  review: Trophy,
} as const;

export default function StudentDashboard() {
  const enrolled = useEnrolledCourses();
  const { attempts, certificates, totalLearningMinutes, hydrated } = useApp();

  const inProgress = enrolled.filter((e) => e.progress > 0 && e.progress < 100);
  const resume = inProgress.sort((a, b) => b.progress - a.progress)[0] ?? enrolled[0];

  const avgScore = attempts.length
    ? Math.round(attempts.reduce((s, a) => s + a.score, 0) / attempts.length)
    : 0;

  const totalLessonsDone = enrolled.reduce((s, e) => s + e.enrollment.completedLessonIds.length, 0);

  // Next lesson in the resume course
  const nextLesson = React.useMemo(() => {
    if (!resume) return null;
    const done = new Set(resume.enrollment.completedLessonIds);
    return allLessons(resume.course).find((l) => !done.has(l.id)) ?? null;
  }, [resume]);

  const recommended = courses
    .filter((c) => !enrolled.some((e) => e.course.id === c.id))
    .slice(0, 4);

  const weeklyGoal = 600;
  const weeklyMinutes = studentWeeklyActivity.reduce((s, d) => s + d.minutes, 0);

  return (
    <div className="space-y-8">
      {/* -------------------------------------------------- greeting */}
      <div className="relative overflow-hidden rounded-2xl border border-border bg-[linear-gradient(120deg,var(--primary-soft),transparent_62%)] p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-10 -top-14 size-56 rounded-full bg-primary/12 blur-[70px]" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="warning"><Flame className="size-3" /> {demoStudent.streak}-day streak</Badge>
              <Badge variant="soft">{demoStudent.plan} plan</Badge>
            </div>
            <h1 className="mt-3 font-display text-[26px] font-bold leading-tight tracking-tight sm:text-3xl">
              Good morning, {demoStudent.name.split(" ")[0]}
            </h1>
            <p className="mt-2 max-w-xl text-[14.5px] leading-relaxed text-muted-foreground">
              {weeklyGoal - weeklyMinutes > 0
                ? `You're ${formatDuration(weeklyGoal - weeklyMinutes)} from this week's goal.`
                : "You've already cleared this week's goal — everything from here is a bonus."}{" "}
              {nextLesson ? `Next up: “${nextLesson.title}”.` : "Pick a course to keep the momentum going."}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-5 rounded-xl border border-border bg-card/70 p-4 backdrop-blur-sm">
            <ProgressRing value={Math.min(100, Math.round((weeklyMinutes / weeklyGoal) * 100))} size={76} stroke={7} />
            <div>
              <p className="text-[12px] font-medium text-muted-foreground">Weekly goal</p>
              <p className="font-display text-lg font-semibold tracking-tight">
                {formatDuration(weeklyMinutes)} <span className="text-muted-foreground">/ {formatDuration(weeklyGoal)}</span>
              </p>
              <p className="mt-0.5 text-[11.5px] text-muted-foreground">{studentWeeklyActivity.reduce((s, d) => s + d.lessons, 0)} lessons this week</p>
            </div>
          </div>
        </div>
      </div>

      {/* ----------------------------------------------------- stats */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Courses in progress"
          value={hydrated ? inProgress.length : "—"}
          icon={BookOpen}
          tone="primary"
          delta={25}
          sparkline={[2, 2, 3, 3, 4, 4, inProgress.length || 4]}
        />
        <StatCard
          label="Lessons completed"
          value={hydrated ? totalLessonsDone : "—"}
          icon={Target}
          tone="success"
          delta={18}
          sparkline={[6, 9, 13, 17, 21, 25, totalLessonsDone || 29]}
        />
        <StatCard
          label="Hours learned"
          value={hydrated ? Math.round(totalLearningMinutes / 60) + demoStudent.learningHours : "—"}
          icon={Clock}
          tone="info"
          delta={9}
          sparkline={[38, 44, 51, 58, 63, 69, 74]}
        />
        <StatCard
          label="Average quiz score"
          value={hydrated ? `${avgScore}%` : "—"}
          icon={TrendingUp}
          tone="warning"
          delta={6}
          sparkline={[68, 74, 71, 83, 88, 90, avgScore || 92]}
        />
      </div>

      {/* -------------------------------------------------- continue */}
      {resume && (
        <section>
          <SectionHeader
            title="Continue learning"
            description="Pick up exactly where you stopped"
            action={
              <Button asChild variant="ghost" size="sm">
                <Link href="/student/my-courses">View all <ChevronRight /></Link>
              </Button>
            }
          />

          <Card className="overflow-hidden">
            <div className="grid lg:grid-cols-[300px_1fr]">
              <CourseCover
                hue={resume.course.hue}
                category={resume.course.category}
                title={resume.course.title}
                size="lg"
                className="h-44 lg:h-full"
              />
              <div className="flex flex-col justify-between gap-5 p-5 sm:p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="soft">{resume.course.category}</Badge>
                    <Badge variant="outline">{resume.course.level}</Badge>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold tracking-tight">{resume.course.title}</h3>
                  <p className="mt-1 text-[13px] text-muted-foreground">
                    {instructorById[resume.course.instructorId]?.name}
                  </p>

                  {nextLesson && (
                    <div className="mt-4 flex items-center gap-3 rounded-xl border border-border bg-muted/40 p-3.5">
                      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground">
                        <Play className="size-4 fill-current" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11.5px] font-medium uppercase tracking-wide text-muted-foreground">Up next</p>
                        <p className="truncate text-[14px] font-semibold">{nextLesson.title}</p>
                      </div>
                      <span className="ml-auto shrink-0 text-[12px] text-muted-foreground">
                        {formatDuration(nextLesson.duration)}
                      </span>
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[12.5px]">
                    <span className="font-medium">{resume.progress}% complete</span>
                    <span className="text-muted-foreground">
                      {resume.enrollment.completedLessonIds.length} of {lessonCount(resume.course)} lessons
                    </span>
                  </div>
                  <Progress value={resume.progress} tone="gradient" />
                  <div className="flex flex-wrap gap-2 pt-1">
                    <Button asChild variant="gradient">
                      <Link href={nextLesson ? `/student/learn/${resume.course.id}/${nextLesson.id}` : `/student/courses/${resume.course.id}`}>
                        <Play className="fill-current" /> Resume lesson
                      </Link>
                    </Button>
                    <Button asChild variant="outline">
                      <Link href={`/student/courses/${resume.course.id}`}>Course overview</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </section>
      )}

      {/* ------------------------------------------- charts + activity */}
      <div className="grid gap-5 xl:grid-cols-[1.55fr_1fr]">
        <ChartCard
          title="Learning activity"
          description="Minutes studied over the past seven days"
          action={<Badge variant="success">+18% vs last week</Badge>}
        >
          <AreaTrend
            data={studentWeeklyActivity}
            series={[{ key: "minutes", label: "Minutes", color: "var(--chart-1)" }]}
            height={244}
            formatter={(v) => `${v} min`}
          />
        </ChartCard>

        <Card className="flex flex-col">
          <div className="flex items-center justify-between p-5 pb-3">
            <div>
              <h3 className="text-[15px] font-semibold tracking-tight">Recent activity</h3>
              <p className="mt-0.5 text-[12.5px] text-muted-foreground">Your last few actions</p>
            </div>
            <Activity className="size-4 text-muted-foreground" />
          </div>
          <div className="flex-1 space-y-1 px-3 pb-4">
            {studentActivity.slice(0, 6).map((a) => {
              const Icon = activityIcon[a.type];
              return (
                <div key={a.id} className="flex gap-3 rounded-lg p-2.5 transition-colors hover:bg-accent/50">
                  <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary">
                    <Icon className="size-3.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-medium leading-snug">{a.title}</p>
                    <p className="mt-0.5 truncate text-[12px] text-muted-foreground">{a.detail}</p>
                  </div>
                  <span className="shrink-0 text-[11px] text-muted-foreground">{relativeTime(a.at)}</span>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* ------------------------------------------------ my courses */}
      <section>
        <SectionHeader
          title="Your courses"
          description={`${enrolled.length} enrolled · ${certificates.length} certificate${certificates.length === 1 ? "" : "s"} earned`}
          action={
            <Button asChild variant="ghost" size="sm">
              <Link href="/student/my-courses">See all <ChevronRight /></Link>
            </Button>
          }
        />
        <div className="space-y-2.5">
          {enrolled.slice(0, 4).map((e) => (
            <CourseRow key={e.course.id} course={e.course} progress={e.progress} />
          ))}
        </div>
      </section>

      <Separator />

      {/* -------------------------------------------- recommendations */}
      <section>
        <SectionHeader
          title="Recommended for you"
          description="Based on your progress in frontend engineering and architecture"
          action={
            <Button asChild variant="ghost" size="sm">
              <Link href="/student/courses">Browse catalogue <ChevronRight /></Link>
            </Button>
          }
        />
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {recommended.map((c) => (
            <CourseCard key={c.id} course={c} />
          ))}
        </div>
      </section>

      {/* ------------------------------------------------- schedule */}
      <Card className="p-5 sm:p-6">
        <div className="flex items-start gap-4">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-info/12 text-info">
            <Calendar className="size-5" />
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="text-[15px] font-semibold tracking-tight">This week&apos;s plan</h3>
            <p className="mt-0.5 text-[13px] text-muted-foreground">
              Three sessions scheduled — keep the streak alive.
            </p>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
              {[
                { day: "Thursday", item: "State Boundaries checkpoint", course: courseById["c-react"] },
                { day: "Saturday", item: "Caching, Deliberately", course: courseById["c-nextjs"] },
                { day: "Sunday", item: "Foundations & Tokens quiz", course: courseById["c-uxui"] },
              ].map((s) => (
                <div key={s.day} className="rounded-xl border border-border bg-muted/30 p-3.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-primary">{s.day}</p>
                  <p className="mt-1 text-[13px] font-medium leading-snug">{s.item}</p>
                  <p className="mt-1 truncate text-[11.5px] text-muted-foreground">{s.course?.title}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
