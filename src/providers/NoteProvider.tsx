"use client";

import { createContext, useContext, ReactNode } from "react";

interface NoteContextType {
  // Add note-related state and methods here as needed
}

const NoteContext = createContext<NoteContextType | undefined>(undefined);

export function NoteProvider({ children }: { children: ReactNode }) {
  const value: NoteContextType = {
    // Initialize note context values here
  };

  return <NoteContext.Provider value={value}>{children}</NoteContext.Provider>;
}

export function useNoteContext() {
  const context = useContext(NoteContext);
  if (context === undefined) {
    throw new Error("useNoteContext must be used within a NoteProvider");
  }
  return context;
}

export default NoteProvider;
