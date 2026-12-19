import { motion } from "framer-motion";
import { Leaf, Wind, ShieldCheck } from "lucide-react";
import { vendorInfo } from "../data/menuData";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-[#1F7A3D]/10 bg-white py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-between gap-4 rounded-3xl border border-[#4CAF50]/25 bg-[#F7FAF7] px-6 py-5 text-center sm:flex-row sm:text-left"
        >
          <div className="flex flex-col items-center gap-3 sm:flex-row">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#1F7A3D] text-white shadow-sm">
              <Wind className="h-5 w-5" />
            </div>
            <div>
              <p className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1A1A1A]">
                <ShieldCheck className="h-4 w-4 text-[#4CAF50]" />
                <span>
                  This cart reduces smoke exposure by{" "}
                  <span className="text-[#1F7A3D]">{vendorInfo.smokeReductionPct}%</span> — verified by
                  EcoCart sensors
                </span>
              </p>
              <p className="mt-0.5 text-xs text-[#5F6F65]">
                Today&apos;s Usage: {vendorInfo.electricityKwh} kWh solar-hybrid electricity •{" "}
                {vendorInfo.fuelUsedKg} kg LPG ({vendorInfo.fuelSavedKg} kg fuel saved) •{" "}
                {vendorInfo.afterSmokeAqi} AQI cooking zone
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#1F7A3D] ring-1 ring-[#1F7A3D]/15">
            <Leaf className="h-4 w-4 text-[#4CAF50]" />
            <span>EcoCart Smart Fleet • #{vendorInfo.cartId}</span>
          </div>
        </motion.div>

        <p className="mt-6 text-center text-xs text-[#5F6F65]">
          © {new Date().getFullYear()} EcoCart (EC) — Clean, Fresh, Sustainable Street Food.
        </p>
      </div>
    </footer>
  );
}
