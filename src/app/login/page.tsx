"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft, ArrowRight, BookOpen, Check, GraduationCap, Lock, Mail, ShieldCheck, Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/misc";
import { Logo } from "@/components/shared/ui-bits";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { useApp } from "@/store/app-store";
import { roleHome } from "@/components/layout/nav-config";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import type { Role } from "@/types";

const personas: {
  role: Role;
  name: string;
  email: string;
  blurb: string;
  icon: typeof BookOpen;
  points: string[];
}[] = [
  {
    role: "student",
    name: "Arjun Nair",
    email: "arjun.nair@learnova.io",
    blurb: "Product Engineer · 5 courses in progress",
    icon: BookOpen,
    points: ["Full learning flow", "Quizzes & certificates", "Progress tracking"],
  },
  {
    role: "instructor",
    name: "Priya Raghavan",
    email: "priya.raghavan@learnova.io",
    blurb: "Principal Frontend Architect · 2 published courses",
    icon: GraduationCap,
    points: ["Course management", "Student engagement", "Revenue analytics"],
  },
  {
    role: "admin",
    name: "Neha Sundaram",
    email: "neha.sundaram@learnova.io",
    blurb: "Platform Operations Lead · Full access",
    icon: ShieldCheck,
    points: ["Users & instructors", "Revenue oversight", "Moderation queue"],
  },
];

