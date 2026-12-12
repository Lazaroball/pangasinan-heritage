import Link from "next/link";
import { Icon } from "@/components/atoms/Icon";

interface BreadcrumbItem {
  label: string;
  href?: string; // omit for the current page
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-text-muted">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-2">
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="hover:text-primary transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded"
                >
                  {item.label}
                </Link>
              ) : (
                <span aria-current={isLast ? "page" : undefined} className="text-text-primary font-medium">
                  {item.label}
                </span>
              )}
              {!isLast && <Icon name="arrow-right" size={12} />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}