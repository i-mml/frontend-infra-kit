import { type InputHTMLAttributes } from "react";
import { cn } from "@/shared/utils/cn";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-offset-2 focus:ring-2 focus:ring-slate-400",
        className
      )}
      {...props}
    />
  );
}
