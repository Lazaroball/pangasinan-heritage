import { Icon, IconName } from "@/components/atoms/Icon";
import { Typography } from "@/components/atoms/Typography";

interface FeatureCardProps {
  icon: IconName;
  title: string;
  description: string;
}

export function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="bg-surface rounded-card border border-border/60 p-6">
      <div className="w-11 h-11 rounded-full bg-mint flex items-center justify-center mb-4">
        <Icon name={icon} size={20} className="text-primary-dark" label={undefined} />
      </div>
      <Typography variant="h3" as="h3" className="text-lg mb-2">
        {title}
      </Typography>
      <Typography variant="small">{description}</Typography>
    </div>
  );
}