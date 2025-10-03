"use client";

import { Button } from "@/components/ui/button";
import { User } from "@supabase/supabase-js";

interface AskAIButtonProps {
  user: User | null;
}

export default function AskAIButton({ user }: AskAIButtonProps) {
  const handleAskAI = () => {
    // TODO: Implement AI functionality
    console.log("Ask AI clicked");
  };

  return (
    <Button 
      onClick={handleAskAI}
      disabled={!user}
      variant="outline"
    >
      Ask AI
    </Button>
  );
}
