"use client";

import { useState, useEffect } from "react";
import { Textarea } from "@/components/ui/textarea";

interface NoteTextInputProps {
  noteId: string;
  startingNoteText: string;
}

export default function NoteTextInput({ noteId, startingNoteText }: NoteTextInputProps) {
  const [text, setText] = useState(startingNoteText);

  useEffect(() => {
    setText(startingNoteText);
  }, [startingNoteText]);

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
    // TODO: Implement auto-save functionality
  };

  return (
    <div className="w-full max-w-4xl">
      <Textarea
        value={text}
        onChange={handleTextChange}
        placeholder="Start writing your note..."
        className="min-h-[400px] resize-none border-0 p-4 text-lg focus:ring-0 focus:outline-none"
      />
    </div>
  );
}
