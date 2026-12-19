import { motion } from "framer-motion";
import { MapPin, Wind, ThermometerSnowflake, Store } from "lucide-react";

export default function KochiFleetMap({
  zones,
  selectedLocation,
  onSelectLocation,
}) {
  return (
    <div className="grid gap-5 rounded-3xl border border-[#1F7A3D]/12 bg-white p-5 shadow-xs lg:grid-cols-12 sm:p-6">
      {/* Illustrated Kochi Hub Map */}
      <div className="lg:col-span-7">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-bold text-[#1A1A1A]">
              Kochi Smart Fleet Distribution
            </h2>
            <p className="text-xs text-[#5F6F65]">
              Click any cluster pin to filter vendors &amp; inspect zone health
            </p>
          </div>
          {selectedLocation !== "All" && (
            <button
              type="button"
              onClick={() => onSelectLocation("All")}
              className="cursor-pointer rounded-xl bg-[#F7FAF7] px-3 py-1.5 text-xs font-semibold text-[#1F7A3D] ring-1 ring-[#1F7A3D]/20 hover:bg-[#E8F5E9]"
            >
              Reset Filter ({selectedLocation})
            </button>
          )}
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#1F7A3D]/15 bg-gradient-to-br from-[#F7FAF7] via-[#EFF7F0] to-[#E3F1E5]">
          {/* Subtle illustrated Kochi geography (backwaters, coastline, corridors) */}
          <svg
            viewBox="0 0 100 65"
            preserveAspectRatio="none"
            className="h-full w-full"
            aria-label="Kochi EcoCart distribution map"
          >
            {/* Arabian Sea / Backwaters stylized paths */}
            <path
              d="M 0 0 L 18 0 C 20 18, 22 36, 15 65 L 0 65 Z"
              fill="#D4EAD9"
              opacity="0.7"
            />
            <path
              d="M 22 35 Q 32 45 30 65 L 36 65 Q 39 46 31 32 Z"
              fill="#D4EAD9"
              opacity="0.6"
            />
            {/* Grid lines */}
            {[15, 30, 45].map((y) => (
              <line
                key={y}
                x1="0"
                y1={y}
                x2="100"
                y2={y}
                stroke="#1F7A3D"
                strokeOpacity="0.06"
                strokeWidth="0.3"
              />
            ))}
            {[20, 40, 60, 80].map((x) => (
              <line
                key={x}
                x1={x}
                y1="0"
                x2={x}
                y2="65"
                stroke="#1F7A3D"
                strokeOpacity="0.06"
                strokeWidth="0.3"
              />
            ))}
            {/* Major corridor arterial lines */}
            <path
              d="M 19 42 L 29 31 L 42 34 L 56 41 L 68 25 L 78 31"
              fill="none"
              stroke="#1F7A3D"
              strokeOpacity="0.22"
              strokeWidth="0.7"
              strokeDasharray="1.5 1.2"
            />
            <path
              d="M 42 34 L 49 17"
              fill="none"
              stroke="#1F7A3D"
              strokeOpacity="0.22"
              strokeWidth="0.7"
              strokeDasharray="1.5 1.2"
            />
          </svg>

          {/* Interactive Hub Pins */}
          {zones.map((zone) => {
            const isSelected = selectedLocation === zone.name;
            return (
              <motion.button
                key={zone.id}
                type="button"
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.95 }}
                onClick={() =>
                  onSelectLocation(isSelected ? "All" : zone.name)
                }
                style={{ left: `${zone.x}%`, top: `${zone.y}%` }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none"
              >
                <span className="relative flex items-center justify-center">
                  <span
                    className={`absolute h-9 w-9 rounded-full transition-opacity ${
                      isSelected
                        ? "animate-ping bg-[#1F7A3D]/40"
                        : "bg-[#4CAF50]/25 opacity-60 group-hover:opacity-100"
                    }`}
                  />
                  <span
                    className={`relative flex h-8 min-w-8 items-center justify-center rounded-full px-2 text-xs font-extrabold shadow-md ring-2 ring-white transition-colors ${
                      isSelected
                        ? "bg-[#1A1A1A] text-white"
                        : "bg-[#1F7A3D] text-white group-hover:bg-[#196331]"
                    }`}
                  >
                    {zone.vendors}
                  </span>
                </span>
                <span className="mt-1 block rounded-md bg-white/95 px-1.5 py-0.5 text-[10px] font-bold whitespace-nowrap text-[#1A1A1A] shadow-xs ring-1 ring-[#1F7A3D]/15">
                  {zone.name.split(",")[0]}
                </span>
              </motion.button>
            );
          })}

          <div className="absolute right-3 bottom-3 rounded-xl bg-white/90 px-3 py-1.5 text-[11px] font-medium text-[#5F6F65] shadow-xs backdrop-blur-xs">
            Pin number = deployed EcoCarts in zone
          </div>
        </div>
      </div>

      {/* Location Breakdown List */}
      <div className="flex flex-col lg:col-span-5">
        <h3 className="font-display mb-3 text-sm font-bold tracking-wider text-[#5F6F65] uppercase">
          Zone Health &amp; Activity ({zones.length} Hubs)
        </h3>
        <div className="max-h-72 space-y-2.5 overflow-y-auto pr-1">
          {zones.map((zone) => {
            const isSelected = selectedLocation === zone.name;
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() =>
                  onSelectLocation(isSelected ? "All" : zone.name)
                }
                className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border p-3 text-left transition-all ${
                  isSelected
                    ? "border-[#1F7A3D] bg-[#E8F5E9]/70 shadow-xs"
                    : "border-[#1F7A3D]/10 bg-[#F7FAF7] hover:border-[#1F7A3D]/30 hover:bg-white"
                }`}
              >
                <div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#1F7A3D]" />
                    <span className="font-display text-sm font-bold text-[#1A1A1A]">
                      {zone.name}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center gap-3 text-xs text-[#5F6F65]">
                    <span className="inline-flex items-center gap-1">
                      <Store className="h-3 w-3 text-[#4CAF50]" />
                      {zone.active}/{zone.vendors} active
                    </span>
                    <span>•</span>
                    <span>{zone.ordersToday} orders</span>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-lg bg-white px-2 py-1 text-xs font-bold text-[#1F7A3D] ring-1 ring-[#1F7A3D]/15">
                    <Wind className="h-3 w-3 text-[#4CAF50]" />
                    -{zone.avgSmokeReduction}%
                  </span>
                  <span className="hidden items-center gap-1 rounded-lg bg-white px-2 py-1 text-xs font-bold text-[#5F6F65] ring-1 ring-[#1F7A3D]/10 sm:inline-flex">
                    <ThermometerSnowflake className="h-3 w-3 text-[#4CAF50]" />
                    -{zone.avgTempReduction}%
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
