"use client";
import * as React from "react";
import { AppSidebar } from "@/components/app-sidebar";
import { AppHeader } from "@/components/app-header";
import { AIAssistant } from "@/components/ai-assistant";
import { GuidedTour } from "@/components/guided-tour";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [aiOpen, setAiOpen] = React.useState(false);
  const [tourOpen, setTourOpen] = React.useState(false);

  return (
    <div className="flex min-h-screen w-full bg-background bg-grain">
      <AppSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <AppHeader onOpenAI={() => setAiOpen(true)} onOpenTour={() => setTourOpen(true)} />
        <main className="flex-1 px-4 lg:px-8 py-6 lg:py-8 max-w-[1600px] mx-auto w-full">
          {children}
        </main>
      </div>
      <AIAssistant open={aiOpen} onClose={() => setAiOpen(false)} />
      <GuidedTour open={tourOpen} onClose={() => setTourOpen(false)} />
    </div>
  );
}
