import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight, ImageOff } from "lucide-react";

import type { PlacePhoto } from "../types";

interface PhotoGalleryProps {
  placeName: string;
  photos: PlacePhoto[];
}

const sourceLabels: Record<PlacePhoto["source"], string> = {
  place: "Place photo",
  community: "Community photo",
  "sample-community": "Sample community photo",
};

export default function PhotoGallery({ placeName, photos }: PhotoGalleryProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const thumbnailsRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedPhotos, setFailedPhotos] = useState<string[]>([]);
  const currentIndex = Math.min(activeIndex, Math.max(0, photos.length - 1));

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    let width = viewport.clientWidth;
    activeIndexRef.current = Math.min(activeIndexRef.current, Math.max(0, photos.length - 1));
    viewport.scrollTo({ left: width * activeIndexRef.current, behavior: "instant" });

    if (typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(() => {
      if (viewport.clientWidth === width) return;
      width = viewport.clientWidth;
      viewport.scrollTo({ left: width * activeIndexRef.current, behavior: "instant" });
    });
    observer.observe(viewport);
    return () => observer.disconnect();
  }, [photos.length]);

  useEffect(() => {
    const thumbnails = thumbnailsRef.current;
    const selected = thumbnails?.children[currentIndex] as HTMLElement | undefined;
    if (!thumbnails || !selected) return;

    thumbnails.scrollTo({
      left: selected.offsetLeft - thumbnails.offsetLeft - (thumbnails.clientWidth - selected.clientWidth) / 2,
      behavior: "instant",
    });
  }, [currentIndex]);

  function showPhoto(index: number) {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const nextIndex = Math.max(0, Math.min(index, photos.length - 1));
    activeIndexRef.current = nextIndex;
    setActiveIndex(nextIndex);
    viewport.scrollTo({
      left: viewport.clientWidth * nextIndex,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

    const targets: Record<string, number> = {
      ArrowLeft: currentIndex - 1,
      ArrowRight: currentIndex + 1,
      Home: 0,
      End: photos.length - 1,
    };
    if (!(event.key in targets)) return;

    event.preventDefault();
    showPhoto(targets[event.key]);
  }

  function markPhotoFailed(src: string) {
    setFailedPhotos((previous) => previous.includes(src) ? previous : [...previous, src]);
  }

  if (photos.length === 0) return null;

  return (
    <section
      role="region"
      aria-roledescription="carousel"
      aria-label={`${placeName} photos`}
      onKeyDown={handleKeyDown}
      className="min-w-0 space-y-3"
    >
      <div
        ref={viewportRef}
        role="group"
        tabIndex={0}
        aria-label={`${placeName} photo viewer`}
        onScroll={(event) => {
          const viewport = event.currentTarget;
          if (!viewport.clientWidth) return;

          const index = Math.max(0, Math.min(
            Math.round(viewport.scrollLeft / viewport.clientWidth),
            photos.length - 1,
          ));
          activeIndexRef.current = index;
          setActiveIndex(index);
        }}
        className="photo-strip flex w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-lg bg-background"
      >
        {photos.map((photo, index) => (
          <div
            key={photo.src}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${photos.length}`}
            aria-hidden={index !== currentIndex}
            className="aspect-[4/3] w-full min-w-0 shrink-0 snap-center snap-always"
          >
            {failedPhotos.includes(photo.src) ? (
              <div role="img" aria-label="Photo unavailable" className="flex size-full items-center justify-center text-muted">
                <ImageOff size={28} aria-hidden="true" />
              </div>
            ) : (
              <img
                src={photo.src}
                alt={`${placeName} - ${sourceLabels[photo.source].toLowerCase()} ${index + 1}`}
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
                draggable={false}
                onError={() => markPhotoFailed(photo.src)}
                style={{ objectPosition: photo.imagePosition }}
                className="size-full object-cover"
              />
            )}
          </div>
        ))}
      </div>

      <div className="flex min-h-11 items-center gap-2">
        <button
          type="button"
          aria-label="Previous photo"
          title="Previous photo"
          disabled={currentIndex === 0}
          onClick={() => showPhoto(currentIndex - 1)}
          className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-border text-primary hover:bg-primary-soft disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft size={20} aria-hidden="true" />
        </button>

        <div aria-live="polite" aria-atomic="true" className="min-w-0 flex-1 text-center">
          <p className="break-words text-xs font-medium">{sourceLabels[photos[currentIndex].source]}</p>
          <p className="text-xs tabular-nums text-muted">{currentIndex + 1} / {photos.length}</p>
        </div>

        <button
          type="button"
          aria-label="Next photo"
          title="Next photo"
          disabled={currentIndex === photos.length - 1}
          onClick={() => showPhoto(currentIndex + 1)}
          className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-border text-primary hover:bg-primary-soft disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronRight size={20} aria-hidden="true" />
        </button>
      </div>

      {photos.length > 1 && (
        <div ref={thumbnailsRef} role="group" aria-label="Photo thumbnails" className="photo-strip relative flex gap-2 overflow-x-auto py-1">
          {photos.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              aria-label={`Show photo ${index + 1} of ${photos.length}`}
              aria-pressed={index === currentIndex}
              title={`Photo ${index + 1}`}
              onClick={() => showPhoto(index)}
              className={`flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-lg border-2 p-0.5 ${index === currentIndex ? "border-primary" : "border-transparent hover:border-border"}`}
            >
              {failedPhotos.includes(photo.src) ? (
                <ImageOff size={18} className="text-muted" aria-hidden="true" />
              ) : (
                <img
                  src={photo.src}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  onError={() => markPhotoFailed(photo.src)}
                  style={{ objectPosition: photo.imagePosition }}
                  className="size-full rounded object-cover"
                />
              )}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
