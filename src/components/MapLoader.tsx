"use client";

import dynamic from "next/dynamic";
import type { MapRoute } from "@/types";

const TravelMap = dynamic(() => import("@/components/TravelMap"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full bg-stone-100 rounded-xl flex items-center justify-center">
      <p className="text-stone-400">Harita yükleniyor...</p>
    </div>
  ),
});

export default function MapLoader({ routes }: { routes: MapRoute[] }) {
  return <TravelMap routes={routes} />;
}
