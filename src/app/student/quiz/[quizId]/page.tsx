"use client";

import * as React from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  Award, Check, ChevronLeft, ChevronRight, Clock, Flag, RotateCcw, Target, Timer, Trophy, X, XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Progress, ProgressRing } from "@/components/ui/progress";
import { Separator } from "@/components/ui/misc";
import { MetricPill } from "@/components/shared/ui-bits";
import { quizById } from "@/data/quizzes";
import { allLessons, courseById } from "@/data/courses";
import { useApp } from "@/store/app-store";
import { cn, formatClock } from "@/lib/utils";
import { toast } from "sonner";

type Phase = "intro" | "taking" | "result";

export default function QuizPage() {
  const { quizId } = useParams<{ quizId: string }>();
  const router = useRouter();
  const quiz = quizById[quizId];
  const { recordAttempt, attemptsFor, completeLesson, isLessonComplete, certificateFor, courseProgress, hydrated } = useApp();

  const [phase, setPhase] = React.useState<Phase>("intro");
  const [current, setCurrent] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<string, string>>({});
  const [seconds, setSeconds] = React.useState(0);
  const [result, setResult] = React.useState<{ score: number; correct: number; passed: boolean } | null>(null);

  React.useEffect(() => {
    if (phase !== "taking") return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  if (!quiz) {
    return (
      <div className="py-20 text-center">
        <h1 className="font-display text-2xl font-semibold">Assessment not found</h1>
        <Button asChild className="mt-5"><Link href="/student/my-courses">Back to my courses</Link></Button>
      </div>
    );
  }

  const course = courseById[quiz.courseId];
  const lesson = allLessons(course).find((l) => l.quizId === quiz.id);
  const previous = hydrated ? attemptsFor(quiz.id) : [];
  const best = previous.sort((a, b) => b.score - a.score)[0];
  const question = quiz.questions[current];
  const answeredCount = Object.keys(answers).length;
  const isFinal = quiz.id.endsWith("-final");

  function submit() {
    const correct = quiz.questions.filter((q) => answers[q.id] === q.correctOptionId).length;
    const score = Math.round((correct / quiz.questions.length) * 100);
    const passed = score >= quiz.passingScore;

    recordAttempt({
      quizId: quiz.id,
      courseId: quiz.courseId,
      score,
      correct,
      total: quiz.questions.length,
      passed,
      takenAt: new Date().toISOString(),
      answers,
      durationSeconds: seconds,
    });

    if (passed && lesson && !isLessonComplete(course.id, lesson.id)) {
      completeLesson(course.id, lesson.id);
    }

    setResult({ score, correct, passed });
    setPhase("result");
    window.scrollTo({ top: 0, behavior: "smooth" });

    if (passed) toast.success(`Passed with ${score}%`, { description: `${correct} of ${quiz.questions.length} correct.` });
    else toast.error(`Scored ${score}%`, { description: `You need ${quiz.passingScore}% to pass. Review and try again.` });
  }

  function restart() {
    setAnswers({});
    setCurrent(0);
    setSeconds(0);
    setResult(null);
    setPhase("taking");
  }

  /* -------------------------------------------------------- intro */
  if (phase === "intro") {
    return (
      <div className="mx-auto max-w-3xl space-y-6">
        <Button asChild variant="ghost" size="sm" className="-ml-2">
          <Link href={`/student/courses/${course.id}`}><ChevronLeft /> Back to course</Link>
        </Button>

        <Card className="overflow-hidden">
          <div
            className="relative px-6 py-10 text-center"
            style={{ background: `linear-gradient(135deg, oklch(0.55 0.19 ${course.hue}), oklch(0.42 0.17 ${(course.hue + 46) % 360}))` }}
          >
            <div className="absolute inset-0 grid-bg opacity-[0.12]" />
            <div className="relative">
              <span className="grid size-14 place-items-center rounded-2xl bg-white/18 text-white ring-1 ring-white/25 mx-auto">
                <Target className="size-7" />
              </span>
              <Badge className="mt-4 bg-white/18 text-white backdrop-blur-sm">
                {isFinal ? "Final assessment" : "Module checkpoint"}
              </Badge>
              <h1 className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">{quiz.title}</h1>
              <p className="mx-auto mt-2 max-w-lg text-[14px] leading-relaxed text-white/80">{quiz.description}</p>
            </div>
          </div>

          <div className="space-y-5 p-6">
            <div className="grid gap-3 sm:grid-cols-4">
              <MetricPill icon={Target} label="Questions" value={quiz.questions.length} />
              <MetricPill icon={Timer} label="Time limit" value={`${quiz.timeLimitMinutes}m`} />
              <MetricPill icon={Trophy} label="Pass mark" value={`${quiz.passingScore}%`} />
              <MetricPill icon={RotateCcw} label="Attempts" value="Unlimited" />
            </div>

            {best && (
              <div className="flex items-center gap-4 rounded-xl border border-border bg-muted/40 p-4">
                <ProgressRing value={best.score} size={56} stroke={5} tone={best.passed ? "var(--success)" : "var(--destructive)"} />
                <div className="min-w-0">
                  <p className="text-[13.5px] font-semibold">
                    Your best: {best.score}% {best.passed ? "— passed" : "— not passed"}
                  </p>
                  <p className="mt-0.5 text-[12px] text-muted-foreground">
                    {previous.length} previous {previous.length === 1 ? "attempt" : "attempts"} · {best.correct}/{best.total} correct
                  </p>
                </div>
              </div>
            )}

            <div className="rounded-xl border border-border p-4">
              <p className="text-[13px] font-semibold">Before you start</p>
              <ul className="mt-2.5 space-y-2">
                {[
                  "Every question is multiple choice with exactly one correct answer.",
                  "You can move freely between questions and change answers before submitting.",
                  `A score of ${quiz.passingScore}% or higher marks this ${isFinal ? "course assessment" : "checkpoint"} complete.`,
                  isFinal
                    ? "Passing this with the full curriculum complete issues your certificate."
                    : "Every answer comes with a written explanation on the results screen.",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2.5 text-[13px] leading-relaxed text-muted-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-success" strokeWidth={2.5} />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <Button size="lg" variant="gradient" className="w-full" onClick={() => setPhase("taking")}>
              {best ? "Retake assessment" : "Start assessment"} <ChevronRight />
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  /* ------------------------------------------------------- taking */
  if (phase === "taking") {
    const selected = answers[question.id];
    return (
      <div className="mx-auto max-w-3xl space-y-5">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-[13px] font-semibold">{quiz.title}</p>
            <p className="truncate text-[11.5px] text-muted-foreground">{course.title}</p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Badge variant={seconds > quiz.timeLimitMinutes * 60 ? "danger" : "muted"}>
              <Clock className="size-3" /> {formatClock(seconds)}
            </Badge>
            <Button variant="ghost" size="sm" onClick={() => setPhase("intro")}><X /> Exit</Button>
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between text-[12px]">
            <span className="font-medium">Question {current + 1} of {quiz.questions.length}</span>
            <span className="text-muted-foreground">{answeredCount} answered</span>
          </div>
          <Progress value={((current + 1) / quiz.questions.length) * 100} tone="gradient" className="h-1.5" />
        </div>

        <Card className="p-6">
          <div className="flex items-start gap-3">
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary text-[13px] font-semibold text-primary-foreground">
              {current + 1}
            </span>
            <h2 className="pt-1 text-[16.5px] font-semibold leading-snug tracking-tight">{question.prompt}</h2>
          </div>

          <div className="mt-5 space-y-2.5">
            {question.options.map((o, i) => {
              const active = selected === o.id;
              return (
                <button
                  key={o.id}
                  onClick={() => setAnswers((a) => ({ ...a, [question.id]: o.id }))}
                  className={cn(
                    "flex w-full items-start gap-3 rounded-xl border p-4 text-left transition-all duration-200",
                    active
                      ? "border-primary bg-primary-soft elev-1"
                      : "border-border bg-card hover:border-primary/30 hover:bg-accent/40",
                  )}
                >
                  <span className={cn(
                    "grid size-6.5 shrink-0 place-items-center rounded-full border-2 text-[11.5px] font-semibold transition-colors",
                    active ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground",
                  )}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span className="text-[14px] leading-relaxed text-foreground/90">{o.text}</span>
                </button>
              );
            })}
          </div>
        </Card>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button variant="outline" disabled={current === 0} onClick={() => setCurrent((c) => c - 1)}>
            <ChevronLeft /> Previous
          </Button>

          <div className="order-last flex w-full flex-wrap justify-center gap-1.5 sm:order-none sm:w-auto">
            {quiz.questions.map((q, i) => (
              <button
                key={q.id}
                onClick={() => setCurrent(i)}
                aria-label={`Go to question ${i + 1}`}
                className={cn(
                  "size-7 rounded-md text-[11.5px] font-semibold transition-colors",
                  i === current
                    ? "bg-primary text-primary-foreground"
                    : answers[q.id]
                      ? "bg-primary-soft text-accent-foreground"
                      : "bg-muted text-muted-foreground hover:bg-accent",
                )}
              >
                {i + 1}
              </button>
            ))}
          </div>

          {current === quiz.questions.length - 1 ? (
            <Button variant="gradient" disabled={answeredCount < quiz.questions.length} onClick={submit}>
              <Flag /> Submit ({answeredCount}/{quiz.questions.length})
            </Button>
          ) : (
            <Button onClick={() => setCurrent((c) => c + 1)}>Next <ChevronRight /></Button>
          )}
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------- result */
  const r = result!;
  const certificate = certificateFor(course.id);
  const courseDone = courseProgress(course.id) === 100;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Card className="overflow-hidden">
        <div className={cn("relative px-6 py-10 text-center", r.passed ? "bg-[linear-gradient(135deg,oklch(0.55_0.15_155),oklch(0.42_0.13_178))]" : "bg-[linear-gradient(135deg,oklch(0.55_0.18_28),oklch(0.42_0.15_12))]")}>
          <div className="absolute inset-0 grid-bg opacity-[0.12]" />
          <div className="relative">
            <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-white/18 text-white ring-1 ring-white/25">
              {r.passed ? <Trophy className="size-8" /> : <XCircle className="size-8" />}
            </span>
            <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-white">
              {r.passed ? "Assessment passed" : "Not quite there"}
            </h1>
            <p className="mt-2 text-[14.5px] text-white/85">
              {r.passed
                ? `You scored ${r.score}% — comfortably above the ${quiz.passingScore}% pass mark.`
                : `You scored ${r.score}%. You need ${quiz.passingScore}% to pass — the explanations below show where to focus.`}
            </p>
          </div>
        </div>

        <div className="p-6">
          <div className="flex flex-col items-center gap-6 sm:flex-row">
            <ProgressRing
              value={r.score}
              size={116}
              stroke={9}
              tone={r.passed ? "var(--success)" : "var(--destructive)"}
            >
              <span className="text-center">
                <span className="block font-display text-2xl font-bold">{r.score}%</span>
                <span className="block text-[10.5px] text-muted-foreground">score</span>
              </span>
            </ProgressRing>

            <div className="grid flex-1 gap-3 sm:grid-cols-3">
              <MetricPill icon={Check} label="Correct" value={`${r.correct}/${quiz.questions.length}`} />
              <MetricPill icon={Clock} label="Time taken" value={formatClock(seconds)} />
              <MetricPill icon={Trophy} label="Pass mark" value={`${quiz.passingScore}%`} />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <Button variant="outline" onClick={restart}><RotateCcw /> Retake</Button>
            <Button asChild variant="outline">
              <Link href={`/student/courses/${course.id}`}>Back to course</Link>
            </Button>
            {r.passed && isFinal && courseDone && certificate && (
              <Button asChild variant="gradient">
                <Link href={`/student/certificates/${course.id}`}><Award /> View your certificate</Link>
              </Button>
            )}
            {r.passed && isFinal && !courseDone && (
              <Button asChild>
                <Link href={`/student/courses/${course.id}`}>Finish remaining lessons</Link>
              </Button>
            )}
            <Button asChild variant="ghost">
              <Link href="/student/progress">View progress</Link>
            </Button>
          </div>
        </div>
      </Card>

      {/* review */}
      <div className="space-y-4">
        <h2 className="font-display text-lg font-semibold tracking-tight">Answer review</h2>
        {quiz.questions.map((q, i) => {
          const given = answers[q.id];
          const correct = given === q.correctOptionId;
          return (
            <Card key={q.id} className="p-5">
              <div className="flex items-start gap-3">
                <span className={cn(
                  "grid size-7 shrink-0 place-items-center rounded-lg",
                  correct ? "bg-success/12 text-success" : "bg-destructive/10 text-destructive",
                )}>
                  {correct ? <Check className="size-4" strokeWidth={3} /> : <X className="size-4" strokeWidth={3} />}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[11.5px] font-medium uppercase tracking-wide text-muted-foreground">Question {i + 1}</p>
                  <p className="mt-1 text-[14.5px] font-semibold leading-snug">{q.prompt}</p>

                  <div className="mt-3 space-y-1.5">
                    {q.options.map((o) => {
                      const isCorrect = o.id === q.correctOptionId;
                      const isGiven = o.id === given;
                      return (
                        <div
                          key={o.id}
                          className={cn(
                            "flex items-start gap-2.5 rounded-lg border px-3 py-2 text-[13.5px] leading-relaxed",
                            isCorrect
                              ? "border-success/35 bg-success/8 text-foreground"
                              : isGiven
                                ? "border-destructive/35 bg-destructive/8 text-foreground"
                                : "border-transparent text-muted-foreground",
                          )}
                        >
                          {isCorrect ? (
                            <Check className="mt-0.5 size-4 shrink-0 text-success" strokeWidth={2.5} />
                          ) : isGiven ? (
                            <X className="mt-0.5 size-4 shrink-0 text-destructive" strokeWidth={2.5} />
                          ) : (
                            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-muted-foreground/40" />
                          )}
                          <span>{o.text}</span>
                          {isGiven && !isCorrect && (
                            <Badge variant="danger" size="sm" className="ml-auto shrink-0">Your answer</Badge>
                          )}
                          {isCorrect && (
                            <Badge variant="success" size="sm" className="ml-auto shrink-0">Correct</Badge>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <Separator className="my-3" />
                  <p className="text-[13px] leading-relaxed text-muted-foreground">
                    <span className="font-semibold text-foreground">Why: </span>{q.explanation}
                  </p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
