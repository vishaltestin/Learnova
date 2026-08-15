"use client";

import Link from "next/link";
import { Award, ExternalLink, Lock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { PageHeader, EmptyState, SectionHeader } from "@/components/shared/ui-bits";
import { CourseCover } from "@/components/shared/course-cover";
import { courseById } from "@/data/courses";
import { instructorById } from "@/data/people";
import { useApp, useEnrolledCourses } from "@/store/app-store";
import { formatDate } from "@/lib/utils";

export default function CertificatesPage() {
  const { certificates, hydrated } = useApp();
  const enrolled = useEnrolledCourses();
  const inProgress = enrolled.filter((e) => !certificates.some((c) => c.courseId === e.course.id));

  return (
    <div className="space-y-8">
      <PageHeader
        title="Certificates"
        description="Credentials are issued once the full curriculum is complete and the final assessment is passed."
        eyebrow="Achievements"
      />

      {!hydrated || certificates.length === 0 ? (
        <EmptyState
          icon={Award}
          title="No certificates yet"
          description="Complete every lesson in a course and pass its final assessment to earn a verifiable credential."
          actionLabel="Go to my courses"
          actionHref="/student/my-courses"
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {certificates.map((cert) => {
            const course = courseById[cert.courseId];
            if (!course) return null;
            const instructor = instructorById[course.instructorId];
            return (
              <Card key={cert.id} interactive className="group overflow-hidden">
                <div className="relative">
                  <CourseCover hue={course.hue} category={course.category} title={course.title} className="h-32" />
                  <span className="absolute right-3 top-3 grid size-10 place-items-center rounded-xl bg-white/95 text-warning shadow-lg">
                    <Award className="size-5" />
                  </span>
                </div>
                <div className="p-5">
                  <Badge variant="success" size="sm">Verified credential</Badge>
                  <h3 className="mt-2.5 line-clamp-2 text-[15px] font-semibold leading-snug tracking-tight">{course.title}</h3>
                  <p className="mt-1 text-[12.5px] text-muted-foreground">Instructor: {instructor?.name}</p>
                  <dl className="mt-4 space-y-1.5 border-t border-border pt-3.5 text-[12px]">
                    <div className="flex justify-between"><dt className="text-muted-foreground">Issued</dt><dd className="font-medium">{formatDate(cert.issuedAt)}</dd></div>
                    <div className="flex justify-between"><dt className="text-muted-foreground">Final score</dt><dd className="font-semibold">{cert.finalScore}%</dd></div>
                    <div className="flex justify-between"><dt className="text-muted-foreground">Credential ID</dt><dd className="font-mono text-[11px]">{cert.credentialId}</dd></div>
                  </dl>
                  <Button asChild className="mt-4 w-full" variant="outline">
                    <Link href={`/student/certificates/${course.id}`}>View certificate <ExternalLink /></Link>
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {inProgress.length > 0 && (
        <section>
          <SectionHeader title="In progress" description="Finish these to unlock the credential" />
          <div className="space-y-3">
            {inProgress.map(({ course, progress }) => (
              <Card key={course.id} className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-muted text-muted-foreground">
                  <Lock className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14px] font-semibold">{course.title}</p>
                  <div className="mt-2 flex items-center gap-3">
                    <Progress value={progress} tone="gradient" className="h-1.5 flex-1" />
                    <span className="shrink-0 text-[12px] font-medium tabular-nums text-muted-foreground">{progress}%</span>
                  </div>
                </div>
                <Button asChild size="sm" variant="outline" className="shrink-0">
                  <Link href={`/student/courses/${course.id}`}>Continue</Link>
                </Button>
              </Card>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
