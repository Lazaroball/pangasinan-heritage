import Link from "next/link";
import { twMerge } from "tailwind-merge";

interface NavigationItemProps {
  href: string;
  label: string;
  active?: boolean;
}

export function NavigationItem({ href, label, active = false }: NavigationItemProps) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={twMerge(
        "text-sm font-medium text-primary-dark px-1 py-2 border-b-2 border-transparent",
        "hover:text-primary transition-colors duration-150",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        active && "border-primary text-primary"
      )}
    >
      {label}
    </Link>
  );
}