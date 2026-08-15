"use client";

import * as React from "react";
import { cn, initials } from "@/lib/utils";

const sizeMap = {
  xs: "size-6 text-[10px]",
  sm: "size-8 text-[11px]",
  default: "size-9.5 text-xs",
  lg: "size-12 text-sm",
  xl: "size-16 text-lg",
  "2xl": "size-24 text-2xl",
};

export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  name: string;
  hue?: number;
  size?: keyof typeof sizeMap;
  ring?: boolean;
}

/**
 * Deterministic generated avatar. Keeping avatars local means the demo
 * renders identically with no network access.
 */
export function Avatar({ name, hue = 265, size = "default", ring, className, style, ...props }: AvatarProps) {
  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center rounded-full font-semibold text-white select-none",
        sizeMap[size],
        ring && "ring-2 ring-card ring-offset-0",
        className,
      )}
      style={{
        background: `linear-gradient(135deg, oklch(0.62 0.17 ${hue}), oklch(0.48 0.19 ${(hue + 42) % 360}))`,
        ...style,
      }}
      aria-label={name}
      {...props}
    >
      {initials(name)}
    </span>
  );
}

export function AvatarStack({
  people,
  max = 4,
  size = "sm",
}: {
  people: { name: string; hue: number }[];
  max?: number;
  size?: keyof typeof sizeMap;
}) {
  const shown = people.slice(0, max);
  const rest = people.length - shown.length;
  return (
    <div className="flex items-center">
      <div className="flex -space-x-2">
        {shown.map((p) => (
          <Avatar key={p.name} name={p.name} hue={p.hue} size={size} ring />
        ))}
      </div>
      {rest > 0 && (
        <span className="ml-2 text-xs font-medium text-muted-foreground">+{rest}</span>
      )}
    </div>
  );
}
