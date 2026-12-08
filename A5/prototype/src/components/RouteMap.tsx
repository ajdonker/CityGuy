import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Polyline,
  Popup,
  useMap,
} from "react-leaflet";

import { useEffect } from "react";

import type { LatLngTuple } from "leaflet";
import type { Place } from "../types";

import "leaflet/dist/leaflet.css";

const CURRENT_LOCATION: LatLngTuple = [44.1375, 12.2395];

interface RouteMapProps {
  place: Place;
  height?: string;
  navigating?: boolean;
}

function FitRoute({ route }: { route: LatLngTuple[] }) {
  const map = useMap();

  useEffect(() => {
    map.fitBounds(route, {
      padding: [40, 40],
      maxZoom: 16,
    });
  }, [map, route]);

  return null;
}

function createDemoRoute(destination: LatLngTuple): LatLngTuple[] {
  const [startLat, startLng] = CURRENT_LOCATION;

  const [endLat, endLng] = destination;

  return [
    CURRENT_LOCATION,

    [startLat + (endLat - startLat) * 0.3, startLng],

    [
      startLat + (endLat - startLat) * 0.3,
      startLng + (endLng - startLng) * 0.6,
    ],

    [endLat, startLng + (endLng - startLng) * 0.6],

    destination,
  ];
}

export default function RouteMap({
  place,
  height = "380px",
  navigating = false,
}: RouteMapProps) {
  const destination: LatLngTuple = [place.location.lat, place.location.lng];

  const route = createDemoRoute(destination);

  const userPosition = navigating ? route[2] : CURRENT_LOCATION;

  return (
    <div
      className="relative z-0 overflow-hidden
      rounded-2xl"
      style={{ height }}
    >
      <MapContainer
        center={CURRENT_LOCATION}
        zoom={15}
        style={{
          height: "100%",
          width: "100%",
        }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <FitRoute route={route} />

        <Polyline
          positions={route}
          pathOptions={{
            color: "#2563EB",
            weight: 6,
            opacity: 0.9,
            dashArray: "8 6",
          }}
        />

        <CircleMarker
          center={userPosition}
          radius={9}
          pathOptions={{
            color: "#FFFFFF",
            weight: 3,
            fillColor: "#2563EB",
            fillOpacity: 1,
          }}
        >
          <Popup>Simulated user location</Popup>
        </CircleMarker>

        <CircleMarker
          center={destination}
          radius={11}
          pathOptions={{
            color: "#FFFFFF",
            weight: 3,
            fillColor: "#166534",
            fillOpacity: 1,
          }}
        >
          <Popup>{place.name}</Popup>
        </CircleMarker>
      </MapContainer>

      <div
        className="pointer-events-none absolute
      left-1/2 top-3 z-[1000] -translate-x-1/2
      whitespace-nowrap rounded-full bg-white
      px-3 py-1.5 text-xs font-medium shadow"
      >
        Simulated walking route
      </div>
    </div>
  );
}
