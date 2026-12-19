import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowUpDown,
  CheckCircle2,
  Search,
} from "lucide-react";

const statusBadgeStyles = {
  active: "bg-[#E8F5E9] text-[#1F7A3D] ring-[#1F7A3D]/20",
  maintenance: "bg-amber-50 text-amber-800 ring-amber-300",
  offline: "bg-red-50 text-red-700 ring-red-200",
};

export default function VendorTable({ vendors, selectedLocation, onClearLocation }) {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState({ key: "id", dir: "asc" });

  const handleSort = (key) => {
    setSortBy((prev) => ({
      key,
      dir: prev.key === key && prev.dir === "asc" ? "desc" : "asc",
    }));
  };

  const rows = useMemo(() => {
    const query = search.trim().toLowerCase();
    const filtered = vendors.filter((v) => {
      const matchesLocation =
        selectedLocation === "All" || v.location === selectedLocation;
      const matchesQuery =
        !query ||
        v.id.toLowerCase().includes(query) ||
        v.name.toLowerCase().includes(query) ||
        v.location.toLowerCase().includes(query);
      return matchesLocation && matchesQuery;
    });

    return [...filtered].sort((a, b) => {
      const av = a[sortBy.key];
      const bv = b[sortBy.key];
      if (typeof av === "number" && typeof bv === "number") {
        return sortBy.dir === "asc" ? av - bv : bv - av;
      }
      if (typeof av === "boolean" && typeof bv === "boolean") {
        return sortBy.dir === "asc"
          ? Number(av) - Number(bv)
          : Number(bv) - Number(av);
      }
      return sortBy.dir === "asc"
        ? String(av).localeCompare(String(bv))
        : String(bv).localeCompare(String(av));
    });
  }, [vendors, selectedLocation, search, sortBy]);

  const columns = [
    { key: "id", label: "Vendor ID" },
    { key: "name", label: "Vendor Name" },
    { key: "location", label: "Location" },
    { key: "status", label: "Status" },
    { key: "smokeReduction", label: "Smoke Reduction" },
    { key: "dailyOrders", label: "Orders Today" },
    { key: "maintenanceFlag", label: "Maintenance" },
  ];

  return (
    <div className="rounded-3xl border border-[#1F7A3D]/12 bg-white p-5 shadow-xs sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-bold text-[#1A1A1A]">
            Fleet Vendor Telemetry
          </h2>
          <p className="text-xs text-[#5F6F65]">
            Showing {rows.length} of {vendors.length} monitored units
            {selectedLocation !== "All" ? ` in ${selectedLocation}` : ""}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {selectedLocation !== "All" && (
            <button
              type="button"
              onClick={onClearLocation}
              className="cursor-pointer rounded-xl bg-[#E8F5E9] px-3 py-2 text-xs font-semibold text-[#1F7A3D]"
            >
              Zone: {selectedLocation} ×
            </button>
          )}
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#5F6F65]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search cart ID, name, zone..."
              className="w-60 rounded-xl border border-[#1F7A3D]/15 bg-[#F7FAF7] py-2 pr-3 pl-9 text-xs font-medium text-[#1A1A1A] placeholder:text-[#5F6F65] focus:border-[#1F7A3D] focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead>
            <tr className="border-b border-[#1F7A3D]/12 text-xs font-semibold tracking-wider text-[#5F6F65] uppercase">
              {columns.map((col) => (
                <th key={col.key} className="py-3 pr-4 first:pl-2">
                  <button
                    type="button"
                    onClick={() => handleSort(col.key)}
                    className="inline-flex cursor-pointer items-center gap-1 transition-colors hover:text-[#1F7A3D]"
                  >
                    <span>{col.label}</span>
                    <ArrowUpDown className="h-3 w-3 opacity-60" />
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1F7A3D]/8">
            {rows.map((v, idx) => (
              <motion.tr
                key={v.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: idx * 0.03 }}
                className="transition-colors hover:bg-[#F7FAF7]"
              >
                <td className="py-3.5 pr-4 pl-2 font-display text-xs font-bold text-[#1F7A3D]">
                  {v.id}
                </td>
                <td className="py-3.5 pr-4 font-semibold text-[#1A1A1A]">
                  {v.name}
                </td>
                <td className="py-3.5 pr-4 text-xs font-medium text-[#5F6F65]">
                  {v.location}
                </td>
                <td className="py-3.5 pr-4">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ring-1 ${
                      statusBadgeStyles[v.status]
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        v.status === "active"
                          ? "bg-[#4CAF50]"
                          : v.status === "maintenance"
                          ? "bg-amber-500"
                          : "bg-red-500"
                      }`}
                    />
                    {v.status}
                  </span>
                </td>
                <td className="py-3.5 pr-4">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-16 overflow-hidden rounded-full bg-[#E8F5E9]">
                      <div
                        className="h-full rounded-full bg-[#1F7A3D]"
                        style={{ width: `${v.smokeReduction}%` }}
                      />
                    </div>
                    <span className="text-xs font-bold text-[#1A1A1A]">
                      {v.smokeReduction}%
                    </span>
                  </div>
                </td>
                <td className="py-3.5 pr-4 font-display font-bold text-[#1A1A1A]">
                  {v.dailyOrders}
                </td>
                <td className="py-3.5 pr-2">
                  {v.maintenanceFlag ? (
                    <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800 ring-1 ring-amber-200">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      {v.maintenanceNote}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#5F6F65]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#4CAF50]" />
                      Clear
                    </span>
                  )}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
