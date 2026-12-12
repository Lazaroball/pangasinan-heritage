import { ElementType, HTMLAttributes, ReactNode } from "react";
import { twMerge } from "tailwind-merge";

type TypographyVariant =
  | "display"
  | "h1"
  | "h2"
  | "h3"
  | "body"
  | "small"
  | "caption"
  | "eyebrow";

interface TypographyProps extends HTMLAttributes<HTMLElement> {
  variant: TypographyVariant;
  as?: ElementType;
  children: ReactNode;
  className?: string;
}

const variantStyles: Record<TypographyVariant, string> = {
  display:
    "font-sans text-4xl md:text-6xl font-semibold tracking-tight text-primary-dark leading-[1.05]",
  h1: "font-sans text-3xl md:text-5xl font-semibold tracking-tight text-primary-dark leading-tight",
  h2: "font-sans text-2xl md:text-4xl font-semibold tracking-tight text-primary-dark leading-tight",
  h3: "font-sans text-xl md:text-2xl font-semibold text-primary-dark leading-snug",
  body: "font-sans text-base text-text-secondary leading-relaxed",
  small: "font-sans text-sm text-text-secondary leading-relaxed",
  caption: "font-sans text-xs text-text-muted leading-normal",
  eyebrow: "font-sans text-sm font-medium text-primary-light",
};

const defaultElement: Record<TypographyVariant, ElementType> = {
  display: "h1",
  h1: "h1",
  h2: "h2",
  h3: "h3",
  body: "p",
  small: "p",
  caption: "span",
  eyebrow: "span",
};

export function Typography({
  variant,
  as,
  children,
  className,
  ...rest
}: TypographyProps) {
  const Component = as ?? defaultElement[variant];
  return (
    <Component className={twMerge(variantStyles[variant], className)} {...rest}>
      {children}
    </Component>
  );
}