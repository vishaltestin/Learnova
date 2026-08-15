"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { CornerDownLeft, Search, X } from "lucide-react";
import { cn, formatNumber } from "@/lib/utils";
import { courses } from "@/data/courses";
import { instructors } from "@/data/people";
import { CourseCover } from "@/components/shared/course-cover";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export function GlobalSearch({ className, basePath = "/student" }: { className?: string; basePath?: string }) {
  const router = useRouter();
  const [query, setQuery] = React.useState("");
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState(0);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const results = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { courses: [], people: [] };
    return {
      courses: courses
        .filter((c) =>
          [c.title, c.subtitle, c.category, ...c.tags].some((f) => f.toLowerCase().includes(q)),
        )
        .slice(0, 5),
      people: instructors
        .filter((i) => i.name.toLowerCase().includes(q) || i.expertise.some((e) => e.toLowerCase().includes(q)))
        .slice(0, 2),
    };
  }, [query]);

  const flat = React.useMemo(
    () => [
      ...results.courses.map((c) => ({ kind: "course" as const, id: c.id, href: `${basePath}/courses/${c.id}` })),
      ...results.people.map((p) => ({ kind: "person" as const, id: p.id, href: `${basePath}/courses` })),
    ],
    [results, basePath],
  );

  React.useEffect(() => setActive(0), [query]);

  React.useEffect(() => {
    function onClick(e: MouseEvent) {
      if (!containerRef.current?.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      }
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  function go(href: string) {
    setOpen(false);
    setQuery("");
    router.push(href);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (!flat.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (a + 1) % flat.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a - 1 + flat.length) % flat.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      go(flat[active].href);
    }
  }

  const hasResults = results.courses.length > 0 || results.people.length > 0;

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          placeholder="Search courses, topics, instructors…"
          className="h-9.5 w-full rounded-lg border border-input bg-muted/50 pl-9.5 pr-16 text-sm transition-all duration-200 placeholder:text-muted-foreground/80 focus:border-primary/40 focus:bg-card focus:ring-4 focus:ring-primary/10 focus:outline-none"
        />
        {query ? (
          <button
            onClick={() => { setQuery(""); inputRef.current?.focus(); }}
            className="absolute right-2.5 top-1/2 grid size-6 -translate-y-1/2 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
            aria-label="Clear search"
          >
            <X className="size-3.5" />
          </button>
        ) : (
          <kbd className="pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 items-center gap-0.5 rounded border border-border bg-card px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground lg:inline-flex">
            ⌘K
          </kbd>
        )}
      </div>

      {open && query.trim() && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 animate-scale-in overflow-hidden rounded-xl border border-border bg-popover elev-3">
          {!hasResults ? (
            <div className="px-4 py-8 text-center">
              <p className="text-sm font-medium">No results for “{query}”</p>
              <p className="mt-1 text-[12.5px] text-muted-foreground">Try “React”, “analytics” or “design systems”.</p>
            </div>
          ) : (
            <div className="max-h-[26rem] overflow-y-auto p-1.5">
              {results.courses.length > 0 && (
                <>
                  <p className="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Courses</p>
                  {results.courses.map((c, i) => (
                    <button
                      key={c.id}
                      onMouseEnter={() => setActive(i)}
                      onClick={() => go(`${basePath}/courses/${c.id}`)}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-colors",
                        active === i && "bg-accent",
                      )}
                    >
                      <CourseCover hue={c.hue} category={c.category} title={c.title} size="sm" className="h-10 w-14 shrink-0 rounded-md" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13px] font-medium">{c.title}</p>
                        <p className="truncate text-[11.5px] text-muted-foreground">
                          {c.category} · {formatNumber(c.studentCount, true)} learners
                        </p>
                      </div>
                      {active === i && <CornerDownLeft className="size-3.5 shrink-0 text-muted-foreground" />}
                    </button>
                  ))}
                </>
              )}
              {results.people.length > 0 && (
                <>
                  <p className="mt-1 px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Instructors</p>
                  {results.people.map((p, i) => {
                    const idx = results.courses.length + i;
                    return (
                      <button
                        key={p.id}
                        onMouseEnter={() => setActive(idx)}
                        onClick={() => go(`${basePath}/courses`)}
                        className={cn(
                          "flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-colors",
                          active === idx && "bg-accent",
                        )}
                      >
                        <Avatar name={p.name} hue={p.hue} size="sm" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[13px] font-medium">{p.name}</p>
                          <p className="truncate text-[11.5px] text-muted-foreground">{p.title}</p>
                        </div>
                        <Badge variant="muted" size="sm">{p.courses} courses</Badge>
                      </button>
                    );
                  })}
                </>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
