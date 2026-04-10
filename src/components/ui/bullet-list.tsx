import { cn } from "@/lib/utils";

type BulletListProps = {
  className?: string;
  items: string[];
  tone?: "default" | "muted";
};

const toneClasses = {
  default: "text-foreground",
  muted: "text-muted",
} as const;

export function BulletList({
  className,
  items,
  tone = "muted",
}: BulletListProps) {
  return (
    <ul
      className={cn(
        "space-y-3 pl-5 text-sm leading-7 marker:text-accent",
        toneClasses[tone],
        className,
      )}
    >
      {items.map((item) => (
        <li key={item} className="list-disc">
          {item}
        </li>
      ))}
    </ul>
  );
}
