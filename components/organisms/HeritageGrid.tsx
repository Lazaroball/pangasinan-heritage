import { HeritageCard, HeritageCardProps } from "@/components/molecules/HeritageCard";

interface HeritageGridProps {
  items: HeritageCardProps[];
}

export function HeritageGrid({ items }: HeritageGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
      {items.map((item, index) => (
        <HeritageCard key={item.slug} {...item} priority={index === 0} />
      ))}
    </div>
  );
}