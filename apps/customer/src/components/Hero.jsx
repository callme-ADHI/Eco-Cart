import { motion } from "framer-motion";
import {
  ArrowDown,
  BatteryCharging,
  Fuel,
  Leaf,
  MapPin,
  ShieldCheck,
  Sparkles,
  Wind,
  Zap,
} from "lucide-react";
import { vendorInfo } from "../data/menuData";

export default function Hero() {
  const scrollToMenu = () => {
    const el = document.getElementById("menu-section");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="relative overflow-hidden bg-gradient-to-b from-white via-[#F7FAF7] to-[#F7FAF7] pt-6 pb-10 sm:pt-10 sm:pb-12">
      {/* Soft organic background blobs */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#A8D5A2]/25 blur-3xl" />
      <div className="pointer-events-none absolute top-28 -left-24 h-64 w-64 rounded-full bg-[#4CAF50]/15 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Top bar */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#1F7A3D]/10 bg-white/85 px-4 py-3 shadow-sm backdrop-blur-md"
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1F7A3D] text-white shadow-sm">
              <Leaf className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-lg font-bold tracking-tight text-[#1A1A1A]">
                  EcoCart
                </span>
                <span className="rounded-full bg-[#A8D5A2]/40 px-2 py-0.5 text-xs font-semibold text-[#1F7A3D]">
                  #{vendorInfo.cartId}
                </span>
              </div>
              <p className="text-xs font-medium text-[#5F6F65]">
                {vendorInfo.vendorName}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-medium text-[#5F6F65]">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7FAF7] px-3 py-1.5 ring-1 ring-[#1F7A3D]/15">
              <MapPin className="h-3.5 w-3.5 text-[#1F7A3D]" />
              {vendorInfo.location}
            </span>
            <span className="hidden items-center gap-1.5 rounded-full bg-[#1F7A3D]/10 px-3 py-1.5 text-[#1F7A3D] sm:inline-flex">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#4CAF50]" />
              QR Live Menu
            </span>
          </div>
        </motion.div>

        {/* Main Hero Content */}
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#4CAF50]/30 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1F7A3D] shadow-xs">
              <ShieldCheck className="h-4 w-4 text-[#4CAF50]" />
              <span>Clean-Air Snack Cart • {vendorInfo.smokeReductionPct}% Less Smoke</span>
            </div>

            <h1 className="font-display text-3xl leading-tight font-extrabold tracking-tight text-[#1A1A1A] sm:text-5xl">
              Welcome to EcoCart{" "}
              <motion.span
                animate={{ rotate: [0, 10, -6, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                className="inline-block origin-bottom-left"
              >
                🌱
              </motion.span>
            </h1>

            <p className="mt-3 max-w-xl text-base leading-relaxed font-medium text-[#5F6F65] sm:text-lg">
              Fresh. Clean. Sustainable street food.
            </p>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#5F6F65]">
              Enjoy piping-hot bajjis, crispy pani puri, bhel puri, and masala chai at{" "}
              <strong className="text-[#1A1A1A]">{vendorInfo.vendorName}</strong> (Cart{" "}
              <span className="font-semibold text-[#1F7A3D]">{vendorInfo.cartId}</span>), powered by
              solar-hybrid electricity with minimal fuel use.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                onClick={scrollToMenu}
                className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-[#1F7A3D] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#1F7A3D]/25 transition-colors hover:bg-[#196331]"
              >
                <span>Order Hot Snacks</span>
                <ArrowDown className="h-4 w-4" />
              </motion.button>

              <div className="inline-flex items-center gap-2 rounded-2xl border border-[#1F7A3D]/15 bg-white px-4 py-3 text-xs font-medium text-[#5F6F65] shadow-xs">
                <Sparkles className="h-4 w-4 text-[#4CAF50]" />
                <span>No app or login needed • Instant UPI</span>
              </div>
            </div>
          </motion.div>

          {/* Animated Leaf & Steam EcoCart Graphic */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto flex max-w-sm flex-col items-center rounded-3xl border border-[#1F7A3D]/12 bg-white p-6 shadow-lg shadow-[#1F7A3D]/8">
              <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#F7FAF7] via-white to-[#A8D5A2]/25">
                <svg
                  viewBox="0 0 240 160"
                  className="h-full w-full"
                  aria-label="EcoCart steam and leaf illustration"
                >
                  {[85, 120, 155].map((x, idx) => (
                    <motion.path
                      key={x}
                      d={`M ${x} 95 Q ${x - 10} 75 ${x + 4} 58 T ${x - 2} 22`}
                      fill="none"
                      stroke="#4CAF50"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeOpacity="0.45"
                      initial={{ pathLength: 0.2, opacity: 0.15, y: 12 }}
                      animate={{
                        pathLength: [0.3, 1, 0.3],
                        opacity: [0.15, 0.7, 0.15],
                        y: [10, -8, 10],
                      }}
                      transition={{
                        duration: 3 + idx * 0.6,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: idx * 0.4,
                      }}
                    />
                  ))}

                  <ellipse cx="120" cy="118" rx="68" ry="12" fill="#A8D5A2" fillOpacity="0.45" />
                  <path d="M 65 102 C 65 124, 175 124, 175 102 Z" fill="#1F7A3D" />
                  <ellipse cx="120" cy="102" rx="55" ry="10" fill="#4CAF50" />
                  <ellipse cx="120" cy="102" rx="46" ry="6.5" fill="#F7FAF7" />

                  <motion.g
                    animate={{ rotate: [-5, 6, -5] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    style={{ originX: "156px", originY: "95px" }}
                  >
                    <path
                      d="M156 96 C158 76, 176 62, 195 62 C194 82, 180 96, 156 96 Z"
                      fill="#4CAF50"
                    />
                    <path
                      d="M156 96 C168 84, 180 74, 191 65"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </motion.g>
                </svg>

                <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#1F7A3D] shadow-xs ring-1 ring-[#1F7A3D]/15">
                  <span className="h-2 w-2 rounded-full bg-[#4CAF50]" />
                  <span>Air Quality: {vendorInfo.afterSmokeAqi} AQI (Clean)</span>
                </div>
              </div>

              <div className="mt-4 grid w-full grid-cols-3 gap-2 text-center">
                <div className="rounded-2xl bg-[#F7FAF7] px-2 py-2.5">
                  <p className="font-display text-base font-bold text-[#1F7A3D]">
                    {vendorInfo.electricityKwh} kWh
                  </p>
                  <p className="text-[11px] font-medium text-[#5F6F65]">Electricity</p>
                </div>
                <div className="rounded-2xl bg-[#F7FAF7] px-2 py-2.5">
                  <p className="font-display text-base font-bold text-[#1F7A3D]">
                    {vendorInfo.fuelUsedKg} kg
                  </p>
                  <p className="text-[11px] font-medium text-[#5F6F65]">Fuel Used</p>
                </div>
                <div className="rounded-2xl bg-[#F7FAF7] px-2 py-2.5">
                  <p className="font-display text-base font-bold text-[#1F7A3D]">
                    -{vendorInfo.smokeReductionPct}%
                  </p>
                  <p className="text-[11px] font-medium text-[#5F6F65]">Smoke Cut</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Home Page Cart Electricity & Fuel Usage Strip */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          aria-label="Live cart electricity and fuel usage"
          className="mt-8 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4"
        >
          <div className="flex items-center gap-3.5 rounded-2xl border border-[#1F7A3D]/12 bg-white p-4 shadow-xs">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F5E9] text-[#1F7A3D]">
              <Zap className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] font-bold tracking-wider text-[#5F6F65] uppercase">
                Electricity Usage Today
              </p>
              <p className="font-display text-lg font-extrabold text-[#1A1A1A]">
                {vendorInfo.electricityKwh} kWh{" "}
                <span className="text-xs font-semibold text-[#1F7A3D]">
                  ({vendorInfo.electricityWatts}W live)
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-2xl border border-[#1F7A3D]/12 bg-white p-4 shadow-xs">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F5E9] text-[#1F7A3D]">
              <Fuel className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] font-bold tracking-wider text-[#5F6F65] uppercase">
                Fuel Usage (LPG)
              </p>
              <p className="font-display text-lg font-extrabold text-[#1A1A1A]">
                {vendorInfo.fuelUsedKg} kg{" "}
                <span className="text-xs font-semibold text-[#4CAF50]">
                  ({vendorInfo.fuelSavedKg} kg saved)
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-2xl border border-[#1F7A3D]/12 bg-white p-4 shadow-xs">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F5E9] text-[#1F7A3D]">
              <BatteryCharging className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] font-bold tracking-wider text-[#5F6F65] uppercase">
                Clean Solar Share
              </p>
              <p className="font-display text-lg font-extrabold text-[#1A1A1A]">
                {vendorInfo.solarSharePct}% Solar{" "}
                <span className="text-xs font-semibold text-[#5F6F65]">
                  Hybrid Power
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-2xl border border-[#1F7A3D]/12 bg-white p-4 shadow-xs">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F5E9] text-[#1F7A3D]">
              <Wind className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] font-bold tracking-wider text-[#5F6F65] uppercase">
                Clean Air Zone
              </p>
              <p className="font-display text-lg font-extrabold text-[#1A1A1A]">
                -{vendorInfo.smokeReductionPct}% Smoke{" "}
                <span className="text-xs font-semibold text-[#1F7A3D]">
                  ({vendorInfo.afterSmokeAqi} AQI)
                </span>
              </p>
            </div>
          </div>
        </motion.section>
      </div>
    </header>
  );
}