export default function LoginPage() {
  const router = useRouter();
  const { login } = useApp();
  const [selected, setSelected] = React.useState<Role>("student");
  const [loading, setLoading] = React.useState<Role | null>(null);

  const persona = personas.find((p) => p.role === selected)!;

  function signIn(role: Role) {
    setLoading(role);
    login(role);
    const who = personas.find((p) => p.role === role)!;
    setTimeout(() => {
      toast.success(`Welcome back, ${who.name.split(" ")[0]}`, {
        description: `Signed in as ${role}. This is a demo — no credentials were checked.`,
      });
      router.push(roleHome[role]);
    }, 550);
  }

  return (
    <div className="relative min-h-dvh lg:grid lg:grid-cols-2">
      {/* -------------------------------------------- left / brand */}
      <aside className="relative hidden overflow-hidden bg-[linear-gradient(150deg,var(--primary),oklch(0.34_0.16_290))] p-12 lg:flex lg:flex-col">
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-[0.18]" />
        <div className="pointer-events-none absolute -right-24 top-10 size-96 rounded-full bg-white/12 blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 size-80 animate-float rounded-full bg-white/10 blur-[80px]" />

        <div className="relative">
          <Link href="/" className="inline-flex items-center gap-2.5 text-white">
            <span className="grid size-9 place-items-center rounded-xl bg-white/18 ring-1 ring-white/25">
              <GraduationCap className="size-5" strokeWidth={2.2} />
            </span>
            <span className="font-display text-[19px] font-bold tracking-tight">Learnova</span>
          </Link>
        </div>

        <div className="relative mt-auto">
          <h2 className="font-display text-[38px] font-bold leading-[1.12] tracking-tight text-white">
            Three roles.
            <br />
            One platform.
          </h2>
          <p className="mt-5 max-w-md text-[15.5px] leading-relaxed text-white/80">
            Pick a persona and explore the complete experience — learning, teaching and platform administration,
            all fully clickable with realistic data.
          </p>

          <ul className="mt-9 space-y-3.5">
            {[
              "Complete lessons and watch progress update everywhere",
              "Take scored quizzes with per-question explanations",
              "Earn a verifiable certificate on course completion",
              "Review instructor and platform analytics",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3 text-[14px] text-white/85">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-white/20">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mt-12 border-t border-white/15 pt-6 text-[12.5px] text-white/65">
          © 2026 Learnova · Interactive product demonstration
        </div>
      </aside>

      {/* ------------------------------------------- right / form */}
      <main className="flex min-h-dvh flex-col bg-background px-4 py-8 sm:px-8">
        <div className="flex items-center justify-between">
          <Button asChild variant="ghost" size="sm">
            <Link href="/"><ArrowLeft /> Back to site</Link>
          </Button>
          <div className="flex items-center gap-2">
            <div className="lg:hidden"><Logo /></div>
            <ThemeToggle />
          </div>
        </div>

        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">
          <Badge variant="soft" size="lg" className="mb-5 w-fit border border-primary/20">
            <Sparkles className="size-3" /> No password required
          </Badge>

          <h1 className="font-display text-[30px] font-bold leading-tight tracking-tight">Welcome back</h1>
          <p className="mt-2 text-[14.5px] leading-relaxed text-muted-foreground">
            Choose a role to explore. Credentials are pre-filled and nothing is verified.
          </p>

          {/* role picker */}
          <div className="mt-7 space-y-2.5">
            {personas.map((p) => {
              const active = selected === p.role;
              return (
                <button
                  key={p.role}
                  type="button"
                  onClick={() => setSelected(p.role)}
                  className={cn(
                    "group flex w-full items-center gap-3.5 rounded-xl border p-3.5 text-left transition-all duration-200",
                    active
                      ? "border-primary/45 bg-primary-soft elev-1"
                      : "border-border bg-card hover:border-primary/25 hover:bg-accent/40",
                  )}
                >
                  <span
                    className={cn(
                      "grid size-11 shrink-0 place-items-center rounded-xl transition-colors",
                      active ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground group-hover:text-foreground",
                    )}
                  >
                    <p.icon className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2">
                      <span className="text-[14px] font-semibold capitalize">{p.role}</span>
                      <span className="truncate text-[12px] text-muted-foreground">· {p.name}</span>
                    </span>
                    <span className="mt-0.5 block truncate text-[12px] text-muted-foreground">{p.blurb}</span>
                  </span>
                  <span
                    className={cn(
                      "grid size-5 shrink-0 place-items-center rounded-full border-2 transition-all",
                      active ? "border-primary bg-primary" : "border-border",
                    )}
                  >
                    {active && <Check className="size-3 text-primary-foreground" strokeWidth={3} />}
                  </span>
                </button>
              );
            })}
          </div>

          {/* credentials */}
          <form
            className="mt-6 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              signIn(selected);
            }}
          >
            <div className="space-y-1.5">
              <Label htmlFor="email">Email address</Label>
              <Input id="email" type="email" value={persona.email} readOnly icon={<Mail />} className="bg-muted/40" />
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <button type="button" className="text-[12.5px] font-medium text-primary hover:underline" onClick={() => toast.info("Not needed", { description: "This demo signs you in without checking credentials." })}>
                  Forgot password?
                </button>
              </div>
              <Input id="password" type="password" value="demo-access" readOnly icon={<Lock />} className="bg-muted/40" />
            </div>

            <label className="flex items-center gap-2.5 pt-1 text-[13px] text-muted-foreground">
              <Checkbox defaultChecked id="remember" />
              Keep me signed in on this device
            </label>

            <Button type="submit" size="lg" variant="gradient" className="w-full" loading={loading === selected}>
              {loading === selected ? "Signing in…" : <>Sign in as {selected} <ArrowRight /></>}
            </Button>
          </form>

          <div className="mt-6 rounded-xl border border-border bg-muted/40 p-4">
            <p className="text-[12.5px] font-semibold">What you can do as {persona.name.split(" ")[0]}</p>
            <ul className="mt-2 space-y-1.5">
              {persona.points.map((pt) => (
                <li key={pt} className="flex items-center gap-2 text-[12.5px] text-muted-foreground">
                  <Check className="size-3.5 shrink-0 text-success" /> {pt}
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-6 text-center text-[13px] text-muted-foreground">
            New to Learnova?{" "}
            <button onClick={() => signIn("student")} className="font-medium text-primary hover:underline">
              Create a free account
            </button>
          </p>
        </div>
      </main>
    </div>
  );
}
