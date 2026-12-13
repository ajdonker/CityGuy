import type { ReactNode } from "react";

import BottomNavigation from "../components/BottomNavigation";

interface MobileLayoutProps {
  children: ReactNode;
  showNavigation?: boolean;
  className?: string;
}

export default function MobileLayout({
  children,
  showNavigation = true,
  className = "",
}: MobileLayoutProps) {
  return (
    <div
      className="
        relative mx-auto flex h-dvh
        w-full max-w-[430px]
        flex-col overflow-hidden
        bg-surface ring-1 ring-border
      "
    >
      <main
        id="main-content"
        className={`
          min-h-0 min-w-0 flex-1
          overflow-y-auto overflow-x-hidden
          overscroll-y-contain
          ${className}
        `}
      >
        {children}
      </main>

      {showNavigation && (
        <div
          className="
            z-[1000] shrink-0
            border-t border-border
            bg-surface
            pb-[env(safe-area-inset-bottom)]
          "
        >
          <BottomNavigation />
        </div>
      )}
    </div>
  );
}
