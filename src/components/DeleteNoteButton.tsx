"use client";

import { Trash2 } from "lucide-react";
import { SidebarMenuButton } from "@/components/ui/sidebar";

interface DeleteNoteButtonProps {
  noteId: string;
  deleteNoteLocally: (noteId: string) => void;
}

export default function DeleteNoteButton({ 
  noteId, 
  deleteNoteLocally 
}: DeleteNoteButtonProps) {
  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete this note?")) {
      try {
        // TODO: Implement actual delete API call
        console.log("Deleting note:", noteId);
        
        // For now, just delete locally
        deleteNoteLocally(noteId);
      } catch (error) {
        console.error("Failed to delete note:", error);
      }
    }
  };

  return (
    <SidebarMenuButton
      onClick={handleDelete}
      className="opacity-0 group-hover/item:opacity-100 transition-opacity"
      size="sm"
      variant="ghost"
    >
      <Trash2 className="size-4" />
    </SidebarMenuButton>
  );
}

