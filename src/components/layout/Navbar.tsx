"use client";

import { Button } from "@/components/ui/button";
import { MessageSquare, Settings } from "lucide-react";

interface NavbarProps {
  active: "chat" | "settings";
  onChange: (tab: "chat" | "settings") => void;
}

export function Navbar({ active, onChange }: NavbarProps) {
  return (
    <nav className="w-full bg-gray-800 shadow">
      <div className="flex items-center justify-between px-6 py-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-extrabold">FeastedChat</span>
          <span className="text-xs text-gray-300">Multi‑LLM Chat Viewer</span>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant={active === "chat" ? "secondary" : "outline"}
            size="sm"
            className="flex items-center gap-2"
            onClick={() => onChange("chat")}
          >
            <MessageSquare className="h-4 w-4" /> Chat
          </Button>
          <Button
            variant={active === "settings" ? "secondary" : "outline"}
            size="sm"
            className="flex items-center gap-2"
            onClick={() => onChange("settings")}
          >
            <Settings className="h-4 w-4" /> Settings
          </Button>
        </div>
      </div>
    </nav>
  );
}
