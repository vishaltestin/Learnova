"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode;
  trailing?: React.ReactNode;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", icon, trailing, ...props }, ref) => {
    if (icon || trailing) {
      return (
        <div className="relative w-full">
          {icon && (
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground [&_svg]:size-4">
              {icon}
            </span>
          )}
          <input
            type={type}
            ref={ref}
            className={cn(
              "h-10 w-full rounded-lg border border-input bg-card px-3 text-sm shadow-sm transition-all duration-200",
              "placeholder:text-muted-foreground/70",
              "focus-visible:border-primary/50 focus-visible:ring-4 focus-visible:ring-primary/10 focus-visible:outline-none",
              "disabled:cursor-not-allowed disabled:opacity-50",
              icon && "pl-9.5",
              trailing && "pr-10",
              className,
            )}
            {...props}
          />
          {trailing && (
            <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground [&_svg]:size-4">
              {trailing}
            </span>
          )}
        </div>
      );
    }
    return (
      <input
        type={type}
        ref={ref}
        className={cn(
          "h-10 w-full rounded-lg border border-input bg-card px-3 text-sm shadow-sm transition-all duration-200",
          "placeholder:text-muted-foreground/70",
          "focus-visible:border-primary/50 focus-visible:ring-4 focus-visible:ring-primary/10 focus-visible:outline-none",
          "disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";

const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "min-h-24 w-full rounded-lg border border-input bg-card px-3 py-2.5 text-sm shadow-sm transition-all duration-200",
        "placeholder:text-muted-foreground/70 resize-y",
        "focus-visible:border-primary/50 focus-visible:ring-4 focus-visible:ring-primary/10 focus-visible:outline-none",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  ),
);
Textarea.displayName = "Textarea";

const Label = React.forwardRef<HTMLLabelElement, React.LabelHTMLAttributes<HTMLLabelElement>>(
  ({ className, ...props }, ref) => (
    <label ref={ref} className={cn("text-[13px] font-medium text-foreground/90", className)} {...props} />
  ),
);
Label.displayName = "Label";

export { Input, Textarea, Label };
