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

import "leaflet/dist/leaflet.css";

interface MapViewProps {
  places: Place[];
  onPlaceSelect?: (place: Place) => void;
  height?: string;
}

const currentLocation: [number, number] = [44.1375, 12.2395];

const placeIcon = L.divIcon({
  className: "city-guy-map-marker",
  html: `
    <div style="
      width: 30px;
      height: 30px;
      background: #166534;
      border: 3px solid white;
      border-radius: 50%;
      box-shadow: 0 2px 6px #0005;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 15px;
    ">●</div>
  `,
  iconSize: [30, 30],
  iconAnchor: [15, 15],
  popupAnchor: [0, -15],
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
  return (
    <div
      className="relative z-0 overflow-hidden rounded-2xl"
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
            fillColor: "#2563eb",
            fillOpacity: 1,
          }}
        >
          <Popup>Your simulated location</Popup>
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

                <p>Rating: {place.rating}/5</p>

                {onPlaceSelect && (
                  <button
                    type="button"
                    className="rounded-lg bg-primary
                    px-3 py-2 text-white"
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
