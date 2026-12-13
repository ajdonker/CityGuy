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

        <div className="page-content text-center">
          <p className="text-sm text-muted">
            This place is unavailable.
          </p>

          <Button fullWidth onClick={() => navigate("/find")}>
            Find another place
          </Button>
        </div>
      </MobileLayout>
    );
  }

  const reviews = getPlaceReviews(place.id, data.reviews);

  const rating = getPlaceRating(place, data.reviews);

  const photos = getPlaceGalleryPhotos(
    place,
    data.reviews,
    data.reports
  );

  return (
    <MobileLayout>
      <Header title="Place Details" showBack showProfile={false} />

      <PlaceImage place={place} />

      <div className="page-content">

        {/* Place summary */}
        <section className="content-section">
          <h2 className="break-words text-2xl font-semibold text-text-main">
            {place.name}
          </h2>

          <div className="flex flex-wrap items-center gap-3">
            <StarRating rating={rating} size={18} />

            <span className="text-sm text-muted">
              ({reviews.length} reviews)
            </span>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted">
              <MapPin
                size={18}
                className="shrink-0"
                aria-hidden="true"
              />

              {place.distance} km away
            </div>

            <div className="flex items-center gap-2 text-sm text-muted">
              <Footprints
                size={18}
                className="shrink-0"
                aria-hidden="true"
              />

              {place.walkingTime} min walk
            </div>
          </div>

          <Button
            fullWidth
            onClick={() => navigate(`/directions/${place.id}`)}
          >
            <Navigation size={20} />
            Get directions
          </Button>
        </section>

        {/* Place information */}
        <section className="space-y-6">

          {/* Tabs */}
          <div
            role="tablist"
            aria-label="Place information"
            className="grid grid-cols-3 border-b border-border"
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
                  -mb-px min-h-12 border-b-2
                  text-sm font-medium transition-colors
                  ${
                    activeTab === tab.id
                      ? "border-primary text-primary"
                      : "border-transparent text-muted hover:text-text-main"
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
              <section className="space-y-6">

                <div className="content-section">
                  <h3 className="section-heading">
                    About this place
                  </h3>

                  <p className="text-sm leading-relaxed text-muted">
                    {place.description}
                  </p>
                </div>

                <div className="section-divider space-y-3">
                  <h3 className="section-heading">
                    Available facilities
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {place.features.map((feature) => (
                      <FeatureChip
                        key={feature}
                        label={featureLabels[feature]}
                      />
                    ))}
                  </div>
                </div>

                <div className="section-divider space-y-3">
                  <h3 className="section-heading">
                    Location
                  </h3>

                  <div className="flex items-start gap-2">
                    <MapPin
                      size={18}
                      className="shrink-0 text-muted"
                      aria-hidden="true"
                    />

                    <p className="text-sm leading-relaxed text-muted">
                      {place.address}
                    </p>
                  </div>

                  <MapView
                    places={[place]}
                    height="220px"
                  />
                </div>

              </section>
            )}

            {/* Reviews tab */}
            {activeTab === "reviews" && (
              <section className="space-y-6">

                {/* Rating summary */}
                <div className="space-y-3 text-center">
                  <p className="text-3xl font-semibold text-text-main">
                    {rating.toFixed(1)}
                  </p>

                  <div className="flex justify-center">
                    <StarRating
                      rating={rating}
                      showValue={false}
                      size={20}
                    />
                  </div>

                  <p className="text-sm text-muted">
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

                {/* Review list */}
                <div className="section-divider space-y-3">
                  <h3 className="section-heading">
                    Community reviews
                  </h3>

                  {reviews.length === 0 ? (
                    <p className="py-6 text-center text-sm text-muted">
                      Be the first to review this place.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {reviews.map((review) => (
                        <ReviewCard
                          key={review.id}
                          review={review}
                        />
                      ))}
                    </div>
                  )}
                </div>

              </section>
            )}

            {/* Photos tab */}
            {activeTab === "photos" && (
              <section className="space-y-6">

                <div className="content-section">
                  <h3 className="section-heading">
                    Place photos
                  </h3>

                  <PhotoGallery
                    key={place.id}
                    placeName={place.name}
                    photos={photos}
                  />
                </div>

                <div className="section-divider">
                  <Button
                    fullWidth
                    variant="outline"
                    onClick={() => navigate(`/review/${place.id}`)}
                  >
                    <Camera size={20} />
                    Share a photo
                  </Button>
                </div>

              </section>
            )}

          </div>
        </section>

      </div>
    </MobileLayout>
  );
}