"use client";

import { Note } from "@prisma/client";
import { useRouter } from "next/navigation";
import { SidebarMenuButton } from "@/components/ui/sidebar";

interface SelectNoteButtonProps {
  note: Note;
}

export default function SelectNoteButton({ note }: SelectNoteButtonProps) {
  const router = useRouter();

  const handleSelectNote = () => {
    router.push(`/?noteId=${note.id}`);
  };

  return (
    <SidebarMenuButton
      onClick={handleSelectNote}
      className="flex-1 justify-start text-left"
    >
      <div className="flex flex-col">
        <span className="truncate text-sm">
          {note.text.slice(0, 50)}
          {note.text.length > 50 && "..."}
        </span>
        <span className="text-xs text-muted-foreground">
          {new Date(note.updatedAt).toLocaleDateString()}
        </span>
      </div>
    </SidebarMenuButton>
  );
}

