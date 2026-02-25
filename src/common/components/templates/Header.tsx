import { cn } from "@/lib/utils";

interface HeaderProps {
  children: React.ReactNode;
  className?: string;
}

export default function Header({
  children,
  className,
}: HeaderProps) {
  return (
    <header
      className={cn(
        `
        flex-1
        flex
        items-center
        justify-center
        text-center
        text-white
        font-bold
        custom-font-size-22-bold
        `,
        className
      )}
    >
      {children}
    </header>
  );
}
