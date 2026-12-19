import { AnimatePresence, motion } from "framer-motion";
import { Download, FileText, Leaf, Printer, X, CheckCircle2 } from "lucide-react";

export default function ExportReportModal({ isOpen, onClose, cityStats, locationZones }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1A1A]/55 p-4 backdrop-blur-sm"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 14 }}
          className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl"
        >
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8F5E9] text-[#1F7A3D]">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-[#1A1A1A]">
                  PDF Executive Report Preview
                </h2>
                <p className="text-xs text-[#5F6F65]">
                  Municipal Clean-Air &amp; Financial Fleet Summary
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close report preview"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl bg-[#F7FAF7] text-[#5F6F65] hover:text-[#1A1A1A]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Styled A4-like PDF mockup */}
          <div className="rounded-2xl border border-slate-200 bg-[#F7FAF7] p-6 shadow-inner">
            <div className="rounded-xl border border-[#1F7A3D]/15 bg-white p-6 shadow-sm">
              {/* Letterhead */}
              <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-[#1F7A3D] pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1F7A3D] text-white">
                    <Leaf className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-extrabold text-[#1A1A1A]">
                      EcoCart Municipal Impact Brief
                    </h3>
                    <p className="text-[11px] font-medium text-[#5F6F65]">
                      Kochi Smart Street-Food Corridor • Generated Dec 2026
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#E8F5E9] px-2.5 py-1 text-[11px] font-bold text-[#1F7A3D]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  ESG Verified
                </span>
              </div>

              {/* KPI Strip */}
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-xl bg-[#F7FAF7] p-3">
                  <p className="text-[10px] font-semibold text-[#5F6F65] uppercase">
                    Fleet Size
                  </p>
                  <p className="font-display mt-0.5 text-lg font-extrabold text-[#1A1A1A]">
                    {cityStats.totalVendors} Carts
                  </p>
                </div>
                <div className="rounded-xl bg-[#F7FAF7] p-3">
                  <p className="text-[10px] font-semibold text-[#5F6F65] uppercase">
                    Avg Smoke Cut
                  </p>
                  <p className="font-display mt-0.5 text-lg font-extrabold text-[#1F7A3D]">
                    {cityStats.avgSmokeReduction}%
                  </p>
                </div>
                <div className="rounded-xl bg-[#F7FAF7] p-3">
                  <p className="text-[10px] font-semibold text-[#5F6F65] uppercase">
                    Orders Today
                  </p>
                  <p className="font-display mt-0.5 text-lg font-extrabold text-[#1A1A1A]">
                    {cityStats.totalOrdersToday.toLocaleString("en-IN")}
                  </p>
                </div>
                <div className="rounded-xl bg-[#F7FAF7] p-3">
                  <p className="text-[10px] font-semibold text-[#5F6F65] uppercase">
                    EMI Revenue
                  </p>
                  <p className="font-display mt-0.5 text-lg font-extrabold text-[#1F7A3D]">
                    ₹{(cityStats.totalEMIRevenue / 1000).toFixed(0)}K
                  </p>
                </div>
              </div>

              {/* Summary Table inside PDF */}
              <div className="mt-5">
                <p className="mb-2 text-xs font-bold tracking-wider text-[#5F6F65] uppercase">
                  Zone Compliance Breakdown
                </p>
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-[#5F6F65]">
                      <th className="py-2 font-semibold">Zone</th>
                      <th className="py-2 font-semibold">Active Carts</th>
                      <th className="py-2 font-semibold">Smoke Reduction</th>
                      <th className="py-2 text-right font-semibold">Daily Orders</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {locationZones.slice(0, 5).map((z) => (
                      <tr key={z.id}>
                        <td className="py-2 font-semibold text-[#1A1A1A]">{z.name}</td>
                        <td className="py-2 text-[#5F6F65]">
                          {z.active} / {z.vendors}
                        </td>
                        <td className="py-2 font-bold text-[#1F7A3D]">
                          -{z.avgSmokeReduction}%
                        </td>
                        <td className="py-2 text-right font-semibold text-[#1A1A1A]">
                          {z.ordersToday}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-[10px] text-[#5F6F65]">
                <span>EcoCart Municipal Telemetry v2.4</span>
                <span>Page 1 of 1 • Confidential Stakeholder Copy</span>
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-xl border border-[#1F7A3D]/20 px-4 py-2.5 text-xs font-semibold text-[#5F6F65] hover:bg-[#F7FAF7]"
            >
              Close Preview
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#1F7A3D]/25 bg-[#F7FAF7] px-4 py-2.5 text-xs font-semibold text-[#1F7A3D] hover:bg-[#E8F5E9]"
            >
              <Printer className="h-4 w-4" />
              <span>Print Copy</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#1F7A3D] px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-[#196331]"
            >
              <Download className="h-4 w-4" />
              <span>Done (Static Demo)</span>
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
