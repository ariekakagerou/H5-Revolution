import React, { useState, Suspense, lazy } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaBluetooth,
  FaBolt,
  FaBatteryFull,
  FaPowerOff,
  FaSun,
  FaStar,
  FaBroadcastTower,
  FaLightbulb,
} from "react-icons/fa";
import SEO from "../components/SEO";
import { MEMBERS } from "../data/idolData";

const Lightstick3D = lazy(() => import("../components/Lightstick3D"));

const MEMBER_THEMES = [
  ...MEMBERS.map((m) => ({
    id: m.slug,
    name: m.name,
    color: m.colorHex,
    role: m.position,
    label: m.memberColor,
  })),
  {
    id: "all",
    name: "H5 Group Finale",
    color: "#FACC15",
    role: "All 5 Members",
    label: "Stage Gold",
  },
];

const LIGHT_MODES = [
  { id: "steady", label: "Steady On", Icon: FaLightbulb, desc: "Cahaya konstan tanpa kedip" },
  { id: "pulse", label: "Breathing", Icon: FaStar, desc: "Denyut halus berirama" },
  { id: "strobe", label: "Concert Strobe", Icon: FaBolt, desc: "Kedipan cepat mengikuti beat" },
  { id: "stage_sync", label: "Stage Sync", Icon: FaBroadcastTower, desc: "Sinkronisasi sinyal panggung" },
];

