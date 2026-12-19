import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  FileDown,
  IndianRupee,
  LayoutDashboard,
  Leaf,
  Menu,
  Settings,
  ShoppingBag,
  Store,
  Users,
  Wind,
  X,
} from "lucide-react";
import {
  cityStats,
  locationZones,
  ordersByLocation,
  trend30Days,
  vendors,
} from "./data/adminData";
import CountUpMetric from "./components/CountUpMetric";
import KochiFleetMap from "./components/KochiFleetMap";
import VendorTable from "./components/VendorTable";
import ImpactCharts from "./components/ImpactCharts";
import FinancePanel from "./components/FinancePanel";
import ExportReportModal from "./components/ExportReportModal";
import SettingsView from "./components/SettingsView";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "vendors", label: "Vendors", icon: Store },
  { id: "impact", label: "Impact Data", icon: BarChart3 },
  { id: "finance", label: "Finance", icon: IndianRupee },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function App() {
  const [activeNav, setActiveNav] = useState("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [reportModalOpen, setReportModalOpen] = useState(false);

  const statCards = [
    {
      label: "Total Vendors",
      value: cityStats.totalVendors,
      sub: "10 Kochi & Ernakulam hubs",
      icon: Users,
      accent: "bg-[#E8F5E9] text-[#1F7A3D]",
    },
    {
      label: "Active Today",
      value: cityStats.activeToday,
      sub: `${Math.round(
        (cityStats.activeToday / cityStats.totalVendors) * 100
      )}% fleet online`,
      icon: Activity,
      accent: "bg-[#E8F5E9] text-[#1F7A3D]",
    },
    {
      label: "Orders Today",
      value: cityStats.totalOrdersToday,
      sub: "+14.2% vs 7-day avg",
      icon: ShoppingBag,
      accent: "bg-[#E8F5E9] text-[#1F7A3D]",
    },
    {
      label: "Avg Pollution Reduction",
      value: cityStats.avgSmokeReduction,
      suffix: "%",
      sub: `${cityStats.avgTempReduction}% avg heat reduction`,
      icon: Wind,
      accent: "bg-[#1F7A3D] text-white",
    },
  ];

  const handleSelectNav = (id) => {
    setActiveNav(id);
    setMobileMenuOpen(false);
  };

  return (
    <div className="flex min-h-screen bg-[#F7FAF7] text-[#1A1A1A]">
      {/* Desktop Collapsible Sidebar */}
      <motion.aside
        animate={{ width: sidebarCollapsed ? 84 : 248 }}
        transition={{ type: "spring", stiffness: 280, damping: 28 }}
        className="sticky top-0 hidden h-screen shrink-0 flex-col border-r border-[#1F7A3D]/12 bg-white px-3 py-5 lg:flex"
      >
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1F7A3D] text-white shadow-sm">
              <Leaf className="h-5 w-5" />
            </div>
            {!sidebarCollapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="whitespace-nowrap"
              >
                <span className="font-display text-base font-extrabold text-[#1A1A1A]">
                  EcoCart
                </span>
                <span className="ml-1.5 rounded-md bg-[#E8F5E9] px-1.5 py-0.5 text-[10px] font-bold text-[#1F7A3D]">
                  ADMIN
                </span>
              </motion.div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setSidebarCollapsed((c) => !c)}
            aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#1F7A3D]/15 bg-[#F7FAF7] text-[#5F6F65] hover:text-[#1F7A3D]"
          >
            {sidebarCollapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </button>
        </div>

        <nav className="mt-8 flex-1 space-y-1.5" aria-label="Sidebar Navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectNav(item.id)}
                title={sidebarCollapsed ? item.label : undefined}
                className={`flex w-full cursor-pointer items-center gap-3 rounded-2xl px-3.5 py-3 text-sm font-semibold transition-all ${
                  isActive
                    ? "bg-[#1F7A3D] text-white shadow-sm"
                    : "text-[#5F6F65] hover:bg-[#F7FAF7] hover:text-[#1A1A1A]"
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" />
                {!sidebarCollapsed && (
                  <span className="truncate">{item.label}</span>
                )}
              </button>
            );
          })}
        </nav>

        {!sidebarCollapsed && (
          <div className="rounded-2xl border border-[#1F7A3D]/12 bg-[#F7FAF7] p-3.5 text-xs">
            <p className="font-bold text-[#1A1A1A]">Kochi Smart City Ops</p>
            <p className="mt-0.5 text-[#5F6F65]">
              {cityStats.pendingMaintenance} carts flagged for maintenance
            </p>
          </div>
        )}
      </motion.aside>

      {/* Mobile Sidebar Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-[#1A1A1A]/45 backdrop-blur-xs lg:hidden"
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="fixed top-0 bottom-0 left-0 z-50 flex w-64 flex-col bg-white p-4 shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1F7A3D] text-white">
                    <Leaf className="h-5 w-5" />
                  </div>
                  <span className="font-display text-base font-extrabold">
                    EcoCart Admin
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg p-1.5 text-[#5F6F65]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-6 space-y-1.5">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeNav === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectNav(item.id)}
                      className={`flex w-full cursor-pointer items-center gap-3 rounded-2xl px-3.5 py-3 text-sm font-semibold ${
                        isActive
                          ? "bg-[#1F7A3D] text-white"
                          : "text-[#5F6F65] hover:bg-[#F7FAF7]"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content Workspace */}
      <div className="min-w-0 flex-1">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 border-b border-[#1F7A3D]/12 bg-white/90 px-4 py-3.5 backdrop-blur-md sm:px-8">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#1F7A3D]/15 bg-[#F7FAF7] text-[#1A1A1A] lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div>
                <h1 className="font-display text-lg font-extrabold text-[#1A1A1A] sm:text-xl">
                  {navItems.find((n) => n.id === activeNav)?.label} Overview
                </h1>
                <p className="text-xs text-[#5F6F65]">
                  Municipal Clean-Air Street Food Network • Ernakulam / Kochi
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden items-center gap-2 rounded-full bg-[#F7FAF7] px-3.5 py-1.5 text-xs font-semibold text-[#1F7A3D] ring-1 ring-[#1F7A3D]/15 sm:inline-flex">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#4CAF50]" />
                Telemetry Synced
              </span>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={() => setReportModalOpen(true)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#1F7A3D] px-4 py-2.5 text-xs font-semibold text-white shadow-sm shadow-[#1F7A3D]/25 hover:bg-[#196331] sm:text-sm"
              >
                <FileDown className="h-4 w-4" />
                <span>Export Report</span>
              </motion.button>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-8">
          {/* Top Stat Row (visible on dashboard, impact, finance) */}
          {activeNav !== "settings" && (
            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {statCards.map((card, idx) => {
                const Icon = card.icon;
                return (
                  <motion.div
                    key={card.label}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.06 }}
                    className="rounded-3xl border border-[#1F7A3D]/12 bg-white p-5 shadow-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#5F6F65]">
                        {card.label}
                      </span>
                      <div
                        className={`flex h-9 w-9 items-center justify-center rounded-xl ${card.accent}`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                    </div>
                    <p className="font-display mt-3 text-3xl font-extrabold text-[#1A1A1A]">
                      <CountUpMetric value={card.value} suffix={card.suffix || ""} />
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#1F7A3D]">
                      {card.sub}
                    </p>
                  </motion.div>
                );
              })}
            </section>
          )}

          {/* Section Routing */}
          {activeNav === "dashboard" && (
            <>
              <KochiFleetMap
                zones={locationZones}
                selectedLocation={selectedLocation}
                onSelectLocation={setSelectedLocation}
              />
              <ImpactCharts
                trend30Days={trend30Days}
                ordersByLocation={ordersByLocation}
              />
              <VendorTable
                vendors={vendors}
                selectedLocation={selectedLocation}
                onClearLocation={() => setSelectedLocation("All")}
              />
              <FinancePanel cityStats={cityStats} vendors={vendors} />
            </>
          )}

          {activeNav === "vendors" && (
            <>
              <KochiFleetMap
                zones={locationZones}
                selectedLocation={selectedLocation}
                onSelectLocation={setSelectedLocation}
              />
              <VendorTable
                vendors={vendors}
                selectedLocation={selectedLocation}
                onClearLocation={() => setSelectedLocation("All")}
              />
            </>
          )}

          {activeNav === "impact" && (
            <ImpactCharts
              trend30Days={trend30Days}
              ordersByLocation={ordersByLocation}
            />
          )}

          {activeNav === "finance" && (
            <FinancePanel cityStats={cityStats} vendors={vendors} />
          )}

          {activeNav === "settings" && <SettingsView />}
        </main>
      </div>

      <ExportReportModal
        isOpen={reportModalOpen}
        onClose={() => setReportModalOpen(false)}
        cityStats={cityStats}
        locationZones={locationZones}
      />
    </div>
  );
}
