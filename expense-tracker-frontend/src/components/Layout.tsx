import { AuroraBackground } from "@/components/ui/aurora-background";
import type { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <AuroraBackground>

      <div className="relative z-10 min-h-screen w-full">

        <div className="mx-auto max-w-7xl px-6 py-8">
          {children}
        </div>

      </div>

    </AuroraBackground>
  );
}