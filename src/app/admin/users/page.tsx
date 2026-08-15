"use client";

import * as React from "react";
import { Ban, CheckCircle2, Mail, MoreHorizontal, Search, ShieldCheck, UserCog, Users } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar } from "@/components/ui/avatar";
import { Checkbox, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/misc";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { PageHeader, EmptyState } from "@/components/shared/ui-bits";
import { StatCard } from "@/components/shared/stat-card";
import { allPlatformUsers } from "@/data/people";
import { formatDate } from "@/lib/utils";
import { toast } from "sonner";
import type { Role } from "@/types";

const PAGE_SIZE = 10;

const roleBadge: Record<Role, "soft" | "info" | "warning"> = {
  student: "soft",
  instructor: "info",
  admin: "warning",
};

export default function AdminUsersPage() {
  const [query, setQuery] = React.useState("");
  const [role, setRole] = React.useState("all");
  const [status, setStatus] = React.useState("all");
  const [page, setPage] = React.useState(1);
  const [selected, setSelected] = React.useState<string[]>([]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return allPlatformUsers.filter((u) => {
      if (q && ![u.name, u.email, u.title, u.location].some((f) => f.toLowerCase().includes(q))) return false;
      if (role !== "all" && u.role !== role) return false;
      if (status !== "all" && u.status !== status) return false;
      return true;
    });
  }, [query, role, status]);

  React.useEffect(() => setPage(1), [query, role, status]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const rows = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const allChecked = rows.length > 0 && rows.every((r) => selected.includes(r.id));

  const counts = {
    total: allPlatformUsers.length,
    students: allPlatformUsers.filter((u) => u.role === "student").length,
    instructors: allPlatformUsers.filter((u) => u.role === "instructor").length,
    admins: allPlatformUsers.filter((u) => u.role === "admin").length,
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Users" description="Every account on the platform, across all three roles." eyebrow="Management">
        <Button variant="outline" onClick={() => toast.success("Export queued")}>Export CSV</Button>
        <Button variant="gradient" onClick={() => toast.info("Invitations are disabled in this demo")}>Invite user</Button>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total accounts" value={counts.total} icon={Users} tone="primary" delta={6} />
        <StatCard label="Students" value={counts.students} icon={Users} tone="success" delta={7} />
        <StatCard label="Instructors" value={counts.instructors} icon={ShieldCheck} tone="info" delta={3} />
        <StatCard label="Administrators" value={counts.admins} icon={UserCog} tone="warning" deltaLabel="unchanged" />
      </div>

      <div className="flex flex-col gap-3 lg:flex-row">
        <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name, email, title or location…" icon={<Search />} className="flex-1" />
        <Select value={role} onValueChange={setRole}>
          <SelectTrigger className="lg:w-44"><SelectValue placeholder="Role" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All roles</SelectItem>
            <SelectItem value="student">Students</SelectItem>
            <SelectItem value="instructor">Instructors</SelectItem>
            <SelectItem value="admin">Administrators</SelectItem>
          </SelectContent>
        </Select>
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="lg:w-44"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
            <SelectItem value="suspended">Suspended</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {selected.length > 0 && (
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-primary/25 bg-primary-soft px-4 py-3">
          <span className="text-[13px] font-medium">{selected.length} selected</span>
          <Button size="sm" variant="outline" onClick={() => toast.success(`Message sent to ${selected.length} users`)}><Mail /> Message</Button>
          <Button size="sm" variant="outline" onClick={() => toast.success("Accounts activated")}><CheckCircle2 /> Activate</Button>
          <Button size="sm" variant="ghost" className="ml-auto" onClick={() => setSelected([])}>Clear</Button>
        </div>
      )}

      {filtered.length === 0 ? (
        <EmptyState icon={Users} title="No users match" description="Adjust the search term or clear the role and status filters." />
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] text-[13.5px]">
              <thead>
                <tr className="border-b border-border bg-muted/40 text-left text-[11.5px] uppercase tracking-wider text-muted-foreground">
                  <th className="w-12 px-5 py-3">
                    <Checkbox
                      checked={allChecked}
                      onCheckedChange={(v) =>
                        setSelected(v ? Array.from(new Set([...selected, ...rows.map((r) => r.id)])) : selected.filter((id) => !rows.some((r) => r.id === id)))
                      }
                      aria-label="Select all"
                    />
                  </th>
                  <th className="px-5 py-3 font-semibold">User</th>
                  <th className="px-5 py-3 font-semibold">Role</th>
                  <th className="px-5 py-3 font-semibold">Location</th>
                  <th className="px-5 py-3 font-semibold">Joined</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                  <th className="px-5 py-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((u) => (
                  <tr key={u.id} className="border-b border-border last:border-0 transition-colors hover:bg-accent/40">
                    <td className="px-5 py-3.5">
                      <Checkbox
                        checked={selected.includes(u.id)}
                        onCheckedChange={(v) => setSelected(v ? [...selected, u.id] : selected.filter((id) => id !== u.id))}
                        aria-label={`Select ${u.name}`}
                      />
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <Avatar name={u.name} hue={u.hue} size="sm" />
                        <div className="min-w-0">
                          <p className="truncate font-medium">{u.name}</p>
                          <p className="truncate text-[11.5px] text-muted-foreground">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5"><Badge variant={roleBadge[u.role]} size="sm" className="capitalize">{u.role}</Badge></td>
                    <td className="px-5 py-3.5 text-muted-foreground">{u.location}</td>
                    <td className="px-5 py-3.5 text-muted-foreground">{formatDate(u.joinedAt)}</td>
                    <td className="px-5 py-3.5">
                      <Badge variant={u.status === "active" ? "success" : u.status === "inactive" ? "muted" : "danger"} size="sm" className="capitalize">
                        {u.status}
                      </Badge>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button size="icon-sm" variant="ghost" aria-label={`Actions for ${u.name}`}><MoreHorizontal /></Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => toast.info(`Viewing ${u.name}`)}><UserCog /> View profile</DropdownMenuItem>
                          <DropdownMenuItem onClick={() => toast.success(`Message sent to ${u.name}`)}><Mail /> Send message</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem destructive onClick={() => toast.error(`${u.name} suspended`)}><Ban /> Suspend account</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-5 py-3.5">
            <p className="text-[12.5px] text-muted-foreground">
              Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
            </p>
            <div className="flex items-center gap-1.5">
              <Button size="sm" variant="outline" disabled={page === 1} onClick={() => setPage((p) => p - 1)}>Previous</Button>
              {Array.from({ length: pages }, (_, i) => i + 1).slice(0, 6).map((p) => (
                <Button key={p} size="icon-sm" variant={p === page ? "default" : "ghost"} onClick={() => setPage(p)}>{p}</Button>
              ))}
              <Button size="sm" variant="outline" disabled={page === pages} onClick={() => setPage((p) => p + 1)}>Next</Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
