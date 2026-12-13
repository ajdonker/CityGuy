import type {
  Place,
  User,
  Review,
  Report,
  Feedback,
  AppData,
  PlaceFeature,
} from "../types";

export const featureLabels: Record<PlaceFeature, string> = {
  quiet: "Quiet place",
  benches: "Benches",
  "drinking-fountain": "Drinking Fountain",
  accessible: "Accessible",
  shade: "Shade",
  wifi: "Wi-Fi",
  restroom: "Restroom",
};

export const defaultUserAvatar = "/images/user-avatar.jpg";

export const currentUser: User = {
  id: "user-001",
  name: "Alex",
  avatar: defaultUserAvatar,
};

export const places: Place[] = [
  {
    id: "riverside-garden",
    name: "Riverside Garden",
    category: "park",
    description:
      "A peaceful garden with walking paths and comfortable benches.",
    address: "Riverside Street",
    image: "/images/riverside-garden.jpg",
    communityPhotos: ["/images/riverside-garden-community.jpg"],
    rating: 4.5,
    distance: 1.2,
    walkingTime: 15,
    features: ["quiet", "benches"],
    location: {
      lat: 44.139,
      lng: 12.243,
    },
  },
  {
    id: "center-garden",
    name: "Center Garden",
    category: "park",
    description:
      "A relaxing urban garden with benches and a drinking fountain.",
    address: "City Center",
    image: "/images/center-garden.jpg",
    communityPhotos: ["/images/center-garden-community.jpg"],
    rating: 4.5,
    distance: 3.4,
    walkingTime: 42,
    features: ["quiet", "benches", "drinking-fountain"],
    location: {
      lat: 44.145,
      lng: 12.248,
    },
  },
  {
    id: "central-park",
    name: "Central Park",
    category: "park",
    description: "A spacious green area for walking and relaxing.",
    address: "Central Avenue",
    image: "/images/central-park.jpg",
    communityPhotos: ["/images/central-park-community.jpg"],
    rating: 4.7,
    distance: 2.1,
    walkingTime: 26,
    features: ["quiet", "benches", "shade"],
    location: {
      lat: 44.142,
      lng: 12.251,
    },
  },
  {
    id: "engineering-campus",
    name: "Engineering Campus",
    category: "facility",
    description: "A public campus area with useful facilities.",
    address: "University District",
    image: "/images/campus.jpg",
    communityPhotos: ["/images/campus-community.jpg"],
    rating: 4.2,
    distance: 0.8,
    walkingTime: 10,
    features: ["benches", "drinking-fountain", "wifi"],
    location: {
      lat: 44.138,
      lng: 12.24,
    },
  },
  {
    id: "garden-cafe",
    name: "Garden Café",
    category: "cafe",
    description: "A comfortable café with outdoor seating.",
    address: "Garden Street",
    image: "/images/cafe.jpg",
    communityPhotos: ["/images/cafe-community.jpg"],
    imagePosition: "center 75%",
    rating: 4.3,
    distance: 0.6,
    walkingTime: 8,
    features: ["quiet", "wifi", "restroom"],
    location: {
      lat: 44.137,
      lng: 12.242,
    },
  },
  {
    id: "outdoor-fitness",
    name: "Outdoor Fitness Area",
    category: "activity",
    description: "An outdoor space for exercise and recreation.",
    address: "Park Avenue",
    image: "/images/fitness.jpg",
    communityPhotos: ["/images/fitness-community.jpg"],
    imagePosition: "center 80%",
    rating: 4.4,
    distance: 1.8,
    walkingTime: 23,
    features: ["benches", "drinking-fountain"],
    location: {
      lat: 44.14,
      lng: 12.25,
    },
  },
];

export const initialReviews: Review[] = [
  {
    id: "review-001",
    placeId: "riverside-garden",
    userId: "user-001",
    authorName: "Alex",
    rating: 5,
    comment: "Beautiful",
    photos: [],
    createdAt: "2026-11-20T10:00:00Z",
  },
  {
    id: "review-002",
    placeId: "riverside-garden",
    userId: "user-002",
    authorName: "Lucy",
    rating: 4.5,
    comment: "Good",
    photos: [],
    createdAt: "2026-11-21T11:00:00Z",
  },
  {
    id: "review-003",
    placeId: "riverside-garden",
    userId: "user-003",
    authorName: "Luca",
    rating: 4,
    comment: "Fine",
    photos: [],
    createdAt: "2026-11-22T12:00:00Z",
  },
];

export const initialReports: Report[] = [
  {
    id: "report-001",
    placeId: "engineering-campus",
    userId: "user-001",
    title: "Slow water fountain",
    description: "The drinking fountain has very low water pressure.",
    photos: [],
    location: {
      lat: 44.138,
      lng: 12.24,
    },
    status: "in-progress",
    createdAt: "2026-11-23T10:00:00Z",
  },
  {
    id: "report-002",
    placeId: "center-garden",
    userId: "user-001",
    title: "A broken bench",
    description: "The bench near the entrance is broken.",
    photos: [],
    location: {
      lat: 44.145,
      lng: 12.248,
    },
    status: "submitted",
    createdAt: "2026-11-24T10:00:00Z",
  },
];

export const initialFeedback: Feedback[] = [
  {
    id: "feedback-001",
    reportId: "report-001",
    message: "Your report has been received and is being reviewed.",
    createdAt: "2026-11-25T10:00:00Z",
  },
  {
    id: "feedback-002",
    reportId: "report-002",
    message: "Thank you for your contribution!",
    createdAt: "2026-11-26T10:00:00Z",
  },
];

export const defaultAppData: AppData = {
  user: currentUser,
  reviews: initialReviews,
  reports: initialReports,
  feedback: initialFeedback,
};
