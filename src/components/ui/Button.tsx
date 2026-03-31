import { Button as AriaButton, type ButtonProps as AriaButtonProps } from "react-aria-components";
import { tv, type VariantProps } from "tailwind-variants";

// ── Styles ────────────────────────────────────────────────────────────────────
const button = tv({
  base: [
    "inline-flex items-center justify-center gap-2 font-sans font-medium",
    "rounded-md border transition-all duration-150 cursor-pointer select-none",
    "outline-none",
    // focus-visible ring (React Aria sets data-focus-visible)
    "data-[focus-visible]:ring-2 data-[focus-visible]:ring-border-focus data-[focus-visible]:ring-offset-2",
    // disabled
    "data-[disabled]:opacity-50 data-[disabled]:cursor-not-allowed",
    // pressed (React Aria sets data-pressed)
    "data-[pressed]:scale-[0.97]",
  ],
  variants: {
    variant: {
      primary: [
        "bg-brand border-brand text-content-inverse",
        "hover:bg-brand-dark hover:border-brand-dark",
        "data-[pressed]:bg-olive-700 data-[pressed]:border-olive-700",
        "shadow-brand-sm hover:shadow-brand-md",
      ],
      secondary: [
        "bg-surface-raised border-border text-content",
        "hover:bg-surface-overlay hover:border-border-strong",
        "data-[pressed]:bg-sand-200",
        "shadow-xs hover:shadow-sm",
      ],
      ghost: [
        "bg-transparent border-transparent text-content",
        "hover:bg-brand-subtle hover:text-brand-dark",
        "data-[pressed]:bg-olive-200",
      ],
      outline: [
        "bg-transparent border-brand text-brand",
        "hover:bg-brand-subtle",
        "data-[pressed]:bg-olive-100 data-[pressed]:text-brand-dark",
      ],
      destructive: [
        "bg-feedback-error border-feedback-error text-content-inverse",
        "hover:bg-red-700 hover:border-red-700",
        "data-[pressed]:bg-red-800",
        "shadow-xs hover:shadow-sm",
      ],
    },
    size: {
      sm: "h-8 px-3 text-sm rounded-sm",
      md: "h-10 px-4 text-base rounded-md",
      lg: "h-12 px-6 text-lg rounded-lg",
    },
    iconOnly: {
      true: "px-0",
    },
  },
  compoundVariants: [
    { size: "sm", iconOnly: true, class: "w-8" },
    { size: "md", iconOnly: true, class: "w-10" },
    { size: "lg", iconOnly: true, class: "w-12" },
  ],
  defaultVariants: {
    variant: "primary",
    size: "md",
  },
});

// ── Types ─────────────────────────────────────────────────────────────────────
export interface ButtonProps
  extends AriaButtonProps,
    VariantProps<typeof button> {
  className?: string;
}

// ── Component ─────────────────────────────────────────────────────────────────
export function Button({ variant, size, iconOnly, className, ...props }: ButtonProps) {
  return (
    <AriaButton
      {...props}
      className={button({ variant, size, iconOnly, className })}
    />
  );
}
