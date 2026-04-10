import { cn } from "@/lib/utils";

type TagListProps = {
  className?: string;
  items: string[];
};

export function TagList({ className, items }: TagListProps) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {items.map((item) => (
        <span
          key={item}
          className="rounded-xl border border-line bg-background px-3 py-2 text-xs font-medium text-muted"
        >
          {item}
        </span>
      ))}
    </div>
  );
}
