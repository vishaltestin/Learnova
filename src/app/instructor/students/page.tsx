"use client";

import * as React from "react";
import { Mail, MessageSquare, Search, Users } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input, Textarea, Label } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Avatar } from "@/components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/misc";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { PageHeader, EmptyState } from "@/components/shared/ui-bits";
import { StatCard } from "@/components/shared/stat-card";
import { courseById } from "@/data/courses";
import { rosterStudents } from "@/data/people";
import { instructorQuestions } from "@/data/analytics";
import { formatDate, relativeTime } from "@/lib/utils";
import { toast } from "sonner";

const myCourseIds = ["c-react", "c-nextjs"];

export default function InstructorStudentsPage() {
  const [query, setQuery] = React.useState("");
  const [courseFilter, setCourseFilter] = React.useState("all");
  const [message, setMessage] = React.useState<{ name: string } | null>(null);

  const students = rosterStudents
    .filter((s) => s.courseIds.some((c) => myCourseIds.includes(c)))
    .filter((s) => (courseFilter === "all" ? true : s.courseIds.includes(courseFilter)))
    .filter((s) => [s.name, s.email, s.location].some((f) => f.toLowerCase().includes(query.trim().toLowerCase())));

  const avgProgress = Math.round(
    students.reduce((sum, s) => {
      const relevant = s.courseIds.filter((c) => myCourseIds.includes(c));
      return sum + relevant.reduce((a, c) => a + (s.progress[c] ?? 0), 0) / (relevant.length || 1);
    }, 0) / (students.length || 1),
  );

  return (
    <div className="space-y-6">
      <PageHeader title="Students" description="Everyone enrolled across your published courses." eyebrow="Teaching">
        <Button variant="outline" onClick={() => toast.success("Export queued", { description: "A CSV would be emailed to you." })}>
          Export CSV
        </Button>
        <Button variant="gradient" onClick={() => setMessage({ name: "all students" })}><Mail /> Message all</Button>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total students" value={students.length} icon={Users} tone="primary" delta={14} />
        <StatCard label="Average progress" value={`${avgProgress}%`} icon={Users} tone="success" delta={7} />
        <StatCard label="Active this week" value={Math.round(students.length * 0.72)} icon={Users} tone="info" delta={9} />
        <StatCard label="Open questions" value={instructorQuestions.filter((q) => !q.answered).length} icon={MessageSquare} tone="warning" delta={-33} invertDelta />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name, email or location…" icon={<Search />} className="flex-1" />
        <Select value={courseFilter} onValueChange={setCourseFilter}>
          <SelectTrigger className="sm:w-64"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All courses</SelectItem>
            {myCourseIds.map((id) => <SelectItem key={id} value={id}>{courseById[id].title}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      {students.length === 0 ? (
        <EmptyState icon={Users} title="No students match" description="Try a different search term or clear the course filter." />
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-[13.5px]">
              <thead>
                <tr className="border-b border-border bg-muted/40 text-left text-[11.5px] uppercase tracking-wider text-muted-foreground">
                  <th className="px-5 py-3 font-semibold">Student</th>
                  <th className="px-5 py-3 font-semibold">Courses</th>
                  <th className="px-5 py-3 font-semibold">Progress</th>
                  <th className="px-5 py-3 text-right font-semibold">Quiz avg.</th>
                  <th className="px-5 py-3 text-right font-semibold">Last active</th>
                  <th className="px-5 py-3 text-right font-semibold">Action</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => {
                  const relevant = s.courseIds.filter((c) => myCourseIds.includes(c));
                  const avg = Math.round(relevant.reduce((a, c) => a + (s.progress[c] ?? 0), 0) / relevant.length);
                  return (
                    <tr key={s.id} className="border-b border-border last:border-0 transition-colors hover:bg-accent/40">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <Avatar name={s.name} hue={s.hue} size="sm" />
                          <div className="min-w-0">
                            <p className="truncate font-medium">{s.name}</p>
                            <p className="truncate text-[11.5px] text-muted-foreground">{s.title} · {s.location}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex flex-wrap gap-1">
                          {relevant.map((c) => (
                            <Badge key={c} variant="soft" size="sm">{courseById[c].title.split(" ").slice(0, 2).join(" ")}</Badge>
                          ))}
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <Progress value={avg} tone={avg === 100 ? "success" : "gradient"} className="h-1.5 w-24" />
                          <span className="text-[12px] font-medium tabular-nums">{avg}%</span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-right font-medium tabular-nums">{s.quizAverage}%</td>
                      <td className="px-5 py-3.5 text-right text-muted-foreground">{formatDate(s.lastActive)}</td>
                      <td className="px-5 py-3.5 text-right">
                        <Button size="sm" variant="ghost" onClick={() => setMessage({ name: s.name })}><Mail /> Message</Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      <section>
        <h2 className="mb-4 font-display text-lg font-semibold tracking-tight">Recent questions</h2>
        <div className="space-y-3">
          {instructorQuestions.map((q) => (
            <Card key={q.id} className="p-4">
              <div className="flex gap-3.5">
                <Avatar name={q.student} hue={q.hue} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[13.5px] font-semibold">{q.student}</span>
                    <Badge variant={q.answered ? "success" : "warning"} size="sm">{q.answered ? "Answered" : "Awaiting reply"}</Badge>
                    <span className="text-[11.5px] text-muted-foreground">{relativeTime(q.at)}</span>
                  </div>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed">{q.question}</p>
                  <p className="mt-1 text-[11.5px] text-muted-foreground">
                    {courseById[q.courseId].title} · {q.lesson}
                  </p>
                  {!q.answered && (
                    <Button size="sm" variant="outline" className="mt-2.5" onClick={() => toast.success("Reply sent to " + q.student)}>
                      Reply
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <Dialog open={!!message} onOpenChange={(o) => !o && setMessage(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Message {message?.name}</DialogTitle>
            <DialogDescription>Announcements are delivered by email and in-app notification.</DialogDescription>
          </DialogHeader>
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              toast.success("Message sent", { description: `Delivered to ${message?.name}.` });
              setMessage(null);
            }}
          >
            <div className="space-y-1.5">
              <Label htmlFor="subject">Subject</Label>
              <Input id="subject" placeholder="New module published" required />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="body">Message</Label>
              <Textarea id="body" placeholder="Write your announcement…" className="min-h-32" required />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setMessage(null)}>Cancel</Button>
              <Button type="submit" variant="gradient">Send</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
