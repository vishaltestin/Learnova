"use client";

import * as React from "react";
import Link from "next/link";
import {
  BarChart3, Copy, Eye, MoreHorizontal, Pencil, Plus, Search, Settings2, Star, Trash2, Users,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/misc";
import { PageHeader } from "@/components/shared/ui-bits";
import { CourseCover } from "@/components/shared/course-cover";
import { courseById, lessonCount, totalMinutes } from "@/data/courses";
import { instructorCoursePerformance } from "@/data/analytics";
import { formatCurrency, formatDate, formatDuration, formatNumber } from "@/lib/utils";
import { toast } from "sonner";

const drafts = [
  { id: "d-1", title: "React Server Components in Anger", category: "Web Development", updated: "2026-08-11", completeness: 68 },
  { id: "d-2", title: "Performance Budgets for Product Teams", category: "Web Development", updated: "2026-07-29", completeness: 34 },
];

export default function InstructorCoursesPage() {
  const [query, setQuery] = React.useState("");
  const [createOpen, setCreateOpen] = React.useState(false);
  const published = instructorCoursePerformance
    .map((p) => ({ ...p, course: courseById[p.courseId] }))
    .filter((p) => p.course.title.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <div className="space-y-6">
      <PageHeader
        title="My courses"
        description="Two published programmes and two drafts in development."
        eyebrow="Teaching"
      >
        <Button variant="gradient" onClick={() => setCreateOpen(true)}><Plus /> New course</Button>
      </PageHeader>

      <Tabs defaultValue="published">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <TabsList>
            <TabsTrigger value="published">Published <Badge variant="muted" size="sm">{published.length}</Badge></TabsTrigger>
            <TabsTrigger value="drafts">Drafts <Badge variant="muted" size="sm">{drafts.length}</Badge></TabsTrigger>
          </TabsList>
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search courses…" icon={<Search />} className="sm:w-64" />
        </div>

        <TabsContent value="published">
          <div className="space-y-4">
            {published.map(({ course, ...p }) => (
              <Card key={course.id} interactive className="overflow-hidden">
                <div className="flex flex-col gap-4 p-4 lg:flex-row lg:items-center">
                  <CourseCover hue={course.hue} category={course.category} title={course.title} size="sm" className="h-24 w-full shrink-0 rounded-lg lg:w-40" />

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="success" size="sm">Published</Badge>
                      <Badge variant="soft" size="sm">{course.category}</Badge>
                      <Badge variant="outline" size="sm">{course.level}</Badge>
                    </div>
                    <Link href={`/instructor/courses/${course.id}`} className="mt-2 block text-[15.5px] font-semibold tracking-tight hover:text-primary">
                      {course.title}
                    </Link>
                    <p className="mt-1 text-[12.5px] text-muted-foreground">
                      {course.modules.length} modules · {lessonCount(course)} lessons · {formatDuration(totalMinutes(course))} · updated {formatDate(course.updatedAt)}
                    </p>
                    <div className="mt-3 max-w-md">
                      <div className="flex items-center justify-between text-[11.5px]">
                        <span className="text-muted-foreground">Learner completion</span>
                        <span className="font-semibold tabular-nums">{p.completion}%</span>
                      </div>
                      <Progress value={p.completion} tone="gradient" className="mt-1.5 h-1.5" />
                    </div>
                  </div>

                  <div className="grid shrink-0 grid-cols-3 gap-4 lg:gap-6">
                    {[
                      { l: "Learners", v: formatNumber(p.enrollments, true), i: Users },
                      { l: "Rating", v: p.rating, i: Star },
                      { l: "Revenue", v: formatCurrency(p.revenue, { compact: true }), i: BarChart3 },
                    ].map((s) => (
                      <div key={s.l} className="text-center">
                        <p className="font-display text-[17px] font-semibold tabular-nums">{s.v}</p>
                        <p className="mt-0.5 text-[11px] text-muted-foreground">{s.l}</p>
                      </div>
                    ))}
                  </div>

                  <div className="flex shrink-0 gap-2">
                    <Button asChild size="sm" variant="outline"><Link href={`/instructor/courses/${course.id}`}><Settings2 /> Manage</Link></Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button size="icon-sm" variant="ghost" aria-label="More actions"><MoreHorizontal /></Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => toast.info("Opening student view")}><Eye /> Preview as student</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => toast.success("Course duplicated as a draft")}><Copy /> Duplicate</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => toast.info("Editor not wired up in this demo")}><Pencil /> Edit details</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem destructive onClick={() => toast.error("Unpublishing is disabled in the demo")}>
                          <Trash2 /> Unpublish
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="drafts">
          <div className="space-y-4">
            {drafts.map((d) => (
              <Card key={d.id} className="p-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="min-w-0 flex-1">
                    <Badge variant="warning" size="sm">Draft</Badge>
                    <p className="mt-2 text-[15px] font-semibold tracking-tight">{d.title}</p>
                    <p className="mt-1 text-[12.5px] text-muted-foreground">{d.category} · last edited {formatDate(d.updated)}</p>
                    <div className="mt-3 max-w-sm">
                      <div className="flex items-center justify-between text-[11.5px]">
                        <span className="text-muted-foreground">Ready to publish</span>
                        <span className="font-semibold tabular-nums">{d.completeness}%</span>
                      </div>
                      <Progress value={d.completeness} tone={d.completeness > 60 ? "success" : "warning"} className="mt-1.5 h-1.5" />
                    </div>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <Button size="sm" variant="outline" onClick={() => toast.info("Editor not wired up in this demo")}><Pencil /> Continue editing</Button>
                    <Button size="sm" disabled={d.completeness < 100} onClick={() => toast.success("Submitted for review")}>Publish</Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* create dialog */}
      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create a new course</DialogTitle>
            <DialogDescription>
              Start with the essentials. You can build the curriculum once the draft exists.
            </DialogDescription>
          </DialogHeader>
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              setCreateOpen(false);
              toast.success("Draft created", { description: "Your new course has been added to Drafts." });
            }}
          >
            <div className="space-y-1.5">
              <Label htmlFor="c-title">Course title</Label>
              <Input id="c-title" placeholder="e.g. Advanced Testing for React Applications" required />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="c-sub">Subtitle</Label>
              <Input id="c-sub" placeholder="One sentence on the outcome a learner gets" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Category</Label>
                <Select defaultValue="Web Development">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {["Web Development", "Data Science", "Design", "Cloud & DevOps", "Marketing", "Business", "Cybersecurity"].map((c) => (
                      <SelectItem key={c} value={c}>{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Level</Label>
                <Select defaultValue="Intermediate">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {["Beginner", "Intermediate", "Advanced"].map((l) => <SelectItem key={l} value={l}>{l}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="c-desc">Description</Label>
              <Textarea id="c-desc" placeholder="What problem does this course solve, and for whom?" />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button>
              <Button type="submit" variant="gradient">Create draft</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
