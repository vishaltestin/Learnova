"use client";

import { ArrowDownRight, CreditCard, DollarSign, Download, Receipt, TrendingUp, Wallet } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { PageHeader, SectionHeader } from "@/components/shared/ui-bits";
import { StatCard } from "@/components/shared/stat-card";
import { AreaTrend, BarSeries, ChartCard, ChartLegend, DonutChart } from "@/components/shared/charts";
import { instructorById } from "@/data/people";
import { payoutQueue, platformCategoryMix, platformRevenueSeries, revenueByCategory } from "@/data/analytics";
import { formatCurrency, formatDate } from "@/lib/utils";
import { toast } from "sonner";

export default function AdminRevenuePage() {
  const gross = platformRevenueSeries.reduce((s, m) => s + m.revenue, 0);
  const net = platformRevenueSeries.reduce((s, m) => s + m.net, 0);
  const refunds = platformRevenueSeries.reduce((s, m) => s + m.refunds, 0);
  const pendingPayouts = payoutQueue.filter((p) => p.status !== "Paid").reduce((s, p) => s + p.amount, 0);

  return (
    <div className="space-y-6">
      <PageHeader title="Revenue" description="Gross, net and refunded revenue with the instructor payout queue." eyebrow="Finance">
        <Button variant="outline" onClick={() => toast.success("Financial report queued")}><Download /> Export report</Button>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Gross revenue (12mo)" value={formatCurrency(gross, { compact: true })} icon={DollarSign} tone="success" delta={26} sparkline={platformRevenueSeries.map((m) => m.revenue)} />
        <StatCard label="Net revenue" value={formatCurrency(net, { compact: true })} icon={TrendingUp} tone="primary" delta={25} sparkline={platformRevenueSeries.map((m) => m.net)} />
        <StatCard label="Refunds issued" value={formatCurrency(refunds, { compact: true })} icon={ArrowDownRight} tone="danger" delta={4} invertDelta sparkline={platformRevenueSeries.map((m) => m.refunds)} />
        <StatCard label="Pending payouts" value={formatCurrency(pendingPayouts, { compact: true })} icon={Wallet} tone="warning" deltaLabel="settling 15 August" />
      </div>

      <ChartCard
        title="Revenue trend"
        description="Gross, net and refunds across the trailing twelve months"
        action={<Badge variant="success">+26% YoY</Badge>}
      >
        <AreaTrend
          data={platformRevenueSeries}
          series={[
            { key: "revenue", label: "Gross", color: "var(--chart-1)" },
            { key: "net", label: "Net", color: "var(--chart-5)" },
            { key: "refunds", label: "Refunds", color: "var(--chart-4)" },
          ]}
          height={300}
          yWidth={54}
          yFormatter={(v) => `${v / 1000}k`}
          formatter={(v) => formatCurrency(v)}
        />
      </ChartCard>

      <div className="grid gap-5 xl:grid-cols-[1.5fr_1fr]">
        <ChartCard title="Revenue by category" description="This year versus last year">
          <BarSeries
            layout="vertical"
            height={320}
            data={revenueByCategory}
            series={[
              { key: "thisYear", label: "This year", color: "var(--chart-1)" },
              { key: "lastYear", label: "Last year", color: "var(--chart-2)" },
            ]}
            yFormatter={(v) => `${v / 1_000_000}M`}
            formatter={(v) => formatCurrency(v, { compact: true })}
          />
        </ChartCard>

        <ChartCard title="Enrolment mix" description="Share of enrolments by category">
          <DonutChart data={platformCategoryMix} centerValue="34%" centerLabel="web dev" height={210} />
          <div className="px-3 pt-2"><ChartLegend data={platformCategoryMix} /></div>
        </ChartCard>
      </div>

      <section>
        <SectionHeader title="Payout queue" description="July 2026 instructor settlements" action={
          <Button size="sm" variant="gradient" onClick={() => toast.success("Payout run approved", { description: `${formatCurrency(pendingPayouts)} scheduled for release.` })}>
            Approve pending
          </Button>
        } />
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-[13.5px]">
              <thead>
                <tr className="border-b border-border bg-muted/40 text-left text-[11.5px] uppercase tracking-wider text-muted-foreground">
                  <th className="px-5 py-3 font-semibold">Instructor</th>
                  <th className="px-5 py-3 font-semibold">Period</th>
                  <th className="px-5 py-3 text-right font-semibold">Amount</th>
                  <th className="px-5 py-3 text-right font-semibold">Scheduled</th>
                  <th className="px-5 py-3 text-right font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {payoutQueue.map((p) => {
                  const inst = instructorById[p.instructorId];
                  return (
                    <tr key={p.id} className="border-b border-border last:border-0 transition-colors hover:bg-accent/40">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <Avatar name={inst.name} hue={inst.hue} size="sm" />
                          <div className="min-w-0">
                            <p className="truncate font-medium">{inst.name}</p>
                            <p className="truncate text-[11.5px] text-muted-foreground">{inst.title}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-muted-foreground">{p.period}</td>
                      <td className="px-5 py-3.5 text-right font-semibold tabular-nums">{formatCurrency(p.amount)}</td>
                      <td className="px-5 py-3.5 text-right text-muted-foreground">{formatDate(p.date)}</td>
                      <td className="px-5 py-3.5 text-right">
                        <Badge
                          variant={p.status === "Paid" ? "success" : p.status === "Processing" ? "info" : p.status === "On hold" ? "danger" : "warning"}
                          size="sm"
                        >
                          {p.status}
                        </Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      </section>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { icon: CreditCard, label: "Average order value", value: "$118", note: "Up $9 year over year" },
          { icon: Receipt, label: "Refund rate", value: "2.4%", note: "Well below the 5% target" },
          { icon: Wallet, label: "Instructor share", value: "70%", note: "Standard revenue split" },
        ].map((m) => (
          <Card key={m.label} className="p-5">
            <span className="grid size-10 place-items-center rounded-xl bg-primary-soft text-primary"><m.icon className="size-5" /></span>
            <p className="mt-3 text-[12.5px] text-muted-foreground">{m.label}</p>
            <p className="mt-1 font-display text-2xl font-semibold tracking-tight tabular-nums">{m.value}</p>
            <p className="mt-1 text-[12px] text-muted-foreground">{m.note}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
