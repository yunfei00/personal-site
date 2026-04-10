import { cn } from "@/lib/utils";

type Fact = {
  label: string;
  value: string;
};

type FactGridProps = {
  className?: string;
  columns?: "2" | "3";
  items: Fact[];
};

const columnClasses = {
  "2": "md:grid-cols-2",
  "3": "md:grid-cols-3",
} as const;

export function FactGrid({
  className,
  columns = "3",
  items,
}: FactGridProps) {
  return (
    <dl
      className={cn(
        "grid gap-px overflow-hidden rounded-[1.25rem] border border-line bg-line",
        columnClasses[columns],
        className,
      )}
    >
      {items.map((item) => (
        <div key={item.label} className="space-y-2 bg-background-elevated px-5 py-5">
          <dt className="text-xs font-medium tracking-[0.12em] text-soft">
            {item.label}
          </dt>
          <dd className="text-sm leading-7 text-foreground">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
