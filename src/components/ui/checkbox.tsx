import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  readonly label?: React.ReactNode;
  readonly description?: string;
}

export function Checkbox({
  className,
  label,
  description,
  id,
  ...props
}: CheckboxProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;

  return (
    <div className={cn("flex items-start gap-3", className)}>
      <span className="relative mt-0.5 flex size-4 shrink-0 items-center justify-center">
        <input
          id={inputId}
          type="checkbox"
          data-slot="checkbox"
          className="peer absolute inset-0 size-4 cursor-pointer opacity-0 disabled:cursor-not-allowed"
          {...props}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none flex size-4 items-center justify-center rounded-xs border border-input bg-card text-transparent shadow-enterprise-xs transition-enterprise peer-hover:border-border-strong peer-checked:border-brand peer-checked:bg-brand peer-checked:text-brand-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-brand/25 peer-focus-visible:ring-offset-1 peer-disabled:opacity-50"
        >
          <Check className="size-3 stroke-[2.75]" />
        </span>
      </span>

      {label || description ? (
        <label
          htmlFor={inputId}
          className="cursor-pointer space-y-0.5 text-sm leading-snug"
        >
          {label ? (
            <span className="block font-medium text-foreground">{label}</span>
          ) : null}
          {description ? (
            <span className="block text-xs text-muted-foreground">
              {description}
            </span>
          ) : null}
        </label>
      ) : null}
    </div>
  );
}
