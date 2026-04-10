import type { Note } from "@/content/notes";
import { Badge } from "@/components/ui/badge";
import { BulletList } from "@/components/ui/bullet-list";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type NoteCardProps = {
  note: Note;
};

export function NoteCard({ note }: NoteCardProps) {
  return (
    <Card className="h-full">
      <CardHeader className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <Badge tone="muted">{note.category}</Badge>
          <Badge>{note.status}</Badge>
        </div>
        <CardTitle>{note.title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <p className="text-sm leading-7 text-muted">{note.excerpt}</p>
        <BulletList items={note.points} className="space-y-2" />
      </CardContent>
    </Card>
  );
}
