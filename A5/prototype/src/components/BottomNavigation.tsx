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
      bg-white px-2 py-2"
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
              rounded-xl px-1 py-2
              transition-colors
              ${
                isActive
                  ? "bg-green-50 text-primary"
                  : "text-muted hover:bg-gray-50"
              }
            `}
          >
            {({ isActive }) => (
              <>
                <Icon size={23} strokeWidth={isActive ? 2.5 : 1.8} />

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
