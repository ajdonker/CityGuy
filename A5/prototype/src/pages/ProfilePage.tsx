import { useState } from "react";

import {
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
  const initials = data.user.name.trim().split(/\s+/)
    .slice(0, 2).map((name) => name.charAt(0)).join("").toUpperCase() || "CG";

  const statItems = [
    {
      label: "Posts",
      value: stats.posts,
      icon: FileText,
      style: "border-primary/20 bg-primary-soft text-primary hover:border-primary",
      path: "/profile/contributions?filter=posts",
    },
    {
      label: "Reports",
      value: stats.reports,
      icon: Flag,
      style: "border-success/20 bg-success-soft text-success hover:border-success",
      path: "/profile/contributions?filter=reports",
    },
    {
      label: "Feedback",
      value: stats.feedback,
      icon: MessageSquare,
      style: "border-warning/20 bg-warning-soft text-warning hover:border-warning",
      path: "/profile/feedback",
    },
  ];

  const menuItems = [
    {
      title: "Contributions",
      description: "View your posts and reports",
      icon: FileText,
      iconStyle: "bg-primary-soft text-primary",
      path: "/profile/contributions",
    },
    {
      title: "Feedback",
      description: "Updates about your reports",
      icon: MessageSquare,
      iconStyle: "bg-success-soft text-success",
      path: "/profile/feedback",
    },
    {
      title: "About City Guy",
      description: "Learn more about the prototype",
      icon: Info,
      iconStyle: "bg-warning-soft text-warning",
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

      {/* User information */}
      <section
        aria-label="Your profile"
        className="flex items-center gap-4 border-b border-primary-hover bg-primary px-5 py-7 text-white"
      >
        <div
          className="flex size-16 shrink-0
          items-center justify-center
          overflow-hidden rounded-full
          bg-surface text-primary ring-4 ring-white/20"
        >
          {data.user.avatar ? (
            <img
              src={data.user.avatar}
              alt={data.user.name}
              className="size-full object-cover"
            />
          ) : (
            <span aria-hidden="true" className="text-2xl font-semibold">{initials}</span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <h2 className="break-words text-2xl font-semibold">{data.user.name}</h2>

          <p className="mt-1 text-sm text-white/90">City Guy community member</p>
        </div>
      </section>

      <div className="space-y-7 px-5 py-6">
        {/* Dynamic statistics */}
        <section
          aria-label="Profile statistics"
          className="grid grid-cols-3 gap-2.5"
        >
          {statItems.map((stat) => {
            const Icon = stat.icon;

            return (
              <button
                key={stat.label}
                type="button"
                onClick={() => navigate(stat.path)}
                className={`flex min-h-26 min-w-0
                flex-col items-center
                justify-center gap-1.5 rounded-lg border
                px-2 py-3 transition-colors ${stat.style}`}
              >
                <Icon size={18} aria-hidden="true" />

                <span
                  className="max-w-full break-all text-2xl font-semibold tabular-nums"
                >
                  {stat.value}
                </span>

                <span
                  className="text-xs font-medium"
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
                    className={`flex size-10
                  shrink-0 items-center
                  justify-center rounded-lg ${menu.iconStyle}`}
                  >
                    <Icon size={20} aria-hidden="true" />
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

                  <ChevronRight size={18} className="shrink-0 text-muted" aria-hidden="true" />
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
            items-center gap-3 rounded-lg border border-danger/20
            p-3 text-left hover:bg-danger-soft"
          >
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-danger-soft text-danger">
              <RotateCcw size={20} aria-hidden="true" />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-danger">Reset CityGuy</p>

              <p className="mt-1 text-xs text-muted">Restore the initial demo data</p>
            </div>

            <ChevronRight size={18} className="shrink-0 text-danger" aria-hidden="true" />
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
