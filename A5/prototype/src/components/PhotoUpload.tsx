import { useRef, useState } from "react";

import type { ChangeEvent } from "react";

import { Camera, ImagePlus, X, LoaderCircle } from "lucide-react";

import { compressImage } from "../services/imageService";

interface PhotoUploadProps {
  photos: string[];
  onChange: (photos: string[]) => void;
  maxPhotos?: number;
  disabled?: boolean;
  onProcessingChange?: (processing: boolean) => void;
}

export default function PhotoUpload({
  photos,
  onChange,
  maxPhotos = 3,
  disabled = false,
  onProcessingChange,
}: PhotoUploadProps) {
  const galleryRef = useRef<HTMLInputElement>(null);

  const cameraRef = useRef<HTMLInputElement>(null);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [source, setSource] = useState<"camera" | "gallery" | null>(null);

  const remaining = maxPhotos - photos.length;

  async function handleFiles(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);

    event.target.value = "";

    if (files.length === 0 || remaining <= 0 || loading) {
      return;
    }

    setLoading(true);
    onProcessingChange?.(true);
    setError("");

    try {
      const selectedFiles = files.slice(0, remaining);

      const processedPhotos = await Promise.all(
        selectedFiles.map(compressImage),
      );

      onChange([...photos, ...processedPhotos]);

      if (files.length > remaining) {
        setError(`Maximum ${maxPhotos} photos allowed.`);
      }
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to process the selected photos.",
      );
    } finally {
      setLoading(false);
      onProcessingChange?.(false);
    }
  }

  function removePhoto(index: number) {
    onChange(photos.filter((_, photoIndex) => photoIndex !== index));
  }

  const unavailable = loading || disabled || remaining <= 0;

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Add photos</h3>

        <span className="text-xs text-muted">
          {photos.length}/{maxPhotos}
        </span>
      </div>

      <p className="text-sm text-muted">
        Share photos to provide more information.
      </p>

      <input
        ref={galleryRef}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={handleFiles}
      />

      <input
        ref={cameraRef}
        type="file"
        accept="image/*"
        capture="environment"
        hidden
        onChange={handleFiles}
      />

      {photos.length > 0 && (
        <div className="grid grid-cols-3 gap-2">
          {photos.map((photo, index) => (
            <div key={index} className="relative">
              <img
                src={photo}
                alt={`Selected photo ${index + 1}`}
                className="aspect-square w-full
                rounded-lg object-cover"
              />

              <button
                type="button"
                disabled={loading || disabled}
                aria-label={`Remove photo ${index + 1}`}
                onClick={() => removePhoto(index)}
                className="absolute right-1 top-1
                flex size-11 items-center justify-center
                rounded-full bg-black/70 text-white"
              >
                <X size={17} />
              </button>
            </div>
          ))}
        </div>
      )}

      <div role="group" aria-label="Photo source" className="grid grid-cols-2 gap-3">
        <button
          type="button"
          disabled={unavailable}
          aria-pressed={source === "camera"}
          onClick={() => {
            setSource("camera");
            cameraRef.current?.click();
          }}
          className={`flex min-h-12 min-w-0
          items-center justify-center gap-2 px-2 py-2.5
          rounded-lg border text-primary transition-colors disabled:opacity-50
          ${source === "camera" ? "border-primary bg-primary-soft" : "border-border bg-surface hover:bg-background"}`}
        >
          <Camera size={20} className="shrink-0" />

          <span className="text-xs font-medium">Take a photo</span>
        </button>

        <button
          type="button"
          disabled={unavailable}
          aria-pressed={source === "gallery"}
          onClick={() => {
            setSource("gallery");
            galleryRef.current?.click();
          }}
          className={`flex min-h-12 min-w-0
          items-center justify-center gap-2 px-2 py-2.5
          rounded-lg border text-primary transition-colors disabled:opacity-50
          ${source === "gallery" ? "border-primary bg-primary-soft" : "border-border bg-surface hover:bg-background"}`}
        >
          <ImagePlus size={20} className="shrink-0" />

          <span className="text-xs font-medium">Choose photos</span>
        </button>
      </div>

      {loading && (
        <div
          role="status"
          className="flex items-center gap-2
          text-sm text-primary"
        >
          <LoaderCircle size={18} className="animate-spin" />
          Processing photos...
        </div>
      )}

      {error && (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      )}
    </section>
  );
}
