import { motion } from "framer-motion";

export default function CircularGauge({
  value,
  label,
  sublabel,
  mode = "tank", // "tank" (higher is greener) | "waste" (lower is greener)
  icon: Icon,
}) {
  const size = 104;
  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, value));
  const strokeDashoffset = circumference - (clamped / 100) * circumference;

  const getColor = () => {
    if (mode === "tank") {
      if (clamped >= 50) return { stroke: "#1F7A3D", bg: "#E8F5E9", text: "text-[#1F7A3D]", badge: "Good Level" };
      if (clamped >= 25) return { stroke: "#D97706", bg: "#FEF3C7", text: "text-amber-700", badge: "Refill Soon" };
      return { stroke: "#DC2626", bg: "#FEE2E2", text: "text-red-700", badge: "Low Tank" };
    }
    // waste bin mode
    if (clamped < 60) return { stroke: "#1F7A3D", bg: "#E8F5E9", text: "text-[#1F7A3D]", badge: "Plenty Room" };
    if (clamped < 85) return { stroke: "#D97706", bg: "#FEF3C7", text: "text-amber-700", badge: "Near Full" };
    return { stroke: "#DC2626", bg: "#FEE2E2", text: "text-red-700", badge: "Empty Now" };
  };

  const palette = getColor();

  return (
    <div className="flex flex-col justify-between rounded-3xl border-2 border-[#1F7A3D]/15 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {Icon && (
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F7FAF7] text-[#1F7A3D] ring-1 ring-[#1F7A3D]/15">
              <Icon className="h-5 w-5" />
            </div>
          )}
          <span className="font-display text-sm font-bold text-[#1A1A1A]">
            {label}
          </span>
        </div>
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-bold ${palette.text}`}
          style={{ backgroundColor: palette.bg }}
        >
          {palette.badge}
        </span>
      </div>

      <div className="my-4 flex items-center justify-center">
        <div className="relative flex items-center justify-center">
          <svg width={size} height={size} className="-rotate-90">
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="#E5EDE7"
              strokeWidth={strokeWidth}
            />
            <motion.circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={palette.stroke}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-display text-2xl font-extrabold text-[#1A1A1A]">
              {clamped}%
            </span>
          </div>
        </div>
      </div>

      <p className="text-center text-xs font-semibold text-[#3B4A41]">{sublabel}</p>
    </div>
  );
}