const LightstickController = () => {
  const [selectedTheme, setSelectedTheme] = useState(MEMBER_THEMES[0]);
  const [activeMode, setActiveMode] = useState("pulse");
  const [brightness, setBrightness] = useState(95);
  const [isConnected, setIsConnected] = useState(true);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isPowerOn, setIsPowerOn] = useState(true);

  const handleToggleBluetooth = () => {
    if (isConnected) {
      setIsConnected(false);
    } else {
      setIsConnecting(true);
      setTimeout(() => {
        setIsConnecting(false);
        setIsConnected(true);
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0B0B10] text-zinc-900 dark:text-zinc-100 pt-24 pb-20 font-inter select-none">
      <SEO
        title="Virtual Lightstick V2 3D Controller"
        description="Kontrol dan sinkronisasi warna 3D lightstick konser resmi H5-Revolution."
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-3">
            <Link
              to="/shows"
              className="w-9 h-9 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500 flex items-center justify-center"
            >
              <FaArrowLeft size={13} />
            </Link>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 font-bold flex items-center gap-1.5">
                <FaBolt size={10} /> 3D BLUETOOTH CONCERT SYNC
              </span>
              <h1 className="text-2xl sm:text-3xl font-black font-outfit uppercase tracking-tight">
                Lightstick <span className="text-idol">3D Controller</span>
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-auto">
            <button
              onClick={handleToggleBluetooth}
              disabled={isConnecting}
              className={`px-3.5 py-2 rounded-xl border text-xs font-mono font-bold flex items-center gap-2 transition-colors cursor-pointer ${
                isConnected
                  ? "bg-emerald-50 dark:bg-emerald-500/10 border-emerald-300 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-300"
                  : "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-500"
              }`}
            >
              <FaBluetooth size={12} className={isConnecting ? "animate-spin" : ""} />
              <span>{isConnecting ? "Connecting..." : isConnected ? "STAGE CONNECTED" : "CONNECT STAGE"}</span>
            </button>

            <div className="flex items-center gap-1.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-3 py-2 rounded-xl text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold">
              <FaBatteryFull size={13} />
              <span>98%</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Interactive 3D Lightstick Pod */}
          <div className="lg:col-span-5 flex flex-col items-center justify-between p-5 sm:p-6 rounded-3xl bg-zinc-950 text-white border border-zinc-800 shadow-xl overflow-hidden">
            <div className="w-full flex items-center justify-between mb-1">
              <span className="px-2.5 py-1 rounded-md bg-amber-400/15 border border-amber-400/30 text-amber-400 font-mono text-[10px] font-bold uppercase tracking-wider">
                3D MODEL V2
              </span>
              <button
                type="button"
                onClick={() => setIsPowerOn(!isPowerOn)}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase flex items-center gap-1.5 border transition-colors cursor-pointer ${
                  isPowerOn
                    ? "bg-amber-400 text-zinc-950 border-amber-400"
                    : "bg-zinc-900 text-zinc-400 border-zinc-700"
                }`}
              >
                <FaPowerOff size={10} />
                <span>{isPowerOn ? "POWER ON" : "POWER OFF"}</span>
              </button>
            </div>

            <Suspense
              fallback={
                <div className="w-full h-[380px] flex items-center justify-center text-xs font-mono text-zinc-400">
                  Memuat model 3D Lightstick...
                </div>
              }
            >
              <Lightstick3D
                colorHex={selectedTheme.color}
                isPowerOn={isPowerOn}
                mode={activeMode}
                brightness={brightness}
                onTogglePower={() => setIsPowerOn((prev) => !prev)}
                className="w-full h-[360px] sm:h-[400px]"
              />
            </Suspense>

            <div className="mt-3 text-center">
              <span className="font-bold text-sm block">
                {isPowerOn ? selectedTheme.name : "Lightstick Nonaktif"}
              </span>
              <span className="text-xs font-mono text-amber-400">
                {isPowerOn
                  ? `${selectedTheme.label} • ${activeMode.toUpperCase()}`
                  : "Tekan tombol daya untuk menyalakan"}
              </span>
            </div>
          </div>

          {/* Controls */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 rounded-3xl bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 shadow-sm">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-100 dark:border-zinc-800">
                <div>
                  <h2 className="text-sm font-black font-outfit uppercase tracking-wider">
                    Pilih Warna Member (Oshi Color)
                  </h2>
                  <p className="text-xs text-zinc-500">Sesuaikan warna lampu 3D dengan 5 member resmi</p>
                </div>
                <span className="badge-idol">PRESETS</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {MEMBER_THEMES.map((theme) => {
                  const isSelected = selectedTheme.id === theme.id;
                  return (
                    <button
                      key={theme.id}
                      onClick={() => {
                        setSelectedTheme(theme);
                        if (!isPowerOn) setIsPowerOn(true);
                      }}
                      className={`p-3 rounded-2xl border text-left transition-colors cursor-pointer flex items-center gap-3 ${
                        isSelected
                          ? "bg-amber-50/70 dark:bg-amber-400/10 border-amber-500"
                          : "bg-[#FAF8F3] dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 hover:border-amber-400"
                      }`}
                    >
                      <span
                        className="w-6 h-6 rounded-full shrink-0 border border-black/10"
                        style={{ backgroundColor: theme.color }}
                      />
                      <div className="min-w-0">
                        <span className="font-bold text-xs truncate block">{theme.name}</span>
                        <span className="text-[10px] text-zinc-500 truncate block">{theme.label}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 shadow-sm">
              <h2 className="text-sm font-black font-outfit uppercase tracking-wider mb-1">
                Mode Efek Cahaya
              </h2>
              <p className="text-xs text-zinc-500 mb-4">Atur ritme kedipan lightstick</p>

              <div className="grid grid-cols-2 gap-3">
                {LIGHT_MODES.map((mode) => {
                  const isSelected = activeMode === mode.id;
                  const ModeIcon = mode.Icon;
                  return (
                    <button
                      key={mode.id}
                      onClick={() => setActiveMode(mode.id)}
                      className={`p-3.5 rounded-2xl border text-left transition-colors cursor-pointer flex items-start gap-3 ${
                        isSelected
                          ? "bg-amber-50/70 dark:bg-amber-400/10 border-amber-500"
                          : "bg-[#FAF8F3] dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 hover:border-amber-400"
                      }`}
                    >
                      <div className="w-8 h-8 rounded-lg bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center text-amber-500 shrink-0">
                        <ModeIcon size={13} />
                      </div>
                      <div>
                        <span className="font-bold text-xs block">{mode.label}</span>
                        <span className="text-[10px] text-zinc-500 line-clamp-1">{mode.desc}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center gap-4">
                <FaSun size={13} className="text-amber-500 shrink-0" />
                <input
                  type="range"
                  min="25"
                  max="120"
                  value={brightness}
                  onChange={(e) => setBrightness(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
                <span className="text-xs font-mono font-bold text-amber-600 dark:text-amber-400 w-12 text-right">
                  {Math.round((brightness / 120) * 100)}%
                </span>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-zinc-950 text-white flex items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold block">Persiapan Konser?</span>
                <span className="text-[11px] text-zinc-400">
                  Pelajari teriakan lirik resmi lagu-lagu H5-Revolution
                </span>
              </div>
              <Link
                to="/fanchant"
                className="px-4 py-2.5 rounded-xl bg-amber-400 text-zinc-950 font-black text-xs uppercase tracking-wider shrink-0"
              >
                Fan Chant Guide
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LightstickController;
