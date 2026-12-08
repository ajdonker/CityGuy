import { ArrowLeft, MapPin, UserRound } from "lucide-react";

import { useNavigate } from "react-router-dom";

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  showProfile?: boolean;
}

export default function Header({
  title = "City Guy",
  showBack = false,
  showProfile = true,
}: HeaderProps) {
  const navigate = useNavigate();

  function handleBack() {
    if (window.history.state?.idx > 0) {
      navigate(-1);
    } else {
      navigate("/");
    }
  }

  return (
    <header className="flex min-h-16 items-center gap-3 border-b border-border bg-white px-5 py-3">
      {showBack ? (
        <button
          type="button"
          aria-label="Go back"
          onClick={handleBack}
          className="flex size-11 items-center justify-center rounded-full hover:bg-gray-100"
        >
          <ArrowLeft size={24} />
        </button>
      ) : (
        <MapPin size={30} className="shrink-0 text-primary" />
      )}

      <h1 className="flex-1 text-xl font-bold text-primary">{title}</h1>

      {showProfile && (
        <button
          type="button"
          aria-label="Open profile"
          onClick={() => navigate("/profile")}
          className="flex size-11 items-center justify-center rounded-full bg-background text-primary"
        >
          <UserRound size={22} />
        </button>
      )}
    </header>
  );
}
