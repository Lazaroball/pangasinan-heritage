import { ButtonHTMLAttributes, ReactNode, forwardRef } from "react";
import Link, { LinkProps } from "next/link";
import { twMerge } from "tailwind-merge";

type ButtonVariant = "primary" | "secondary" | "outline";

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium " +
  "transition-colors duration-150 min-h-[44px] disabled:opacity-50 disabled:cursor-not-allowed " +
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-white hover:bg-primary-dark disabled:hover:bg-primary",
  secondary:
    "bg-mint text-primary-dark hover:bg-sage disabled:hover:bg-mint",
  outline:
    "bg-transparent text-white border border-white/70 hover:bg-white/10 disabled:hover:bg-transparent",
};

export function buttonClassName(variant: ButtonVariant = "primary", className?: string) {
  return twMerge(baseStyles, variantStyles[variant], className);
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
}

/** A real <button>, for actions (submit, open menu, etc.). */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", children, className, ...rest }, ref) => {
    return (
      <button ref={ref} className={buttonClassName(variant, className)} {...rest}>
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

interface ButtonLinkProps extends LinkProps {
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
}

/**
 * A link that looks like a button, for navigation (CTAs).
 * Using this instead of <Link><Button/></Link> avoids nesting a button inside a
 * link, which is invalid HTML and confuses screen readers (WCAG 4.1.2).
 */
export function ButtonLink({ variant = "primary", children, className, ...linkProps }: ButtonLinkProps) {
  return (
    <Link className={buttonClassName(variant, className)} {...linkProps}>
      {children}
    </Link>
  );
}
