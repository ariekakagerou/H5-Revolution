import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaStar,
  FaClock,
  FaMapMarkerAlt,
  FaChevronLeft,
  FaChevronRight,
  FaArrowRight,
  FaFilter,
  FaCalendarAlt,
} from "react-icons/fa";
import SEO from "../components/SEO";
import { THEATER_SHOWS } from "../data/idolData";

const FILTER_TABS = ["Semua", "Live Streaming", "Onsite", "Concert", "Talkshow", "Special Event"];

const TheaterCalendar = () => {
  const [current, setCurrent] = useState(new Date(2026, 10, 1)); // Nov 2026

  const year = current.getFullYear();
  const month = current.getMonth();
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const startOffset = (firstDay + 6) % 7;

  const eventDatesByMonth = {
    10: { 17: "available", 29: "limited" }, // November
    11: { 12: "available", 14: "soldout" }, // December
  };
  const eventDates = eventDatesByMonth[month] || {};

  const prevMonth = () => setCurrent(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrent(new Date(year, month + 1, 1));

  return (
    <div className="bg-white dark:bg-[#14141C] rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-5 sm:p-6">
      <div className="flex items-center gap-2 mb-3">
        <FaCalendarAlt className="text-amber-500" size={14} />
        <div>
          <h3 className="text-xs font-black uppercase tracking-wider">THEATER CALENDAR</h3>
          <p className="text-[10px] text-zinc-500">Jadwal pertunjukan bulan terpilih.</p>
        </div>
      </div>

      <div className="flex items-center justify-between mb-3">
        <button
          onClick={prevMonth}
          className="w-7 h-7 rounded-full border border-zinc-200 dark:border-zinc-700 flex items-center justify-center text-zinc-500 hover:border-amber-500 cursor-pointer"
        >
          <FaChevronLeft size={10} />
        </button>
        <span className="text-xs font-black tracking-widest uppercase font-mono">
          {monthNames[month]} {year}
        </span>
        <button
          onClick={nextMonth}
          className="w-7 h-7 rounded-full border border-zinc-200 dark:border-zinc-700 flex items-center justify-center text-zinc-500 hover:border-amber-500 cursor-pointer"
        >
          <FaChevronRight size={10} />
        </button>
      </div>

      <div className="grid grid-cols-7 mb-1">
        {["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].map((d) => (
          <div key={d} className={`text-center text-[9px] font-mono font-bold py-1 ${d === "SUN" ? "text-rose-500" : "text-zinc-400"}`}>
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: startOffset }).map((_, i) => <div key={`e-${i}`} />)}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const d = i + 1;
          const ev = eventDates[d];
          return (
            <div
              key={d}
              className={`aspect-square flex flex-col items-center justify-center rounded-lg text-[10px] font-bold relative ${
                ev === "available"
                  ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 font-black"
                  : ev === "limited"
                  ? "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 font-black"
                  : ev === "soldout"
                  ? "bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300 font-black"
                  : "text-zinc-600 dark:text-zinc-400"
              }`}
            >
              {d}
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-around mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800 text-[9px] font-mono font-bold">
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500" /> Available</span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-500" /> Limited</span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-rose-500" /> Sold Out</span>
      </div>
    </div>
  );
};

const StatusBadge = ({ status }) => {
  if (status === "available") {
    return (
      <span className="flex items-center gap-1.5 text-[10px] font-mono font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> AVAILABLE
      </span>
    );
  }
  if (status === "limited") {
    return (
      <span className="flex items-center gap-1.5 text-[10px] font-mono font-black uppercase tracking-widest text-amber-600 dark:text-amber-400">
        <span className="w-2 h-2 rounded-full bg-amber-500" /> LIMITED
      </span>
    );
  }
  return (
    <span className="flex items-center gap-1.5 text-[10px] font-mono font-black uppercase tracking-widest text-rose-600 dark:text-rose-400">
      <span className="w-2 h-2 rounded-full bg-rose-500" /> SOLD OUT
    </span>
  );
};

const Theater = () => {
  const [activeFilter, setActiveFilter] = useState("Semua");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filtered = THEATER_SHOWS.filter((show) => {
    if (activeFilter === "Semua") return true;
    if (activeFilter === "Live Streaming") return show.mode === "online";
    if (activeFilter === "Onsite") return show.mode === "onsite";
    if (activeFilter === "Concert") return show.type === "concert";
    if (activeFilter === "Talkshow") return show.type === "talkshow";
    if (activeFilter === "Special Event") return show.type === "special";
    return true;
  });

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0B0B10] text-zinc-900 dark:text-zinc-100 font-inter pb-24">
      <SEO title="The Theater | H5-Revolution" description="Jadwal pertunjukan teater permanen dan live streaming H5-Revolution." />

      {/* Hero Banner */}
      <section className="relative h-64 sm:h-72 md:h-80 overflow-hidden bg-zinc-950">
        <img
          src="https://images.unsplash.com/photo-1514525253361-bee8a4874093?w=1600&q=80"
          alt="Theater Stage"
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto h-full flex flex-col justify-center px-6 sm:px-10 pt-14">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400 text-zinc-950 text-[10px] font-mono font-black uppercase tracking-widest w-fit mb-3">
            <FaStar size={8} /> OFFICIAL LIVE STAGE
          </span>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight uppercase font-outfit text-white mb-2">
            THE <span className="text-amber-400">THEATER</span>
          </h1>
          <p className="text-zinc-300 text-xs sm:text-sm font-mono uppercase tracking-[0.25em]">
            FX Sudirman Jakarta &amp; Global 4K Broadcast
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight flex items-center gap-2 font-outfit">
                <span className="w-1.5 h-7 bg-amber-500 rounded-full" />
                UPCOMING THEATER
              </h2>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-1 ml-3.5">
                Jadwal pertunjukan teater langsung dan siaran virtual terbaru.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              {filtered.map((show, idx) => (
                <motion.div
                  key={show.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.04 }}
                  className="bg-white dark:bg-[#14141C] rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm hover:border-amber-500 transition-colors overflow-hidden group"
                >
                  <div className="flex flex-col sm:flex-row">
                    <div className="relative sm:w-56 h-44 sm:h-auto shrink-0 overflow-hidden">
                      <img
                        src={show.image}
                        alt={show.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 px-2.5 py-1 bg-zinc-950/90 rounded-md text-amber-400 text-[9px] font-mono font-black uppercase tracking-wider">
                        {show.tag}
                      </div>
                    </div>

                    <div className="flex-1 p-5 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <StatusBadge status={show.status} />
                          <div className="flex flex-col items-center justify-center bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-1.5 text-center min-w-[52px]">
                            <span className="text-[9px] font-mono font-black text-amber-600 dark:text-amber-400 uppercase">{show.day}</span>
                            <span className="text-xl font-black font-outfit leading-tight">{show.date}</span>
                            <span className="text-[9px] font-mono font-bold text-zinc-500 uppercase">{show.month}</span>
                          </div>
                        </div>

                        <h3 className="text-base font-black uppercase tracking-tight mb-2 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                          {show.title}
                        </h3>

                        <div className="flex flex-col gap-1 mb-2 text-xs text-zinc-500 dark:text-zinc-400">
                          <span className="flex items-center gap-2"><FaClock className="text-amber-500" size={10} /> {show.time}</span>
                          <span className="flex items-center gap-2"><FaMapMarkerAlt className="text-rose-500" size={10} /> {show.venue}</span>
                        </div>

                        <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2">
                          {show.desc}
                        </p>
                      </div>

                      <div className="mt-4">
                        {show.status === "soldout" ? (
                          <button
                            disabled
                            className="px-6 py-2.5 rounded-xl bg-zinc-200 dark:bg-zinc-800 text-zinc-400 text-[11px] font-black uppercase tracking-widest cursor-not-allowed"
                          >
                            SOLD OUT
                          </button>
                        ) : (
                          <Link
                            to="/tickets"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 text-[11px] font-black uppercase tracking-widest hover:opacity-90 transition-opacity"
                          >
                            RESERVE SEAT <FaArrowRight size={9} />
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* RIGHT SIDEBAR */}
          <div className="lg:col-span-4 flex flex-col gap-5 lg:sticky lg:top-24">
            <TheaterCalendar />

            <div className="bg-white dark:bg-[#14141C] rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 sm:p-6">
              <div className="flex items-center gap-2 mb-4">
                <FaFilter className="text-amber-500" size={12} />
                <h3 className="text-xs font-black uppercase tracking-wider">QUICK FILTER</h3>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {FILTER_TABS.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveFilter(tab)}
                    className={`py-2.5 px-2 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      activeFilter === tab
                        ? "bg-zinc-950 text-amber-400 dark:bg-amber-400 dark:text-zinc-950"
                        : "bg-[#FAF8F3] dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden bg-zinc-950 text-white p-6">
              <div className="flex items-center gap-1.5 text-amber-400 text-xs font-mono font-bold mb-1">
                <FaStar size={11} /> DON&apos;T MISS OUT
              </div>
              <h4 className="text-lg font-black mb-1">Join Official Fan Club</h4>
              <p className="text-zinc-300 text-xs mb-4">
                Dapatkan undian kursi barisan depan teater dan akses siaran ulang VOD.
              </p>
              <Link
                to="/fans"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-400 text-zinc-950 text-[11px] font-black uppercase tracking-wider"
              >
                JOIN FAN CLUB <FaArrowRight size={9} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Theater;
