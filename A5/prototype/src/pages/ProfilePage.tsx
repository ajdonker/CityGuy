import { useState } from "react";

import {
  UserRound,
  FileText,
  Flag,
  MessageSquare,
  ChevronRight,
  Info,
  RotateCcw,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import MobileLayout from "../layouts/MobileLayout";
import Header from "../components/Header";

import { useApp } from "../hooks/useApp";

import { getProfileStats } from "../services/contributionService";

export default function ProfilePage() {
  const navigate = useNavigate();

  const { data, resetData } = useApp();

  const [showResetDialog, setShowResetDialog] = useState(false);

  const [resetError, setResetError] = useState("");

  const stats = getProfileStats(data);

  const statItems = [
    {
      label: "Posts",
      value: stats.posts,
      icon: FileText,
      path: "/profile/contributions?filter=posts",
    },
    {
      label: "Reports",
      value: stats.reports,
      icon: Flag,
      path: "/profile/contributions?filter=reports",
    },
    {
      label: "Feedback",
      value: stats.feedback,
      icon: MessageSquare,
      path: "/profile/feedback",
    },
  ];

  const menuItems = [
    {
      title: "Contributions",
      description: "View your posts and reports",
      icon: FileText,
      path: "/profile/contributions",
    },
    {
      title: "Feedback",
      description: "Updates about your reports",
      icon: MessageSquare,
      path: "/profile/feedback",
    },
    {
      title: "About City Guy",
      description: "Learn more about the prototype",
      icon: Info,
      path: "/about",
    },
  ];

  function handleReset() {
    try {
      resetData();

      setShowResetDialog(false);
      setResetError("");

      navigate("/", { replace: true });
    } catch {
      setResetError("Unable to reset the prototype.");
    }
  }

  return (
    <MobileLayout>
      <Header title="Profile" showProfile={false} />

      <div className="space-y-6 p-5">
        {/* User information */}
        <section
          className="flex items-center gap-4 py-2"
        >
          <div
            className="flex size-16 shrink-0
          items-center justify-center
          overflow-hidden rounded-full
          bg-background text-muted"
          >
            {data.user.avatar ? (
              <img
                src={data.user.avatar}
                alt={data.user.name}
                className="size-full object-cover"
              />
            ) : (
              <UserRound size={30} />
            )}
          </div>

          <div className="min-w-0">
            <h2 className="break-words text-xl font-semibold">{data.user.name}</h2>

            <p className="mt-1 text-sm text-muted">City Guy community member</p>
          </div>
        </section>

        {/* Dynamic statistics */}
        <section
          aria-label="Profile statistics"
          className="grid grid-cols-3 divide-x divide-border border-y border-border py-3"
        >
          {statItems.map((stat) => {
            const Icon = stat.icon;

            return (
              <button
                key={stat.label}
                type="button"
                onClick={() => navigate(stat.path)}
                className="flex min-h-22 min-w-0
                flex-col items-center
                justify-center gap-1
                p-2 text-text-main hover:bg-background"
              >
                <Icon size={18} className="text-muted" />

                <span
                  className="text-xl
                font-semibold"
                >
                  {stat.value}
                </span>

                <span
                  className="text-xs text-muted"
                >
                  {stat.label}
                </span>
              </button>
            );
          })}
        </section>

        {/* Profile menu */}
        <section className="space-y-3">
          <h3 className="font-semibold">My activity</h3>

          <div
            className="divide-y
          divide-border"
          >
            {menuItems.map((menu) => {
              const Icon = menu.icon;

              return (
                <button
                  key={menu.title}
                  type="button"
                  onClick={() => navigate(menu.path)}
                  className="flex w-full
                  items-center gap-3
                  py-4 text-left hover:bg-background"
                >
                  <div
                    className="flex size-9
                  shrink-0 items-center
                  justify-center text-muted"
                  >
                    <Icon size={20} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p
                      className="text-sm
                    font-semibold"
                    >
                      {menu.title}
                    </p>

                    <p
                      className="mt-1
                    text-xs text-muted"
                    >
                      {menu.description}
                    </p>
                  </div>

                  <ChevronRight size={20} className="text-muted" />
                </button>
              );
            })}
          </div>
        </section>

        {/* Prototype testing tools */}
        <section className="space-y-3">
          <h3 className="font-semibold">Reset</h3>

          <button
            type="button"
            onClick={() => {
              setResetError("");
              setShowResetDialog(true);
            }}
            className="flex w-full
            items-center gap-3 border-y border-border
            py-4 text-left text-danger hover:bg-danger-soft"
          >
            <RotateCcw size={22} className="shrink-0" />

            <div className="flex-1">
              <p className="text-sm font-semibold">Reset CityGuy</p>

              <p className="mt-1 text-xs">Restore the initial demo data</p>
            </div>

            <ChevronRight size={18} />
          </button>
        </section>
      </div>

      {/* Reset confirmation dialog */}
      {showResetDialog && (
        <div
          className="fixed inset-0 z-[2000]
        flex items-center justify-center
        bg-black/40 p-5"
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="reset-prototype-title"
            className="w-full max-w-sm
            space-y-4 rounded-lg
            bg-surface p-6 shadow-xl"
          >
            <h2 id="reset-prototype-title" className="text-lg font-semibold">
              Reset prototype?
            </h2>

            <p
              className="text-sm leading-relaxed
            text-muted"
            >
              All newly added reviews, reports, photos and chat history will be
              deleted. The initial demo data will be restored.
            </p>

            {resetError && (
              <p role="alert" className="text-sm text-danger">
                {resetError}
              </p>
            )}

            <div
              className="grid
            grid-cols-2 gap-3"
            >
              <button
                type="button"
                onClick={() => setShowResetDialog(false)}
                className="min-h-12 rounded-lg
                border border-border
                font-medium"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="min-h-12 rounded-lg
                bg-danger font-medium
                text-white"
              >
                Reset
              </button>
            </div>
          </section>
        </div>
      )}
    </MobileLayout>
  );
}
