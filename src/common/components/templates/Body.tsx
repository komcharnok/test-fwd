import { cn } from "@/lib/utils";

interface BodyProps {
  className?: string;
  children : React.ReactNode
}
// bg-[#F6F6F6]
export default function Body({ className,children }: BodyProps) {
  return (
    <div
      className={cn("bg-white rounded-t-xl p-4", className)}
    >
      {children}
    </div>
  );
}
