"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight, Award, BarChart3, Check, ChevronRight, Clock, Globe2, LayoutDashboard,
  Play, Quote, ShieldCheck, Sparkles, Star, Users, Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger, TooltipProvider } from "@/components/ui/misc";
import { Logo, Stars } from "@/components/shared/ui-bits";
import { CourseCard } from "@/components/shared/course-card";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { courses } from "@/data/courses";
import { instructors } from "@/data/people";
import { formatNumber } from "@/lib/utils";

const featured = ["c-react", "c-uxui", "c-ds", "c-aws"];

const stats = [
  { label: "Active learners", value: "131,900+" },
  { label: "Expert instructors", value: "327" },
  { label: "Course completion", value: "68%" },
  { label: "Average rating", value: "4.8 / 5" },
];

const features = [
  {
    icon: Play,
    title: "Lessons built for retention",
    body: "Short, sharply scoped video lessons with takeaways, transcripts and downloadable resources — not four-hour lectures nobody finishes.",
  },
  {
    icon: BarChart3,
    title: "Assessments that mean something",
    body: "Every module ends in a scored checkpoint with written explanations, so learners find the gap while it is still cheap to fix.",
  },
  {
    icon: Award,
    title: "Verifiable certificates",
    body: "Certificates issue only when the curriculum is complete and the final assessment is passed. Each carries a unique credential ID.",
  },
  {
    icon: LayoutDashboard,
    title: "Dashboards for every role",
    body: "Learners see progress. Instructors see engagement and revenue. Administrators see the whole platform in one place.",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise-ready controls",
    body: "Role-based access, moderation queues, payout oversight and audit-friendly reporting built into the operating model.",
  },
  {
    icon: Globe2,
    title: "Built for scale",
    body: "Learners in 94 countries, 58% on desktop and 42% on mobile — every surface designed responsively from the same system.",
  },
];

const testimonials = [
  {
    quote: "We moved 340 engineers onto Learnova in a quarter. Completion went from 31% on our old LMS to 68%, and the assessment data finally told us where the real skill gaps were.",
    name: "Tom Bergström",
    role: "Engineering Director, Aurora",
    hue: 96,
  },
  {
    quote: "The instructor analytics changed how I build courses. I can see exactly which lesson loses people and rewrite it, instead of guessing from a star rating.",
    name: "Priya Raghavan",
    role: "Principal Frontend Architect",
    hue: 268,
  },
  {
    quote: "Certificates that actually require passing something. Our hiring team treats a Learnova credential as a real signal, which was never true of the last platform we used.",
    name: "Zara Malik",
    role: "Product Manager, Crescent",
    hue: 28,
  },
];

const faqs = [
  {
    q: "How does the demo work?",
    a: "Sign in as a student, instructor or administrator — no password required. Everything is powered by realistic mock data and your progress is stored locally in the browser, so you can complete lessons, take quizzes and earn a certificate end to end.",
  },
  {
    q: "Do quiz scores and progress actually update?",
    a: "Yes. Completing a lesson updates course progress everywhere it appears, quizzes are scored question by question with explanations, and passing a final assessment on a fully completed course issues a certificate with a credential ID.",
  },
  {
    q: "Can I reset the demo?",
    a: "Open the account menu in the top right and choose “Reset demo data”. Progress, quiz history and certificates return to their starting state immediately.",
  },
  {
    q: "Is any of this connected to a backend?",
    a: "No. This build is intentionally front-end only — no database, authentication provider or payment processor — so it can be demonstrated anywhere, including offline.",
  },
];

