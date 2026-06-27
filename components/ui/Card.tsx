"use client";

import { cn } from "@/lib/utils";

export default function Card({
  className,
  children,
  hover = true,
}: {
  className?: string;
  children: React.ReactNode;
  hover?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-card bg-card p-10 shadow-soft transition-all duration-500 ease-out",
        hover && "hover:-translate-y-2 hover:scale-[1.02] hover:shadow-hover",
        className
      )}
    >
      {children}
    </div>
  );
}
