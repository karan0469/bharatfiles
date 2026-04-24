import { Link } from "react-router-dom";
import { LucideIcon } from "lucide-react";

interface ToolCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  color: "pdf" | "image" | "text";
}

const colorClasses = {
  pdf: "bg-tool-pdf/10 text-tool-pdf",
  image: "bg-tool-image/10 text-tool-image",
  text: "bg-tool-text/10 text-tool-text",
};

export function ToolCard({ title, description, icon: Icon, href, color }: ToolCardProps) {
  return (
    <Link
      to={href}
      className="group flex flex-col items-center rounded-xl border bg-card p-6 text-center transition-all hover:border-primary/30 hover:shadow-md"
    >
      <div className={`mb-4 flex h-14 w-14 items-center justify-center rounded-xl ${colorClasses[color]}`}>
        <Icon className="h-7 w-7" />
      </div>
      <h3 className="mb-1 text-sm font-semibold text-card-foreground">{title}</h3>
      <p className="text-xs text-muted-foreground">{description}</p>
    </Link>
  );
}