export default function LandingPage() {
  return (
    <TooltipProvider>
      <div className="min-h-dvh bg-background">
        {/* ---------------------------------------------------- nav */}
        <header className="sticky top-0 z-50 border-b border-border/70 glass">
          <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 sm:px-6">
            <Logo />
            <nav className="hidden items-center gap-1 md:flex">
              {[
                { label: "Courses", href: "#courses" },
                { label: "Platform", href: "#features" },
                { label: "Instructors", href: "#instructors" },
                { label: "FAQ", href: "#faq" },
              ].map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="rounded-lg px-3 py-2 text-[13.5px] font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                >
                  {l.label}
                </a>
              ))}
            </nav>
            <div className="ml-auto flex items-center gap-2">
              <ThemeToggle />
              <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
                <Link href="/login">Sign in</Link>
              </Button>
              <Button asChild size="sm" variant="gradient">
                <Link href="/login">
                  Start learning <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
        </header>

        {/* --------------------------------------------------- hero */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 grid-bg [mask-image:radial-gradient(ellipse_at_50%_0%,black,transparent_72%)]" />
          <div className="pointer-events-none absolute -top-32 left-1/2 size-[38rem] -translate-x-1/2 rounded-full bg-primary/12 blur-[100px]" />
          <div className="pointer-events-none absolute right-[8%] top-40 size-72 animate-float rounded-full bg-[oklch(0.65_0.16_320)]/12 blur-[80px]" />

          <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-24">
            <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
              <div>
                <Badge variant="soft" size="lg" className="border border-primary/20">
                  <Sparkles className="size-3" />
                  Trusted by 2,400+ product teams
                </Badge>

                <h1 className="mt-6 font-display text-[42px] font-bold leading-[1.06] tracking-tight sm:text-6xl">
                  Learn the skills that
                  <br />
                  <span className="text-gradient">actually ship products</span>
                </h1>

                <p className="mt-6 max-w-xl text-[16.5px] leading-relaxed text-muted-foreground">
                  Expert-led courses with hands-on labs, real assessments and verifiable certificates.
                  Built for engineers, designers and the teams who hire them.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button asChild size="xl" variant="gradient">
                    <Link href="/login">
                      Explore the platform <ArrowRight />
                    </Link>
                  </Button>
                  <Button asChild size="xl" variant="outline">
                    <Link href="/login">
                      <Play className="fill-current" /> View student demo
                    </Link>
                  </Button>
                </div>

                <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex -space-x-2.5">
                      {instructors.slice(0, 5).map((i) => (
                        <Avatar key={i.id} name={i.name} hue={i.hue} size="sm" ring />
                      ))}
                    </div>
                    <span className="text-[13px] text-muted-foreground">
                      <span className="font-semibold text-foreground">327 instructors</span> teaching here
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Stars rating={4.8} />
                    <span className="text-[13px] text-muted-foreground">
                      <span className="font-semibold text-foreground">4.8</span> from 41,200 reviews
                    </span>
                  </div>
                </div>
              </div>

              {/* hero visual */}
              <div className="relative">
                <Card className="overflow-hidden elev-3">
                  <div className="flex items-center gap-2 border-b border-border bg-muted/50 px-4 py-3">
                    <span className="size-2.5 rounded-full bg-destructive/60" />
                    <span className="size-2.5 rounded-full bg-warning/70" />
                    <span className="size-2.5 rounded-full bg-success/60" />
                    <span className="ml-2 text-[11.5px] text-muted-foreground">learnova.io/student/dashboard</span>
                  </div>
                  <div className="space-y-4 bg-background/60 p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[11.5px] text-muted-foreground">Welcome back</p>
                        <p className="font-display text-lg font-semibold">Arjun Nair</p>
                      </div>
                      <Badge variant="warning"><Zap className="size-3" /> 12-day streak</Badge>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { label: "In progress", value: "4" },
                        { label: "Hours learned", value: "74" },
                        { label: "Avg. score", value: "89%" },
                      ].map((s) => (
                        <div key={s.label} className="rounded-xl border border-border bg-card p-3">
                          <p className="font-display text-xl font-semibold tabular-nums">{s.value}</p>
                          <p className="mt-0.5 text-[11px] text-muted-foreground">{s.label}</p>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-2.5 rounded-xl border border-border bg-card p-4">
                      <p className="text-[12.5px] font-semibold">Continue learning</p>
                      {[
                        { t: "Advanced React Patterns", p: 30 },
                        { t: "TypeScript in Depth", p: 100 },
                        { t: "Full-Stack Next.js 15", p: 15 },
                      ].map((c) => (
                        <div key={c.t} className="space-y-1.5">
                          <div className="flex items-center justify-between text-[11.5px]">
                            <span className="truncate text-muted-foreground">{c.t}</span>
                            <span className="font-semibold tabular-nums">{c.p}%</span>
                          </div>
                          <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                            <div
                              className="h-full rounded-full bg-[linear-gradient(90deg,var(--primary),oklch(0.62_0.18_300))]"
                              style={{ width: `${c.p}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>

                <Card className="absolute -bottom-6 -left-4 hidden animate-float items-center gap-3 p-3.5 elev-3 sm:flex">
                  <span className="grid size-10 place-items-center rounded-xl bg-success/12 text-success">
                    <Award className="size-5" />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold">Certificate earned</p>
                    <p className="text-[11px] text-muted-foreground">TypeScript in Depth · 92%</p>
                  </div>
                </Card>
              </div>
            </div>

            {/* stats strip */}
            <div className="mt-20 grid grid-cols-2 gap-4 rounded-2xl border border-border bg-card p-6 elev-1 sm:grid-cols-4 sm:p-8">
              {stats.map((s) => (
                <div key={s.label} className="text-center">
                  <p className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{s.value}</p>
                  <p className="mt-1 text-[12.5px] text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ----------------------------------------------- features */}
        <section id="features" className="border-t border-border bg-muted/30 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <Badge variant="soft" size="lg">The platform</Badge>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Everything a learning programme needs
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-muted-foreground">
                Three connected experiences — learner, instructor and administrator — sharing one design system and one source of truth.
              </p>
            </div>

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((f) => (
                <Card key={f.title} interactive className="group p-6">
                  <span className="grid size-11 place-items-center rounded-xl bg-primary-soft text-primary transition-transform duration-300 group-hover:scale-110">
                    <f.icon className="size-5.5" />
                  </span>
                  <h3 className="mt-4 text-[15.5px] font-semibold tracking-tight">{f.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{f.body}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------ courses */}
        <section id="courses" className="py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <Badge variant="soft" size="lg">Catalogue</Badge>
                <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                  Courses learners finish
                </h2>
                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
                  Twelve deeply built programmes across engineering, data, design, cloud and leadership.
                </p>
              </div>
              <Button asChild variant="outline">
                <Link href="/login">
                  Browse all 12 courses <ChevronRight />
                </Link>
              </Button>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((id) => {
                const course = courses.find((c) => c.id === id)!;
                return <CourseCard key={id} course={course} href="/login" showWishlist={false} />;
              })}
            </div>
          </div>
        </section>

        {/* -------------------------------------------- instructors */}
        <section id="instructors" className="border-t border-border bg-muted/30 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <Badge variant="soft" size="lg">Instructors</Badge>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Taught by people who have shipped it
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-muted-foreground">
                Every instructor is a practitioner first — hired for what they have built and operated, not for their slide decks.
              </p>
            </div>

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {instructors.slice(0, 6).map((i) => (
                <Card key={i.id} interactive className="p-6">
                  <div className="flex items-center gap-3.5">
                    <Avatar name={i.name} hue={i.hue} size="lg" />
                    <div className="min-w-0">
                      <p className="truncate font-semibold tracking-tight">{i.name}</p>
                      <p className="truncate text-[12.5px] text-muted-foreground">{i.title}</p>
                    </div>
                  </div>
                  <p className="mt-4 line-clamp-3 text-[13.5px] leading-relaxed text-muted-foreground">{i.bio}</p>
                  <div className="mt-4 flex items-center gap-4 border-t border-border pt-4 text-[12px] text-muted-foreground">
                    <span className="inline-flex items-center gap-1 font-medium text-foreground">
                      <Star className="size-3.5 fill-warning text-warning" />{i.rating}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Users className="size-3.5" />{formatNumber(i.students, true)}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="size-3.5" />{i.responseRate}% reply rate
                    </span>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------- testimonials */}
        <section className="py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <Badge variant="soft" size="lg">Outcomes</Badge>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                What teams say after a quarter
              </h2>
            </div>
            <div className="mt-14 grid gap-5 lg:grid-cols-3">
              {testimonials.map((t) => (
                <Card key={t.name} className="flex flex-col p-6">
                  <Quote className="size-7 text-primary/25" />
                  <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-foreground/90">{t.quote}</p>
                  <div className="mt-5 flex items-center gap-3 border-t border-border pt-5">
                    <Avatar name={t.name} hue={t.hue} />
                    <div className="min-w-0">
                      <p className="truncate text-[13.5px] font-semibold">{t.name}</p>
                      <p className="truncate text-[12px] text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------- faq */}
        <section id="faq" className="border-t border-border bg-muted/30 py-20 sm:py-24">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <div className="text-center">
              <Badge variant="soft" size="lg">FAQ</Badge>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                About this demo
              </h2>
            </div>
            <Card className="mt-10 px-6 py-2">
              <Accordion type="single" collapsible>
                {faqs.map((f) => (
                  <AccordionItem key={f.q} value={f.q}>
                    <AccordionTrigger className="text-[14.5px]">{f.q}</AccordionTrigger>
                    <AccordionContent className="text-[13.5px] leading-relaxed">{f.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Card>
          </div>
        </section>

        {/* ---------------------------------------------------- cta */}
        <section className="py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-[linear-gradient(135deg,var(--primary),oklch(0.46_0.19_312))] px-6 py-14 text-center sm:px-16 sm:py-20">
              <div className="pointer-events-none absolute inset-0 grid-bg opacity-20" />
              <div className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-white/15 blur-3xl" />
              <div className="relative">
                <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  See the full platform in two minutes
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-[15.5px] leading-relaxed text-white/85">
                  Sign in as a student, an instructor or an administrator. No account, no password, no setup.
                </p>
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <Button asChild size="xl" className="bg-white text-primary hover:bg-white/90">
                    <Link href="/login">Open the demo <ArrowRight /></Link>
                  </Button>
                </div>
                <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] text-white/80">
                  {["No sign-up required", "Works offline", "Resettable demo data"].map((t) => (
                    <span key={t} className="inline-flex items-center gap-1.5">
                      <Check className="size-4" /> {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------- footer */}
        <footer className="border-t border-border py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
              <Logo />
              <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] text-muted-foreground">
                {["Courses", "Platform", "Instructors", "FAQ"].map((l) => (
                  <a key={l} href={`#${l.toLowerCase()}`} className="transition-colors hover:text-foreground">{l}</a>
                ))}
                <Link href="/login" className="transition-colors hover:text-foreground">Sign in</Link>
              </nav>
            </div>
            <div className="mt-8 border-t border-border pt-6 text-center text-[12.5px] text-muted-foreground">
              © 2026 Learnova. A front-end product demonstration — no backend, database or payment processing.
            </div>
          </div>
        </footer>
      </div>
    </TooltipProvider>
  );
}
