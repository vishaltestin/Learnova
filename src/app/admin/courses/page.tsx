"use client";

import * as React from "react";
import Link from "next/link";
import { BookOpen, Eye, MoreHorizontal, Search, Star, Trash2, TrendingUp, Users } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/misc";
import { PageHeader, EmptyState } from "@/components/shared/ui-bits";
import { StatCard } from "@/components/shared/stat-card";
import { CourseCover } from "@/components/shared/course-cover";
import { categories, courses, lessonCount, totalMinutes } from "@/data/courses";
import { instructorById } from "@/data/people";
import { formatCurrency, formatDate, formatDuration, formatNumber } from "@/lib/utils";
import { toast } from "sonner";

export default function AdminCoursesPage() {
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState("all");

  const filtered = courses
    .filter((c) => (category === "all" ? true : c.category === category))
    .filter((c) => [c.title, c.category, instructorById[c.instructorId].name].some((f) => f.toLowerCase().includes(query.trim().toLowerCase())))
    .sort((a, b) => b.studentCount - a.studentCount);

  const totalLearners = courses.reduce((s, c) => s + c.studentCount, 0);
  const estRevenue = courses.reduce((s, c) => s + c.studentCount * c.price * 0.34, 0);
  const avgRating = (courses.reduce((s, c) => s + c.rating, 0) / courses.length).toFixed(2);

  return (
    <div className="space-y-6">
      <PageHeader title="Courses" description="Every published programme on the platform." eyebrow="Management">
        <Button variant="outline" onClick={() => toast.success("Export queued")}>Export</Button>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Published courses" value={courses.length} icon={BookOpen} tone="primary" delta={9} />
        <StatCard label="Total enrolments" value={formatNumber(totalLearners, true)} icon={Users} tone="success" delta={14} />
        <StatCard label="Estimated revenue" value={formatCurrency(estRevenue, { compact: true })} icon={TrendingUp} tone="info" delta={21} />
        <StatCard label="Average rating" value={avgRating} icon={Star} tone="warning" delta={1} />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search courses or instructors…" icon={<Search />} className="flex-1" />
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="sm:w-56"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All categories</SelectItem>
            {categories.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={BookOpen} title="No courses match" description="Try a different search term or category." />
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-[13.5px]">
              <thead>
                <tr className="border-b border-border bg-muted/40 text-left text-[11.5px] uppercase tracking-wider text-muted-foreground">
                  <th className="px-5 py-3 font-semibold">Course</th>
                  <th className="px-5 py-3 font-semibold">Instructor</th>
                  <th className="px-5 py-3 font-semibold">Category</th>
                  <th className="px-5 py-3 text-right font-semibold">Learners</th>
                  <th className="px-5 py-3 text-right font-semibold">Rating</th>
                  <th className="px-5 py-3 text-right font-semibold">Price</th>
                  <th className="px-5 py-3 text-right font-semibold">Updated</th>
                  <th className="px-5 py-3 text-right font-semibold" />
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => (
                  <tr key={c.id} className="border-b border-border last:border-0 transition-colors hover:bg-accent/40">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <CourseCover hue={c.hue} category={c.category} title={c.title} size="sm" className="h-11 w-16 shrink-0 rounded-md" />
                        <div className="min-w-0">
                          <Link href={`/student/courses/${c.id}`} className="block truncate font-medium hover:text-primary">{c.title}</Link>
                          <p className="truncate text-[11.5px] text-muted-foreground">
                            {lessonCount(c)} lessons · {formatDuration(totalMinutes(c))} · {c.level}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-muted-foreground">{instructorById[c.instructorId].name}</td>
                    <td className="px-5 py-3.5"><Badge variant="soft" size="sm">{c.category}</Badge></td>
                    <td className="px-5 py-3.5 text-right tabular-nums">{formatNumber(c.studentCount)}</td>
                    <td className="px-5 py-3.5 text-right">
                      <span className="inline-flex items-center gap-1 font-medium tabular-nums">
                        <Star className="size-3.5 fill-warning text-warning" />{c.rating}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right font-semibold tabular-nums">${c.price}</td>
                    <td className="px-5 py-3.5 text-right text-muted-foreground">{formatDate(c.updatedAt)}</td>
                    <td className="px-5 py-3.5 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button size="icon-sm" variant="ghost" aria-label="Actions"><MoreHorizontal /></Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem asChild><Link href={`/student/courses/${c.id}`}><Eye /> View course</Link></DropdownMenuItem>
                          <DropdownMenuItem onClick={() => toast.success(`${c.title} featured on the homepage`)}><Star /> Feature</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem destructive onClick={() => toast.error("Unpublishing is disabled in the demo")}><Trash2 /> Unpublish</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
