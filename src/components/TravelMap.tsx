"use client";

import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import L from "leaflet";
import Link from "next/link";
import type { MapRoute } from "@/types";
import "leaflet/dist/leaflet.css";

// Fix Leaflet default marker icon
const defaultIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

L.Marker.prototype.options.icon = defaultIcon;

interface TravelMapProps {
  routes: MapRoute[];
}

export default function TravelMap({ routes }: TravelMapProps) {
  // Center on Turkey by default
  const defaultCenter: [number, number] = [39.0, 35.0];
  const defaultZoom = 6;

  return (
    <MapContainer
      center={defaultCenter}
      zoom={defaultZoom}
      className="h-full w-full rounded-xl"
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {routes.map((route) => {
        const positions: [number, number][] = (route.stops || [])
          .filter((s) => s.coordinates)
          .map((s) => [s.coordinates.lat, s.coordinates.lng]);

        return (
          <div key={route._id}>
            {/* Route polyline */}
            {positions.length > 1 && (
              <Polyline
                positions={positions}
                pathOptions={{
                  color: route.color || "#c2703e",
                  weight: 3,
                  opacity: 0.7,
                }}
              />
            )}

            {/* Stop markers */}
            {(route.stops || []).map((stop) => {
              if (!stop.coordinates) return null;
              return (
                <Marker
                  key={stop._key}
                  position={[stop.coordinates.lat, stop.coordinates.lng]}
                >
                  <Popup>
                    <div className="min-w-[180px]">
                      <h3 className="font-bold text-sm mb-1">{stop.name}</h3>
                      {stop.day && (
                        <p className="text-xs text-gray-500 mb-1">
                          Gün {stop.day}
                        </p>
                      )}
                      {stop.description && (
                        <p className="text-xs text-gray-600 mb-2">
                          {stop.description}
                        </p>
                      )}
                      {stop.relatedPost?.slug && (
                        <Link
                          href={`/yazilar/${stop.relatedPost.slug.current}`}
                          className="text-xs text-blue-600 hover:underline"
                        >
                          Yazıyı Oku →
                        </Link>
                      )}
                    </div>
                  </Popup>
                </Marker>
              );
            })}
          </div>
        );
      })}
    </MapContainer>
  );
}
