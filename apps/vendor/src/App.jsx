import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  BatteryCharging,
  CheckCircle2,
  Droplets,
  Fan,
  Flame,
  Fuel,
  IndianRupee,
  Leaf,
  ShoppingBag,
  Trash2,
  Wind,
  Wrench,
  Zap,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  hourlyOrders,
  initialMaintenance,
  initialOrders,
  initialVendorMenu,
  sensorData,
  vendorProfile,
} from "./data/vendorData";
import CountUpNumber from "./components/CountUpNumber";
import CircularGauge from "./components/CircularGauge";
import OrderCard from "./components/OrderCard";
import MenuUploader from "./components/MenuUploader";

const MENU_STORAGE_KEY = "ecocart_vendor_menu_v1";

export default function App() {
  const [menuItems, setMenuItems] = useState(() => {
    try {
      const saved = localStorage.getItem(MENU_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // fall back to seeded menu
    }
    return initialVendorMenu;
  });

  useEffect(() => {
    try {
      localStorage.setItem(MENU_STORAGE_KEY, JSON.stringify(menuItems));
    } catch {
      // ignore storage quota errors for large custom images
    }
  }, [menuItems]);

  const [orders, setOrders] = useState(initialOrders);
  const [expandedOrderId, setExpandedOrderId] = useState("EC1031");
  const [orderFilter, setOrderFilter] = useState("all");
  const [maintenance, setMaintenance] = useState(initialMaintenance);
  const [fanOn, setFanOn] = useState(sensorData.fanStatus === "ON");

  const todayLabel = new Date().toLocaleDateString("en-IN", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const stats = useMemo(() => {
    const totalOrders = orders.length;
    const pendingCount = orders.filter((o) => o.status === "pending").length;
    const completedCount = totalOrders - pendingCount;
    const totalEarnings = orders.reduce((sum, o) => sum + o.total, 0);
    const smokeReductionPct = Math.round(
      ((sensorData.beforeSmoke - sensorData.afterSmoke) / sensorData.beforeSmoke) * 100
    );
    return { totalOrders, pendingCount, completedCount, totalEarnings, smokeReductionPct };
  }, [orders]);

  const filteredOrders = useMemo(() => {
    if (orderFilter === "all") return orders;
    return orders.filter((o) => o.status === orderFilter);
  }, [orders, orderFilter]);

  const handleAddMenuItem = (newDish) => {
    setMenuItems((prev) => [newDish, ...prev]);
  };

  const handleUpdateMenuItem = (id, patch) => {
    setMenuItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  };

  const handleDeleteMenuItem = (id) => {
    setMenuItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleToggleExpand = (id) => {
    setExpandedOrderId((prev) => (prev === id ? null : id));
  };

  const handleToggleComplete = (id) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === id
          ? { ...o, status: o.status === "completed" ? "pending" : "completed" }
          : o
      )
    );
  };

  const handleToggleMaintenance = (id) => {
    setMaintenance((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              done: !item.done,
              detail: !item.done ? "completed just now" : "needs check",
            }
          : item
      )
    );
  };

  return (
    <div className="min-h-screen bg-[#F7FAF7] pb-12 text-[#1A1A1A]">
      {/* 1. HEADER */}
      <header className="border-b-2 border-[#1F7A3D]/15 bg-white shadow-xs">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1F7A3D] text-white shadow-sm">
              <Leaf className="h-6 w-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-xl font-extrabold text-[#1A1A1A] sm:text-2xl">
                  EcoCart Vendor
                </h1>
                <span className="rounded-xl bg-[#1F7A3D] px-2.5 py-0.5 text-xs font-extrabold text-white">
                  #{vendorProfile.cartId}
                </span>
              </div>
              <p className="text-sm font-bold text-[#3B4A41]">
                {vendorProfile.vendorName} • {vendorProfile.location}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-2xl border border-[#1F7A3D]/20 bg-[#F7FAF7] px-3.5 py-2 text-sm font-bold text-[#1A1A1A]">
              {todayLabel}
            </span>

            <button
              type="button"
              onClick={() => setFanOn((v) => !v)}
              className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-2xl border-2 px-4 py-2 text-sm font-extrabold transition-colors ${
                fanOn
                  ? "border-[#1F7A3D] bg-[#E8F5E9] text-[#1F7A3D]"
                  : "border-amber-600 bg-amber-100 text-amber-900"
              }`}
            >
              <Fan
                className={`h-4 w-4 ${fanOn ? "animate-spin" : ""}`}
                style={{ animationDuration: "3s" }}
              />
              <span>Air Curtain: {fanOn ? "ON" : "PAUSED"}</span>
            </button>

            <div className="flex min-h-11 items-center gap-2 rounded-2xl bg-[#1F7A3D] px-4 py-2 text-sm font-extrabold text-white shadow-sm">
              <span className="relative flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#A8D5A2] opacity-85" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-[#4CAF50]" />
              </span>
              <span>System Healthy</span>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 pt-6 sm:px-6">
        {/* 2. DAILY SUMMARY + ELECTRICITY & FUEL USAGE STRIP */}
        <section aria-label="Daily summary and energy" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-3xl border-2 border-[#1F7A3D]/20 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-[#3B4A41] uppercase">
                Orders Today
              </span>
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E8F5E9] text-[#1F7A3D]">
                <ShoppingBag className="h-5 w-5" />
              </div>
            </div>
            <p className="font-display mt-2 text-3xl font-extrabold text-[#1A1A1A]">
              <CountUpNumber value={stats.totalOrders} />
            </p>
            <p className="mt-1.5 text-xs font-bold text-[#1F7A3D]">
              {stats.pendingCount} pending • {stats.completedCount} completed
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="rounded-3xl border-2 border-[#1F7A3D]/20 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-[#3B4A41] uppercase">
                Today&apos;s Earnings
              </span>
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E8F5E9] text-[#1F7A3D]">
                <IndianRupee className="h-5 w-5" />
              </div>
            </div>
            <p className="font-display mt-2 text-3xl font-extrabold text-[#1F7A3D]">
              <CountUpNumber value={stats.totalEarnings} prefix="₹" />
            </p>
            <p className="mt-1.5 text-xs font-bold text-[#3B4A41]">
              {menuItems.length} snacks posted today
            </p>
          </motion.div>

          {/* Electricity Usage Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-3xl border-2 border-[#1F7A3D]/20 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-[#3B4A41] uppercase">
                Electricity Usage
              </span>
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E8F5E9] text-[#1F7A3D]">
                <Zap className="h-5 w-5" />
              </div>
            </div>
            <p className="font-display mt-2 text-3xl font-extrabold text-[#1A1A1A]">
              {sensorData.electricityKwh} <span className="text-lg font-bold text-[#1F7A3D]">kWh</span>
            </p>
            <p className="mt-1.5 inline-flex items-center gap-1 text-xs font-bold text-[#1F7A3D]">
              <BatteryCharging className="h-3.5 w-3.5" />
              <span>
                {sensorData.electricityWatts}W live • {sensorData.batteryPct}% solar battery
              </span>
            </p>
          </motion.div>

          {/* Fuel Usage / Saved Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="rounded-3xl border-2 border-[#1F7A3D] bg-[#1F7A3D] p-5 text-white shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-[#A8D5A2] uppercase">
                Fuel Usage &amp; Saved
              </span>
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/15 text-white">
                <Fuel className="h-5 w-5" />
              </div>
            </div>
            <p className="font-display mt-2 text-3xl font-extrabold">
              {sensorData.fuelUsedKg} <span className="text-lg font-bold text-[#A8D5A2]">kg LPG</span>
            </p>
            <p className="mt-1.5 text-xs font-bold text-[#E8F5E9]">
              Saved {sensorData.fuelSavedKg} kg today • -{stats.smokeReductionPct}% smoke
            </p>
          </motion.div>
        </section>

        {/* 3. POST FOOD, UPLOAD PICS & ENTER AMOUNT */}
        <MenuUploader
          items={menuItems}
          onAddItem={handleAddMenuItem}
          onUpdateItem={handleUpdateMenuItem}
          onDeleteItem={handleDeleteMenuItem}
        />

        {/* 4. ORDER QUEUE */}
        <section
          aria-label="Order queue"
          className="rounded-3xl border-2 border-[#1F7A3D]/15 bg-white p-5 shadow-sm sm:p-6"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-extrabold text-[#1A1A1A] sm:text-2xl">
                Live Order Queue
              </h2>
              <p className="text-sm font-semibold text-[#3B4A41]">
                Tap any card to inspect items, or tap Mark Completed when handed over
              </p>
            </div>

            <div className="flex gap-2">
              {[
                { key: "all", label: `All (${stats.totalOrders})` },
                { key: "pending", label: `Pending (${stats.pendingCount})` },
                { key: "completed", label: `Done (${stats.completedCount})` },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setOrderFilter(tab.key)}
                  className={`min-h-11 cursor-pointer rounded-2xl px-4 py-2 text-sm font-extrabold transition-colors ${
                    orderFilter === tab.key
                      ? "bg-[#1F7A3D] text-white"
                      : "border-2 border-[#1F7A3D]/20 bg-[#F7FAF7] text-[#1A1A1A] hover:bg-[#E8F5E9]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filteredOrders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                isExpanded={expandedOrderId === order.id}
                onToggleExpand={handleToggleExpand}
                onToggleComplete={handleToggleComplete}
              />
            ))}
          </div>
        </section>

        {/* 5. CART HEALTH & ENERGY SENSORS */}
        <section aria-label="Cart health sensors">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-xl font-extrabold text-[#1A1A1A]">
              Cart Health, Energy &amp; Live Sensors
            </h2>
            <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1F7A3D]">
              <Activity className="h-4 w-4" />
              Thermal Barrier: {sensorData.barrierTemp}
              {sensorData.unit2}
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Smoke Reduction Card */}
            <div className="flex flex-col justify-between rounded-3xl border-2 border-[#1F7A3D]/15 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F7FAF7] text-[#1F7A3D] ring-1 ring-[#1F7A3D]/15">
                    <Wind className="h-5 w-5" />
                  </div>
                  <span className="font-display text-sm font-bold text-[#1A1A1A]">
                    Smoke AQI
                  </span>
                </div>
                <span className="rounded-full bg-[#E8F5E9] px-2.5 py-1 text-xs font-extrabold text-[#1F7A3D]">
                  -{stats.smokeReductionPct}%
                </span>
              </div>

              <div className="my-4 space-y-3">
                <div>
                  <div className="mb-1 flex justify-between text-xs font-bold text-[#3B4A41]">
                    <span>Without EcoCart</span>
                    <span>
                      {sensorData.beforeSmoke} {sensorData.unit}
                    </span>
                  </div>
                  <div className="h-3.5 w-full overflow-hidden rounded-full bg-red-100">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 0.8 }}
                      className="h-full rounded-full bg-red-600"
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1 flex justify-between text-xs font-bold text-[#1F7A3D]">
                    <span>With EcoCart</span>
                    <span>
                      {sensorData.afterSmoke} {sensorData.unit}
                    </span>
                  </div>
                  <div className="h-3.5 w-full overflow-hidden rounded-full bg-[#E8F5E9]">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{
                        width: `${Math.round(
                          (sensorData.afterSmoke / sensorData.beforeSmoke) * 100
                        )}%`,
                      }}
                      transition={{ duration: 0.9, delay: 0.15 }}
                      className="h-full rounded-full bg-[#1F7A3D]"
                    />
                  </div>
                </div>
              </div>

              <p className="text-xs font-semibold text-[#3B4A41]">
                HEPA + air curtain filter active
              </p>
            </div>

            {/* Temperature + Fuel Comparison Card */}
            <div className="flex flex-col justify-between rounded-3xl border-2 border-[#1F7A3D]/15 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F7FAF7] text-[#1F7A3D] ring-1 ring-[#1F7A3D]/15">
                    <Flame className="h-5 w-5" />
                  </div>
                  <span className="font-display text-sm font-bold text-[#1A1A1A]">
                    Zone Temp
                  </span>
                </div>
                <span className="rounded-full bg-[#E8F5E9] px-2.5 py-1 text-xs font-extrabold text-[#1F7A3D]">
                  -{sensorData.beforeTemp - sensorData.afterTemp}
                  {sensorData.unit2}
                </span>
              </div>

              <div className="my-4 grid grid-cols-2 gap-2 text-center">
                <div className="rounded-2xl bg-amber-50 p-3 ring-1 ring-amber-300">
                  <p className="text-xs font-bold text-amber-900">Before</p>
                  <p className="font-display mt-1 text-2xl font-extrabold text-amber-900">
                    {sensorData.beforeTemp}
                    {sensorData.unit2}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#E8F5E9] p-3 ring-1 ring-[#1F7A3D]/30">
                  <p className="text-xs font-bold text-[#1F7A3D]">At Operator</p>
                  <p className="font-display mt-1 text-2xl font-extrabold text-[#1F7A3D]">
                    {sensorData.afterTemp}
                    {sensorData.unit2}
                  </p>
                </div>
              </div>

              <p className="text-xs font-semibold text-[#3B4A41]">
                Fuel split: {sensorData.fuelUsedKg} kg LPG + {sensorData.electricityKwh} kWh solar
              </p>
            </div>

            <CircularGauge
              value={sensorData.waterLevel}
              label="Water Tank"
              sublabel="Wash & mist reservoir"
              mode="tank"
              icon={Droplets}
            />

            <CircularGauge
              value={sensorData.wasteLevel}
              label="Waste Bin"
              sublabel="Organic & grease tray"
              mode="waste"
              icon={Trash2}
            />
          </div>
        </section>

        {/* 6. MAINTENANCE REMINDERS & 7. ORDERS PER HOUR CHART */}
        <section className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-3xl border-2 border-[#1F7A3D]/15 bg-white p-5 shadow-sm lg:col-span-5 sm:p-6">
            <div className="mb-4 flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8F5E9] text-[#1F7A3D]">
                <Wrench className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-lg font-extrabold text-[#1A1A1A]">
                  Maintenance Checklist
                </h2>
                <p className="text-xs font-bold text-[#3B4A41]">
                  Tap large button when complete
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {maintenance.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col justify-between gap-3 rounded-2xl border-2 p-4 sm:flex-row sm:items-center ${
                    m.done
                      ? "border-[#1F7A3D]/20 bg-[#F7FAF7]"
                      : m.priority === "due"
                      ? "border-amber-400 bg-amber-50/70"
                      : "border-[#1F7A3D]/15 bg-white"
                  }`}
                >
                  <div>
                    <p
                      className={`font-display text-base font-bold ${
                        m.done ? "text-[#4A5B51] line-through" : "text-[#1A1A1A]"
                      }`}
                    >
                      {m.task}
                    </p>
                    <p className="text-xs font-bold text-[#3B4A41]">({m.detail})</p>
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.94 }}
                    type="button"
                    onClick={() => handleToggleMaintenance(m.id)}
                    className={`flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-sm font-extrabold transition-colors ${
                      m.done
                        ? "bg-[#E8F5E9] text-[#1F7A3D] ring-1 ring-[#1F7A3D]/30"
                        : "bg-[#1F7A3D] text-white hover:bg-[#196331]"
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>{m.done ? "Done Today" : "Mark as done"}</span>
                  </motion.button>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border-2 border-[#1F7A3D]/15 bg-white p-5 shadow-sm lg:col-span-7 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-lg font-extrabold text-[#1A1A1A]">
                  Orders Per Hour Today
                </h2>
                <p className="text-xs font-bold text-[#3B4A41]">
                  Peak snack rush: 1:00 PM (17 orders/hr)
                </p>
              </div>
              <span className="rounded-full bg-[#E8F5E9] px-3 py-1 text-xs font-extrabold text-[#1F7A3D]">
                Live Shift Log
              </span>
            </div>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={hourlyOrders} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#D1DFD5" vertical={false} />
                  <XAxis
                    dataKey="hour"
                    tick={{ fill: "#1A1A1A", fontSize: 12, fontWeight: 700 }}
                    axisLine={{ stroke: "#9EB4A5" }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: "#1A1A1A", fontSize: 12, fontWeight: 700 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: "#E8F5E9" }}
                    contentStyle={{
                      backgroundColor: "#FFFFFF",
                      border: "2px solid #1F7A3D",
                      borderRadius: "14px",
                      fontWeight: 700,
                      color: "#1A1A1A",
                    }}
                  />
                  <Bar
                    dataKey="orders"
                    name="Orders"
                    fill="#1F7A3D"
                    radius={[10, 10, 0, 0]}
                    maxBarSize={44}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
