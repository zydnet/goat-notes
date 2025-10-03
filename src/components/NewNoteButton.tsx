"use client";

import { Button } from "@/components/ui/button";
import { User } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";

interface NewNoteButtonProps {
  user: User | null;
}

export default function NewNoteButton({ user }: NewNoteButtonProps) {
  const router = useRouter();

  const handleNewNote = () => {
    if (!user) {
      router.push("/login");
      return;
    }
    
    // Navigate to a new note (you can implement UUID generation here)
    const newNoteId = crypto.randomUUID();
    router.push(`/?noteId=${newNoteId}`);
  };

  return (
    <Button 
      onClick={handleNewNote}
      disabled={!user}
      variant="default"
    >
      New Note
    </Button>
  );
}
