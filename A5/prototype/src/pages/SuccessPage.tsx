import { CheckCircle2, Star, Flag, House, List } from "lucide-react";

import { useNavigate, useParams } from "react-router-dom";

import MobileLayout from "../layouts/MobileLayout";

import Header from "../components/Header";
import Button from "../components/Button";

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
      <MobileLayout showNavigation={false}>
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
    <MobileLayout showNavigation={false}>
      <Header title="Confirmation" showProfile={false} />

      <div className="space-y-6 p-5">
        <section
          className="flex flex-col
        items-center pt-10 text-center"
        >
          <div
            className="mb-6 flex size-28
          items-center justify-center
          rounded-full bg-green-100"
          >
            <CheckCircle2 size={68} className="text-primary" />
          </div>

          <h2
            className="text-2xl font-bold
          text-primary"
          >
            {isReview ? "Thank you for your review!" : "Report submitted!"}
          </h2>

          <p
            className="mt-3 text-sm
          leading-relaxed text-muted"
          >
            {isReview
              ? "Your experience has been shared with the City Guy community in this prototype."
              : "Your report has been saved in the City Guy prototype."}
          </p>
        </section>

        <section
          className="space-y-3
        rounded-2xl border border-border p-5"
        >
          <div className="flex items-center gap-3">
            {isReview ? (
              <Star size={25} className="text-rating" />
            ) : (
              <Flag size={25} className="text-primary" />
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

              <span
                className="inline-flex
              rounded-full bg-green-100 px-3 py-1
              text-xs font-medium text-primary"
              >
                Submitted
              </span>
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
          <Button fullWidth onClick={() => navigate("/", { replace: true })}>
            <House size={18} />
            Back to Home
          </Button>
        </section>
      </div>
    </MobileLayout>
  );
}
