"use client";

import * as React from "react";
import { BookOpen, DollarSign, GraduationCap, Mail, Search, Star, Users } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/misc";
import { PageHeader, EmptyState, Stars } from "@/components/shared/ui-bits";
import { StatCard } from "@/components/shared/stat-card";
import { BarSeries, ChartCard } from "@/components/shared/charts";
import { instructors } from "@/data/people";
import { formatCurrency, formatDate, formatNumber } from "@/lib/utils";
import { toast } from "sonner";

type SortKey = "revenue" | "students" | "rating" | "newest";

export default function AdminInstructorsPage() {
  const [query, setQuery] = React.useState("");
  const [sort, setSort] = React.useState<SortKey>("revenue");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return instructors
      .filter((i) => !q || [i.name, i.email, i.title, i.location, ...i.expertise].some((f) => f.toLowerCase().includes(q)))
      .sort((a, b) => {
        switch (sort) {
          case "students": return b.students - a.students;
          case "rating": return b.rating - a.rating;
          case "newest": return b.joinedAt.localeCompare(a.joinedAt);
          default: return b.revenue - a.revenue;
        }
      });
  }, [query, sort]);

  const totalRevenue = instructors.reduce((s, i) => s + i.revenue, 0);
  const totalStudents = instructors.reduce((s, i) => s + i.students, 0);
  const avgRating = (instructors.reduce((s, i) => s + i.rating, 0) / instructors.length).toFixed(2);
  const top = filtered[0];

  return (
    <div className="space-y-6">
      <PageHeader title="Instructors" description="Approved instructors, their catalogue and their contribution." eyebrow="Management">
        <Button variant="outline" onClick={() => toast.success("Export queued")}>Export</Button>
        <Button variant="gradient" onClick={() => toast.info("Instructor invitations are disabled in this demo")}>Invite instructor</Button>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Instructors" value={instructors.length} icon={GraduationCap} tone="primary" delta={3} />
        <StatCard label="Combined revenue" value={formatCurrency(totalRevenue, { compact: true })} icon={DollarSign} tone="success" delta={24} />
        <StatCard label="Learners taught" value={formatNumber(totalStudents, true)} icon={Users} tone="info" delta={9} />
        <StatCard label="Average rating" value={avgRating} icon={Star} tone="warning" delta={1} />
      </div>

      <ChartCard title="Revenue by instructor" description="Lifetime gross revenue">
        <BarSeries
          layout="vertical"
          height={330}
          data={[...instructors].sort((a, b) => b.revenue - a.revenue).map((i) => ({ label: i.name, revenue: i.revenue }))}
          series={[{ key: "revenue", label: "Revenue", color: "var(--chart-1)" }]}
          yFormatter={(v) => `${v / 1000}k`}
          formatter={(v) => formatCurrency(v)}
        />
      </ChartCard>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search instructors or expertise…" icon={<Search />} className="flex-1" />
        <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
          <SelectTrigger className="sm:w-52"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="revenue">Highest revenue</SelectItem>
            <SelectItem value="students">Most learners</SelectItem>
            <SelectItem value="rating">Highest rated</SelectItem>
            <SelectItem value="newest">Recently joined</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={GraduationCap} title="No instructors match" description="Try a different name, location or area of expertise." />
      ) : (
        <div className="grid gap-5 md:grid-cols-2 2xl:grid-cols-3">
          {filtered.map((i) => (
            <Card key={i.id} interactive className="p-5">
              <div className="flex items-start gap-3.5">
                <Avatar name={i.name} hue={i.hue} size="lg" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-[15px] font-semibold tracking-tight">{i.name}</p>
                    {top?.id === i.id && <Badge variant="warning" size="sm">Top earner</Badge>}
                  </div>
                  <p className="truncate text-[12.5px] text-muted-foreground">{i.title}</p>
                  <p className="mt-0.5 truncate text-[11.5px] text-muted-foreground">{i.location} · joined {formatDate(i.joinedAt)}</p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <Stars rating={i.rating} size={13} />
                <span className="text-[12.5px] font-semibold">{i.rating}</span>
                <Badge variant="success" size="sm" className="ml-auto">{i.responseRate}% reply rate</Badge>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-border pt-4 text-center">
                {[
                  { l: "Courses", v: i.courses, icon: BookOpen },
                  { l: "Learners", v: formatNumber(i.students, true), icon: Users },
                  { l: "Revenue", v: formatCurrency(i.revenue, { compact: true }), icon: DollarSign },
                ].map((s) => (
                  <div key={s.l}>
                    <p className="font-display text-[15px] font-semibold tabular-nums">{s.v}</p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">{s.l}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4">
                <div className="flex items-center justify-between text-[11.5px]">
                  <span className="text-muted-foreground">Share of platform revenue</span>
                  <span className="font-semibold tabular-nums">{Math.round((i.revenue / totalRevenue) * 100)}%</span>
                </div>
                <Progress value={(i.revenue / totalRevenue) * 100 * 4} tone="gradient" className="mt-1.5 h-1.5" />
              </div>

              <div className="mt-4 flex gap-2">
                <Button size="sm" variant="outline" className="flex-1" onClick={() => toast.info(`Opening ${i.name}'s profile`)}>View profile</Button>
                <Button size="sm" variant="ghost" onClick={() => toast.success(`Message sent to ${i.name}`)}><Mail /></Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
