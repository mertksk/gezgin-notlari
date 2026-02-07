import type { Metadata } from "next";
import { getAllMapRoutes } from "@/lib/sanity/queries";
import { UI_TEXT } from "@/lib/constants";
import MapLoader from "@/components/MapLoader";

export const metadata: Metadata = {
  title: UI_TEXT.travelMap,
};

export default async function HaritaPage() {
  const routes = await getAllMapRoutes();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="font-serif text-3xl font-bold text-stone-900 mb-6">
        {UI_TEXT.travelMap}
      </h1>

      <div className="h-[calc(100vh-240px)] min-h-[500px] rounded-xl overflow-hidden border border-stone-200 shadow-sm">
        <MapLoader routes={routes} />
      </div>

      {routes.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-4">
          {routes.map((route) => (
            <div key={route._id} className="flex items-center gap-2 text-sm text-stone-600">
              <span
                className="w-4 h-1 rounded-full"
                style={{ backgroundColor: route.color || "#c2703e" }}
              />
              {route.title} ({route.stops?.length || 0} durak)
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
