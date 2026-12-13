import { CheckCircle2, Star, Flag, House, List } from "lucide-react";

import { useNavigate, useParams } from "react-router-dom";

import MobileLayout from "../layouts/MobileLayout";

import Header from "../components/Header";
import Button from "../components/Button";
import StatusBadge from "../components/StatusBadge";

import { useApp } from "../hooks/useApp";

import { getPlaceById } from "../services/placeService";

export default function SuccessPage() {
  const navigate = useNavigate();

  const { type, contributionId } = useParams();

  const { data } = useApp();

  const review =
    type === "review"
      ? data.reviews.find((item) => item.id === contributionId)
      : undefined;

  const report =
    type === "report"
      ? data.reports.find((item) => item.id === contributionId)
      : undefined;

  const contribution = review ?? report;

  if (!contribution) {
    return (
      <MobileLayout showNavigation={true}>
        <Header title="Contribution not found" showBack showProfile={false} />

        <div className="space-y-4 p-5">
          <p>This contribution is unavailable.</p>

          <Button fullWidth onClick={() => navigate("/")}>
            Back to Home
          </Button>
        </div>
      </MobileLayout>
    );
  }

  const place = getPlaceById(contribution.placeId);

  const isReview = Boolean(review);

  return (
    <MobileLayout showNavigation={true}>
      <Header title="Confirmation" showProfile={false} />

      <div className="space-y-6 p-5">
        <section
          className="flex flex-col
        items-center pt-5 text-center"
        >
          <div
            className="mb-4 flex size-16
          items-center justify-center
          rounded-full bg-success-soft"
          >
            <CheckCircle2 size={32} className="text-success" />
          </div>

          <h2
            className="text-2xl font-semibold
          text-text-main"
          >
            {isReview ? "Thank you for your review!" : "Report submitted!"}
          </h2>

          <p
            className="mt-3 text-sm
          leading-relaxed text-muted"
          >
            {isReview
              ? "Your review has been added."
              : "Your report has been saved."}
          </p>
        </section>

        <section
          className="space-y-3
        border-y border-border py-5"
        >
          <div className="flex items-center gap-3">
            {isReview ? (
              <Star size={20} className="text-rating" />
            ) : (
              <Flag size={20} className="text-primary" />
            )}

            <h3 className="font-semibold">
              {isReview ? "Review summary" : "Report summary"}
            </h3>
          </div>

          <p className="text-sm text-muted">{place?.name ?? "Unknown place"}</p>

          {review && (
            <>
              <p className="font-semibold">Rating: {review.rating}/5</p>

              <p
                className="break-words
              text-sm leading-relaxed"
              >
                {review.comment}
              </p>
            </>
          )}

          {report && (
            <>
              <p className="font-semibold">{report.title}</p>

              <p
                className="break-words
              text-sm leading-relaxed"
              >
                {report.description}
              </p>

              <StatusBadge status={report.status} />
            </>
          )}

          <p className="text-xs text-muted">
            {contribution.photos.length} photos attached
          </p>
        </section>

        <section className="space-y-3">
          {isReview && place && (
            <Button
              fullWidth
              variant="outline"
              onClick={() =>
                navigate(`/places/${place.id}`, {
                  replace: true,
                })
              }
            >
              <Star size={18} />
              View place
            </Button>
          )}

          <Button
            fullWidth
            variant="outline"
            onClick={() =>
              navigate(
                `/profile/contributions?filter=${
                  isReview ? "posts" : "reports"
                }`,
                { replace: true },
              )
            }
          >
            <List size={18} />
            My contributions
          </Button>
        </section>
      </div>
    </MobileLayout>
  );
}
