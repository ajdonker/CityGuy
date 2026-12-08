import {
  MessageSquare,
  MapPin,
  CalendarDays,
  ChevronRight,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import MobileLayout from "../layouts/MobileLayout";

import Header from "../components/Header";
import Button from "../components/Button";
import StatusBadge from "../components/StatusBadge";

import { useApp } from "../hooks/useApp";

import { getUserFeedback, formatDate } from "../services/contributionService";

import { getPlaceById } from "../services/placeService";

export default function FeedbackPage() {
  const navigate = useNavigate();

  const { data } = useApp();

  const feedbackItems = getUserFeedback(data);

  return (
    <MobileLayout>
      <Header title="Feedback" showBack showProfile={false} />

      <div className="space-y-5 p-5">
        <section>
          <h2 className="text-xl font-bold">Report updates</h2>

          <p className="mt-2 text-sm text-muted">
            Stay informed about the problems you have reported.
          </p>
        </section>

        <div
          className="flex items-center
        gap-3 rounded-2xl bg-background p-4"
        >
          <MessageSquare size={26} className="text-primary" />

          <div>
            <p
              className="font-semibold
            text-primary"
            >
              {feedbackItems.length}{" "}
              {feedbackItems.length === 1 ? "update" : "updates"}
            </p>

            <p className="text-xs text-muted">Feedback about your reports</p>
          </div>
        </div>

        {feedbackItems.length > 0 ? (
          <section className="space-y-4">
            {feedbackItems.map((feedback) => {
              const report = data.reports.find(
                (item) => item.id === feedback.reportId,
              );

              const place = report ? getPlaceById(report.placeId) : undefined;

              return (
                <article
                  key={feedback.id}
                  className="space-y-4
                  rounded-2xl border
                  border-border bg-white p-4"
                >
                  <div
                    className="flex
                  items-center gap-3"
                  >
                    <div
                      className="flex size-11
                    shrink-0 items-center
                    justify-center rounded-full
                    bg-green-100 text-primary"
                    >
                      <MessageSquare size={22} />
                    </div>

                    <div className="flex-1">
                      <h3
                        className="text-sm
                      font-semibold"
                      >
                        City Guy Feedback
                      </h3>

                      <div
                        className="mt-1
                      flex items-center gap-1
                      text-xs text-muted"
                      >
                        <CalendarDays size={13} />

                        {formatDate(feedback.createdAt)}
                      </div>
                    </div>
                  </div>

                  <div
                    className="space-y-2
                  rounded-xl bg-gray-50 p-3"
                  >
                    <p
                      className="text-xs
                    text-muted"
                    >
                      Related report
                    </p>

                    <h4 className="font-semibold">
                      {report?.title ?? "Report unavailable"}
                    </h4>

                    {report && <StatusBadge status={report.status} />}
                  </div>

                  <p
                    className="whitespace-pre-wrap
                  break-words text-sm
                  leading-relaxed"
                  >
                    {feedback.message}
                  </p>

                  {place && (
                    <button
                      type="button"
                      onClick={() => navigate(`/places/${place.id}`)}
                      className="flex min-h-12
                      w-full items-center gap-2
                      rounded-xl bg-background
                      p-3 text-left text-primary"
                    >
                      <MapPin size={18} />

                      <span
                        className="flex-1
                      text-sm font-medium"
                      >
                        {place.name}
                      </span>

                      <ChevronRight size={18} />
                    </button>
                  )}
                </article>
              );
            })}
          </section>
        ) : (
          <section
            className="flex flex-col
          items-center gap-4 rounded-2xl
          bg-gray-50 p-8 text-center"
          >
            <MessageSquare size={44} className="text-muted" />

            <h3 className="font-semibold">No feedback yet</h3>

            <p className="text-sm text-muted">
              Updates about your reports will appear here.
            </p>
          </section>
        )}

        <Button
          fullWidth
          variant="outline"
          onClick={() => navigate("/profile/contributions?filter=reports")}
        >
          View my reports
        </Button>

        <p
          className="text-center text-xs
        leading-relaxed text-muted"
        >
          Feedback and report statuses are simulated for this prototype.
        </p>
      </div>
    </MobileLayout>
  );
}
