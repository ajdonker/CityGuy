import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  CircleMarker,
  useMap,
} from "react-leaflet";

import { useEffect } from "react";
import L from "leaflet";

import type { Place } from "../types";
import { useApp } from "../hooks/useApp";
import { getPlaceRating } from "../services/placeService";

import "leaflet/dist/leaflet.css";

interface MapViewProps {
  places: Place[];
  onPlaceSelect?: (place: Place) => void;
  height?: string;
}

const currentLocation: [number, number] = [44.1375, 12.2395];

const placeIcon = L.divIcon({
  className: "city-guy-map-marker",
  html: "",
  iconSize: [26, 26],
  iconAnchor: [13, 13],
  popupAnchor: [0, -13],
});

function FitMapBounds({ places }: { places: Place[] }) {
  const map = useMap();

  useEffect(() => {
    const points: [number, number][] = [
      currentLocation,
      ...places.map((place): [number, number] => [
        place.location.lat,
        place.location.lng,
      ]),
    ];

    map.fitBounds(points, {
      padding: [35, 35],
      maxZoom: 15,
    });
  }, [map, places]);

  return null;
}

export default function MapView({
  places,
  onPlaceSelect,
  height = "380px",
}: MapViewProps) {
  const { data } = useApp();

  return (
    <div
      className="relative z-0 overflow-hidden rounded-lg border border-border"
      style={{ height }}
    >
      <MapContainer
        center={currentLocation}
        zoom={14}
        scrollWheelZoom
        style={{
          height: "100%",
          width: "100%",
        }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <FitMapBounds places={places} />

        <CircleMarker
          center={currentLocation}
          radius={9}
          pathOptions={{
            color: "#ffffff",
            weight: 3,
            fillColor: "#185abc",
            fillOpacity: 1,
          }}
        >
          <Popup>Your location</Popup>
        </CircleMarker>

        {places.map((place) => (
          <Marker
            key={place.id}
            position={[place.location.lat, place.location.lng]}
            icon={placeIcon}
          >
            <Popup>
              <div>
                <strong>{place.name}</strong>

                <p>{place.distance} km away</p>

                <p>Rating: {getPlaceRating(place, data.reviews).toFixed(1)}/5</p>

                {onPlaceSelect && (
                  <button
                    type="button"
                    className="min-h-11 rounded-lg bg-primary
                    px-3 py-2 font-medium text-white hover:bg-primary-hover"
                    onClick={() => onPlaceSelect(place)}
                  >
                    View details
                  </button>
                )}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
