import { motion } from "framer-motion";
import { IndianRupee, ShieldCheck, AlertCircle, TrendingUp } from "lucide-react";

export default function FinancePanel({ cityStats, vendors }) {
  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Total EMI Revenue Card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="flex flex-col justify-between rounded-3xl bg-gradient-to-br from-[#1F7A3D] to-[#16592C] p-6 text-white shadow-md lg:col-span-4"
      >
        <div>
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold tracking-wider text-[#A8D5A2] uppercase">
              Micro-Lease &amp; EMI Revenue
            </span>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
              <IndianRupee className="h-5 w-5" />
            </div>
          </div>

          <p className="font-display mt-4 text-4xl font-extrabold tracking-tight">
            ₹{cityStats.totalEMIRevenue.toLocaleString("en-IN")}
          </p>
          <p className="mt-1 text-xs font-medium text-[#A8D5A2]">
            Monthly cycle collected across 148 smart carts
          </p>
        </div>

        <div className="mt-6 space-y-2.5 border-t border-white/15 pt-4 text-xs">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-white/85">
              <TrendingUp className="h-4 w-4 text-[#A8D5A2]" />
              On-Time EMI Repayment
            </span>
            <span className="font-bold text-white">94.6%</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-white/85">
              <ShieldCheck className="h-4 w-4 text-[#A8D5A2]" />
              Fully Paid Carts
            </span>
            <span className="font-bold text-white">24 Units</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-white/85">
              <AlertCircle className="h-4 w-4 text-amber-300" />
              Pending Maintenance Flags
            </span>
            <span className="rounded-md bg-amber-400/20 px-2 py-0.5 font-bold text-amber-200">
              {cityStats.pendingMaintenance} Units
            </span>
          </div>
        </div>
      </motion.div>

      {/* Per-Vendor EMI Repayment Progress */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ delay: 0.06 }}
        className="rounded-3xl border border-[#1F7A3D]/12 bg-white p-5 shadow-xs lg:col-span-8 sm:p-6"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-bold text-[#1A1A1A]">
              Vendor EMI / Loan Repayment Tracker
            </h2>
            <p className="text-xs text-[#5F6F65]">
              Cart hardware lease plan (₹48,000 over 12 monthly installments)
            </p>
          </div>
          <span className="rounded-full bg-[#F7FAF7] px-3 py-1 text-xs font-semibold text-[#1F7A3D] ring-1 ring-[#1F7A3D]/15">
            Active Cycle: Dec 2026
          </span>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2">
          {vendors.slice(0, 8).map((v) => {
            const pct = Math.round((v.emiPaid / v.emiTotal) * 100);
            const isComplete = pct >= 100;
            return (
              <div
                key={v.id}
                className="rounded-2xl border border-[#1F7A3D]/10 bg-[#F7FAF7] p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate font-display text-sm font-bold text-[#1A1A1A]">
                      {v.name}
                    </p>
                    <p className="text-[11px] font-medium text-[#5F6F65]">
                      {v.id} • {v.location}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-lg px-2 py-0.5 text-[11px] font-bold ${
                      isComplete
                        ? "bg-[#1F7A3D] text-white"
                        : "bg-white text-[#1F7A3D] ring-1 ring-[#1F7A3D]/20"
                    }`}
                  >
                    {v.installments} EMIs
                  </span>
                </div>

                <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-[#DCEBDD]">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${pct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                    className={`h-full rounded-full ${
                      isComplete ? "bg-[#4CAF50]" : "bg-[#1F7A3D]"
                    }`}
                  />
                </div>

                <div className="mt-1.5 flex justify-between text-[11px] font-semibold">
                  <span className="text-[#1F7A3D]">
                    ₹{v.emiPaid.toLocaleString("en-IN")} paid ({pct}%)
                  </span>
                  <span className="text-[#5F6F65]">
                    of ₹{v.emiTotal.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
