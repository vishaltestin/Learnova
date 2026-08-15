"use client";

import * as React from "react";
import { LayoutGrid, List, Search, SlidersHorizontal, Star, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Checkbox, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Separator } from "@/components/ui/misc";
import { PageHeader, EmptyState } from "@/components/shared/ui-bits";
import { CourseCard } from "@/components/shared/course-card";
import { categories, courses, levels, totalMinutes } from "@/data/courses";
import { instructorById } from "@/data/people";
import { useApp } from "@/store/app-store";
import { cn } from "@/lib/utils";

type SortKey = "popular" | "rating" | "newest" | "price-low" | "price-high";

const sortLabels: Record<SortKey, string> = {
  popular: "Most popular",
  rating: "Highest rated",
  newest: "Recently updated",
  "price-low": "Price: low to high",
  "price-high": "Price: high to low",
};

export default function CatalogPage() {
  const { courseProgress, isEnrolled, hydrated } = useApp();
  const [query, setQuery] = React.useState("");
  const [selectedCats, setSelectedCats] = React.useState<string[]>([]);
  const [selectedLevels, setSelectedLevels] = React.useState<string[]>([]);
  const [minRating, setMinRating] = React.useState(0);
  const [sort, setSort] = React.useState<SortKey>("popular");
  const [view, setView] = React.useState<"grid" | "list">("grid");
  const [filtersOpen, setFiltersOpen] = React.useState(false);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const out = courses.filter((c) => {
      if (q && ![c.title, c.subtitle, c.description, c.category, ...c.tags].some((f) => f.toLowerCase().includes(q)))
        return false;
      if (selectedCats.length && !selectedCats.includes(c.category)) return false;
      if (selectedLevels.length && !selectedLevels.includes(c.level)) return false;
      if (minRating && c.rating < minRating) return false;
      return true;
    });

    return out.sort((a, b) => {
      switch (sort) {
        case "rating": return b.rating - a.rating;
        case "newest": return b.updatedAt.localeCompare(a.updatedAt);
        case "price-low": return a.price - b.price;
        case "price-high": return b.price - a.price;
        default: return b.studentCount - a.studentCount;
      }
    });
  }, [query, selectedCats, selectedLevels, minRating, sort]);

  const activeFilters = selectedCats.length + selectedLevels.length + (minRating ? 1 : 0);

  function toggle(list: string[], setList: (v: string[]) => void, value: string) {
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  }

  function clearAll() {
    setSelectedCats([]);
    setSelectedLevels([]);
    setMinRating(0);
    setQuery("");
  }

  const filterPanel = (
    <div className="space-y-6">
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-[13px] font-semibold">Category</h3>
          {selectedCats.length > 0 && (
            <button onClick={() => setSelectedCats([])} className="text-[11.5px] text-primary hover:underline">Clear</button>
          )}
        </div>
        <div className="space-y-2.5">
          {categories.map((c) => {
            const count = courses.filter((x) => x.category === c).length;
            return (
              <label key={c} className="flex cursor-pointer items-center gap-2.5 text-[13px]">
                <Checkbox
                  checked={selectedCats.includes(c)}
                  onCheckedChange={() => toggle(selectedCats, setSelectedCats, c)}
                />
                <span className="flex-1 text-foreground/85">{c}</span>
                <span className="text-[11.5px] text-muted-foreground">{count}</span>
              </label>
            );
          })}
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="mb-3 text-[13px] font-semibold">Level</h3>
        <div className="space-y-2.5">
          {levels.map((l) => (
            <label key={l} className="flex cursor-pointer items-center gap-2.5 text-[13px]">
              <Checkbox
                checked={selectedLevels.includes(l)}
                onCheckedChange={() => toggle(selectedLevels, setSelectedLevels, l)}
              />
              <span className="flex-1 text-foreground/85">{l}</span>
              <span className="text-[11.5px] text-muted-foreground">
                {courses.filter((x) => x.level === l).length}
              </span>
            </label>
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="mb-3 text-[13px] font-semibold">Rating</h3>
        <div className="space-y-1.5">
          {[4.9, 4.8, 4.7, 0].map((r) => (
            <button
              key={r}
              onClick={() => setMinRating(r)}
              className={cn(
                "flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-[13px] transition-colors",
                minRating === r ? "bg-primary-soft text-accent-foreground" : "hover:bg-accent",
              )}
            >
              {r === 0 ? (
                <span>Any rating</span>
              ) : (
                <>
                  <Star className="size-3.5 fill-warning text-warning" />
                  <span>{r} & up</span>
                </>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Course catalogue"
        description="Twelve programmes across engineering, data, design, cloud, security and leadership."
        eyebrow="Browse"
      >
        <div className="hidden items-center gap-1 rounded-lg border border-border bg-card p-1 sm:flex">
          <Button variant={view === "grid" ? "soft" : "ghost"} size="icon-sm" onClick={() => setView("grid")} aria-label="Grid view">
            <LayoutGrid />
          </Button>
          <Button variant={view === "list" ? "soft" : "ghost"} size="icon-sm" onClick={() => setView("list")} aria-label="List view">
            <List />
          </Button>
        </div>
      </PageHeader>

      {/* toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by title, topic or tag…"
          icon={<Search />}
          className="flex-1"
          trailing={query ? <button onClick={() => setQuery("")} aria-label="Clear"><X className="size-4" /></button> : undefined}
        />
        <div className="flex gap-3">
          <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
            <SelectTrigger className="w-full sm:w-52"><SelectValue /></SelectTrigger>
            <SelectContent>
              {(Object.keys(sortLabels) as SortKey[]).map((k) => (
                <SelectItem key={k} value={k}>{sortLabels[k]}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button variant="outline" className="lg:hidden" onClick={() => setFiltersOpen((o) => !o)}>
            <SlidersHorizontal /> Filters
            {activeFilters > 0 && <Badge size="sm" className="ml-1">{activeFilters}</Badge>}
          </Button>
        </div>
      </div>

      {activeFilters > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[12.5px] text-muted-foreground">Active:</span>
          {[...selectedCats, ...selectedLevels].map((f) => (
            <Badge key={f} variant="soft" className="gap-1 pr-1.5">
              {f}
              <button
                onClick={() => {
                  setSelectedCats((s) => s.filter((x) => x !== f));
                  setSelectedLevels((s) => s.filter((x) => x !== f));
                }}
                className="rounded-full p-0.5 hover:bg-primary/15"
                aria-label={`Remove ${f}`}
              >
                <X className="size-3" />
              </button>
            </Badge>
          ))}
          {minRating > 0 && (
            <Badge variant="soft" className="gap-1 pr-1.5">
              {minRating}+ rating
              <button onClick={() => setMinRating(0)} className="rounded-full p-0.5 hover:bg-primary/15" aria-label="Clear rating">
                <X className="size-3" />
              </button>
            </Badge>
          )}
          <button onClick={clearAll} className="text-[12.5px] font-medium text-primary hover:underline">Clear all</button>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[236px_1fr]">
        <aside className={cn("lg:block", filtersOpen ? "block" : "hidden")}>
          <Card className="p-5 lg:sticky lg:top-24">{filterPanel}</Card>
        </aside>

        <div>
          <p className="mb-4 text-[13px] text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{filtered.length}</span> of {courses.length} courses
          </p>

          {filtered.length === 0 ? (
            <EmptyState
              icon={Search}
              title="No courses match those filters"
              description="Try removing a filter or searching for a broader topic such as “React”, “cloud” or “design”."
              actionLabel="Clear all filters"
              onAction={clearAll}
            />
          ) : view === "grid" ? (
            <div className="grid gap-5 sm:grid-cols-2 2xl:grid-cols-3">
              {filtered.map((c) => (
                <CourseCard
                  key={c.id}
                  course={c}
                  progress={hydrated && isEnrolled(c.id) ? courseProgress(c.id) : undefined}
                />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map((c) => {
                const instructor = instructorById[c.instructorId];
                return (
                  <Card key={c.id} interactive className="p-5">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="soft" size="sm">{c.category}</Badge>
                          <Badge variant="outline" size="sm">{c.level}</Badge>
                          {c.bestseller && <Badge size="sm" className="bg-warning text-warning-foreground">Bestseller</Badge>}
                        </div>
                        <h3 className="mt-2 text-[15.5px] font-semibold tracking-tight">{c.title}</h3>
                        <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">{c.description}</p>
                        <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-muted-foreground">
                          <span>{instructor?.name}</span>
                          <span className="inline-flex items-center gap-1 font-medium text-foreground">
                            <Star className="size-3.5 fill-warning text-warning" />{c.rating}
                          </span>
                          <span>{c.studentCount.toLocaleString()} learners</span>
                          <span>{Math.round(totalMinutes(c) / 60)}h total</span>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-4 sm:flex-col sm:items-end">
                        <span className="font-display text-xl font-semibold tracking-tight">${c.price}</span>
                        <Button asChild size="sm" variant="outline">
                          <a href={`/student/courses/${c.id}`}>View course</a>
                        </Button>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
