import React, { useState, Suspense, lazy } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaPlay,
  FaDotCircle,
  FaUsers,
  FaLock,
  FaGlobe,
  FaTicketAlt,
  FaTv,
  FaHistory,
} from "react-icons/fa";
import SEO from "../components/SEO";
import StagePlayerModal from "../components/StagePlayerModal";

const StageSightline3D = lazy(() => import("../components/StageSightline3D"));

const Shows = () => {
  const [isStreamOpen, setIsStreamOpen] = useState(false);
  const [stageCamZone, setStageCamZone] = useState("overview");

  const onlineShows = [
    {
      id: 1,
      title: "Virtual Theater: Team H5 Evolution",
      type: "Theater",
      date: "LIVE NOW",
      visitors: "12.4k",
      image: "https://images.unsplash.com/photo-1514525253361-bee8a4874093?w=800&q=80",
      live: true,
    },
    {
      id: 2,
      title: "Tokyo Dome First Tour Broadcast",
      type: "Concert",
      date: "August 15, 2026",
      visitors: "Upcoming",
      image: "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=800&q=80",
      live: false,
    },
    {
      id: 3,
      title: "Jakarta Finale Multi-Cam Stream",
      type: "Finale",
      date: "December 28, 2026",
      visitors: "Upcoming",
      image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&q=80",
      live: false,
    },
  ];

  const archiveShows = [
    { title: "Debut Anniversary Live Stage", date: "Jan 10, 2026", duration: "120 min" },
    { title: "Winter Special Stage Unplugged", date: "Dec 25, 2025", duration: "90 min" },
    { title: "Autumn Acoustic Night", date: "Nov 15, 2025", duration: "105 min" },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0B0B10] font-inter text-zinc-900 dark:text-zinc-100 pb-24">
      <SEO title="Live Shows - H5-R" description="Watch H5-Revolution online concerts and virtual theater shows worldwide." />

      {/* Hero Live Banner */}
      <section className="relative h-[58vh] min-h-[420px] flex items-center justify-center overflow-hidden bg-zinc-950 text-white pt-16">
        <img
          src="https://images.unsplash.com/photo-1514525253361-bee8a4874093?w=1600&q=80"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
          alt="Live Broadcast"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

        <div className="relative z-10 max-w-4xl mx-auto text-center px-4 sm:px-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-rose-600 rounded-md text-[10px] font-mono font-black tracking-widest uppercase mb-5">
            <FaDotCircle className="animate-pulse" size={10} /> LIVE BROADCAST
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight uppercase mb-4 font-outfit">
            VIRTUAL <span className="text-amber-400">THEATER</span>
          </h1>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8 text-zinc-300 font-mono text-xs">
            <span className="flex items-center gap-2"><FaUsers className="text-amber-400" /> 12,483 Fans Streaming</span>
            <span className="flex items-center gap-2"><FaGlobe className="text-emerald-400" /> 4K HDR Multi-Angle</span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => setIsStreamOpen(true)}
              className="shimmer-btn w-full sm:w-auto px-8 py-4 bg-amber-400 hover:bg-amber-300 text-zinc-950 font-black rounded-xl flex items-center justify-center gap-2.5 uppercase tracking-widest text-xs cursor-pointer"
            >
              <FaPlay size={11} /> Enter Virtual Stage
            </button>
            <Link
              to="/lightstick"
              className="w-full sm:w-auto px-7 py-4 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white font-bold rounded-xl uppercase tracking-widest text-xs"
            >
              Sync Lightstick
            </Link>
          </div>
        </div>
      </section>

      {/* Online Shows */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <div className="flex items-center justify-between mb-10">
          <div>
            <div className="badge-idol mb-2">Live Broadcasts</div>
            <h2 className="text-2xl md:text-4xl font-black uppercase tracking-tight font-outfit">
              Upcoming <span className="text-idol">Streams</span>
            </h2>
          </div>
          <FaTv className="text-3xl text-zinc-300 dark:text-zinc-700 hidden sm:block" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {onlineShows.map((show) => (
            <motion.div
              key={show.id}
              whileHover={{ y: -4 }}
              className="bg-white dark:bg-[#14141C] rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 hover:border-amber-500 transition-all shadow-sm group"
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={show.image}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  alt={show.title}
                />
                <span className="absolute top-3 left-3 px-2.5 py-0.5 bg-black/75 rounded text-[9px] font-mono font-black uppercase text-amber-400">
                  {show.type}
                </span>
                {show.live && (
                  <span className="absolute bottom-3 right-3 px-2.5 py-0.5 bg-rose-600 text-white rounded text-[9px] font-mono font-black uppercase animate-pulse">
                    Live Now
                  </span>
                )}
              </div>
              <div className="p-5">
                <p className="text-amber-600 dark:text-amber-400 font-mono font-bold text-[10px] tracking-widest uppercase mb-1.5">
                  {show.date}
                </p>
                <h3 className="text-base font-black mb-5 line-clamp-2 uppercase tracking-tight">
                  {show.title}
                </h3>
                <div className="flex items-center justify-between border-t border-zinc-100 dark:border-zinc-800 pt-3.5">
                  <span className="flex items-center gap-1.5 text-zinc-500 text-xs font-mono">
                    <FaUsers size={11} /> {show.visitors}
                  </span>
                  <Link
                    to={`/tickets/${show.id}`}
                    className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-zinc-900 dark:text-amber-400 hover:underline"
                  >
                    Buy Pass <FaTicketAlt size={11} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3D Virtual Stage Camera Explorer */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="mb-6">
          <div className="badge-idol mb-2">Interactive 3D Arena</div>
          <h2 className="text-2xl md:text-4xl font-black uppercase tracking-tight font-outfit">
            VIRTUAL <span className="text-idol">STAGE ANGLES</span>
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1">
            Eksplorasi tata panggung konser 3D dan sudut kamera siaran dari setiap zona penonton.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="rounded-3xl bg-zinc-950 text-zinc-400 border border-zinc-800 h-[420px] flex items-center justify-center text-xs font-mono">
              Memuat panggung virtual 3D...
            </div>
          }
        >
          <StageSightline3D
            zone={stageCamZone}
            onSelectZone={setStageCamZone}
            venueName="H5 Virtual Cyber Dome"
            className="w-full h-[360px] sm:h-[430px]"
          />
        </Suspense>
      </section>

      {/* Archive */}
      <section className="py-14 bg-[#F3EFE6] dark:bg-[#0E0E14] border-y border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-8">
            <FaHistory className="text-amber-500 text-xl" />
            <h2 className="text-2xl font-black uppercase tracking-tight font-outfit">
              Show <span className="text-idol">Archive (VOD)</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {archiveShows.map((arch, i) => (
              <Link
                to="/fans"
                key={i}
                className="bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 p-5 rounded-2xl flex items-center justify-between hover:border-amber-500 transition-colors group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 bg-amber-100 dark:bg-amber-400/10 text-amber-700 dark:text-amber-400 rounded-xl flex items-center justify-center shrink-0">
                    <FaPlay size={11} />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-xs sm:text-sm line-clamp-1">{arch.title}</h4>
                    <p className="text-[10px] font-mono text-zinc-500">{arch.date} • {arch.duration}</p>
                  </div>
                </div>
                <FaLock size={11} className="text-zinc-400 group-hover:text-amber-500 shrink-0 ml-2" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <StagePlayerModal
        isOpen={isStreamOpen}
        onClose={() => setIsStreamOpen(false)}
        initialTrackId="cyber-heartbeat"
      />
    </div>
  );
};

export default Shows;
