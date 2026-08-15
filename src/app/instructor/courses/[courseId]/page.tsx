"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  BarChart3, Check, ChevronLeft, Clock, Eye, FileText, GripVertical, Play,
  Plus, Settings2, Star, Target, Users,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Input, Label, Textarea } from "@/components/ui/input";
import { Avatar } from "@/components/ui/avatar";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
  Separator, Switch, Tabs, TabsContent, TabsList, TabsTrigger,
} from "@/components/ui/misc";
import { StatCard } from "@/components/shared/stat-card";
import { MetricPill } from "@/components/shared/ui-bits";
import { AreaTrend, BarSeries, ChartCard } from "@/components/shared/charts";
import { CourseCover } from "@/components/shared/course-cover";
import { courseById, lessonCount, reviewsByCourse, totalMinutes } from "@/data/courses";
import { instructorCoursePerformance, instructorEngagement, instructorRevenueSeries } from "@/data/analytics";
import { rosterStudents } from "@/data/people";
import { formatCurrency, formatDate, formatDuration, formatNumber } from "@/lib/utils";
import { toast } from "sonner";

const typeIcon = { video: Play, reading: FileText, quiz: Target, lab: Settings2 } as const;

export default function InstructorCourseDetail() {
  const { courseId } = useParams<{ courseId: string }>();
  const course = courseById[courseId];
  const perf = instructorCoursePerformance.find((p) => p.courseId === courseId);

  if (!course) {
    return (
      <div className="py-20 text-center">
        <h1 className="font-display text-2xl font-semibold">Course not found</h1>
        <Button asChild className="mt-5"><Link href="/instructor/courses">Back to courses</Link></Button>
      </div>
    );
  }

  const enrolledStudents = rosterStudents.filter((s) => s.courseIds.includes(course.id));
  const reviews = reviewsByCourse[course.id] ?? [];

  return (
    <div className="space-y-6">
      <Button asChild variant="ghost" size="sm" className="-ml-2">
        <Link href="/instructor/courses"><ChevronLeft /> All courses</Link>
      </Button>

      <Card className="overflow-hidden">
        <div className="flex flex-col gap-5 p-5 lg:flex-row lg:items-center">
          <CourseCover hue={course.hue} category={course.category} title={course.title} size="sm" className="h-28 w-full shrink-0 rounded-xl lg:w-48" />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="success" size="sm">Published</Badge>
              <Badge variant="soft" size="sm">{course.category}</Badge>
              <Badge variant="outline" size="sm">{course.level}</Badge>
            </div>
            <h1 className="mt-2 font-display text-2xl font-bold tracking-tight">{course.title}</h1>
            <p className="mt-1.5 max-w-2xl text-[13.5px] leading-relaxed text-muted-foreground">{course.subtitle}</p>
            <p className="mt-2 text-[12px] text-muted-foreground">
              {course.modules.length} modules · {lessonCount(course)} lessons · {formatDuration(totalMinutes(course))} · updated {formatDate(course.updatedAt)}
            </p>
          </div>
          <div className="flex shrink-0 gap-2">
            <Button asChild variant="outline"><Link href={`/student/courses/${course.id}`}><Eye /> Student view</Link></Button>
            <Button variant="gradient" onClick={() => toast.success("Changes published")}>Publish updates</Button>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Enrolments" value={formatNumber(perf?.enrollments ?? course.studentCount)} icon={Users} tone="primary" delta={perf?.trend ?? 12} />
        <StatCard label="Completion rate" value={`${perf?.completion ?? 62}%`} icon={Check} tone="success" delta={5} />
        <StatCard label="Average rating" value={course.rating} icon={Star} tone="warning" delta={2} />
        <StatCard label="Revenue" value={formatCurrency(perf?.revenue ?? 240000, { compact: true })} icon={BarChart3} tone="info" delta={18} />
      </div>

      <Tabs defaultValue="curriculum">
        <TabsList className="w-full overflow-x-auto sm:w-auto">
          <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
          <TabsTrigger value="students">Students</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="reviews">Reviews</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="curriculum">
          <Card className="p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-semibold tracking-tight">Curriculum builder</h2>
                <p className="mt-0.5 text-[12.5px] text-muted-foreground">Drag to reorder · click a lesson to edit</p>
              </div>
              <Button size="sm" onClick={() => toast.success("Module added to the end of the curriculum")}><Plus /> Add module</Button>
            </div>

            <Accordion type="multiple" defaultValue={[course.modules[0].id]} className="mt-4">
              {course.modules.map((m, mi) => (
                <AccordionItem key={m.id} value={m.id}>
                  <AccordionTrigger>
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <GripVertical className="size-4 shrink-0 cursor-grab text-muted-foreground" />
                      <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-muted text-[12px] font-semibold text-muted-foreground">
                        {mi + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-[14px] font-semibold">{m.title}</p>
                        <p className="truncate text-[12px] font-normal text-muted-foreground">{m.summary}</p>
                      </div>
                    </div>
                    <span className="ml-auto shrink-0 pr-3 text-[12px] font-normal text-muted-foreground">
                      {m.lessons.length} lessons
                    </span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <ul className="space-y-1">
                      {m.lessons.map((l) => {
                        const Icon = typeIcon[l.type];
                        return (
                          <li
                            key={l.id}
                            className="flex items-center gap-3 rounded-lg px-2.5 py-2.5 transition-colors hover:bg-accent"
                          >
                            <GripVertical className="size-3.5 shrink-0 cursor-grab text-muted-foreground/60" />
                            <span className="grid size-7 shrink-0 place-items-center rounded-md bg-muted text-muted-foreground">
                              <Icon className="size-3.5" />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-[13.5px] text-foreground">{l.title}</span>
                              <span className="block truncate text-[11.5px] text-muted-foreground">{l.description}</span>
                            </span>
                            {l.preview && <Badge variant="soft" size="sm">Free preview</Badge>}
                            <span className="shrink-0 text-[11.5px] tabular-nums text-muted-foreground">{formatDuration(l.duration)}</span>
                            <Button size="icon-sm" variant="ghost" onClick={() => toast.info("Lesson editor is not wired up in this demo")} aria-label="Edit lesson">
                              <Settings2 />
                            </Button>
                          </li>
                        );
                      })}
                      <li>
                        <Button variant="ghost" size="sm" className="w-full justify-start text-muted-foreground" onClick={() => toast.success("Lesson added")}>
                          <Plus /> Add lesson to this module
                        </Button>
                      </li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Card>
        </TabsContent>

        <TabsContent value="students">
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-[13.5px]">
                <thead>
                  <tr className="border-b border-border bg-muted/40 text-left text-[11.5px] uppercase tracking-wider text-muted-foreground">
                    <th className="px-5 py-3 font-semibold">Student</th>
                    <th className="px-5 py-3 font-semibold">Location</th>
                    <th className="px-5 py-3 font-semibold">Progress</th>
                    <th className="px-5 py-3 text-right font-semibold">Quiz avg.</th>
                    <th className="px-5 py-3 text-right font-semibold">Last active</th>
                  </tr>
                </thead>
                <tbody>
                  {enrolledStudents.map((s) => (
                    <tr key={s.id} className="border-b border-border last:border-0 transition-colors hover:bg-accent/40">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <Avatar name={s.name} hue={s.hue} size="sm" />
                          <div className="min-w-0">
                            <p className="truncate font-medium">{s.name}</p>
                            <p className="truncate text-[11.5px] text-muted-foreground">{s.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-muted-foreground">{s.location}</td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <Progress value={s.progress[course.id] ?? 0} tone="gradient" className="h-1.5 w-24" />
                          <span className="text-[12px] font-medium tabular-nums">{s.progress[course.id] ?? 0}%</span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-right font-medium tabular-nums">{s.quizAverage}%</td>
                      <td className="px-5 py-3.5 text-right text-muted-foreground">{formatDate(s.lastActive)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="analytics">
          <div className="grid gap-5 xl:grid-cols-2">
            <ChartCard title="Enrolments over time" description="Trailing twelve months">
              <AreaTrend data={instructorRevenueSeries} series={[{ key: "enrollments", label: "Enrolments", color: "var(--chart-1)" }]} />
            </ChartCard>
            <ChartCard title="Drop-off by week" description="Where learners stop engaging">
              <BarSeries
                data={instructorEngagement}
                series={[{ key: "completion", label: "Completion", color: "var(--chart-2)" }]}
                formatter={(v) => `${v}%`}
              />
            </ChartCard>
          </div>
        </TabsContent>

        <TabsContent value="reviews">
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-4">
              <MetricPill icon={Star} label="Rating" value={course.rating} />
              <MetricPill icon={Users} label="Reviews" value={formatNumber(course.reviewCount)} />
              <MetricPill icon={Check} label="5-star share" value="76%" />
              <MetricPill icon={Clock} label="Avg. reply time" value="6h" />
            </div>
            {reviews.map((r) => (
              <Card key={r.id} className="p-5">
                <div className="flex items-start gap-3.5">
                  <Avatar name={r.author} hue={r.hue} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[14px] font-semibold">{r.author}</span>
                      <Badge variant="warning" size="sm">{r.rating}★</Badge>
                      <span className="text-[11.5px] text-muted-foreground">{formatDate(r.date)}</span>
                    </div>
                    <p className="mt-2 text-[14px] font-medium">{r.title}</p>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">{r.body}</p>
                    <Button size="sm" variant="ghost" className="mt-2 -ml-2" onClick={() => toast.success("Reply sent")}>Reply</Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="settings">
          <Card className="p-6">
            <form
              className="space-y-5"
              onSubmit={(e) => { e.preventDefault(); toast.success("Course settings saved"); }}
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="title">Title</Label>
                  <Input id="title" defaultValue={course.title} />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="price">Price (USD)</Label>
                  <Input id="price" type="number" defaultValue={course.price} />
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <Label htmlFor="subtitle">Subtitle</Label>
                  <Input id="subtitle" defaultValue={course.subtitle} />
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <Label htmlFor="desc">Description</Label>
                  <Textarea id="desc" defaultValue={course.description} className="min-h-32" />
                </div>
              </div>

              <Separator />

              {[
                { label: "Issue certificates", body: "Learners receive a credential on completion", on: true },
                { label: "Allow Q&A", body: "Students can ask questions on any lesson", on: true },
                { label: "Enable free previews", body: "Non-enrolled visitors can watch preview lessons", on: true },
                { label: "Accept new enrolments", body: "Turn off to close the course to new learners", on: true },
              ].map((s) => (
                <div key={s.label} className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[13.5px] font-medium">{s.label}</p>
                    <p className="mt-0.5 text-[12.5px] text-muted-foreground">{s.body}</p>
                  </div>
                  <Switch defaultChecked={s.on} />
                </div>
              ))}

              <Button type="submit">Save settings</Button>
            </form>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
