import type { ReactNode } from "react";

import { ArrowLeft, MapPin } from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useApp } from "../hooks/useApp";
import UserAvatar from "./UserAvatar";

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  showProfile?: boolean;
  actions?: ReactNode;
}

export default function Header({
  title = "City Guy",
  showBack = false,
  showProfile = true,
  actions,
}: HeaderProps) {
  const navigate = useNavigate();
  const { data } = useApp();

  function handleBack() {
    if (window.history.state?.idx > 0) {
      navigate(-1);
    } else {
      navigate("/");
    }
  }

  return (
    <header className="flex min-h-16 shrink-0 items-center gap-2 border-b border-border bg-surface px-4 py-2">
      {showBack ? (
        <button
          type="button"
          aria-label="Go back"
          title="Go back"
          onClick={handleBack}
          className="-ml-2 flex size-11 shrink-0 items-center justify-center rounded-lg text-muted hover:bg-background"
        >
          <ArrowLeft size={22} />
        </button>
      ) : (
        <MapPin size={24} className="mr-1 shrink-0 text-primary" />
      )}

      <h1 className="min-w-0 flex-1 break-words text-lg font-semibold text-text-main">{title}</h1>

      {actions}

      {showProfile && (
        <button
          type="button"
          aria-label="Open profile"
          title="Open profile"
          onClick={() => navigate("/profile")}
          className="flex size-11 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-primary-soft text-primary transition-colors hover:bg-primary-selected"
        >
          <UserAvatar user={data.user} className="size-9" />
        </button>
      )}
    </header>
  );
}
