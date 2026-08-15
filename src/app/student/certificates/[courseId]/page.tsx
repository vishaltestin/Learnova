"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Award, CheckCircle2, ChevronLeft, Download, Linkedin, Printer, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/shared/ui-bits";
import { courseById, lessonCount, totalMinutes } from "@/data/courses";
import { instructorById } from "@/data/people";
import { useApp } from "@/store/app-store";
import { formatDate, formatDuration } from "@/lib/utils";
import { toast } from "sonner";

export default function CertificateDetailPage() {
  const { courseId } = useParams<{ courseId: string }>();
  const { certificateFor, hydrated } = useApp();
  const course = courseById[courseId];
  const cert = certificateFor(courseId);

  if (!course) return <div className="py-20 text-center font-display text-2xl font-semibold">Course not found</div>;

  if (hydrated && !cert) {
    return (
      <div className="mx-auto max-w-2xl">
        <EmptyState
          icon={Award}
          title="Certificate not earned yet"
          description={`Complete every lesson in ${course.title} and pass the final assessment to unlock this credential.`}
          actionLabel="Go to the course"
          actionHref={`/student/courses/${course.id}`}
        />
      </div>
    );
  }

  const instructor = instructorById[course.instructorId];

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button asChild variant="ghost" size="sm" className="-ml-2">
          <Link href="/student/certificates"><ChevronLeft /> All certificates</Link>
        </Button>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={() => window.print()}><Printer /> Print</Button>
          <Button variant="outline" size="sm" onClick={() => toast.info("Download unavailable", { description: "PDF export is not wired up in this demo." })}>
            <Download /> PDF
          </Button>
          <Button variant="outline" size="sm" onClick={() => toast.success("Link copied", { description: "Share your credential URL anywhere." })}>
            <Share2 /> Share
          </Button>
          <Button size="sm" onClick={() => toast.success("Added to your profile")}><Linkedin /> Add to LinkedIn</Button>
        </div>
      </div>

      {/* certificate */}
      <Card className="overflow-hidden p-0 elev-3">
        <div className="relative bg-card p-6 sm:p-10">
          {/* ornamental frame */}
          <div
            className="absolute inset-3 rounded-xl border-2"
            style={{ borderColor: `oklch(0.55 0.19 ${course.hue} / 0.25)` }}
          />
          <div
            className="absolute inset-5 rounded-lg border"
            style={{ borderColor: `oklch(0.55 0.19 ${course.hue} / 0.14)` }}
          />
          <div
            className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full blur-3xl"
            style={{ background: `oklch(0.6 0.18 ${course.hue} / 0.12)` }}
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-16 size-64 rounded-full blur-3xl"
            style={{ background: `oklch(0.6 0.18 ${(course.hue + 46) % 360} / 0.1)` }}
          />

          <div className="relative text-center">
            <div className="flex items-center justify-center gap-2.5">
              <span
                className="grid size-10 place-items-center rounded-xl text-white"
                style={{ background: `linear-gradient(135deg, oklch(0.55 0.19 ${course.hue}), oklch(0.42 0.17 ${(course.hue + 46) % 360}))` }}
              >
                <Award className="size-5" />
              </span>
              <span className="font-display text-lg font-bold tracking-tight">Learnova</span>
            </div>

            <p className="mt-8 text-[11.5px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
              Certificate of Completion
            </p>

            <p className="mt-7 text-[13px] text-muted-foreground">This is to certify that</p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-[42px]">
              {cert?.studentName ?? "Arjun Nair"}
            </h1>

            <div className="mx-auto mt-4 h-px w-40 bg-border" />

            <p className="mt-5 text-[13px] text-muted-foreground">has successfully completed</p>
            <h2 className="mx-auto mt-2 max-w-2xl font-display text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
              {course.title}
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-[13px] leading-relaxed text-muted-foreground">
              A {course.level.toLowerCase()}-level programme of {lessonCount(course)} lessons and{" "}
              {formatDuration(totalMinutes(course))} of instruction, concluding with a proctored final assessment
              passed at <span className="font-semibold text-foreground">{cert?.finalScore ?? 0}%</span>.
            </p>

            <Badge variant="success" className="mt-6">
              <CheckCircle2 className="size-3" /> Verified credential
            </Badge>

            <div className="mt-10 grid gap-6 border-t border-border pt-7 text-left sm:grid-cols-3">
              <div>
                <p className="font-display text-[15px] font-semibold italic">{instructor?.name}</p>
                <div className="mt-1.5 h-px w-full bg-border" />
                <p className="mt-1.5 text-[11px] text-muted-foreground">Instructor · {instructor?.title}</p>
              </div>
              <div>
                <p className="font-display text-[15px] font-semibold italic">Neha Sundaram</p>
                <div className="mt-1.5 h-px w-full bg-border" />
                <p className="mt-1.5 text-[11px] text-muted-foreground">Platform Operations, Learnova</p>
              </div>
              <div>
                <p className="font-mono text-[13px] font-semibold">{cert?.credentialId}</p>
                <div className="mt-1.5 h-px w-full bg-border" />
                <p className="mt-1.5 text-[11px] text-muted-foreground">
                  Credential ID · Issued {cert ? formatDate(cert.issuedAt, "long") : "—"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      <Card className="p-5">
        <h3 className="text-[14px] font-semibold">Verification</h3>
        <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
          Anyone can verify this credential using the ID{" "}
          <span className="font-mono font-semibold text-foreground">{cert?.credentialId}</span>. In a production
          deployment this resolves to a public verification page showing the holder, the course, the issue date and
          the assessment score.
        </p>
      </Card>
    </div>
  );
}
