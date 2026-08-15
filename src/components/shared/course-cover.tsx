"use client";

import * as React from "react";
import {
  Braces, BarChart3, Palette, Megaphone, Briefcase, Cloud, ShieldCheck, type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Category } from "@/types";

const categoryIcon: Record<Category, LucideIcon> = {
  "Web Development": Braces,
  "Data Science": BarChart3,
  Design: Palette,
  Marketing: Megaphone,
  Business: Briefcase,
  "Cloud & DevOps": Cloud,
  Cybersecurity: ShieldCheck,
};

/**
 * Generated course artwork. Deterministic gradients + geometry keep the
 * catalogue visually consistent and make the demo work fully offline.
 */
export function CourseCover({
  hue,
  category,
  title,
  className,
  size = "default",
}: {
  hue: number;
  category: Category;
  title: string;
  className?: string;
  size?: "sm" | "default" | "lg";
}) {
  const Icon = categoryIcon[category] ?? Braces;
  const h2 = (hue + 46) % 360;

  return (
    <div
      className={cn("relative overflow-hidden", className)}
      style={{
        background: `linear-gradient(135deg, oklch(0.55 0.19 ${hue}) 0%, oklch(0.42 0.17 ${h2}) 100%)`,
      }}
      aria-hidden
    >
      {/* soft light blooms */}
      <div
        className="absolute -right-10 -top-14 size-44 rounded-full opacity-45 blur-2xl"
        style={{ background: `oklch(0.82 0.15 ${h2})` }}
      />
      <div
        className="absolute -bottom-16 -left-8 size-40 rounded-full opacity-30 blur-2xl"
        style={{ background: `oklch(0.9 0.11 ${hue})` }}
      />

      {/* geometric linework */}
      <svg className="absolute inset-0 size-full opacity-[0.16]" viewBox="0 0 400 220" preserveAspectRatio="none">
        <defs>
          <pattern id={`grid-${hue}`} width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M28 0H0V28" fill="none" stroke="white" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="400" height="220" fill={`url(#grid-${hue})`} />
        <circle cx="330" cy="40" r="66" fill="none" stroke="white" strokeWidth="1.5" />
        <circle cx="330" cy="40" r="44" fill="none" stroke="white" strokeWidth="1.5" />
        <path d="M0 180 Q 100 120 200 160 T 400 130" fill="none" stroke="white" strokeWidth="1.5" />
      </svg>

      <div className="absolute inset-0 bg-[linear-gradient(to_top,oklch(0_0_0/0.34),transparent_58%)]" />

      <div className="relative flex h-full flex-col justify-between p-4">
        <span
          className={cn(
            "grid place-items-center rounded-xl bg-white/18 text-white backdrop-blur-sm ring-1 ring-white/25",
            size === "sm" ? "size-8 [&_svg]:size-4" : size === "lg" ? "size-13 [&_svg]:size-6.5" : "size-11 [&_svg]:size-5.5",
          )}
        >
          <Icon />
        </span>
        {size !== "sm" && (
          <p
            className={cn(
              "font-display font-semibold leading-snug text-white drop-shadow-sm",
              size === "lg" ? "text-lg" : "text-[13.5px]",
            )}
          >
            {title}
          </p>
        )}
      </div>
    </div>
  );
}

export { categoryIcon };
