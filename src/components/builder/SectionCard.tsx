"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function SectionCard({
  id,
  title,
  icon: Icon,
  defaultOpen = true,
  headerRight,
  children,
}: {
  id?: string;
  title: string;
  icon?: React.ComponentType<{ className?: string }>;
  defaultOpen?: boolean;
  headerRight?: ReactNode;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section
      id={id}
      className="rounded-lg border border-slate-200 bg-white shadow-sm"
    >
      <div className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="flex flex-1 items-center gap-2"
        >
          <span className="flex items-center gap-2 font-semibold text-slate-800">
            {Icon ? <Icon className="h-4 w-4 text-indigo-600" /> : null}
            {title}
          </span>
        </button>
        <span className="flex items-center gap-2">
          {headerRight}
          <button type="button" onClick={() => setOpen(!open)}>
            <ChevronDown
              className={cn(
                "h-5 w-5 text-slate-400 transition",
                open && "rotate-180",
              )}
            />
          </button>
        </span>
      </div>
      {open ? <div className="border-t border-slate-100 px-4 py-4">{children}</div> : null}
    </section>
  );
}
