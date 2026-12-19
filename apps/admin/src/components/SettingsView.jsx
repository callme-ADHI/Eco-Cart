import { useState } from "react";
import { Bell, Shield, Sliders, Check } from "lucide-react";

export default function SettingsView() {
  const [aqiThreshold, setAqiThreshold] = useState(150);
  const [filterDays, setFilterDays] = useState(4);
  const [alertsEnabled, setAlertsEnabled] = useState(true);
  const [savedToast, setSavedToast] = useState(false);

  const handleSave = () => {
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2000);
  };

  return (
    <div className="rounded-3xl border border-[#1F7A3D]/12 bg-white p-6 shadow-xs">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="font-display text-lg font-bold text-[#1A1A1A]">
            Fleet Compliance &amp; Alert Thresholds
          </h2>
          <p className="text-xs text-[#5F6F65]">
            Configure municipal air-quality rules and vendor maintenance triggers
          </p>
        </div>
        {savedToast && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F5E9] px-3 py-1 text-xs font-semibold text-[#1F7A3D]">
            <Check className="h-3.5 w-3.5" />
            Preferences saved locally
          </span>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="rounded-2xl border border-[#1F7A3D]/12 bg-[#F7FAF7] p-4">
          <div className="flex items-center gap-2 text-sm font-bold text-[#1A1A1A]">
            <Sliders className="h-4 w-4 text-[#1F7A3D]" />
            <span>Max Cooking-Zone AQI Alert</span>
          </div>
          <p className="mt-1 text-xs text-[#5F6F65]">
            Flag cart if operator breathing-zone reading exceeds threshold
          </p>
          <div className="mt-3 flex items-center gap-3">
            <input
              type="range"
              min="80"
              max="250"
              value={aqiThreshold}
              onChange={(e) => setAqiThreshold(Number(e.target.value))}
              className="w-full accent-[#1F7A3D]"
            />
            <span className="shrink-0 rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-[#1F7A3D] ring-1 ring-[#1F7A3D]/15">
              {aqiThreshold} AQI
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-[#1F7A3D]/12 bg-[#F7FAF7] p-4">
          <div className="flex items-center gap-2 text-sm font-bold text-[#1A1A1A]">
            <Shield className="h-4 w-4 text-[#1F7A3D]" />
            <span>Grease Filter Rinse Interval</span>
          </div>
          <p className="mt-1 text-xs text-[#5F6F65]">
            Send reminder on Vendor Console after specified days
          </p>
          <div className="mt-3 flex items-center gap-3">
            <input
              type="range"
              min="2"
              max="7"
              value={filterDays}
              onChange={(e) => setFilterDays(Number(e.target.value))}
              className="w-full accent-[#1F7A3D]"
            />
            <span className="shrink-0 rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-[#1F7A3D] ring-1 ring-[#1F7A3D]/15">
              Every {filterDays} days
            </span>
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#1F7A3D]/12 bg-[#F7FAF7] p-4">
        <div className="flex items-center gap-3">
          <Bell className="h-5 w-5 text-[#1F7A3D]" />
          <div>
            <p className="text-sm font-bold text-[#1A1A1A]">
              Real-Time Municipal Compliance Alerts
            </p>
            <p className="text-xs text-[#5F6F65]">
              Highlight overdue grease-filter or thermal-barrier flags in fleet table
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setAlertsEnabled((v) => !v)}
          className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
            alertsEnabled
              ? "bg-[#1F7A3D] text-white"
              : "bg-white text-[#5F6F65] ring-1 ring-[#1F7A3D]/20"
          }`}
        >
          {alertsEnabled ? "Enabled" : "Disabled"}
        </button>
      </div>

      <div className="mt-6 flex justify-end">
        <button
          type="button"
          onClick={handleSave}
          className="cursor-pointer rounded-xl bg-[#1F7A3D] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#196331]"
        >
          Save Configuration
        </button>
      </div>
    </div>
  );
}
