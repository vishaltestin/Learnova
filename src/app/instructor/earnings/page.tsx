"use client";

import { Banknote, CreditCard, DollarSign, Download, TrendingUp, Wallet } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/misc";
import { PageHeader } from "@/components/shared/ui-bits";
import { StatCard } from "@/components/shared/stat-card";
import { AreaTrend, BarSeries, ChartCard } from "@/components/shared/charts";
import { courseById } from "@/data/courses";
import { instructorCoursePerformance, instructorRevenueSeries } from "@/data/analytics";
import { formatCurrency, formatDate } from "@/lib/utils";
import { toast } from "sonner";

const payouts = [
  { id: "po-1", period: "July 2026", gross: 61_400, fee: 18_420, net: 42_980, status: "Paid", date: "2026-08-05" },
  { id: "po-2", period: "June 2026", gross: 56_200, fee: 16_860, net: 39_340, status: "Paid", date: "2026-07-05" },
  { id: "po-3", period: "May 2026", gross: 51_300, fee: 15_390, net: 35_910, status: "Paid", date: "2026-06-05" },
  { id: "po-4", period: "April 2026", gross: 47_800, fee: 14_340, net: 33_460, status: "Paid", date: "2026-05-05" },
  { id: "po-5", period: "March 2026", gross: 44_100, fee: 13_230, net: 30_870, status: "Paid", date: "2026-04-05" },
  { id: "po-6", period: "August 2026", gross: 43_900, fee: 13_170, net: 30_730, status: "Pending", date: "2026-09-05" },
];

export default function EarningsPage() {
  const lifetime = instructorRevenueSeries.reduce((s, m) => s + m.revenue, 0);
  const pending = payouts.find((p) => p.status === "Pending");

  return (
    <div className="space-y-6">
      <PageHeader title="Earnings" description="Revenue, platform fees and payout history." eyebrow="Finance">
        <Button variant="outline" onClick={() => toast.success("Statement queued for download")}><Download /> Statements</Button>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Lifetime revenue" value={formatCurrency(lifetime, { compact: true })} icon={DollarSign} tone="success" delta={22} sparkline={instructorRevenueSeries.map((m) => m.revenue)} />
        <StatCard label="Pending payout" value={formatCurrency(pending?.net ?? 0, { compact: true })} icon={Wallet} tone="warning" deltaLabel={`Scheduled ${formatDate(pending?.date ?? "")}`} />
        <StatCard label="This month" value={formatCurrency(43_900, { compact: true })} icon={TrendingUp} tone="primary" delta={-28} deltaLabel="month to date" />
        <StatCard label="Platform fee" value="30%" icon={CreditCard} tone="info" deltaLabel="standard instructor rate" />
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <ChartCard title="Gross revenue" description="Before the 30% platform fee">
          <AreaTrend
            data={instructorRevenueSeries}
            series={[{ key: "revenue", label: "Revenue", color: "var(--chart-5)" }]}
            yWidth={52}
            yFormatter={(v) => `${v / 1000}k`}
            formatter={(v) => formatCurrency(v)}
          />
        </ChartCard>

        <ChartCard title="Revenue by course" description="Lifetime contribution">
          <BarSeries
            layout="vertical"
            height={220}
            data={instructorCoursePerformance.map((p) => ({
              label: courseById[p.courseId].title.split(" ").slice(0, 3).join(" "),
              revenue: p.revenue,
            }))}
            series={[{ key: "revenue", label: "Revenue", color: "var(--chart-1)" }]}
            yFormatter={(v) => `${v / 1000}k`}
            formatter={(v) => formatCurrency(v)}
          />
        </ChartCard>
      </div>

      <Card className="p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3.5">
            <span className="grid size-11 place-items-center rounded-xl bg-success/12 text-success"><Banknote className="size-5" /></span>
            <div>
              <p className="text-[14px] font-semibold">Payout account</p>
              <p className="text-[12.5px] text-muted-foreground">Bank transfer · •••• 4417 · Settled on the 5th monthly</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="success">Verified</Badge>
            <Button variant="outline" size="sm" onClick={() => toast.info("Payout settings are disabled in this demo")}>Update</Button>
          </div>
        </div>
      </Card>

      <Card className="overflow-hidden">
        <div className="p-5 pb-3">
          <h3 className="text-[15px] font-semibold tracking-tight">Payout history</h3>
          <p className="mt-0.5 text-[12.5px] text-muted-foreground">Gross revenue less the platform fee</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-[13.5px]">
            <thead>
              <tr className="border-y border-border bg-muted/40 text-left text-[11.5px] uppercase tracking-wider text-muted-foreground">
                <th className="px-5 py-3 font-semibold">Period</th>
                <th className="px-5 py-3 text-right font-semibold">Gross</th>
                <th className="px-5 py-3 text-right font-semibold">Platform fee</th>
                <th className="px-5 py-3 text-right font-semibold">Net payout</th>
                <th className="px-5 py-3 text-right font-semibold">Date</th>
                <th className="px-5 py-3 text-right font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {payouts.map((p) => (
                <tr key={p.id} className="border-b border-border last:border-0 transition-colors hover:bg-accent/40">
                  <td className="px-5 py-3.5 font-medium">{p.period}</td>
                  <td className="px-5 py-3.5 text-right tabular-nums">{formatCurrency(p.gross)}</td>
                  <td className="px-5 py-3.5 text-right tabular-nums text-muted-foreground">−{formatCurrency(p.fee)}</td>
                  <td className="px-5 py-3.5 text-right font-semibold tabular-nums">{formatCurrency(p.net)}</td>
                  <td className="px-5 py-3.5 text-right text-muted-foreground">{formatDate(p.date)}</td>
                  <td className="px-5 py-3.5 text-right">
                    <Badge variant={p.status === "Paid" ? "success" : "warning"} size="sm">{p.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Separator />
        <div className="flex items-center justify-between px-5 py-4 text-[13px]">
          <span className="text-muted-foreground">Total paid to date</span>
          <span className="font-display text-lg font-semibold tabular-nums">
            {formatCurrency(payouts.filter((p) => p.status === "Paid").reduce((s, p) => s + p.net, 0))}
          </span>
        </div>
      </Card>
    </div>
  );
}
