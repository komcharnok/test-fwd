import { ReactNode } from "react";
import Card from "./Card";
import LogoFWD from "./LogoFWD";

interface SplashScreenProps {
  children?: ReactNode;
}

export default function SplashScreen({ children }: SplashScreenProps) {
  return (
    <Card>
      <section className="min-h-screen flex flex-col items-center justify-center gap-4">
        <LogoFWD>{children}</LogoFWD>
      </section>
    </Card>
  );
}
