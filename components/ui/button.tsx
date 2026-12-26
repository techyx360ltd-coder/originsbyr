"use client";

import * as React from "react";
import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { HoverFillLayer, useHoverFill } from "@/components/ui/hover-fill";

const buttonVariants = cva(
  "group/button relative isolate inline-flex shrink-0 items-center justify-center overflow-hidden rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-colors duration-300 outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        outline:
          "border-border bg-background text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30",
        secondary:
          "bg-secondary text-secondary-foreground aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
        ghost:
          "text-foreground aria-expanded:bg-muted aria-expanded:text-foreground",
        destructive:
          "bg-destructive/10 text-destructive focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:focus-visible:ring-destructive/40",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        icon: "size-8",
        "icon-xs":
          "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
        "icon-lg": "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

const HOVER_FILL_STYLES: Record<
  NonNullable<VariantProps<typeof buttonVariants>["variant"]>,
  { fill: string; text: string } | null
> = {
  default: { fill: "bg-secondary", text: "text-secondary-foreground" },
  secondary: { fill: "bg-primary", text: "text-primary-foreground" },
  outline: { fill: "bg-secondary", text: "text-secondary-foreground" },
  ghost: { fill: "bg-secondary", text: "text-secondary-foreground" },
  destructive: { fill: "bg-destructive", text: "text-white" },
  link: null,
};

function Button({
  className,
  variant = "default",
  size = "default",
  children,
  onPointerEnter,
  onPointerLeave,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  const {
    ref,
    hovered,
    fill,
    onPointerEnter: handleFillEnter,
    onPointerLeave: handleFillLeave,
  } = useHoverFill<HTMLButtonElement>();

  const hoverStyle = HOVER_FILL_STYLES[variant ?? "default"];

  return (
    <ButtonPrimitive
      ref={ref}
      data-slot="button"
      onPointerEnter={(event) => {
        if (hoverStyle) handleFillEnter(event);
        onPointerEnter?.(event);
      }}
      onPointerLeave={(event) => {
        if (hoverStyle) handleFillLeave(event);
        onPointerLeave?.(event);
      }}
      className={cn(
        buttonVariants({ variant, size, className }),
        hovered && hoverStyle?.text
      )}
      {...props}
    >
      {hoverStyle && (
        <HoverFillLayer
          hovered={hovered}
          fill={fill}
          className={hoverStyle.fill}
        />
      )}
      {children}
    </ButtonPrimitive>
  );
}

export { Button, buttonVariants };
