import Image from "next/image";
import { ReactNode } from "react";

interface LogoFWDProps {
  src?: string;
  children?: ReactNode;
}

export default function LogoFWD({
  src = "/images/logo.png",
  children,
}: LogoFWDProps) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="
        relative
        w-[130px] h-[130px]  
        md:w-[400px] md:h-[400px]
      "
      >
        <Image src={src} alt="logo" fill priority className="object-contain" />
      </div>
      {children && (
        <div className="text-[#FFFFFF] text-[22px] md:text-[40px] font-bold text-center">
          {children}
        </div>
      )}
    </div>
  );
}
