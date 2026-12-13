import { House, Sparkles, CirclePlus, UserRound } from "lucide-react";

import { NavLink } from "react-router-dom";

const navigationItems = [
  {
    label: "Home",
    path: "/",
    icon: House,
  },
  {
    label: "AI",
    path: "/ai",
    icon: Sparkles,
  },
  {
    label: "Contribute",
    path: "/contribute",
    icon: CirclePlus,
  },
  {
    label: "Profile",
    path: "/profile",
    icon: UserRound,
  },
];

export default function BottomNavigation() {
  return (
    <nav
      aria-label="Main navigation"
      className="grid w-full grid-cols-4
      bg-surface px-2 py-1"
    >
      {navigationItems.map((item) => {
        const Icon = item.icon;

        return (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) => `
              flex min-h-14 min-w-0
              flex-col items-center
              justify-center gap-1
              px-1 py-2
              transition-colors
              ${
                isActive
                  ? "text-primary"
                  : "text-muted hover:text-text-main"
              }
            `}
          >
            {({ isActive }) => (
              <>
                <span className={`flex h-7 w-11 items-center justify-center rounded-lg ${isActive ? "bg-primary-soft" : ""}`}>
                  <Icon size={21} strokeWidth={isActive ? 2 : 1.8} />
                </span>

                <span
                  className={`
                    text-[11px]
                    ${isActive ? "font-semibold" : "font-medium"}
                  `}
                >
                  {item.label}
                </span>
              </>
            )}
          </NavLink>
        );
      })}
    </nav>
  );
}
