"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import {
  Bell, Check, ChevronsLeft, LifeBuoy, LogOut, Menu, PanelsTopLeft, RotateCcw, Settings, Sparkles, User as UserIcon, X,
} from "lucide-react";
import { cn, relativeTime } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Hint, TooltipProvider } from "@/components/ui/misc";
import { Logo } from "@/components/shared/ui-bits";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { GlobalSearch } from "@/components/layout/global-search";
import { navByRole, roleLabel } from "@/components/layout/nav-config";
import { notifications as allNotifications } from "@/data/analytics";
import { useApp } from "@/store/app-store";
import { toast } from "sonner";
import type { Role } from "@/types";

/* ------------------------------------------------------------------ *
 * Sidebar
 * ------------------------------------------------------------------ */
function SidebarNav({
  role,
  collapsed,
  onNavigate,
}: {
  role: Role;
  collapsed: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const sections = navByRole[role];

  return (
    <nav className="flex flex-1 flex-col gap-6 overflow-y-auto px-3 py-4">
      {sections.map((section) => (
        <div key={section.label}>
          {!collapsed && (
            <p className="mb-1.5 px-3 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted-foreground/80">
              {section.label}
            </p>
          )}
          <ul className="space-y-0.5">
            {section.items.map((item) => {
              const active = item.exact
                ? pathname === item.href
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
              const link = (
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  className={cn(
                    "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13.5px] font-medium transition-all duration-200",
                    active
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground/75 hover:bg-sidebar-accent/55 hover:text-sidebar-accent-foreground",
                    collapsed && "justify-center px-0",
                  )}
                >
                  {active && (
                    <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-primary" />
                  )}
                  <item.icon className={cn("size-4.5 shrink-0 transition-transform duration-200 group-hover:scale-110", active && "text-primary")} />
                  {!collapsed && (
                    <>
                      <span className="truncate">{item.label}</span>
                      {item.badge && (
                        <Badge variant="danger" size="sm" className="ml-auto">{item.badge}</Badge>
                      )}
                    </>
                  )}
                </Link>
              );
              return (
                <li key={item.href}>
                  {collapsed ? <Hint label={item.label} side="right">{link}</Hint> : link}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function UpgradeCard({ role }: { role: Role }) {
  if (role !== "student") return null;
  return (
    <div className="relative m-3 overflow-hidden rounded-xl border border-primary/20 bg-[linear-gradient(140deg,var(--primary-soft),transparent)] p-4">
      <div className="pointer-events-none absolute -right-6 -top-6 size-20 rounded-full bg-primary/15 blur-2xl" />
      <div className="relative">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/12 px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-wide text-primary">
          <Sparkles className="size-3" /> Pro plan
        </span>
        <p className="mt-2.5 text-[13px] font-semibold leading-snug">You have 3 courses left this month</p>
        <p className="mt-1 text-[11.5px] leading-relaxed text-muted-foreground">
          Go unlimited and keep every certificate you earn.
        </p>
        <Button
          size="sm"
          variant="gradient"
          className="mt-3 w-full"
          onClick={() => toast.success("You're already on Pro", { description: "This is a demo — no billing is connected." })}
        >
          Manage plan
        </Button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Notifications
 * ------------------------------------------------------------------ */
function NotificationBell({ role }: { role: Role }) {
  const { readNotificationIds, markNotificationRead, markAllNotificationsRead } = useApp();
  const items = allNotifications.filter((n) => n.audience.includes(role));
  const unread = items.filter((n) => !readNotificationIds.includes(n.id));

  const kindStyle: Record<string, string> = {
    info: "bg-info/12 text-info",
    success: "bg-success/12 text-success",
    warning: "bg-warning/16 text-warning",
    message: "bg-primary/12 text-primary",
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon-sm" className="relative" aria-label="Notifications">
          <Bell />
          {unread.length > 0 && (
            <>
              <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-destructive" />
              <span className="absolute right-1.5 top-1.5 size-2 animate-ring-pulse rounded-full bg-destructive" />
            </>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-88 p-0">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <div>
            <p className="text-sm font-semibold">Notifications</p>
            <p className="text-[11.5px] text-muted-foreground">
              {unread.length > 0 ? `${unread.length} unread` : "You're all caught up"}
            </p>
          </div>
          {unread.length > 0 && (
            <button
              onClick={markAllNotificationsRead}
              className="text-[12px] font-medium text-primary hover:underline"
            >
              Mark all read
            </button>
          )}
        </div>
        <div className="max-h-96 overflow-y-auto p-1.5">
          {items.map((n) => {
            const isRead = readNotificationIds.includes(n.id);
            return (
              <button
                key={n.id}
                onClick={() => markNotificationRead(n.id)}
                className={cn(
                  "flex w-full gap-3 rounded-lg p-2.5 text-left transition-colors hover:bg-accent",
                  !isRead && "bg-primary/[0.04]",
                )}
              >
                <span className={cn("mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg", kindStyle[n.kind])}>
                  <Bell className="size-3.5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className={cn("truncate text-[13px]", isRead ? "font-medium" : "font-semibold")}>{n.title}</span>
                    {!isRead && <span className="size-1.5 shrink-0 rounded-full bg-primary" />}
                  </span>
                  <span className="mt-0.5 line-clamp-2 block text-[12px] leading-relaxed text-muted-foreground">{n.body}</span>
                  <span className="mt-1 block text-[11px] text-muted-foreground/80">{relativeTime(n.at)}</span>
                </span>
              </button>
            );
          })}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/* ------------------------------------------------------------------ *
 * User menu
 * ------------------------------------------------------------------ */
function UserMenu({ role }: { role: Role }) {
  const { user, logout, resetDemo } = useApp();
  const router = useRouter();
  if (!user) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="flex items-center gap-2.5 rounded-lg p-1 pr-2 transition-colors hover:bg-accent">
          <Avatar name={user.name} hue={user.hue} size="sm" />
          <span className="hidden text-left lg:block">
            <span className="block max-w-32 truncate text-[13px] font-medium leading-tight">{user.name}</span>
            <span className="block text-[11px] leading-tight text-muted-foreground">{roleLabel[role]}</span>
          </span>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <div className="flex items-center gap-3 px-2.5 py-2">
          <Avatar name={user.name} hue={user.hue} size="lg" />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{user.name}</p>
            <p className="truncate text-[11.5px] text-muted-foreground">{user.email}</p>
            <Badge variant="soft" size="sm" className="mt-1">{roleLabel[role]}</Badge>
          </div>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => router.push(`/${role}/settings`)}>
          <UserIcon /> Profile
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => router.push(`/${role}/settings`)}>
          <Settings /> Settings
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => toast.info("Support centre", { description: "A demo build — support routing is disabled." })}>
          <LifeBuoy /> Help & support
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuLabel>Demo controls</DropdownMenuLabel>
        <DropdownMenuItem onClick={() => router.push("/login")}>
          <PanelsTopLeft /> Switch role
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => {
            resetDemo();
            toast.success("Demo data reset", { description: "Progress, quiz scores and certificates are back to their starting state." });
          }}
        >
          <RotateCcw /> Reset demo data
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          destructive
          onClick={() => {
            logout();
            router.push("/");
          }}
        >
          <LogOut /> Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/* ------------------------------------------------------------------ *
 * Shell
 * ------------------------------------------------------------------ */
export function AppShell({ role, children }: { role: Role; children: React.ReactNode }) {
  const [collapsed, setCollapsed] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const pathname = usePathname();
  const { user, hydrated, login } = useApp();

  // Keep the demo forgiving: deep-linking into a role area signs you in.
  React.useEffect(() => {
    if (hydrated && !user) login(role);
  }, [hydrated, user, login, role]);

  React.useEffect(() => setMobileOpen(false), [pathname]);

  return (
    <TooltipProvider delayDuration={250}>
      <div className="min-h-dvh bg-background">
        {/* Desktop sidebar */}
        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-40 hidden flex-col border-r border-sidebar-border bg-sidebar transition-[width] duration-300 lg:flex",
            collapsed ? "w-[72px]" : "w-64",
          )}
        >
          <div className={cn("flex h-16 shrink-0 items-center border-b border-sidebar-border px-4", collapsed && "justify-center px-0")}>
            <Logo compact={collapsed} href={`/${role}/dashboard`} />
          </div>
          <SidebarNav role={role} collapsed={collapsed} />
          {!collapsed && <UpgradeCard role={role} />}
          <div className="border-t border-sidebar-border p-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setCollapsed((c) => !c)}
              className={cn("w-full text-muted-foreground", collapsed && "px-0")}
            >
              <ChevronsLeft className={cn("transition-transform duration-300", collapsed && "rotate-180")} />
              {!collapsed && "Collapse"}
            </Button>
          </div>
        </aside>

        {/* Mobile drawer */}
        <DialogPrimitive.Root open={mobileOpen} onOpenChange={setMobileOpen}>
          <DialogPrimitive.Portal>
            <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-foreground/40 backdrop-blur-[2px] data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out lg:hidden" />
            <DialogPrimitive.Content className="fixed inset-y-0 left-0 z-50 flex w-[17.5rem] flex-col border-r border-sidebar-border bg-sidebar data-[state=open]:animate-slide-in-left data-[state=closed]:animate-slide-out-left focus:outline-none lg:hidden">
              <DialogPrimitive.Title className="sr-only">Navigation</DialogPrimitive.Title>
              <div className="flex h-16 shrink-0 items-center justify-between border-b border-sidebar-border px-4">
                <Logo href={`/${role}/dashboard`} />
                <DialogPrimitive.Close asChild>
                  <Button variant="ghost" size="icon-sm" aria-label="Close menu"><X /></Button>
                </DialogPrimitive.Close>
              </div>
              <SidebarNav role={role} collapsed={false} onNavigate={() => setMobileOpen(false)} />
              <UpgradeCard role={role} />
            </DialogPrimitive.Content>
          </DialogPrimitive.Portal>
        </DialogPrimitive.Root>

        {/* Main column */}
        <div className={cn("flex min-h-dvh flex-col transition-[padding] duration-300", collapsed ? "lg:pl-[72px]" : "lg:pl-64")}>
          <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-3 border-b border-border glass px-4 sm:px-6">
            <Button variant="ghost" size="icon-sm" className="lg:hidden" onClick={() => setMobileOpen(true)} aria-label="Open menu">
              <Menu />
            </Button>
            <div className="lg:hidden"><Logo compact /></div>

            <GlobalSearch className="ml-auto hidden w-full max-w-sm md:block lg:ml-0 lg:max-w-md" basePath={`/${role}`} />

            <div className="ml-auto flex items-center gap-1 sm:gap-1.5">
              {role === "student" && (
                <Badge variant="warning" className="hidden sm:inline-flex">
                  <Sparkles className="size-3" /> 12-day streak
                </Badge>
              )}
              <ThemeToggle />
              <NotificationBell role={role} />
              <div className="mx-1 hidden h-6 w-px bg-border sm:block" />
              <UserMenu role={role} />
            </div>
          </header>

          <main className="flex-1 px-4 py-6 sm:px-6 sm:py-8">
            <div className="mx-auto w-full max-w-[1400px] animate-slide-up">{children}</div>
          </main>

          <footer className="border-t border-border px-4 py-5 sm:px-6">
            <div className="mx-auto flex w-full max-w-[1400px] flex-col items-center justify-between gap-2 text-[12px] text-muted-foreground sm:flex-row">
              <p>© 2026 Learnova. Interactive product demo.</p>
              <p className="flex items-center gap-1.5">
                <Check className="size-3.5 text-success" />
                All progress is stored locally in your browser
              </p>
            </div>
          </footer>
        </div>
      </div>
    </TooltipProvider>
  );
}
