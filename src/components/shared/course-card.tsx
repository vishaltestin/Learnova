"use client";

import * as React from "react";
import Link from "next/link";
import { BookOpen, Clock, Heart, Play, Star, Users } from "lucide-react";
import { cn, formatDuration, formatNumber } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CourseCover } from "@/components/shared/course-cover";
import { instructorById } from "@/data/people";
import { lessonCount, totalMinutes } from "@/data/courses";
import { useApp } from "@/store/app-store";
import type { Course } from "@/types";

export function CourseCard({
  course,
  progress,
  href,
  showWishlist = true,
  className,
}: {
  course: Course;
  progress?: number;
  href?: string;
  showWishlist?: boolean;
  className?: string;
}) {
  const instructor = instructorById[course.instructorId];
  const { isWishlisted, toggleWishlist, hydrated } = useApp();
  const wished = hydrated && isWishlisted(course.id);
  const to = href ?? `/student/courses/${course.id}`;
  const enrolled = progress !== undefined;

  return (
    <Card interactive className={cn("group flex flex-col overflow-hidden", className)}>
      <div className="relative">
        <Link href={to} className="block">
          <CourseCover
            hue={course.hue}
            category={course.category}
            title={course.title}
            className="h-40 w-full transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </Link>

        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-1.5">
          {course.bestseller && (
            <Badge size="sm" className="bg-warning text-warning-foreground shadow-sm">Bestseller</Badge>
          )}
          {course.trending && (
            <Badge size="sm" className="bg-card/90 text-foreground shadow-sm backdrop-blur-sm">Trending</Badge>
          )}
        </div>

        {showWishlist && (
          <button
            type="button"
            onClick={() => toggleWishlist(course.id)}
            aria-label={wished ? "Remove from wishlist" : "Save for later"}
            className="absolute right-3 top-3 grid size-8 place-items-center rounded-full bg-card/85 text-muted-foreground shadow-sm backdrop-blur-sm transition-all hover:scale-110 hover:text-destructive"
          >
            <Heart className={cn("size-4 transition-all", wished && "fill-destructive text-destructive")} />
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center gap-2">
          <Badge variant="soft" size="sm">{course.category}</Badge>
          <span className="text-[11.5px] text-muted-foreground">{course.level}</span>
        </div>

        <Link href={to} className="mt-2.5 block">
          <h3 className="line-clamp-2 text-[15px] font-semibold leading-snug tracking-tight transition-colors group-hover:text-primary">
            {course.title}
          </h3>
        </Link>

        <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">
          {course.subtitle}
        </p>

        <p className="mt-3 text-[12.5px] text-muted-foreground">{instructor?.name}</p>

        <div className="mt-2.5 flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[12px] text-muted-foreground">
          <span className="inline-flex items-center gap-1 font-medium text-foreground">
            <Star className="size-3.5 fill-warning text-warning" />
            {course.rating}
            <span className="font-normal text-muted-foreground">({formatNumber(course.reviewCount, true)})</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <Users className="size-3.5" />
            {formatNumber(course.studentCount, true)}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="size-3.5" />
            {formatDuration(totalMinutes(course))}
          </span>
          <span className="inline-flex items-center gap-1">
            <BookOpen className="size-3.5" />
            {lessonCount(course)}
          </span>
        </div>

        <div className="mt-auto pt-4">
          {enrolled ? (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-medium text-foreground">{progress}% complete</span>
                <span className="text-muted-foreground">
                  {Math.round((progress / 100) * lessonCount(course))}/{lessonCount(course)} lessons
                </span>
              </div>
              <Progress value={progress} tone="gradient" className="h-1.5" />
              <Button asChild size="sm" variant={progress === 100 ? "outline" : "default"} className="mt-1 w-full">
                <Link href={to}>
                  <Play className="fill-current" />
                  {progress === 100 ? "Review course" : progress === 0 ? "Start learning" : "Continue"}
                </Link>
              </Button>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-baseline gap-1.5">
                <span className="font-display text-lg font-semibold tracking-tight">${course.price}</span>
                {course.originalPrice && (
                  <span className="text-[12.5px] text-muted-foreground line-through">${course.originalPrice}</span>
                )}
              </div>
              <Button asChild size="sm" variant="outline">
                <Link href={to}>View course</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}

export function CourseRow({ course, progress }: { course: Course; progress: number }) {
  const instructor = instructorById[course.instructorId];
  const total = lessonCount(course);
  return (
    <Link
      href={`/student/courses/${course.id}`}
      className="group flex items-center gap-4 rounded-xl border border-border bg-card p-3 transition-all duration-300 hover:elev-2 hover:border-primary/25"
    >
      <CourseCover
        hue={course.hue}
        category={course.category}
        title={course.title}
        size="sm"
        className="h-16 w-24 shrink-0 rounded-lg"
      />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold transition-colors group-hover:text-primary">{course.title}</p>
        <p className="mt-0.5 truncate text-[12px] text-muted-foreground">{instructor?.name}</p>
        <div className="mt-2 flex items-center gap-2.5">
          <Progress value={progress} tone="gradient" className="h-1.5 flex-1" />
          <span className="shrink-0 text-[11.5px] font-medium tabular-nums text-muted-foreground">{progress}%</span>
        </div>
      </div>
      <div className="hidden shrink-0 text-right sm:block">
        <p className="text-[11.5px] text-muted-foreground">
          {Math.round((progress / 100) * total)}/{total} lessons
        </p>
      </div>
    </Link>
  );
}
