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
      title: "My Contributions",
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
          className="flex flex-col
        items-center py-5 text-center"
        >
          <div
            className="mb-4 flex size-24
          items-center justify-center
          overflow-hidden rounded-full
          bg-green-100 text-primary"
          >
            {data.user.avatar ? (
              <img
                src={data.user.avatar}
                alt={data.user.name}
                className="size-full object-cover"
              />
            ) : (
              <UserRound size={48} />
            )}
          </div>

          <h2 className="text-2xl font-bold">{data.user.name}</h2>

          <p className="mt-1 text-sm text-muted">City Guy community member</p>
        </section>

        {/* Dynamic statistics */}
        <section
          aria-label="Profile statistics"
          className="grid grid-cols-3 gap-3"
        >
          {statItems.map((stat) => {
            const Icon = stat.icon;

            return (
              <button
                key={stat.label}
                type="button"
                onClick={() => navigate(stat.path)}
                className="flex min-h-28
                flex-col items-center
                justify-center gap-2
                rounded-2xl bg-background
                p-2 text-primary"
              >
                <Icon size={21} />

                <span
                  className="text-2xl
                font-bold"
                >
                  {stat.value}
                </span>

                <span
                  className="text-xs
                font-medium"
                >
                  {stat.label}
                </span>
              </button>
            );
          })}
        </section>

        {/* Profile menu */}
        <section className="space-y-3">
          <h3 className="font-semibold">Your activity</h3>

          <div
            className="divide-y
          divide-border rounded-2xl
          border border-border"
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
                  p-4 text-left"
                >
                  <div
                    className="flex size-11
                  shrink-0 items-center
                  justify-center rounded-xl
                  bg-background text-primary"
                  >
                    <Icon size={22} />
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
          <h3 className="font-semibold">Prototype settings</h3>

          <button
            type="button"
            onClick={() => {
              setResetError("");
              setShowResetDialog(true);
            }}
            className="flex w-full
            items-center gap-3 rounded-xl
            border border-red-200
            p-4 text-left text-danger"
          >
            <RotateCcw size={22} className="shrink-0" />

            <div className="flex-1">
              <p className="text-sm font-semibold">Reset prototype</p>

              <p className="mt-1 text-xs">Restore the initial demo data</p>
            </div>

            <ChevronRight size={18} />
          </button>
        </section>

        <p
          className="text-center text-xs
        text-muted"
        >
          City Guy · High-Fidelity Prototype
        </p>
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
            space-y-4 rounded-2xl
            bg-white p-6 shadow-xl"
          >
            <h2 id="reset-prototype-title" className="text-lg font-bold">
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
                className="min-h-12 rounded-xl
                border border-border
                font-medium"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="min-h-12 rounded-xl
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
