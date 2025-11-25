// components/info-badge.tsx
"use client";

import { Info } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";

export function InfoBadge({
  content,
  side = "left",
  className = "",
}: {
  content: React.ReactNode;
  side?: "top" | "right" | "bottom" | "left";
  className?: string;
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          disabled
          aria-label="About this section"
          className={cn(
            "absolute top-2 right-2 inline-flex h-7 w-7 items-center justify-center rounded-full backdrop-blur",
            className
          )}
        >
          <Info className="h-5 w-5" />
        </button>
      </TooltipTrigger>
      <TooltipContent
        side={side}
        sideOffset={6}
        className="max-w-[260px] bg-neutral-800 py-3"
        arrowClassName="bg-neutral-800 fill-neutral-800"
      >
        {content}
      </TooltipContent>
    </Tooltip>
  );
}
