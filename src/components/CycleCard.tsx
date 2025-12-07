// components/CycleCard.tsx
import type { Cycle } from "../types";
import { Link } from "react-router-dom";

const imageByType: Record<string, string> = {
  city: "https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=800",
  mtb: "https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=800",
  road: "https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=800",
};

const fallbackImage =
  "https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=800";

export function CycleCard({ cycle }: { cycle: Cycle }) {
  const imgSrc = imageByType[cycle.type] ?? fallbackImage;

  return (
    <div className="h-full flex flex-col rounded-3xl overflow-hidden border border-[#E4D6A8] bg-white shadow-md hover:shadow-xl transition-all">
      {/* IMAGE AREA */}
      <div className="relative h-32 w-full overflow-hidden">
        <img src={imgSrc} alt={cycle.name} className="h-full w-full object-cover" />

        {/* Type pill */}
        <div className="absolute top-2 left-2 inline-flex items-center rounded-full bg-black/55 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur">
          {cycle.type.toUpperCase()}
        </div>

        {/* Rating pill */}
        {typeof cycle.rating === "number" && (
          <div className="absolute top-2 right-2 inline-flex items-center rounded-full bg-black/55 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur">
            ★ {cycle.rating.toFixed(1)}
          </div>
        )}
      </div>

      {/* TEXT CONTENT */}
      <div className="flex-1 px-4 pb-4 pt-3 text-xs md:text-sm">
        <p className="font-semibold text-slate-900 truncate text-base">{cycle.name}</p>
        <p className="text-xs text-slate-600 truncate mb-3">{cycle.locationName}</p>

        <div className="flex items-center justify-between text-xs mb-3">
          <span className="text-slate-600">
            {cycle.gear ? "With gears" : "Single speed"}
          </span>
          <span>
            {cycle.isAvailableNow ? (
              <span className="inline-flex items-center gap-1.5 text-[#577918] font-medium">
                <span className="h-2 w-2 rounded-full bg-[#93BC25]" />
                Available
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-slate-500">
                <span className="h-2 w-2 rounded-full bg-slate-400" />
                In Use
              </span>
            )}
          </span>
        </div>

        <Link
          to="/scan-bike"
          state={{ bikeId: cycle.id, bikeName: cycle.name }}
          className={`block w-full text-center rounded-full px-4 py-2.5 text-sm font-semibold transition-all ${
            cycle.isAvailableNow
              ? "bg-gradient-to-r from-[#364FAB] to-[#93BC25] text-white hover:shadow-lg"
              : "bg-slate-300 text-slate-500 cursor-not-allowed pointer-events-none"
          }`}
        >
          {cycle.isAvailableNow ? "Scan to Ride" : "Not Available"}
        </Link>
      </div>
    </div>
  );
}
