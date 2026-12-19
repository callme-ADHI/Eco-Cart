import { motion } from "framer-motion";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export default function ImpactCharts({ trend30Days, ordersByLocation }) {
  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* 30-day City-Wide Pollution & Temp Reduction Trend */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="rounded-3xl border border-[#1F7A3D]/12 bg-white p-5 shadow-xs lg:col-span-7 sm:p-6"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-bold text-[#1A1A1A]">
              30-Day Clean-Air &amp; Thermal Impact
            </h2>
            <p className="text-xs text-[#5F6F65]">
              Fleet-wide average reduction vs non-EcoCart baseline (%)
            </p>
          </div>
          <span className="rounded-full bg-[#E8F5E9] px-3 py-1 text-xs font-semibold text-[#1F7A3D]">
            +6% Improvement (MoM)
          </span>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={trend30Days}
              margin={{ top: 10, right: 16, left: -12, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#E2ECE5" vertical={false} />
              <XAxis
                dataKey="day"
                tick={{ fill: "#5F6F65", fontSize: 11, fontWeight: 600 }}
                axisLine={{ stroke: "#C9DBD0" }}
                tickLine={false}
              />
              <YAxis
                domain={[20, 85]}
                tickFormatter={(v) => `${v}%`}
                tick={{ fill: "#5F6F65", fontSize: 11, fontWeight: 600 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                formatter={(value, name) => [`${value}%`, name]}
                contentStyle={{
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #A8D5A2",
                  borderRadius: "14px",
                  fontSize: "12px",
                  fontWeight: 600,
                }}
              />
              <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }} />
              <Line
                type="monotone"
                dataKey="smokeReduction"
                name="Smoke Reduction %"
                stroke="#1F7A3D"
                strokeWidth={3}
                dot={{ r: 3, fill: "#1F7A3D" }}
                activeDot={{ r: 6 }}
                animationDuration={1200}
              />
              <Line
                type="monotone"
                dataKey="tempReduction"
                name="Temp Reduction %"
                stroke="#4CAF50"
                strokeWidth={2.5}
                strokeDasharray="5 4"
                dot={{ r: 2.5, fill: "#4CAF50" }}
                animationDuration={1400}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Orders Per Location Bar Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, delay: 0.08 }}
        className="rounded-3xl border border-[#1F7A3D]/12 bg-white p-5 shadow-xs lg:col-span-5 sm:p-6"
      >
        <div className="mb-4">
          <h2 className="font-display text-lg font-bold text-[#1A1A1A]">
            Daily Orders by Location
          </h2>
          <p className="text-xs text-[#5F6F65]">
            3,420 total QR-verified meals served across Kochi hubs
          </p>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={ordersByLocation}
              margin={{ top: 10, right: 8, left: -12, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#E2ECE5" vertical={false} />
              <XAxis
                dataKey="location"
                tick={{ fill: "#5F6F65", fontSize: 11, fontWeight: 600 }}
                axisLine={{ stroke: "#C9DBD0" }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "#5F6F65", fontSize: 11, fontWeight: 600 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                cursor={{ fill: "#F7FAF7" }}
                contentStyle={{
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #A8D5A2",
                  borderRadius: "14px",
                  fontSize: "12px",
                  fontWeight: 600,
                }}
              />
              <Bar
                dataKey="orders"
                name="Daily Orders"
                fill="#1F7A3D"
                radius={[8, 8, 0, 0]}
                maxBarSize={36}
                animationDuration={1100}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  );
}
