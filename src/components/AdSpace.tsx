interface AdSpaceProps {
  size: "banner" | "sidebar" | "inline";
  className?: string;
}

const sizeMap = {
  banner: { width: "728px", height: "90px", label: "Ad Space — 728×90" },
  sidebar: { width: "300px", height: "250px", label: "Ad Space — 300×250" },
  inline: { width: "100%", height: "100px", label: "Ad Space — Inline" },
};

export function AdSpace({ size, className = "" }: AdSpaceProps) {
  const config = sizeMap[size];

  return (
    <div
      className={`mx-auto flex items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/50 text-xs text-muted-foreground ${className}`}
      style={{ maxWidth: config.width, height: config.height }}
    >
      {config.label}
    </div>
  );
}
