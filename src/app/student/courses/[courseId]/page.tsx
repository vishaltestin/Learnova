"use client";

import * as React from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  Award, BadgeCheck, BookOpen, Check, ChevronLeft, Clock, Download, FileText,
  Globe, Heart, Infinity as InfinityIcon, Play, Share2, ShieldCheck, Signal, Star, Target, Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Avatar } from "@/components/ui/avatar";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
  Separator, Tabs, TabsContent, TabsList, TabsTrigger,
} from "@/components/ui/misc";
import { CourseCover } from "@/components/shared/course-cover";
import { Stars, MetricPill } from "@/components/shared/ui-bits";
import { CourseCard } from "@/components/shared/course-card";
import { allLessons, courseById, courses, lessonCount, reviewsByCourse, totalMinutes } from "@/data/courses";
import { instructorById } from "@/data/people";
import { useApp } from "@/store/app-store";
import { cn, formatDuration, formatNumber, formatDate, pct } from "@/lib/utils";
import { toast } from "sonner";

const lessonTypeIcon = { video: Play, reading: FileText, quiz: Target, lab: Signal } as const;

export default function CourseDetailPage() {
  const { courseId } = useParams<{ courseId: string }>();
  const router = useRouter();
  const course = courseById[courseId];
  const {
    isEnrolled, enroll, courseProgress, isLessonComplete, enrollmentFor,
    isWishlisted, toggleWishlist, certificateFor, hydrated,
  } = useApp();

  if (!course) {
    return (
      <div className="py-20 text-center">
        <h1 className="font-display text-2xl font-semibold">Course not found</h1>
        <Button asChild className="mt-5"><Link href="/student/courses">Back to catalogue</Link></Button>
      </div>
    );
  }

  const instructor = instructorById[course.instructorId];
  const reviews = reviewsByCourse[course.id] ?? [];
  const enrolled = hydrated && isEnrolled(course.id);
  const progress = hydrated ? courseProgress(course.id) : 0;
  const enrollment = enrollmentFor(course.id);
  const certificate = certificateFor(course.id);
  const flat = allLessons(course);
  const completedSet = new Set(enrollment?.completedLessonIds ?? []);
  const nextLesson = flat.find((l) => !completedSet.has(l.id)) ?? flat[0];

  const ratingBuckets = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: Math.round(course.reviewCount * [0.76, 0.17, 0.04, 0.02, 0.01][5 - star]),
  }));

  const related = courses
    .filter((c) => c.id !== course.id && (c.category === course.category || c.instructorId === course.instructorId))
    .slice(0, 4);

  function handleEnroll() {
    enroll(course.id);
    toast.success("You're enrolled", {
      description: `${course.title} has been added to your courses.`,
      action: { label: "Start now", onClick: () => router.push(`/student/learn/${course.id}/${flat[0].id}`) },
    });
  }

  return (
    <div className="space-y-8">
      <Button asChild variant="ghost" size="sm" className="-ml-2">
        <Link href="/student/courses"><ChevronLeft /> Back to catalogue</Link>
      </Button>

      {/* ------------------------------------------------------ hero */}
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="soft">{course.category}</Badge>
            <Badge variant="outline">{course.level}</Badge>
            {course.bestseller && <Badge className="bg-warning text-warning-foreground">Bestseller</Badge>}
            {course.trending && <Badge variant="info">Trending</Badge>}
          </div>

          <h1 className="mt-4 font-display text-[28px] font-bold leading-tight tracking-tight sm:text-4xl">
            {course.title}
          </h1>
          <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-muted-foreground">{course.subtitle}</p>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px]">
            <span className="inline-flex items-center gap-1.5">
              <Stars rating={course.rating} />
              <span className="font-semibold">{course.rating}</span>
              <span className="text-muted-foreground">({formatNumber(course.reviewCount)} reviews)</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-muted-foreground">
              <Users className="size-4" />{formatNumber(course.studentCount)} learners
            </span>
            <span className="inline-flex items-center gap-1.5 text-muted-foreground">
              <Globe className="size-4" />{course.language}
            </span>
            <span className="inline-flex items-center gap-1.5 text-muted-foreground">
              <Clock className="size-4" />Updated {formatDate(course.updatedAt)}
            </span>
          </div>

          <Link
            href="/student/courses"
            className="mt-5 inline-flex items-center gap-3 rounded-xl border border-border bg-card p-3 pr-5 transition-colors hover:border-primary/25"
          >
            <Avatar name={instructor.name} hue={instructor.hue} size="lg" />
            <span>
              <span className="block text-[11.5px] text-muted-foreground">Created by</span>
              <span className="block text-[14px] font-semibold">{instructor.name}</span>
              <span className="block text-[12px] text-muted-foreground">{instructor.title}</span>
            </span>
          </Link>
        </div>

        {/* purchase / progress card */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Card className="overflow-hidden elev-2">
            <div className="relative">
              <CourseCover hue={course.hue} category={course.category} title={course.title} className="h-44" />
              <button
                onClick={() => router.push(`/student/learn/${course.id}/${nextLesson.id}`)}
                className="absolute inset-0 grid place-items-center transition-colors hover:bg-black/10"
                aria-label="Preview course"
              >
                <span className="grid size-14 place-items-center rounded-full bg-white/95 text-primary shadow-lg transition-transform duration-300 hover:scale-110">
                  <Play className="size-6 fill-current" />
                </span>
              </button>
            </div>

            <div className="space-y-4 p-5">
              {enrolled ? (
                <>
                  <div>
                    <div className="flex items-center justify-between text-[13px]">
                      <span className="font-semibold">{progress}% complete</span>
                      <span className="text-muted-foreground">
                        {completedSet.size}/{flat.length} lessons
                      </span>
                    </div>
                    <Progress value={progress} tone="gradient" className="mt-2" />
                  </div>
                  <Button asChild size="lg" variant="gradient" className="w-full">
                    <Link href={`/student/learn/${course.id}/${nextLesson.id}`}>
                      <Play className="fill-current" />
                      {progress === 0 ? "Start course" : progress === 100 ? "Review course" : "Continue learning"}
                    </Link>
                  </Button>
                  {certificate && (
                    <Button asChild variant="outline" className="w-full">
                      <Link href={`/student/certificates/${course.id}`}>
                        <Award /> View certificate
                      </Link>
                    </Button>
                  )}
                </>
              ) : (
                <>
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-display text-3xl font-bold tracking-tight">${course.price}</span>
                    {course.originalPrice && (
                      <>
                        <span className="text-[15px] text-muted-foreground line-through">${course.originalPrice}</span>
                        <Badge variant="success" size="sm">
                          {Math.round((1 - course.price / course.originalPrice) * 100)}% off
                        </Badge>
                      </>
                    )}
                  </div>
                  <Button size="lg" variant="gradient" className="w-full" onClick={handleEnroll}>
                    Enrol now
                  </Button>
                  <Button variant="outline" className="w-full" onClick={() => toggleWishlist(course.id)}>
                    <Heart className={cn(hydrated && isWishlisted(course.id) && "fill-destructive text-destructive")} />
                    {hydrated && isWishlisted(course.id) ? "Saved for later" : "Save for later"}
                  </Button>
                  <p className="text-center text-[12px] text-muted-foreground">30-day money-back guarantee</p>
                </>
              )}

              <Separator />

              <ul className="space-y-2.5 text-[13px]">
                {[
                  { icon: Play, text: `${flat.filter((l) => l.type === "video").length} video lessons` },
                  { icon: Signal, text: `${flat.filter((l) => l.type === "lab").length} hands-on labs` },
                  { icon: Target, text: `${flat.filter((l) => l.type === "quiz").length} scored assessments` },
                  { icon: Clock, text: `${formatDuration(totalMinutes(course))} of content` },
                  { icon: InfinityIcon, text: "Lifetime access" },
                  { icon: Award, text: "Certificate of completion" },
                ].map((f) => (
                  <li key={f.text} className="flex items-center gap-2.5 text-muted-foreground">
                    <f.icon className="size-4 shrink-0 text-primary" />
                    <span className="text-foreground/85">{f.text}</span>
                  </li>
                ))}
              </ul>

              <Separator />

              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="flex-1"
                  onClick={() => toast.success("Link copied", { description: "Share link copied to your clipboard." })}
                >
                  <Share2 /> Share
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="flex-1"
                  onClick={() => toast.info("Gifting is disabled in this demo")}
                >
                  <Download /> Gift
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* ---------------------------------------------------- stats */}
      <div className="grid gap-3 sm:grid-cols-4">
        <MetricPill icon={BookOpen} label="Lessons" value={lessonCount(course)} />
        <MetricPill icon={Clock} label="Total length" value={formatDuration(totalMinutes(course))} />
        <MetricPill icon={Signal} label="Level" value={course.level} />
        <MetricPill icon={Users} label="Enrolled" value={formatNumber(course.studentCount, true)} />
      </div>

      {/* ----------------------------------------------------- tabs */}
      <Tabs defaultValue="overview">
        <TabsList className="w-full overflow-x-auto sm:w-auto">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
          <TabsTrigger value="instructor">Instructor</TabsTrigger>
          <TabsTrigger value="reviews">Reviews</TabsTrigger>
        </TabsList>

        {/* overview */}
        <TabsContent value="overview">
          <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
            <div className="space-y-6">
              <Card className="p-6">
                <h2 className="font-display text-lg font-semibold tracking-tight">What you&apos;ll learn</h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {course.outcomes.map((o) => (
                    <div key={o} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 size-4 shrink-0 text-success" strokeWidth={2.5} />
                      <span className="text-[13.5px] leading-relaxed text-foreground/85">{o}</span>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-6">
                <h2 className="font-display text-lg font-semibold tracking-tight">About this course</h2>
                <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">{course.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {course.tags.map((t) => <Badge key={t} variant="secondary">{t}</Badge>)}
                </div>
              </Card>

              <Card className="p-6">
                <h2 className="font-display text-lg font-semibold tracking-tight">Requirements</h2>
                <ul className="mt-3 space-y-2.5">
                  {course.requirements.map((r) => (
                    <li key={r} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-muted-foreground">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-muted-foreground/50" />
                      {r}
                    </li>
                  ))}
                </ul>
              </Card>
            </div>

            <div className="space-y-4">
              <Card className="p-5">
                <h3 className="text-[14px] font-semibold">This course includes</h3>
                <ul className="mt-3.5 space-y-3">
                  {[
                    { icon: ShieldCheck, title: "Verified assessments", body: "Scored quizzes with per-question explanations" },
                    { icon: Award, title: "Certificate", body: "Issued on completion with a credential ID" },
                    { icon: InfinityIcon, title: "Lifetime access", body: "Including all future curriculum updates" },
                    { icon: Download, title: "Resources", body: "Cheat sheets, starter repos and reference material" },
                  ].map((f) => (
                    <li key={f.title} className="flex gap-3">
                      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary">
                        <f.icon className="size-4" />
                      </span>
                      <span>
                        <span className="block text-[13px] font-medium">{f.title}</span>
                        <span className="block text-[12px] leading-relaxed text-muted-foreground">{f.body}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* curriculum */}
        <TabsContent value="curriculum">
          <Card className="p-6">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-semibold tracking-tight">Curriculum</h2>
                <p className="mt-1 text-[13px] text-muted-foreground">
                  {course.modules.length} modules · {flat.length} lessons · {formatDuration(totalMinutes(course))}
                </p>
              </div>
              {enrolled && (
                <Badge variant="success">{completedSet.size} of {flat.length} completed</Badge>
              )}
            </div>

            <Accordion type="multiple" defaultValue={[course.modules[0].id]} className="mt-4">
              {course.modules.map((m, mi) => {
                const done = m.lessons.filter((l) => completedSet.has(l.id)).length;
                return (
                  <AccordionItem key={m.id} value={m.id}>
                    <AccordionTrigger>
                      <div className="flex min-w-0 flex-1 items-center gap-3">
                        <span className={cn(
                          "grid size-8 shrink-0 place-items-center rounded-lg text-[12px] font-semibold",
                          done === m.lessons.length && enrolled ? "bg-success/12 text-success" : "bg-muted text-muted-foreground",
                        )}>
                          {done === m.lessons.length && enrolled ? <Check className="size-4" strokeWidth={3} /> : mi + 1}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-[14px] font-semibold">{m.title}</p>
                          <p className="truncate text-[12px] font-normal text-muted-foreground">{m.summary}</p>
                        </div>
                      </div>
                      <span className="ml-auto shrink-0 pr-3 text-[12px] font-normal text-muted-foreground">
                        {m.lessons.length} lessons · {formatDuration(m.lessons.reduce((s, l) => s + l.duration, 0))}
                      </span>
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="space-y-1">
                        {m.lessons.map((l) => {
                          const Icon = lessonTypeIcon[l.type];
                          const complete = enrolled && isLessonComplete(course.id, l.id);
                          const locked = !enrolled && !l.preview;
                          const href = l.type === "quiz" && l.quizId
                            ? `/student/quiz/${l.quizId}`
                            : `/student/learn/${course.id}/${l.id}`;
                          const inner = (
                            <>
                              <span className={cn(
                                "grid size-7 shrink-0 place-items-center rounded-md",
                                complete ? "bg-success/12 text-success" : "bg-muted text-muted-foreground",
                              )}>
                                {complete ? <Check className="size-3.5" strokeWidth={3} /> : <Icon className="size-3.5" />}
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className={cn("block truncate text-[13.5px]", complete ? "text-muted-foreground" : "text-foreground")}>
                                  {l.title}
                                </span>
                                <span className="block truncate text-[11.5px] text-muted-foreground">{l.description}</span>
                              </span>
                              {l.preview && !enrolled && <Badge variant="soft" size="sm">Preview</Badge>}
                              <span className="shrink-0 text-[11.5px] tabular-nums text-muted-foreground">
                                {formatDuration(l.duration)}
                              </span>
                            </>
                          );
                          return (
                            <li key={l.id}>
                              {locked ? (
                                <div className="flex cursor-not-allowed items-center gap-3 rounded-lg px-2.5 py-2.5 opacity-55">{inner}</div>
                              ) : (
                                <Link href={href} className="flex items-center gap-3 rounded-lg px-2.5 py-2.5 transition-colors hover:bg-accent">
                                  {inner}
                                </Link>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </Card>
        </TabsContent>

        {/* instructor */}
        <TabsContent value="instructor">
          <Card className="p-6">
            <div className="flex flex-col gap-5 sm:flex-row">
              <Avatar name={instructor.name} hue={instructor.hue} size="2xl" />
              <div className="min-w-0 flex-1">
                <h2 className="font-display text-xl font-semibold tracking-tight">{instructor.name}</h2>
                <p className="mt-0.5 text-[13.5px] text-muted-foreground">{instructor.title} · {instructor.location}</p>
                <div className="mt-4 grid gap-3 sm:grid-cols-4">
                  <MetricPill icon={Star} label="Rating" value={instructor.rating} />
                  <MetricPill icon={Users} label="Learners" value={formatNumber(instructor.students, true)} />
                  <MetricPill icon={BookOpen} label="Courses" value={instructor.courses} />
                  <MetricPill icon={BadgeCheck} label="Reply rate" value={`${instructor.responseRate}%`} />
                </div>
                <p className="mt-5 text-[14.5px] leading-relaxed text-muted-foreground">{instructor.bio}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {instructor.expertise.map((e) => <Badge key={e} variant="secondary">{e}</Badge>)}
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* reviews */}
        <TabsContent value="reviews">
          <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
            <Card className="h-fit p-6 text-center">
              <p className="font-display text-5xl font-bold tracking-tight">{course.rating}</p>
              <div className="mt-2 flex justify-center"><Stars rating={course.rating} size={18} /></div>
              <p className="mt-1.5 text-[12.5px] text-muted-foreground">{formatNumber(course.reviewCount)} reviews</p>
              <div className="mt-5 space-y-2">
                {ratingBuckets.map((b) => (
                  <div key={b.star} className="flex items-center gap-2.5">
                    <span className="w-8 shrink-0 text-left text-[11.5px] text-muted-foreground">{b.star}★</span>
                    <Progress value={pct(b.count, course.reviewCount)} tone="warning" className="h-1.5 flex-1" />
                    <span className="w-9 shrink-0 text-right text-[11px] tabular-nums text-muted-foreground">
                      {pct(b.count, course.reviewCount)}%
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            <div className="space-y-4">
              {reviews.map((r) => (
                <Card key={r.id} className="p-5">
                  <div className="flex items-start gap-3.5">
                    <Avatar name={r.author} hue={r.hue} />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <span className="text-[14px] font-semibold">{r.author}</span>
                        <Stars rating={r.rating} size={13} />
                        <span className="text-[11.5px] text-muted-foreground">{formatDate(r.date)}</span>
                      </div>
                      <p className="mt-2 text-[14px] font-medium">{r.title}</p>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">{r.body}</p>
                      <button
                        onClick={() => toast.success("Thanks for the feedback")}
                        className="mt-3 text-[12px] text-muted-foreground transition-colors hover:text-primary"
                      >
                        Helpful ({r.helpful})
                      </button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* -------------------------------------------------- related */}
      <section>
        <h2 className="mb-4 font-display text-lg font-semibold tracking-tight">Students also viewed</h2>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {related.map((c) => (
            <CourseCard key={c.id} course={c} progress={hydrated && isEnrolled(c.id) ? courseProgress(c.id) : undefined} />
          ))}
        </div>
      </section>
    </div>
  );
}
