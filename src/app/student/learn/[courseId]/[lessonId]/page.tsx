"use client";

import * as React from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft, ArrowRight, Check, CheckCircle2, ChevronLeft, Download, FileText, Lightbulb,
  List, Maximize, Pause, Play, Settings2, SkipBack, SkipForward, Target, Volume2, X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Avatar } from "@/components/ui/avatar";
import { Separator, Tabs, TabsContent, TabsList, TabsTrigger, TooltipProvider } from "@/components/ui/misc";
import { Textarea } from "@/components/ui/input";
import { adjacentLessons, allLessons, courseById, findLesson, totalMinutes } from "@/data/courses";
import { instructorById } from "@/data/people";
import { useApp } from "@/store/app-store";
import { cn, clamp, formatClock, formatDuration } from "@/lib/utils";
import { toast } from "sonner";

const typeIcon = { video: Play, reading: FileText, quiz: Target, lab: Settings2 } as const;

export default function LessonPlayerPage() {
  const { courseId, lessonId } = useParams<{ courseId: string; lessonId: string }>();
  const router = useRouter();
  const found = findLesson(courseId, lessonId);
  const {
    completeLesson, isLessonComplete, setLastLesson, enrollmentFor, enroll,
    isEnrolled, courseProgress, hydrated,
  } = useApp();

  const [playing, setPlaying] = React.useState(false);
  const [elapsed, setElapsed] = React.useState(0);
  const [note, setNote] = React.useState("");
  const [panelOpen, setPanelOpen] = React.useState(false);

  const course = found?.course;
  const lesson = found?.lesson;
  const durationSeconds = (lesson?.duration ?? 1) * 60;

  // Simulated playback — 40x speed so a demo lesson finishes in seconds.
  React.useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setElapsed((e) => {
        const next = e + 4;
        if (next >= durationSeconds) {
          setPlaying(false);
          return durationSeconds;
        }
        return next;
      });
    }, 100);
    return () => window.clearInterval(id);
  }, [playing, durationSeconds]);

  React.useEffect(() => {
    setElapsed(0);
    setPlaying(false);
    setNote("");
  }, [lessonId]);

  React.useEffect(() => {
    if (hydrated && course && !isEnrolled(course.id)) enroll(course.id);
  }, [hydrated, course, isEnrolled, enroll]);

  React.useEffect(() => {
    if (hydrated && course && lesson) setLastLesson(course.id, lesson.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated, courseId, lessonId]);

  if (!found || !course || !lesson) {
    return (
      <div className="py-20 text-center">
        <h1 className="font-display text-2xl font-semibold">Lesson not found</h1>
        <Button asChild className="mt-5"><Link href="/student/my-courses">Back to my courses</Link></Button>
      </div>
    );
  }

  const instructor = instructorById[course.instructorId];
  const { prev, next, index, total } = adjacentLessons(course, lesson.id);
  const completed = hydrated && isLessonComplete(course.id, lesson.id);
  const progress = hydrated ? courseProgress(course.id) : 0;
  const completedSet = new Set(enrollmentFor(course.id)?.completedLessonIds ?? []);
  const playPct = clamp((elapsed / durationSeconds) * 100, 0, 100);

  function markComplete() {
    const finished = completeLesson(course!.id, lesson!.id);
    if (finished) {
      toast.success("Course complete!", {
        description: "Pass the final assessment to unlock your certificate.",
      });
    } else {
      toast.success("Lesson complete", { description: next ? `Up next: ${next.title}` : "Nice work." });
    }
    if (next) {
      const href = next.type === "quiz" && next.quizId
        ? `/student/quiz/${next.quizId}`
        : `/student/learn/${course!.id}/${next.id}`;
      setTimeout(() => router.push(href), 420);
    }
  }

  const curriculum = (
    <div className="flex h-full flex-col">
      <div className="border-b border-border p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-[13.5px] font-semibold">{course.title}</p>
            <p className="mt-0.5 text-[11.5px] text-muted-foreground">
              {completedSet.size} of {total} lessons · {formatDuration(totalMinutes(course))}
            </p>
          </div>
          <Button variant="ghost" size="icon-sm" className="lg:hidden" onClick={() => setPanelOpen(false)} aria-label="Close">
            <X />
          </Button>
        </div>
        <Progress value={progress} tone="gradient" className="mt-3 h-1.5" />
      </div>

      <div className="flex-1 overflow-y-auto p-2">
        {course.modules.map((m, mi) => (
          <div key={m.id} className="mb-3">
            <p className="px-2.5 py-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Module {mi + 1} · {m.title}
            </p>
            <ul className="space-y-0.5">
              {m.lessons.map((l) => {
                const Icon = typeIcon[l.type];
                const isCurrent = l.id === lesson.id;
                const isDone = completedSet.has(l.id);
                const href = l.type === "quiz" && l.quizId
                  ? `/student/quiz/${l.quizId}`
                  : `/student/learn/${course.id}/${l.id}`;
                return (
                  <li key={l.id}>
                    <Link
                      href={href}
                      onClick={() => setPanelOpen(false)}
                      className={cn(
                        "flex items-start gap-2.5 rounded-lg px-2.5 py-2.5 transition-colors",
                        isCurrent ? "bg-primary-soft" : "hover:bg-accent",
                      )}
                    >
                      <span className={cn(
                        "mt-0.5 grid size-6 shrink-0 place-items-center rounded-md",
                        isDone ? "bg-success/12 text-success" : isCurrent ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
                      )}>
                        {isDone ? <Check className="size-3.5" strokeWidth={3} /> : <Icon className="size-3" />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className={cn("block text-[13px] leading-snug", isCurrent ? "font-semibold text-accent-foreground" : isDone && "text-muted-foreground")}>
                          {l.title}
                        </span>
                        <span className="mt-0.5 block text-[11px] text-muted-foreground">
                          {l.type === "quiz" ? "Assessment" : l.type === "lab" ? "Lab" : l.type === "reading" ? "Reading" : "Video"} · {formatDuration(l.duration)}
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <TooltipProvider>
      <div className="-mx-4 -my-6 sm:-mx-6 sm:-my-8">
        {/* top bar */}
        <div className="flex items-center gap-3 border-b border-border bg-card px-4 py-3 sm:px-6">
          <Button asChild variant="ghost" size="sm" className="-ml-2 shrink-0">
            <Link href={`/student/courses/${course.id}`}><ChevronLeft /> <span className="hidden sm:inline">Course</span></Link>
          </Button>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13.5px] font-semibold">{lesson.title}</p>
            <p className="truncate text-[11.5px] text-muted-foreground">
              Lesson {index + 1} of {total} · {course.title}
            </p>
          </div>
          <Badge variant={completed ? "success" : "muted"} className="hidden shrink-0 sm:inline-flex">
            {completed ? <><CheckCircle2 className="size-3" /> Completed</> : `${progress}% course progress`}
          </Badge>
          <Button variant="outline" size="sm" className="shrink-0 lg:hidden" onClick={() => setPanelOpen(true)}>
            <List /> Contents
          </Button>
        </div>

        <div className="grid lg:grid-cols-[1fr_340px]">
          {/* ------------------------------------------------- player */}
          <div className="min-w-0">
            <div className="relative aspect-video w-full overflow-hidden bg-[oklch(0.16_0.02_265)]">
              {/* simulated video surface */}
              <div
                className="absolute inset-0 opacity-70"
                style={{
                  background: `radial-gradient(circle at 30% 30%, oklch(0.42 0.16 ${course.hue}), transparent 55%), radial-gradient(circle at 72% 68%, oklch(0.36 0.15 ${(course.hue + 50) % 360}), transparent 55%)`,
                }}
              />
              <div className="absolute inset-0 grid-bg opacity-[0.08]" />

              <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
                <Badge className="bg-white/15 text-white backdrop-blur-sm">
                  {lesson.type === "lab" ? "Hands-on lab" : lesson.type === "reading" ? "Reading" : "Video lesson"}
                </Badge>
                <h2 className="mt-4 max-w-2xl font-display text-xl font-semibold text-white sm:text-2xl">{lesson.title}</h2>
                <p className="mt-2 max-w-xl text-[13.5px] leading-relaxed text-white/70">{lesson.description}</p>

                <button
                  onClick={() => setPlaying((p) => !p)}
                  className="mt-7 grid size-16 place-items-center rounded-full bg-white/95 text-primary shadow-2xl transition-transform duration-300 hover:scale-110"
                  aria-label={playing ? "Pause" : "Play"}
                >
                  {playing ? <Pause className="size-7 fill-current" /> : <Play className="ml-1 size-7 fill-current" />}
                </button>
                {playPct >= 100 && (
                  <p className="mt-4 text-[12.5px] text-white/75">Playback finished — mark the lesson complete below.</p>
                )}
              </div>

              {/* controls */}
              <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(to_top,oklch(0_0_0/0.85),transparent)] p-4">
                <div
                  className="group relative h-1.5 cursor-pointer rounded-full bg-white/25"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    setElapsed(((e.clientX - rect.left) / rect.width) * durationSeconds);
                  }}
                >
                  <div className="h-full rounded-full bg-primary transition-[width] duration-100" style={{ width: `${playPct}%` }} />
                  <span
                    className="absolute top-1/2 size-3 -translate-y-1/2 rounded-full bg-white opacity-0 shadow transition-opacity group-hover:opacity-100"
                    style={{ left: `calc(${playPct}% - 6px)` }}
                  />
                </div>
                <div className="mt-3 flex items-center gap-3 text-white">
                  <button onClick={() => setElapsed((e) => Math.max(0, e - 10))} aria-label="Back 10 seconds"><SkipBack className="size-4" /></button>
                  <button onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause" : "Play"}>
                    {playing ? <Pause className="size-5 fill-current" /> : <Play className="size-5 fill-current" />}
                  </button>
                  <button onClick={() => setElapsed((e) => Math.min(durationSeconds, e + 10))} aria-label="Forward 10 seconds"><SkipForward className="size-4" /></button>
                  <Volume2 className="size-4" />
                  <span className="text-[12px] tabular-nums">
                    {formatClock(elapsed)} / {formatClock(durationSeconds)}
                  </span>
                  <span className="ml-auto flex items-center gap-3">
                    <span className="rounded border border-white/25 px-1.5 py-0.5 text-[10.5px]">1.0×</span>
                    <Settings2 className="size-4" />
                    <Maximize className="size-4" />
                  </span>
                </div>
              </div>
            </div>

            {/* under the player */}
            <div className="space-y-6 p-4 sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <Avatar name={instructor.name} hue={instructor.hue} />
                  <div>
                    <p className="text-[13.5px] font-semibold">{instructor.name}</p>
                    <p className="text-[12px] text-muted-foreground">{instructor.title}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {prev && (
                    <Button asChild variant="outline" size="sm">
                      <Link href={prev.type === "quiz" && prev.quizId ? `/student/quiz/${prev.quizId}` : `/student/learn/${course.id}/${prev.id}`}>
                        <ArrowLeft /> Previous
                      </Link>
                    </Button>
                  )}
                  <Button
                    variant={completed ? "outline" : "gradient"}
                    size="sm"
                    onClick={markComplete}
                    disabled={completed && !next}
                  >
                    {completed ? <><CheckCircle2 /> Completed</> : <><Check /> Mark complete</>}
                    {!completed && next && <ArrowRight />}
                  </Button>
                  {completed && next && (
                    <Button asChild size="sm">
                      <Link href={next.type === "quiz" && next.quizId ? `/student/quiz/${next.quizId}` : `/student/learn/${course.id}/${next.id}`}>
                        Next lesson <ArrowRight />
                      </Link>
                    </Button>
                  )}
                </div>
              </div>

              <Tabs defaultValue="overview">
                <TabsList>
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  {lesson.transcript && <TabsTrigger value="transcript">Transcript</TabsTrigger>}
                  <TabsTrigger value="notes">My notes</TabsTrigger>
                  <TabsTrigger value="resources">Resources</TabsTrigger>
                </TabsList>

                <TabsContent value="overview">
                  <div className="space-y-5">
                    <Card className="p-5">
                      <h3 className="text-[15px] font-semibold tracking-tight">About this lesson</h3>
                      <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{lesson.description}</p>
                    </Card>

                    {lesson.takeaways && (
                      <Card className="p-5">
                        <div className="flex items-center gap-2">
                          <Lightbulb className="size-4 text-warning" />
                          <h3 className="text-[15px] font-semibold tracking-tight">Key takeaways</h3>
                        </div>
                        <ul className="mt-3 space-y-2.5">
                          {lesson.takeaways.map((t) => (
                            <li key={t} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-foreground/85">
                              <Check className="mt-0.5 size-4 shrink-0 text-success" strokeWidth={2.5} />
                              {t}
                            </li>
                          ))}
                        </ul>
                      </Card>
                    )}

                    {next && (
                      <Card className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                        <div className="min-w-0">
                          <p className="text-[11.5px] font-medium uppercase tracking-wide text-muted-foreground">Up next</p>
                          <p className="mt-0.5 truncate text-[14px] font-semibold">{next.title}</p>
                          <p className="mt-0.5 text-[12px] text-muted-foreground">
                            {next.type === "quiz" ? "Assessment" : "Lesson"} · {formatDuration(next.duration)}
                          </p>
                        </div>
                        <Button asChild variant="outline" size="sm" className="shrink-0">
                          <Link href={next.type === "quiz" && next.quizId ? `/student/quiz/${next.quizId}` : `/student/learn/${course.id}/${next.id}`}>
                            Continue <ArrowRight />
                          </Link>
                        </Button>
                      </Card>
                    )}
                  </div>
                </TabsContent>

                {lesson.transcript && (
                  <TabsContent value="transcript">
                    <Card className="p-5">
                      <div className="space-y-3.5">
                        {lesson.transcript.map((p, i) => (
                          <p key={i} className="flex gap-4 text-[14px] leading-relaxed text-muted-foreground">
                            <span className="shrink-0 font-mono text-[11.5px] text-primary">
                              {formatClock((i * durationSeconds) / lesson.transcript!.length)}
                            </span>
                            <span>{p}</span>
                          </p>
                        ))}
                      </div>
                    </Card>
                  </TabsContent>
                )}

                <TabsContent value="notes">
                  <Card className="p-5">
                    <h3 className="text-[15px] font-semibold tracking-tight">Your notes</h3>
                    <p className="mt-1 text-[12.5px] text-muted-foreground">
                      Timestamped to {formatClock(elapsed)} in this lesson.
                    </p>
                    <Textarea
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Jot down what you want to remember…"
                      className="mt-3"
                    />
                    <div className="mt-3 flex justify-end">
                      <Button
                        size="sm"
                        disabled={!note.trim()}
                        onClick={() => {
                          toast.success("Note saved", { description: `Attached at ${formatClock(elapsed)}.` });
                          setNote("");
                        }}
                      >
                        Save note
                      </Button>
                    </div>
                  </Card>
                </TabsContent>

                <TabsContent value="resources">
                  <Card className="p-5">
                    <h3 className="text-[15px] font-semibold tracking-tight">Downloads</h3>
                    <ul className="mt-3 space-y-2">
                      {(lesson.resources ?? [
                        { label: `${lesson.title} — slides`, kind: "pdf" as const },
                        { label: "Lesson exercise files", kind: "code" as const },
                      ]).map((r) => (
                        <li key={r.label}>
                          <button
                            onClick={() => toast.info("Download unavailable", { description: "Files are not bundled in this demo build." })}
                            className="flex w-full items-center gap-3 rounded-lg border border-border p-3 text-left transition-colors hover:border-primary/25 hover:bg-accent"
                          >
                            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary">
                              {r.kind === "pdf" ? <FileText className="size-4" /> : <Download className="size-4" />}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-[13.5px] font-medium">{r.label}</span>
                              <span className="block text-[11.5px] uppercase text-muted-foreground">{r.kind}</span>
                            </span>
                            <Download className="size-4 shrink-0 text-muted-foreground" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>

          {/* ------------------------------------------- curriculum rail */}
          <aside className="hidden border-l border-border bg-card lg:block">
            <div className="sticky top-16 h-[calc(100dvh-4rem)]">{curriculum}</div>
          </aside>
        </div>

        {/* mobile curriculum sheet */}
        {panelOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 animate-fade-in bg-foreground/40 backdrop-blur-[2px]" onClick={() => setPanelOpen(false)} />
            <div className="absolute inset-y-0 right-0 flex w-[19rem] animate-slide-in-left flex-col border-l border-border bg-card">
              {curriculum}
            </div>
          </div>
        )}
      </div>
    </TooltipProvider>
  );
}
