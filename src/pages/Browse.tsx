import { useMemo, useState } from "react";
import { mockCycles } from "../data";
import type { Cycle } from "../types";
import { CycleCard } from "../components/CycleCard";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

type SortOption = "recommended" | "price-asc" | "price-desc" | "rating-desc";
type CycleTypeFilter = "all" | "city" | "mtb" | "road";

type LatLng = { lat: number; lng: number };

function getDistanceKm(a: LatLng, b: LatLng) {
  const R = 6371; // km
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const lat1 = (a.lat * Math.PI) / 180;
  const lat2 = (b.lat * Math.PI) / 180;

  const sinDLat = Math.sin(dLat / 2);
  const sinDLng = Math.sin(dLng / 2);

  const c =
    2 *
    Math.asin(
      Math.sqrt(
        sinDLat * sinDLat +
          Math.cos(lat1) * Math.cos(lat2) * sinDLng * sinDLng
      )
    );

  return R * c;
}

export function Browse() {
  const [query, setQuery] = useState("");
  const [maxPrice, setMaxPrice] = useState(5);
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const [selectedType, setSelectedType] = useState<CycleTypeFilter>("all");
  const [minRating, setMinRating] = useState(0);
  const [onlyGear, setOnlyGear] = useState(false);

  const [sortBy, setSortBy] = useState<SortOption>("recommended");

  // NEW: location + near-me filter
  const [userLocation, setUserLocation] = useState<LatLng | null>(null);
  const [nearMeOnly, setNearMeOnly] = useState(false);
  const [maxDistanceKm, setMaxDistanceKm] = useState(2);
  const [geoError, setGeoError] = useState<string | null>(null);

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      setGeoError("Geolocation is not supported by your browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGeoError(null);
        setUserLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
        setNearMeOnly(true);
      },
      () => {
        setGeoError("Unable to retrieve your location.");
      },
      {
        enableHighAccuracy: true,
      }
    );
  };

  const filteredAndSorted = useMemo(() => {
    let result = mockCycles.filter((c: Cycle) => {
      if (onlyAvailable && !c.isAvailableNow) return false;
      // Removed price filter - bikes are free

      if (selectedType !== "all" && c.type !== selectedType) return false;

      if (onlyGear && !c.gear) return false;

      if (c.rating < minRating) return false;

      if (
        query &&
        !(
          c.name.toLowerCase().includes(query.toLowerCase()) ||
          c.locationName.toLowerCase().includes(query.toLowerCase())
        )
      ) {
        return false;
      }

      // NEW: near-me filter
      if (nearMeOnly && userLocation) {
        if (typeof c.lat === "number" && typeof c.lng === "number") {
          const dist = getDistanceKm(
            userLocation,
            { lat: c.lat, lng: c.lng }
          );
          if (dist > maxDistanceKm) return false;
        } else {
          // if no coords on cycle, exclude it when near-me is enabled
          return false;
        }
      }

      return true;
    });

    switch (sortBy) {
      case "price-asc":
        result = [...result].sort(
          (a, b) => a.rating - b.rating
        );
        break;
      case "price-desc":
        result = [...result].sort(
          (a, b) => b.rating - a.rating
        );
        break;
      case "rating-desc":
        result = [...result].sort((a, b) => b.rating - a.rating);
        break;
      case "recommended":
      default:
        result = [...result].sort((a, b) => {
          const aScore =
            (a.isAvailableNow ? 1 : 0) * 2 + a.rating;
          const bScore =
            (b.isAvailableNow ? 1 : 0) * 2 + b.rating;
          return bScore - aScore;
        });
        break;
    }

    return result;
  }, [
    query,
    maxPrice,
    onlyAvailable,
    selectedType,
    minRating,
    onlyGear,
    sortBy,
    nearMeOnly,
    userLocation,
    maxDistanceKm,
  ]);

  // Default map center = Riga
  const mapCenter: LatLng =
    userLocation ?? { lat: 56.9496, lng: 24.1052 };

  return (
    <main className="min-h-screen flex justify-center px-4 py-10">
      <div className="w-full max-w-6xl grid md:grid-cols-[260px,1fr] gap-6 text-slate-900">
        {/* FILTER SIDEBAR */}
        <aside className="space-y-4 bg-white border border-slate-200 rounded-2xl p-4 h-fit">
          <h2 className="text-sm font-semibold text-slate-800">Filters</h2>

          {/* Search */}
          <div className="space-y-2 text-sm">
            <label className="block text-xs text-slate-500">Search</label>
            <input
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400"
              placeholder="Name or location"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          {/* Max price */}
          <div className="space-y-1 text-sm">
            <div className="flex justify-between text-xs text-slate-500">
              <span>Max price per hour</span>
              <span>€{maxPrice.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min={1}
              max={6}
              step={0.5}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full"
            />
          </div>

          {/* Type filter */}
          <div className="space-y-2 text-sm">
            <p className="text-xs text-slate-500">Type</p>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ["all", "All"],
                  ["city", "City"],
                  ["mtb", "MTB"],
                  ["road", "Road"],
                ] as [CycleTypeFilter, string][]
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setSelectedType(value)}
                  className={`rounded-full px-3 py-1 text-xs border ${
                    selectedType === value
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-white text-slate-700 border-slate-300 hover:border-slate-500"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Min rating */}
          <div className="space-y-1 text-sm">
            <div className="flex justify-between text-xs text-slate-500">
              <span>Minimum rating</span>
              <span>{minRating.toFixed(1)}★</span>
            </div>
            <input
              type="range"
              min={0}
              max={5}
              step={0.5}
              value={minRating}
              onChange={(e) => setMinRating(Number(e.target.value))}
              className="w-full"
            />
          </div>

          {/* Availability + gears */}
          <div className="space-y-2 text-xs text-slate-600">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={onlyAvailable}
                onChange={(e) => setOnlyAvailable(e.target.checked)}
              />
              Show only available now
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={onlyGear}
                onChange={(e) => setOnlyGear(e.target.checked)}
              />
              Only cycles with gears
            </label>
          </div>

          {/* NEAR ME FILTER */}
          <div className="mt-4 space-y-2 border-t border-slate-200 pt-4">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Near me</span>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={nearMeOnly}
                  onChange={(e) => setNearMeOnly(e.target.checked)}
                  disabled={!userLocation}
                />
                <span>{userLocation ? "On" : "Off"}</span>
              </label>
            </div>

            <button
              type="button"
              onClick={handleUseMyLocation}
              className="w-full rounded-full border border-slate-300 px-3 py-1.5 text-xs font-medium hover:border-sky-400 hover:text-sky-600"
            >
              📍 Use my location
            </button>

            <div className="space-y-1 text-xs text-slate-500">
              <div className="flex justify-between">
                <span>Max distance</span>
                <span>{maxDistanceKm.toFixed(1)} km</span>
              </div>
              <input
                type="range"
                min={0.5}
                max={10}
                step={0.5}
                value={maxDistanceKm}
                onChange={(e) => setMaxDistanceKm(Number(e.target.value))}
                className="w-full"
                disabled={!userLocation}
              />
            </div>

            {geoError && (
              <p className="text-[11px] text-red-600 mt-1">{geoError}</p>
            )}
          </div>
        </aside>

        {/* RESULTS SECTION */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h1 className="text-lg font-semibold text-slate-900">
                Browse cycles
              </h1>
              <p className="text-xs text-slate-500">
                {filteredAndSorted.length} result
                {filteredAndSorted.length !== 1 && "s"} found
                {nearMeOnly && userLocation && " near you"}
              </p>
            </div>

            {/* Sort control */}
            <div className="flex items-center gap-2 text-xs sm:text-sm">
              <span className="text-slate-500">Sort by</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="rounded-xl border border-slate-300 px-2.5 py-1.5 text-xs sm:text-sm outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400 bg-white"
              >
                <option value="recommended">Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating-desc">Rating: High to Low</option>
              </select>
            </div>
          </div>

          {/* MAP */}
          <div className="h-64 w-full rounded-2xl overflow-hidden border border-slate-200">
            <MapContainer
              center={[mapCenter.lat, mapCenter.lng]}
              zoom={14}
              style={{ height: "100%", width: "100%" }}
              scrollWheelZoom={false}
            >
              <TileLayer
                attribution='&copy; OpenStreetMap'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {userLocation && (
                <Marker position={[userLocation.lat, userLocation.lng]}>
                  <Popup>You are here</Popup>
                </Marker>
              )}

              {filteredAndSorted.map((cycle) =>
                typeof cycle.lat === "number" &&
                typeof cycle.lng === "number" ? (
                  <Marker
                    key={cycle.id}
                    position={[cycle.lat, cycle.lng]}
                  >
                    <Popup>
                      <div className="text-xs">
                        <div className="font-semibold">{cycle.name}</div>
                        <div>{cycle.locationName}</div>
                        <div>{cycle.isAvailableNow ? "Available Now" : "In Use"}</div>
                      </div>
                    </Popup>
                  </Marker>
                ) : null
              )}
            </MapContainer>
          </div>

          {/* Cards */}
          {filteredAndSorted.length === 0 ? (
            <p className="text-xs sm:text-sm text-slate-500">
              No cycles match your filters. Try widening your search or
              removing some filters.
            </p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredAndSorted.map((cycle) => (
                <CycleCard key={cycle.id} cycle={cycle} />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
