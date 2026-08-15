"use client";

import * as React from "react";
import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";

export interface StatCardProps {
  label: string;
  value: string | number;
  delta?: number;
  deltaLabel?: string;
  icon: LucideIcon;
  tone?: "primary" | "success" | "warning" | "info" | "danger";
  sparkline?: number[];
  className?: string;
  /** Inverts delta colouring, e.g. for refunds where up is bad. */
  invertDelta?: boolean;
}

const tones: Record<NonNullable<StatCardProps["tone"]>, { bg: string; fg: string; stroke: string }> = {
  primary: { bg: "bg-primary/10", fg: "text-primary", stroke: "var(--chart-1)" },
  success: { bg: "bg-success/12", fg: "text-success", stroke: "var(--chart-5)" },
  warning: { bg: "bg-warning/16", fg: "text-warning", stroke: "var(--chart-3)" },
  info: { bg: "bg-info/12", fg: "text-info", stroke: "var(--chart-2)" },
  danger: { bg: "bg-destructive/10", fg: "text-destructive", stroke: "var(--chart-4)" },
};

function Sparkline({ data, stroke }: { data: number[]; stroke: string }) {
  const w = 96;
  const h = 32;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const points = data.map((d, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((d - min) / span) * (h - 4) - 2;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const id = React.useId();
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="overflow-visible" aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.28" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`0,${h} ${points.join(" ")} ${w},${h}`} fill={`url(#${id})`} />
      <polyline
        points={points.join(" ")}
        fill="none"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StatCard({
  label,
  value,
  delta,
  deltaLabel = "vs last month",
  icon: Icon,
  tone = "primary",
  sparkline,
  className,
  invertDelta,
}: StatCardProps) {
  const t = tones[tone];
  const positive = delta !== undefined && delta >= 0;
  const good = invertDelta ? !positive : positive;

  return (
    <Card interactive className={cn("group relative overflow-hidden p-5", className)}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[12.5px] font-medium text-muted-foreground">{label}</p>
          <p className="mt-2 font-display text-[28px] font-semibold leading-none tracking-tight tabular-nums">
            {value}
          </p>
        </div>
        <span className={cn("grid size-10 shrink-0 place-items-center rounded-xl transition-transform duration-300 group-hover:scale-110", t.bg, t.fg)}>
          <Icon className="size-5" />
        </span>
      </div>

      <div className="mt-4 flex items-end justify-between gap-3">
        {delta !== undefined ? (
          <div className="flex items-center gap-1.5">
            <span
              className={cn(
                "inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-[11.5px] font-semibold tabular-nums",
                good ? "bg-success/12 text-success" : "bg-destructive/10 text-destructive",
              )}
            >
              {positive ? <ArrowUpRight className="size-3" /> : <ArrowDownRight className="size-3" />}
              {Math.abs(delta)}%
            </span>
            <span className="text-[11.5px] text-muted-foreground">{deltaLabel}</span>
          </div>
        ) : (
          <span className="text-[11.5px] text-muted-foreground">{deltaLabel}</span>
        )}
        {sparkline && sparkline.length > 1 && <Sparkline data={sparkline} stroke={t.stroke} />}
      </div>
    </Card>
  );
}
