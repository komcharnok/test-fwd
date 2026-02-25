import { ReactNode } from "react";
import { Info } from "lucide-react";
import { cn } from "@/lib/utils";

interface DescriptionProps {
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
}

export default function Description({
  children,
  className,
  icon ,
}: DescriptionProps) {
  return (
    <div className={cn("flex gap-2 items-start", className)}>
      {icon ?? <Info className="mt-1 h-3.5 w-3.5 text-[#637381]" />}
      <p className="text-sm text-[#637381] leading-relaxed">{children}</p>
    </div>
  );
}
