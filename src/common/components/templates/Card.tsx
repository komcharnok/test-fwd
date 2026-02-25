import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children?: ReactNode;
  className?: string;
}

export default function Card({ children, className }: CardProps) {
  return (
    <div
      className={cn(
        "flex min-h-dvh flex-col justify-between mx-auto",
        className,
      )}
    >
      {children}
    </div>
  );
}
