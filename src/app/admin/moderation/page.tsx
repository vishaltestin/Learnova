"use client";

import * as React from "react";
import { AlertTriangle, Check, Clock, Flag, MessageSquare, ShieldCheck, X } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/misc";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { PageHeader, EmptyState } from "@/components/shared/ui-bits";
import { StatCard } from "@/components/shared/stat-card";
import { moderationQueue } from "@/data/analytics";
import { relativeTime } from "@/lib/utils";
import { toast } from "sonner";

export default function ModerationPage() {
  const [resolved, setResolved] = React.useState<string[]>([]);
  const [rejecting, setRejecting] = React.useState<string | null>(null);

  const open = moderationQueue.filter((m) => !resolved.includes(m.id));
  const done = moderationQueue.filter((m) => resolved.includes(m.id));

  const severityStyle = {
    High: "bg-destructive/12 text-destructive",
    Medium: "bg-warning/16 text-warning",
    Low: "bg-info/12 text-info",
  } as const;

  function approve(id: string, subject: string) {
    setResolved((r) => [...r, id]);
    toast.success("Item approved", { description: subject });
  }

  function reject(id: string) {
    setResolved((r) => [...r, id]);
    setRejecting(null);
    toast.error("Item rejected", { description: "The submitter has been notified with your note." });
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Moderation"
        description="Reports, course submissions and account flags awaiting a decision."
        eyebrow="Trust & safety"
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Open items" value={open.length} icon={Flag} tone="warning" deltaLabel="awaiting review" />
        <StatCard label="Resolved today" value={done.length + 12} icon={ShieldCheck} tone="success" delta={18} />
        <StatCard label="Median response" value="4.2h" icon={Clock} tone="info" delta={-22} invertDelta />
        <StatCard label="Escalations" value={open.filter((m) => m.severity === "High").length} icon={AlertTriangle} tone="danger" deltaLabel="high severity" />
      </div>

      <Tabs defaultValue="open">
        <TabsList>
          <TabsTrigger value="open">Open <Badge variant="muted" size="sm">{open.length}</Badge></TabsTrigger>
          <TabsTrigger value="resolved">Resolved <Badge variant="muted" size="sm">{done.length}</Badge></TabsTrigger>
        </TabsList>

        <TabsContent value="open">
          {open.length === 0 ? (
            <EmptyState icon={ShieldCheck} title="Queue is clear" description="Every reported item has been reviewed. Nice work." />
          ) : (
            <div className="space-y-4">
              {open.map((m) => (
                <Card key={m.id} className="p-5">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
                    <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${severityStyle[m.severity as keyof typeof severityStyle]}`}>
                      <AlertTriangle className="size-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="outline" size="sm">{m.kind}</Badge>
                        <Badge
                          variant={m.severity === "High" ? "danger" : m.severity === "Medium" ? "warning" : "info"}
                          size="sm"
                        >
                          {m.severity} severity
                        </Badge>
                        <span className="text-[11.5px] text-muted-foreground">{relativeTime(m.at)}</span>
                      </div>
                      <p className="mt-2 text-[15px] font-semibold tracking-tight">{m.subject}</p>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-muted-foreground">{m.reason}</p>
                      <p className="mt-1.5 text-[12px] text-muted-foreground">Reported by {m.reporter}</p>
                    </div>
                    <div className="flex shrink-0 flex-wrap gap-2">
                      <Button size="sm" variant="outline" onClick={() => toast.info("Opening full context")}>
                        <MessageSquare /> Review
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => setRejecting(m.id)}><X /> Reject</Button>
                      <Button size="sm" onClick={() => approve(m.id, m.subject)}><Check /> Approve</Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="resolved">
          {done.length === 0 ? (
            <EmptyState icon={Check} title="Nothing resolved yet" description="Items you approve or reject in this session will appear here." />
          ) : (
            <div className="space-y-3">
              {done.map((m) => (
                <Card key={m.id} className="flex items-center gap-4 p-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-success/12 text-success"><Check className="size-4" /></span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[14px] font-medium">{m.subject}</p>
                    <p className="truncate text-[12px] text-muted-foreground">{m.kind} · {m.reason}</p>
                  </div>
                  <Badge variant="success" size="sm">Resolved</Badge>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      <Dialog open={!!rejecting} onOpenChange={(o) => !o && setRejecting(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject this item</DialogTitle>
            <DialogDescription>
              The submitter receives your note. Be specific about what needs to change.
            </DialogDescription>
          </DialogHeader>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (rejecting) reject(rejecting);
            }}
          >
            <Textarea placeholder="Explain the decision…" className="min-h-28" required />
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setRejecting(null)}>Cancel</Button>
              <Button type="submit" variant="destructive">Reject and notify</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
