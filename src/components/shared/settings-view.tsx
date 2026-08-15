"use client";

import * as React from "react";
import { Bell, CreditCard, Palette, RotateCcw, Shield, User } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { Avatar } from "@/components/ui/avatar";
import { Separator, Switch, Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/misc";
import { PageHeader } from "@/components/shared/ui-bits";
import { useApp } from "@/store/app-store";
import { roleLabel } from "@/components/layout/nav-config";
import { toast } from "sonner";
import type { Role } from "@/types";

const notificationPrefs = [
  { id: "course", label: "Course updates", body: "New lessons, curriculum changes and instructor announcements", on: true },
  { id: "reminders", label: "Streak reminders", body: "A nudge when your daily streak is about to lapse", on: true },
  { id: "assessments", label: "Assessment results", body: "Scores, feedback and certificate issuance", on: true },
  { id: "marketing", label: "Product news", body: "Occasional emails about new features and courses", on: false },
  { id: "digest", label: "Weekly digest", body: "A Monday summary of your progress and what's next", on: true },
];

export function SettingsView({ role }: { role: Role }) {
  const { user, resetDemo } = useApp();
  const [prefs, setPrefs] = React.useState(() =>
    Object.fromEntries(notificationPrefs.map((p) => [p.id, p.on])) as Record<string, boolean>,
  );

  if (!user) return null;

  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Manage your profile, notifications and demo preferences." eyebrow="Account" />

      <Tabs defaultValue="profile">
        <TabsList className="w-full overflow-x-auto sm:w-auto">
          <TabsTrigger value="profile"><User className="size-3.5" /> Profile</TabsTrigger>
          <TabsTrigger value="notifications"><Bell className="size-3.5" /> Notifications</TabsTrigger>
          <TabsTrigger value="appearance"><Palette className="size-3.5" /> Appearance</TabsTrigger>
          <TabsTrigger value="billing"><CreditCard className="size-3.5" /> Billing</TabsTrigger>
          <TabsTrigger value="security"><Shield className="size-3.5" /> Security</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card className="p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <Avatar name={user.name} hue={user.hue} size="2xl" />
              <div>
                <h2 className="font-display text-lg font-semibold tracking-tight">{user.name}</h2>
                <p className="text-[13px] text-muted-foreground">{user.title}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Badge variant="soft">{roleLabel[role]}</Badge>
                  <Badge variant="outline">{user.location}</Badge>
                </div>
              </div>
            </div>

            <Separator className="my-6" />

            <form
              className="grid gap-5 sm:grid-cols-2"
              onSubmit={(e) => {
                e.preventDefault();
                toast.success("Profile saved", { description: "Changes are local to this demo session." });
              }}
            >
              <div className="space-y-1.5">
                <Label htmlFor="name">Full name</Label>
                <Input id="name" defaultValue={user.name} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" defaultValue={user.email} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="title">Job title</Label>
                <Input id="title" defaultValue={user.title} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="location">Location</Label>
                <Input id="location" defaultValue={user.location} />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  defaultValue={
                    role === "instructor"
                      ? "Fifteen years shipping interfaces at scale. I teach the patterns that survive contact with production traffic."
                      : "Product engineer focused on frontend architecture and design systems."
                  }
                />
              </div>
              <div className="sm:col-span-2">
                <Button type="submit">Save changes</Button>
              </div>
            </form>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card className="p-6">
            <h2 className="font-display text-lg font-semibold tracking-tight">Email notifications</h2>
            <p className="mt-1 text-[13px] text-muted-foreground">Choose what lands in your inbox.</p>
            <div className="mt-5 divide-y divide-border">
              {notificationPrefs.map((p) => (
                <div key={p.id} className="flex items-center justify-between gap-4 py-4">
                  <div className="min-w-0">
                    <p className="text-[13.5px] font-medium">{p.label}</p>
                    <p className="mt-0.5 text-[12.5px] leading-relaxed text-muted-foreground">{p.body}</p>
                  </div>
                  <Switch
                    checked={prefs[p.id]}
                    onCheckedChange={(v) => {
                      setPrefs((s) => ({ ...s, [p.id]: v }));
                      toast.success(`${p.label} ${v ? "enabled" : "disabled"}`);
                    }}
                  />
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="appearance">
          <Card className="p-6">
            <h2 className="font-display text-lg font-semibold tracking-tight">Appearance</h2>
            <p className="mt-1 text-[13px] text-muted-foreground">
              Theme follows your system by default. Use the toggle in the header to override it — the choice persists across sessions.
            </p>
            <Separator className="my-5" />
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[13.5px] font-medium">Reduce motion</p>
                <p className="mt-0.5 text-[12.5px] text-muted-foreground">Respects your operating system preference automatically.</p>
              </div>
              <Badge variant="muted">System controlled</Badge>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="billing">
          <Card className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-semibold tracking-tight">
                  {role === "instructor" ? "Payout account" : "Subscription"}
                </h2>
                <p className="mt-1 text-[13px] text-muted-foreground">
                  {role === "instructor"
                    ? "Earnings are settled on the 5th of each month."
                    : "You are on the Pro plan, billed annually."}
                </p>
              </div>
              <Badge variant="success">{role === "instructor" ? "Verified" : "Active"}</Badge>
            </div>
            <Separator className="my-5" />
            <div className="rounded-xl border border-dashed border-border p-5 text-center">
              <CreditCard className="mx-auto size-6 text-muted-foreground" />
              <p className="mt-2 text-[13.5px] font-medium">No payment processor connected</p>
              <p className="mx-auto mt-1 max-w-md text-[12.5px] leading-relaxed text-muted-foreground">
                This build is intentionally front-end only. Billing screens are representative of the production
                experience but nothing is charged or stored.
              </p>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <div className="space-y-5">
            <Card className="p-6">
              <h2 className="font-display text-lg font-semibold tracking-tight">Sign-in</h2>
              <p className="mt-1 text-[13px] text-muted-foreground">
                This demo signs you in without checking credentials. No authentication provider is connected.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button variant="outline" onClick={() => toast.info("Not available in the demo")}>Change password</Button>
                <Button variant="outline" onClick={() => toast.info("Not available in the demo")}>Enable two-factor</Button>
              </div>
            </Card>

            <Card className="border-destructive/25 p-6">
              <h2 className="font-display text-lg font-semibold tracking-tight">Demo data</h2>
              <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                Progress, quiz attempts, certificates and saved courses are stored in your browser&apos;s local storage.
                Resetting returns everything to its starting state.
              </p>
              <Button
                variant="destructive"
                className="mt-4"
                onClick={() => {
                  resetDemo();
                  toast.success("Demo data reset");
                }}
              >
                <RotateCcw /> Reset all demo data
              </Button>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
