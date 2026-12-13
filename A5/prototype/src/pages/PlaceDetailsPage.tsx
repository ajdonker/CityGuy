import { useState } from "react";

import { MapPin, Footprints, Navigation, Star, Camera } from "lucide-react";

import { useNavigate, useParams } from "react-router-dom";

import MobileLayout from "../layouts/MobileLayout";

import Header from "../components/Header";
import Button from "../components/Button";
import StarRating from "../components/StarRating";
import FeatureChip from "../components/FeatureChip";
import PlaceImage from "../components/PlaceImage";
import PhotoGallery from "../components/PhotoGallery";
import ReviewCard from "../components/ReviewCard";
import MapView from "../components/MapView";

import { useApp } from "../hooks/useApp";
import { featureLabels } from "../data/mockData";

import {
  getPlaceById,
  getPlaceReviews,
  getPlaceRating,
  getPlaceGalleryPhotos,
} from "../services/placeService";

type Tab = "about" | "reviews" | "photos";

const tabs: { id: Tab; label: string }[] = [
  { id: "about", label: "About" },
  { id: "reviews", label: "Reviews" },
  { id: "photos", label: "Photos" },
];

export default function PlaceDetailsPage() {
  const navigate = useNavigate();

  const { placeId } = useParams();

  const { data } = useApp();

  const [activeTab, setActiveTab] = useState<Tab>("about");

  const place = getPlaceById(placeId);

  if (!place) {
    return (
      <MobileLayout>
        <Header title="Place not found" showBack showProfile={false} />

        <div className="space-y-4 p-5 text-center">
          <p>This place is unavailable.</p>

          <Button fullWidth onClick={() => navigate("/find")}>
            Find another place
          </Button>
        </div>
      </MobileLayout>
    );
  }

  const reviews = getPlaceReviews(place.id, data.reviews);

  const rating = getPlaceRating(place, data.reviews);

  const photos = getPlaceGalleryPhotos(place, data.reviews, data.reports);

  return (
    <MobileLayout>
      <Header title="Place Details" showBack showProfile={false} />

      <PlaceImage place={place} />

      <div className="space-y-5 p-5">
        {/* Place summary */}
        <section>
          <h2 className="break-words text-2xl font-semibold">{place.name}</h2>

          <div
            className="mt-2 flex flex-wrap
          items-center gap-3"
          >
            <StarRating rating={rating} size={18} />

            <span className="text-sm text-muted">
              ({reviews.length} reviews)
            </span>
          </div>

          <div
            className="mt-3 flex items-center
          gap-2 text-sm text-muted"
          >
            <MapPin size={17} />
            {place.distance} km away
          </div>

          <div
            className="mt-2 flex items-center
          gap-2 text-sm text-muted"
          >
            <Footprints size={17} />
            {place.walkingTime} min walk
          </div>
        </section>

        {/* Directions button */}
        <Button fullWidth onClick={() => navigate(`/directions/${place.id}`)}>
          <Navigation size={20} />
          Get directions
        </Button>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Place information"
          className="grid grid-cols-3 border-b
          border-border"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-controls="place-tab-panel"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                min-h-12 border-b-2
                text-sm font-semibold
                ${
                  activeTab === tab.id
                    ? "border-primary text-primary"
                    : "border-transparent text-muted"
                }
              `}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div
          id="place-tab-panel"
          role="tabpanel"
          aria-labelledby={`tab-${activeTab}`}
        >
          {/* About tab */}
          {activeTab === "about" && (
            <section className="space-y-5">
              <div>
                <h3 className="mb-2 font-semibold">About this place</h3>

                <p
                  className="text-sm leading-relaxed
                text-muted"
                >
                  {place.description}
                </p>
              </div>

              <div>
                <h3 className="mb-3 font-semibold">Available facilities</h3>

                <div className="flex flex-wrap gap-2">
                  {place.features.map((feature) => (
                    <FeatureChip key={feature} label={featureLabels[feature]} />
                  ))}
                </div>
              </div>

              <div>
                <h3 className="mb-2 font-semibold">Location</h3>

                <p className="mb-3 text-sm text-muted">{place.address}</p>

                <MapView places={[place]} height="220px" />
              </div>
            </section>
          )}

          {/* Reviews tab */}
          {activeTab === "reviews" && (
            <section className="space-y-4">
              <div
                className="border-y border-border py-5 text-center"
              >
                <p
                  className="text-3xl font-semibold text-text-main"
                >
                  {rating.toFixed(1)}
                </p>

                <div className="mt-2 flex justify-center">
                  <StarRating rating={rating} showValue={false} size={20} />
                </div>

                <p className="mt-2 text-sm text-muted">
                  {reviews.length > 0
                    ? `Based on ${reviews.length} reviews`
                    : "Demo rating — no reviews yet"}
                </p>
              </div>

              <Button
                fullWidth
                variant="outline"
                onClick={() => navigate(`/review/${place.id}`)}
              >
                <Star size={20} />
                Add Review
              </Button>

              {reviews.length === 0 ? (
                <p
                  className="py-6 text-center
                text-sm text-muted"
                >
                  Be the first to review this place.
                </p>
              ) : (
                reviews.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))
              )}
            </section>
          )}

          {/* Photos tab */}
          {activeTab === "photos" && (
            <section className="space-y-4">
              <PhotoGallery key={place.id} placeName={place.name} photos={photos} />

              <Button
                fullWidth
                variant="outline"
                onClick={() => navigate(`/review/${place.id}`)}
              >
                <Camera size={20} />
                Share a photo
              </Button>
            </section>
          )}
        </div>
      </div>
    </MobileLayout>
  );
}
