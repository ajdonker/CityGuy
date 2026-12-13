export type PlaceCategory = "park" | "cafe" | "facility" | "activity";

export type PlaceFeature =
  | "quiet"
  | "benches"
  | "drinking-fountain"
  | "accessible"
  | "shade"
  | "wifi"
  | "restroom";

export interface Place {
  id: string;
  name: string;
  category: PlaceCategory;
  description: string;
  address: string;
  image: string;
  imagePosition?: string;
  communityPhotos?: string[];
  rating: number;
  distance: number;
  walkingTime: number;
  features: PlaceFeature[];
  location: {
    lat: number;
    lng: number;
  };
}

export interface PlacePhoto {
  src: string;
  source: "place" | "community" | "sample-community";
  imagePosition?: string;
}

export interface User {
  id: string;
  name: string;
  avatar?: string;
}

export interface Review {
  id: string;
  placeId: string;
  userId: string;
  authorName: string;
  rating: number;
  comment: string;
  photos: string[];
  createdAt: string;
}

export type ReportStatus = "submitted" | "in-progress" | "resolved";

export interface Report {
  id: string;
  placeId: string;
  userId: string;
  title: string;
  description: string;
  photos: string[];
  location: {
    lat: number;
    lng: number;
  };
  status: ReportStatus;
  createdAt: string;
}

export interface Feedback {
  id: string;
  reportId: string;
  message: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  recommendedPlaceIds?: string[];
}

export interface AppData {
  user: User;
  reviews: Review[];
  reports: Report[];
  feedback: Feedback[];
}
