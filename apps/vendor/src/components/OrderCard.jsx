import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Clock, RotateCcw, CreditCard, StickyNote } from "lucide-react";

export default function OrderCard({ order, isExpanded, onToggleExpand, onToggleComplete }) {
  const isCompleted = order.status === "completed";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      className={`overflow-hidden rounded-3xl border-2 transition-colors ${
        isCompleted
          ? "border-[#1F7A3D]/20 bg-[#F7FAF7]"
          : "border-[#1F7A3D]/30 bg-white shadow-sm"
      }`}
    >
      <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        {/* Tap area to expand */}
        <button
          type="button"
          onClick={() => onToggleExpand(order.id)}
          className="flex flex-1 cursor-pointer items-start justify-between gap-3 text-left"
        >
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-xl bg-[#1F7A3D] px-3 py-1 font-display text-sm font-extrabold tracking-wide text-white">
                {order.id}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#3B4A41]">
                <Clock className="h-3.5 w-3.5 text-[#1F7A3D]" />
                {order.time}
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                  isCompleted
                    ? "bg-[#A8D5A2]/45 text-[#1F7A3D]"
                    : "bg-amber-100 text-amber-900"
                }`}
              >
                {isCompleted ? "Completed" : "Preparing"}
              </span>
            </div>

            <div className="relative mt-2.5">
              <p
                className={`font-display text-base font-bold transition-colors sm:text-lg ${
                  isCompleted ? "text-[#4A5B51]" : "text-[#1A1A1A]"
                }`}
              >
                {order.items.join("  •  ")}
              </p>
              {/* Animated strikethrough bar on completion */}
              <motion.span
                initial={false}
                animate={{ scaleX: isCompleted ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                className="pointer-events-none absolute top-1/2 right-0 left-0 h-0.5 origin-left bg-[#1F7A3D]/60"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 pt-0.5">
            <span className="font-display text-xl font-extrabold text-[#1F7A3D]">
              ₹{order.total}
            </span>
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.2 }}
              className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F7FAF7] text-[#1A1A1A]"
            >
              <ChevronDown className="h-5 w-5" />
            </motion.div>
          </div>
        </button>

        {/* Large high-contrast touch button */}
        <motion.button
          whileTap={{ scale: 0.94 }}
          type="button"
          onClick={() => onToggleComplete(order.id)}
          className={`flex min-h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-extrabold shadow-xs transition-colors sm:min-w-44 ${
            isCompleted
              ? "border-2 border-[#1F7A3D] bg-white text-[#1F7A3D] hover:bg-[#F7FAF7]"
              : "bg-[#1F7A3D] text-white hover:bg-[#196331]"
          }`}
        >
          {isCompleted ? (
            <>
              <motion.span
                initial={{ scale: 0, rotate: -30 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 360, damping: 18 }}
                className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1F7A3D] text-white"
              >
                <Check className="h-4 w-4 stroke-[3]" />
              </motion.span>
              <span>Done (Tap to Undo)</span>
              <RotateCcw className="h-4 w-4 opacity-70" />
            </>
          ) : (
            <>
              <Check className="h-5 w-5 stroke-[2.5]" />
              <span>Mark Completed</span>
            </>
          )}
        </motion.button>
      </div>

      {/* Expandable detail panel */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-[#1F7A3D]/15 bg-[#F7FAF7]"
          >
            <div className="grid gap-3 px-5 py-4 sm:grid-cols-3">
              <div>
                <p className="text-xs font-bold tracking-wider text-[#3B4A41] uppercase">
                  Item Breakdown
                </p>
                <ul className="mt-1.5 space-y-1 text-sm font-bold text-[#1A1A1A]">
                  {order.items.map((line, i) => (
                    <li key={i}>• {line}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-bold tracking-wider text-[#3B4A41] uppercase">
                  Kitchen Note
                </p>
                <p className="mt-1.5 inline-flex items-start gap-1.5 text-sm font-semibold text-[#1A1A1A]">
                  <StickyNote className="mt-0.5 h-4 w-4 shrink-0 text-[#1F7A3D]" />
                  <span>{order.note || "No special instructions"}</span>
                </p>
              </div>
              <div>
                <p className="text-xs font-bold tracking-wider text-[#3B4A41] uppercase">
                  Payment Status
                </p>
                <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-1.5 text-sm font-bold text-[#1F7A3D] ring-1 ring-[#1F7A3D]/20">
                  <CreditCard className="h-4 w-4" />
                  <span>{order.payment} • ₹{order.total}</span>
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
