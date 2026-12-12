interface CategoryOption {
  value: string;
  label: string;
}

interface CategoryFilterProps {
  options: CategoryOption[];
  activeValue: string;
  onChange: (value: string) => void;
}

export function CategoryFilter({ options, activeValue, onChange }: CategoryFilterProps) {
  return (
    <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
      {options.map((option) => {
        const isActive = option.value === activeValue;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(option.value)}
            className={`min-h-[40px] px-4 rounded-full text-sm font-medium border transition-colors
              focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary
              ${
                isActive
                  ? "bg-primary text-white border-primary"
                  : "bg-surface text-text-secondary border-border hover:border-primary-light"
              }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}