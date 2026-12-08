import type { AppData, Review, Report } from "../types";

export type ContributionFilter = "all" | "posts" | "reports";

export type Contribution =
  | {
      type: "review";
      item: Review;
    }
  | {
      type: "report";
      item: Report;
    };

export function getUserReviews(data: AppData) {
  return data.reviews.filter((review) => review.userId === data.user.id);
}

export function getUserReports(data: AppData) {
  return data.reports.filter((report) => report.userId === data.user.id);
}

export function getUserFeedback(data: AppData) {
  const reportIds = new Set(getUserReports(data).map((report) => report.id));

  return data.feedback
    .filter((feedback) => reportIds.has(feedback.reportId))
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
}

export function getUserContributions(
  data: AppData,
  filter: ContributionFilter = "all",
): Contribution[] {
  const reviews: Contribution[] = getUserReviews(data).map((review) => ({
    type: "review",
    item: review,
  }));

  const reports: Contribution[] = getUserReports(data).map((report) => ({
    type: "report",
    item: report,
  }));

  let contributions: Contribution[];

  switch (filter) {
    case "posts":
      contributions = reviews;
      break;

    case "reports":
      contributions = reports;
      break;

    default:
      contributions = [...reviews, ...reports];
  }

  return contributions.sort(
    (a, b) =>
      new Date(b.item.createdAt).getTime() -
      new Date(a.item.createdAt).getTime(),
  );
}

export function getProfileStats(data: AppData) {
  return {
    posts: getUserReviews(data).length,
    reports: getUserReports(data).length,
    feedback: getUserFeedback(data).length,
  };
}

export function formatDate(date: string): string {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Unknown date";
  }

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsedDate);
}
