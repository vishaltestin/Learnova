"use client";

import * as React from "react";
import Link from "next/link";
import { BookOpen, Heart, Search } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/misc";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PageHeader, EmptyState } from "@/components/shared/ui-bits";
import { CourseCard } from "@/components/shared/course-card";
import { courseById } from "@/data/courses";
import { useApp, useEnrolledCourses } from "@/store/app-store";

export default function MyCoursesPage() {
  const enrolled = useEnrolledCourses();
  const { wishlist, hydrated } = useApp();
  const [query, setQuery] = React.useState("");

  const match = (title: string) => title.toLowerCase().includes(query.trim().toLowerCase());

  const inProgress = enrolled.filter((e) => e.progress > 0 && e.progress < 100 && match(e.course.title));
  const notStarted = enrolled.filter((e) => e.progress === 0 && match(e.course.title));
  const completed = enrolled.filter((e) => e.progress === 100 && match(e.course.title));
  const saved = wishlist.map((id) => courseById[id]).filter((c) => c && match(c.title));

  const tabs = [
    { key: "all", label: "All", items: enrolled.filter((e) => match(e.course.title)) },
    { key: "progress", label: "In progress", items: inProgress },
    { key: "not-started", label: "Not started", items: notStarted },
    { key: "completed", label: "Completed", items: completed },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="My courses"
        description={`${enrolled.length} enrolled · ${completed.length} completed · ${wishlist.length} saved for later`}
        eyebrow="Library"
      >
        <Button asChild variant="outline"><Link href="/student/courses">Browse catalogue</Link></Button>
      </PageHeader>

      <Tabs defaultValue="all">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <TabsList className="w-full overflow-x-auto sm:w-auto">
            {tabs.map((t) => (
              <TabsTrigger key={t.key} value={t.key}>
                {t.label}
                <Badge variant="muted" size="sm">{t.items.length}</Badge>
              </TabsTrigger>
            ))}
            <TabsTrigger value="saved">
              <Heart className="size-3.5" /> Saved
              <Badge variant="muted" size="sm">{saved.length}</Badge>
            </TabsTrigger>
          </TabsList>
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter your courses…"
            icon={<Search />}
            className="sm:w-64"
          />
        </div>

        {tabs.map((t) => (
          <TabsContent key={t.key} value={t.key}>
            {t.items.length === 0 ? (
              <EmptyState
                icon={BookOpen}
                title="Nothing here yet"
                description="Courses you enrol in will appear here with live progress tracking."
                actionLabel="Browse the catalogue"
                actionHref="/student/courses"
              />
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                {t.items.map((e) => (
                  <CourseCard key={e.course.id} course={e.course} progress={hydrated ? e.progress : 0} />
                ))}
              </div>
            )}
          </TabsContent>
        ))}

        <TabsContent value="saved">
          {saved.length === 0 ? (
            <EmptyState
              icon={Heart}
              title="No saved courses"
              description="Tap the heart on any course card to save it here for later."
              actionLabel="Browse the catalogue"
              actionHref="/student/courses"
            />
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
              {saved.map((c) => <CourseCard key={c.id} course={c} />)}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
