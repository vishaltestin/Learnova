"use client";

import * as React from "react";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart,
  Pie, PieChart, PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer,
  Tooltip, XAxis, YAxis,
} from "recharts";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";

/* ------------------------------------------------------------------ *
 * Shared chrome
 * ------------------------------------------------------------------ */
export function ChartCard({
  title,
  description,
  action,
  children,
  className,
  bodyClassName,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <Card className={cn("flex flex-col overflow-hidden", className)}>
      <div className="flex items-start justify-between gap-4 p-5 pb-3">
        <div className="min-w-0">
          <h3 className="text-[15px] font-semibold tracking-tight">{title}</h3>
          {description && <p className="mt-0.5 text-[12.5px] text-muted-foreground">{description}</p>}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
      <div className={cn("flex-1 px-2 pb-4 pr-4", bodyClassName)}>{children}</div>
    </Card>
  );
}

interface TooltipEntry {
  name?: string | number;
  value?: string | number;
  color?: string;
  dataKey?: string | number;
}

function ChartTooltip({
  active,
  payload,
  label,
  formatter,
}: {
  active?: boolean;
  payload?: TooltipEntry[];
  label?: string | number;
  formatter?: (value: number, key: string) => string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-border bg-popover px-3 py-2.5 elev-3">
      {label !== undefined && (
        <p className="mb-1.5 text-[11.5px] font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>
      )}
      <div className="space-y-1">
        {payload.map((entry, i) => (
          <div key={i} className="flex items-center gap-2 text-[12.5px]">
            <span className="size-2 shrink-0 rounded-full" style={{ background: entry.color }} />
            <span className="text-muted-foreground capitalize">{String(entry.name ?? entry.dataKey)}</span>
            <span className="ml-auto font-semibold tabular-nums">
              {formatter && typeof entry.value === "number"
                ? formatter(entry.value, String(entry.dataKey))
                : typeof entry.value === "number"
                  ? entry.value.toLocaleString("en-US")
                  : entry.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

const axisProps = {
  axisLine: false,
  tickLine: false,
  tickMargin: 10,
} as const;

/* ------------------------------------------------------------------ *
 * Charts
 * ------------------------------------------------------------------ */
export function AreaTrend({
  data,
  series,
  height = 260,
  formatter,
  yWidth = 44,
  yFormatter,
}: {
  data: Record<string, string | number>[];
  series: { key: string; label: string; color: string }[];
  height?: number;
  formatter?: (value: number, key: string) => string;
  yWidth?: number;
  yFormatter?: (v: number) => string;
}) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <defs>
          {series.map((s) => (
            <linearGradient key={s.key} id={`grad-${s.key}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={s.color} stopOpacity={0.32} />
              <stop offset="100%" stopColor={s.color} stopOpacity={0.02} />
            </linearGradient>
          ))}
        </defs>
        <CartesianGrid strokeDasharray="4 4" vertical={false} />
        <XAxis dataKey="label" {...axisProps} />
        <YAxis {...axisProps} width={yWidth} tickFormatter={yFormatter} />
        <Tooltip content={<ChartTooltip formatter={formatter} />} cursor={{ stroke: "var(--border)", strokeWidth: 1 }} />
        {series.map((s) => (
          <Area
            key={s.key}
            type="monotone"
            dataKey={s.key}
            name={s.label}
            stroke={s.color}
            strokeWidth={2.5}
            fill={`url(#grad-${s.key})`}
            dot={false}
            activeDot={{ r: 4, strokeWidth: 2, stroke: "var(--card)" }}
          />
        ))}
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function BarSeries({
  data,
  series,
  height = 260,
  formatter,
  layout = "horizontal",
  yFormatter,
  stacked,
}: {
  data: Record<string, string | number>[];
  series: { key: string; label: string; color: string }[];
  height?: number;
  formatter?: (value: number, key: string) => string;
  layout?: "horizontal" | "vertical";
  yFormatter?: (v: number) => string;
  stacked?: boolean;
}) {
  const vertical = layout === "vertical";
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} layout={layout} margin={{ top: 8, right: 12, left: vertical ? 12 : 0, bottom: 0 }} barGap={4}>
        <CartesianGrid strokeDasharray="4 4" vertical={vertical} horizontal={!vertical} />
        {vertical ? (
          <>
            <XAxis type="number" {...axisProps} tickFormatter={yFormatter} />
            <YAxis type="category" dataKey="label" {...axisProps} width={116} />
          </>
        ) : (
          <>
            <XAxis dataKey="label" {...axisProps} />
            <YAxis {...axisProps} width={44} tickFormatter={yFormatter} />
          </>
        )}
        <Tooltip content={<ChartTooltip formatter={formatter} />} cursor={{ fill: "color-mix(in oklab, var(--muted) 60%, transparent)" }} />
        {series.map((s) => (
          <Bar
            key={s.key}
            dataKey={s.key}
            name={s.label}
            fill={s.color}
            radius={vertical ? [0, 6, 6, 0] : [6, 6, 0, 0]}
            stackId={stacked ? "a" : undefined}
            maxBarSize={vertical ? 22 : 46}
          />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
}

export function LineTrend({
  data,
  series,
  height = 260,
  formatter,
  domain,
}: {
  data: Record<string, string | number>[];
  series: { key: string; label: string; color: string }[];
  height?: number;
  formatter?: (value: number, key: string) => string;
  domain?: [number, number];
}) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="4 4" vertical={false} />
        <XAxis dataKey="label" {...axisProps} />
        <YAxis {...axisProps} width={40} domain={domain} />
        <Tooltip content={<ChartTooltip formatter={formatter} />} cursor={{ stroke: "var(--border)" }} />
        {series.length > 1 && <Legend iconType="circle" iconSize={8} wrapperStyle={{ paddingTop: 12 }} />}
        {series.map((s) => (
          <Line
            key={s.key}
            type="monotone"
            dataKey={s.key}
            name={s.label}
            stroke={s.color}
            strokeWidth={2.5}
            dot={{ r: 3, strokeWidth: 2, fill: "var(--card)" }}
            activeDot={{ r: 5 }}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}

export function DonutChart({
  data,
  height = 240,
  innerRadius = 62,
  centerLabel,
  centerValue,
  unit = "%",
}: {
  data: { label: string; value: number; fill: string }[];
  height?: number;
  innerRadius?: number;
  centerLabel?: string;
  centerValue?: string;
  unit?: string;
}) {
  return (
    <div className="relative">
      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          <Tooltip content={<ChartTooltip formatter={(v) => `${v}${unit}`} />} />
          <Pie
            data={data}
            dataKey="value"
            nameKey="label"
            innerRadius={innerRadius}
            outerRadius={innerRadius + 26}
            paddingAngle={2.5}
            strokeWidth={0}
          >
            {data.map((d, i) => (
              <Cell key={i} fill={d.fill} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      {centerValue && (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-2xl font-semibold tracking-tight">{centerValue}</span>
          {centerLabel && <span className="mt-0.5 text-[11.5px] text-muted-foreground">{centerLabel}</span>}
        </div>
      )}
    </div>
  );
}

export function ChartLegend({ data, unit = "%" }: { data: { label: string; value: number; fill: string }[]; unit?: string }) {
  return (
    <ul className="space-y-2">
      {data.map((d) => (
        <li key={d.label} className="flex items-center gap-2.5 text-[12.5px]">
          <span className="size-2.5 shrink-0 rounded-full" style={{ background: d.fill }} />
          <span className="truncate text-muted-foreground">{d.label}</span>
          <span className="ml-auto font-semibold tabular-nums">
            {d.value.toLocaleString("en-US")}{unit}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function SkillRadar({ data, height = 260 }: { data: { label: string; value: number }[]; height?: number }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <RadarChart data={data} outerRadius="72%">
        <PolarGrid stroke="var(--border)" />
        <PolarAngleAxis dataKey="label" tick={{ fill: "var(--muted-foreground)", fontSize: 11.5 }} />
        <Radar
          dataKey="value"
          stroke="var(--chart-1)"
          fill="var(--chart-1)"
          fillOpacity={0.22}
          strokeWidth={2}
          dot={{ r: 3, fill: "var(--chart-1)" }}
        />
        <Tooltip content={<ChartTooltip formatter={(v) => `${v}%`} />} />
      </RadarChart>
    </ResponsiveContainer>
  );
}
