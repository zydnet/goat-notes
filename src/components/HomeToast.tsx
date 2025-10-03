"use client";

import { useEffect } from "react";
import { toast } from "sonner";

export default function HomeToast() {
  useEffect(() => {
    // Show a welcome toast when the component mounts
    toast.success("Welcome to GOAT Notes!");
  }, []);

  return null; // This component doesn't render anything visible
}
