import { FileText, CirclePlus } from "lucide-react";

import { useNavigate, useSearchParams } from "react-router-dom";

import MobileLayout from "../layouts/MobileLayout";

import Header from "../components/Header";
import Button from "../components/Button";
import ContributionCard from "../components/ContributionCard";

import { useApp } from "../hooks/useApp";

import {
  getUserContributions,
  getProfileStats,
} from "../services/contributionService";

import type { ContributionFilter } from "../services/contributionService";

export default function ContributionsPage() {
  const navigate = useNavigate();

  const [searchParams, setSearchParams] = useSearchParams();

  const { data } = useApp();

  const requestedFilter = searchParams.get("filter");

  const filter: ContributionFilter =
    requestedFilter === "posts" || requestedFilter === "reports"
      ? requestedFilter
      : "all";

  const contributions = getUserContributions(data, filter);

  const stats = getProfileStats(data);

  const tabs: {
    value: ContributionFilter;
    label: string;
    count: number;
  }[] = [
    {
      value: "all",
      label: "All",
      count: stats.posts + stats.reports,
    },
    {
      value: "posts",
      label: "Posts",
      count: stats.posts,
    },
    {
      value: "reports",
      label: "Reports",
      count: stats.reports,
    },
  ];

  function changeFilter(nextFilter: ContributionFilter) {
    setSearchParams(nextFilter === "all" ? {} : { filter: nextFilter }, {
      replace: true,
    });
  }

  return (
    <MobileLayout>
      <Header title="My Contributions" showBack showProfile={false} />

      <div className="space-y-5 p-5">
        <section>
          <h2 className="text-xl font-bold">Your contributions</h2>

          <p className="mt-2 text-sm text-muted">
            View the reviews and reports you have shared with the community.
          </p>
        </section>

        {/* Filter controls */}
        <div
          role="group"
          aria-label="Filter contributions"
          className="grid grid-cols-3
          gap-2 rounded-xl bg-gray-100 p-1"
        >
          {tabs.map((tab) => (
            <button
              key={tab.value}
              type="button"
              aria-pressed={filter === tab.value}
              onClick={() => changeFilter(tab.value)}
              className={`
                min-h-11 rounded-lg
                px-2 text-xs font-medium
                ${filter === tab.value ? "bg-primary text-white" : "text-muted"}
              `}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        <p aria-live="polite" className="text-sm text-muted">
          {contributions.length}{" "}
          {contributions.length === 1 ? "contribution" : "contributions"}
        </p>

        {/* Contribution list */}
        {contributions.length > 0 ? (
          <section className="space-y-4">
            {contributions.map((contribution) => (
              <ContributionCard
                key={`${contribution.type}-${contribution.item.id}`}
                contribution={contribution}
              />
            ))}
          </section>
        ) : (
          <section
            className="flex flex-col
          items-center gap-4 rounded-2xl
          bg-gray-50 p-8 text-center"
          >
            <FileText size={44} className="text-muted" />

            <h3 className="font-semibold">No contributions yet</h3>

            <p className="text-sm text-muted">
              Share a review or report a problem to help improve your city.
            </p>

            <Button fullWidth onClick={() => navigate("/contribute")}>
              <CirclePlus size={18} />
              Add contribution
            </Button>
          </section>
        )}
      </div>
    </MobileLayout>
  );
}
