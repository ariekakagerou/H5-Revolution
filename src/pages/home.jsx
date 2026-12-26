import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import MemberCard from "../components/MemberCard";
import {
  FaChevronRight,
  FaPlay,
  FaCalendarAlt,
  FaMusic,
  FaArrowRight,
  FaStar,
  FaChevronLeft,
  FaCartPlus,
  FaTicketAlt,
  FaSpotify,
  FaYoutube,
  FaApple,
  FaCheck,
} from "react-icons/fa";
import { useTranslation } from "react-i18next";
import SEO from "../components/SEO";
import { useCart } from "../contexts/CartContext";
import {
  MEMBERS,
  PRODUCTS,
  LATEST_NEWS,
  LIVE_MOMENTS,
  CALENDAR_EVENTS,
} from "../data/idolData";
import { MerchArtwork } from "../components/MerchArtwork";
import StagePlayerModal from "../components/StagePlayerModal";

/* ─── Event Countdown Timer ────────────────────────── */
const EventCountdown = () => {
  const { t } = useTranslation();
  const [timeLeft, setTimeLeft] = useState({
    days: 24,
    hours: 8,
    minutes: 45,
    seconds: 12,
  });

  useEffect(() => {
    const targetDate = new Date("2026-12-28T19:00:00+07:00").getTime();
    const updateCountdown = () => {
      const now = Date.now();
      const diff = Math.max(0, targetDate - now);
      if (diff === 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      });
    };
    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  const timeBlocks = [
    { label: "DAYS", value: timeLeft.days },
    { label: "HOURS", value: timeLeft.hours },
    { label: "MINS", value: timeLeft.minutes },
    { label: "SECS", value: timeLeft.seconds },
  ];

  return (
    <section className="py-10 md:py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white dark:bg-[#14141C] rounded-3xl p-6 sm:p-10 border border-zinc-200 dark:border-zinc-800 shadow-card-editorial">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 rounded-full text-[10px] font-black uppercase tracking-widest text-rose-600 dark:text-rose-400 mb-3">
                <span className="w-2 h-2 rounded-full bg-rose-600 animate-pulse" />
                Live Tour Countdown
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight mb-2 text-zinc-900 dark:text-white font-outfit">
                {t("home.countdownTitle")}
              </h2>

              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {t("home.countdownSub")}
              </p>
            </div>

            <div className="grid grid-cols-4 gap-2.5 sm:gap-3.5 shrink-0">
              {timeBlocks.map((block, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-center justify-center bg-zinc-950 dark:bg-zinc-900 border border-zinc-800 rounded-2xl p-3 sm:p-4 min-w-[68px] sm:min-w-[90px]"
                >
                  <span className="text-2xl sm:text-4xl font-black font-outfit leading-none text-white">
                    {String(block.value).padStart(2, "0")}
                  </span>
                  <span className="text-[9px] sm:text-[10px] font-mono font-bold tracking-widest mt-1.5 uppercase text-amber-400">
                    {block.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full sm:w-auto shrink-0">
              <Link
                to="/tickets/3"
                className="shimmer-btn px-6 py-3.5 bg-zinc-950 hover:bg-zinc-800 dark:bg-amber-400 dark:hover:bg-amber-300 text-white dark:text-zinc-950 font-black tracking-widest text-xs uppercase rounded-xl transition-colors flex items-center justify-center gap-2 text-center"
              >
                <FaTicketAlt size={12} /> {t("common.getTickets")}
              </Link>
              <Link
                to="/shows"
                className="px-6 py-3 bg-[#FAF8F3] hover:bg-zinc-100 dark:bg-zinc-900 dark:hover:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 font-bold tracking-widest text-xs uppercase rounded-xl transition-colors flex items-center justify-center gap-2 text-center"
              >
                {t("common.tourSchedule")} <FaArrowRight size={10} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ─── Latest Release & Stage Audio Section ─────────── */
const LatestReleaseSection = ({ onOpenMV }) => {
  const { t } = useTranslation();

  return (
    <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-[#F3EFE6] dark:bg-[#0E0E14] border-y border-zinc-200 dark:border-zinc-800/80">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="badge-idol mb-3">
              <FaMusic size={9} /> New Release
            </div>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight font-outfit text-zinc-900 dark:text-white">
              {t("home.latestRelease")}
            </h2>
          </div>

          <p className="font-mono font-bold tracking-widest uppercase text-xs text-zinc-500 dark:text-zinc-400">
            Official 1st Full Album Title Track
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* MV Card */}
          <div className="lg:col-span-7">
            <div
              onClick={onOpenMV}
              className="group relative rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 aspect-video cursor-pointer shadow-lg bg-zinc-950"
            >
              <img
                src="https://images.unsplash.com/photo-1514525253361-bee8a4874093?w=1200&q=80"
                alt="Revolutionary Horizon MV Thumbnail"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-amber-400 text-zinc-950 flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                  <FaPlay className="text-lg sm:text-xl ml-1" />
                </div>
              </div>

              <div className="absolute top-4 left-4 flex gap-2">
                <span className="px-2.5 py-1 bg-rose-600 text-white text-[9px] font-black uppercase tracking-widest rounded-md">
                  Official MV
                </span>
                <span className="px-2.5 py-1 bg-black/70 backdrop-blur-md border border-white/20 text-white text-[9px] font-mono font-bold tracking-wider rounded-md">
                  4K ULTRA HD
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                <div>
                  <p className="font-mono text-[10px] tracking-widest uppercase mb-1 font-bold text-amber-400">
                    Track 01 • Title Track
                  </p>
                  <h3 className="text-lg sm:text-2xl font-black uppercase tracking-tight">
                    REVOLUTIONARY HORIZON
                  </h3>
                </div>
                <span className="font-mono text-xs hidden sm:block text-zinc-300">03:45</span>
              </div>
            </div>
          </div>

          {/* Album Tracklist Card */}
          <div className="lg:col-span-5 flex flex-col justify-center bg-white dark:bg-[#14141C] rounded-2xl p-6 sm:p-8 border border-zinc-200 dark:border-zinc-800 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-widest uppercase mb-2 text-amber-600 dark:text-amber-400">
              <FaStar size={10} /> 1st Full Album &quot;SHINING STARS&quot;
            </div>

            <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight mb-3 font-outfit text-zinc-900 dark:text-white">
              REVOLUTIONARY HORIZON
            </h3>

            <p className="text-xs sm:text-sm leading-relaxed mb-6 text-zinc-600 dark:text-zinc-400">
              Lagu utama yang merepresentasikan energi panggung, harmoni vokal lima member, dan semangat baru H5-Revolution di panggung internasional.
            </p>

            <div className="space-y-2.5 mb-6 border-y border-zinc-200 dark:border-zinc-800 py-4">
              <div className="flex items-center justify-between text-xs py-1 font-bold text-rose-600 dark:text-amber-400 border-b border-zinc-100 dark:border-zinc-800/80">
                <span>01. REVOLUTIONARY HORIZON [TITLE]</span>
                <span className="font-mono text-zinc-500">03:45</span>
              </div>
              <div className="flex items-center justify-between text-xs py-1 font-medium text-zinc-700 dark:text-zinc-300">
                <span>02. Horizon Beat (東京ステージ)</span>
                <span className="font-mono text-zinc-400">03:20</span>
              </div>
              <div className="flex items-center justify-between text-xs py-1 font-medium text-zinc-700 dark:text-zinc-300">
                <span>03. Starlight Promise (Acoustic Ver.)</span>
                <span className="font-mono text-zinc-400">04:12</span>
              </div>
            </div>

            <p className="text-[10px] font-mono font-bold tracking-widest uppercase mb-3 text-zinc-500 dark:text-zinc-400">
              Stream &amp; Listen Now
            </p>
            <div className="grid grid-cols-3 gap-2.5">
              <a
                href="https://open.spotify.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 hover:bg-emerald-100 dark:hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold uppercase transition-colors"
              >
                <FaSpotify size={14} /> Spotify
              </a>
              <a
                href="https://music.apple.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 text-[11px] font-bold uppercase transition-colors"
              >
                <FaApple size={14} /> Apple
              </a>
              <button
                onClick={onOpenMV}
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 hover:bg-rose-100 dark:hover:bg-rose-500/20 text-rose-700 dark:text-rose-300 text-[11px] font-bold uppercase transition-colors cursor-pointer"
              >
                <FaYoutube size={14} /> Watch MV
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ─── Featured Merchandise Section ─────────────────── */
const FeaturedMerchSection = () => {
  const { t } = useTranslation();
  const { addToCart } = useCart();
  const [addedId, setAddedId] = useState(null);

  const featuredItems = PRODUCTS.slice(0, 4);

  const handleQuickAdd = (product, e) => {
    e.preventDefault();
    addToCart(product);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-[#F3EFE6] dark:bg-[#0E0E14] border-y border-zinc-200 dark:border-zinc-800/80">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="badge-idol mb-3">
              <FaStar size={8} /> Official Goods
            </div>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight font-outfit text-zinc-900 dark:text-white">
              {t("home.popularMerch")}
            </h2>
          </div>

          <Link
            to="/shop"
            className="text-xs font-mono font-bold tracking-[0.2em] uppercase flex items-center gap-2 text-zinc-900 dark:text-amber-400 hover:text-amber-600 transition-colors group"
          >
            {t("common.viewAllProducts")}{" "}
            <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredItems.map((product) => (
            <div
              key={product.id}
              className="group bg-white dark:bg-[#14141C] rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 hover:border-amber-500/70 transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-md"
            >
              <Link
                to={`/shop/${product.id}`}
                className="relative aspect-square overflow-hidden bg-zinc-100 dark:bg-zinc-900 block"
              >
                <MerchArtwork
                  type={product.artType}
                  colorHex={product.memberColor}
                  memberPhoto={product.memberPhoto}
                  className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                />
                {product.tag && (
                  <span className="absolute top-3 left-3 bg-zinc-950 dark:bg-amber-400 text-amber-400 dark:text-zinc-950 text-[9px] font-mono font-black px-2.5 py-1 rounded-md uppercase tracking-wider">
                    {product.tag}
                  </span>
                )}
              </Link>

              <div className="p-5 flex flex-col flex-1 justify-between">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest block mb-1 text-amber-600 dark:text-amber-400">
                    {product.category}
                  </span>
                  <Link to={`/shop/${product.id}`}>
                    <h3 className="text-sm font-black uppercase tracking-tight line-clamp-1 mb-1 text-zinc-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="text-xs line-clamp-2 mb-4 text-zinc-500 dark:text-zinc-400">
                    {product.desc}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-zinc-100 dark:border-zinc-800">
                  <span className="text-xl font-black font-mono text-zinc-900 dark:text-white">
                    {product.price}
                  </span>
                  <button
                    onClick={(e) => handleQuickAdd(product, e)}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-zinc-950 hover:bg-zinc-800 dark:bg-amber-400 dark:hover:bg-amber-300 text-white dark:text-zinc-950 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    {addedId === product.id ? (
                      <>
                        <FaCheck size={10} /> Added
                      </>
                    ) : (
                      <>
                        <FaCartPlus size={11} /> Add
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ─── Calendar Section ──────────────────────────────── */
const CalendarSection = () => {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 11)); // Dec 2026
  const [selectedDay, setSelectedDay] = useState("2026-12-28");

  const daysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

  const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));

  const monthNames = [
    "JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE",
    "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER",
  ];

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const numDays = daysInMonth(year, month);
  const startDay = firstDayOfMonth(year, month);

  const activeEvent = CALENDAR_EVENTS[selectedDay];

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <button
              onClick={prevMonth}
              aria-label="Bulan Sebelumnya"
              className="w-9 h-9 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 flex items-center justify-center text-zinc-700 dark:text-zinc-300 hover:border-amber-500 transition-colors cursor-pointer"
            >
              <FaChevronLeft size={11} />
            </button>
            <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-zinc-900 dark:text-white font-outfit">
              {monthNames[month]} <span className="text-idol">{year}</span>
            </h2>
            <button
              onClick={nextMonth}
              aria-label="Bulan Berikutnya"
              className="w-9 h-9 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 flex items-center justify-center text-zinc-700 dark:text-zinc-300 hover:border-amber-500 transition-colors cursor-pointer"
            >
              <FaChevronRight size={11} />
            </button>
          </div>
          <p className="font-mono font-bold uppercase tracking-[0.25em] text-[10px] text-zinc-500 dark:text-zinc-400">
            H5-REVOLUTION THEATER &amp; TOUR SCHEDULE
          </p>
        </div>

        <div className="flex items-center gap-5 text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-600 dark:text-zinc-400">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-600" /> Theater
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Special
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-500" /> Concert
          </span>
        </div>
      </div>

      <div className="bg-white dark:bg-[#14141C] rounded-3xl p-4 sm:p-8 border border-zinc-200 dark:border-zinc-800 shadow-sm">
        <div className="grid grid-cols-7 mb-4 border-b border-zinc-100 dark:border-zinc-800 pb-4">
          {["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"].map((day) => (
            <div
              key={day}
              className="text-center text-[10px] sm:text-xs font-mono font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest"
            >
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1.5 sm:gap-2.5">
          {Array.from({ length: startDay }).map((_, i) => (
            <div key={`empty-${i}`} className="aspect-square" />
          ))}

          {Array.from({ length: numDays }).map((_, i) => {
            const dateVal = i + 1;
            const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(dateVal).padStart(2, "0")}`;
            const event = CALENDAR_EVENTS[dateStr];
            const isSelected = selectedDay === dateStr;

            return (
              <button
                type="button"
                key={i}
                onClick={() => setSelectedDay(dateStr)}
                className={`relative aspect-square rounded-xl border transition-all flex flex-col items-center justify-center cursor-pointer ${
                  isSelected
                    ? "border-amber-500 bg-amber-50 dark:bg-amber-500/15 ring-2 ring-amber-400/40"
                    : event
                    ? "border-zinc-300 dark:border-zinc-700 bg-[#FAF8F3] dark:bg-zinc-900 hover:border-amber-500"
                    : "border-zinc-100 dark:border-zinc-800/70 bg-zinc-50/60 dark:bg-zinc-900/40 hover:border-zinc-300 dark:hover:border-zinc-700"
                }`}
              >
                <span
                  className={`text-sm sm:text-xl font-black font-outfit ${
                    event
                      ? "text-zinc-900 dark:text-white"
                      : "text-zinc-400 dark:text-zinc-500"
                  }`}
                >
                  {dateVal}
                </span>
                {event && (
                  <span className={`mt-1 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${event.color}`} />
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Date Detail Bar */}
        <div className="mt-6 pt-5 border-t border-zinc-100 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 block">
              {selectedDay}
            </span>
            <p className="text-sm font-bold text-zinc-900 dark:text-white">
              {activeEvent
                ? `${activeEvent.type}: ${activeEvent.title}`
                : "Tidak ada jadwal pertunjukan publik pada tanggal ini."}
            </p>
          </div>
          <Link
            to={activeEvent?.link || (activeEvent?.type === "Concert" ? "/tickets" : "/theater")}
            className="px-4 py-2 rounded-xl bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 text-xs font-bold uppercase tracking-wider w-fit"
          >
            Lihat Jadwal Lengkap →
          </Link>
        </div>
      </div>
    </section>
  );
};

/* ─── Home Page ─────────────────────────────────────── */
const Home = () => {
  const { t } = useTranslation();
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0B0B10] w-full overflow-x-hidden text-zinc-900 dark:text-zinc-100">
      <SEO
        title="Home"
        description="Welcome to the official website of H5-Revolution. Tour dates, theater schedules, member profiles, and official goods."
      />

      {/* ─── Editorial Idol Hero Banner ────────────────────── */}
      <section className="relative pt-24 pb-12 md:pt-28 md:pb-20 px-4 sm:px-6 lg:px-8 border-b border-zinc-200 dark:border-zinc-800 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Editorial Typography */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 dark:bg-amber-400/10 border border-amber-300/70 dark:border-amber-400/30 text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-amber-900 dark:text-amber-300">
              <span className="w-2 h-2 rounded-full bg-rose-600 animate-pulse" />
              {t("home.badge")}
            </div>

            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-black uppercase tracking-tight leading-[0.95] font-outfit text-zinc-950 dark:text-white">
              H5-REVO<span className="text-idol">LUTION</span>
            </h1>

            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-xl mx-auto lg:mx-0">
              {t("home.heroDesc")}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <button
                onClick={() => setIsVideoModalOpen(true)}
                className="shimmer-btn w-full sm:w-auto px-7 py-4 bg-zinc-950 hover:bg-zinc-800 dark:bg-amber-400 dark:hover:bg-amber-300 text-white dark:text-zinc-950 font-black tracking-[0.16em] text-xs rounded-xl transition-colors uppercase flex items-center justify-center gap-2.5 cursor-pointer shadow-sm"
              >
                <FaPlay size={10} /> {t("common.watchMv")}
              </button>
              <Link
                to="/members"
                className="w-full sm:w-auto px-7 py-4 bg-white dark:bg-[#14141C] text-zinc-900 dark:text-white border border-zinc-300 dark:border-zinc-700 font-black tracking-[0.16em] text-xs rounded-xl hover:border-amber-500 transition-colors flex items-center justify-center gap-2 uppercase"
              >
                {t("common.meetMembers")} <FaArrowRight size={10} />
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-zinc-200 dark:border-zinc-800 max-w-md mx-auto lg:mx-0">
              <div>
                <div className="text-2xl font-black font-outfit text-zinc-900 dark:text-white">05</div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">{t("home.statsMembers")}</div>
              </div>
              <div>
                <div className="text-2xl font-black font-outfit text-amber-600 dark:text-amber-400">100+</div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">{t("home.statsStages")}</div>
              </div>
              <div>
                <div className="text-2xl font-black font-outfit text-rose-600 dark:text-rose-400">50K+</div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">{t("home.statsFans")}</div>
              </div>
            </div>
          </div>

          {/* Right Official Group Visual */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-xl bg-zinc-900 aspect-[4/3]">
              <img
                src="/images/h5-revolution-banner.jpg"
                alt="H5-Revolution Official Group"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent p-5 sm:p-6 flex items-end justify-between text-white">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold block">
                    1ST FULL ALBUM ERA
                  </span>
                  <span className="text-base sm:text-lg font-black uppercase tracking-tight">
                    SHINING STARS • WORLD TOUR 2026
                  </span>
                </div>
                <Link
                  to="/tickets"
                  className="px-3.5 py-2 rounded-lg bg-amber-400 text-zinc-950 font-black text-[10px] uppercase tracking-wider shrink-0 hover:bg-amber-300 transition-colors"
                >
                  Tickets
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Ticker Tape ──────────────────────────────────── */}
      <div className="w-full bg-zinc-950 border-y border-zinc-800 py-2.5 overflow-hidden flex whitespace-nowrap">
        <div className="animate-marquee flex gap-10 items-center">
          {[...Array(8)].map((_, i) => (
            <React.Fragment key={i}>
              <span className="text-amber-400 font-mono font-bold text-[11px] tracking-[0.25em] uppercase">
                H5-Revolution World Tour 2026
              </span>
              <FaStar className="text-rose-500 text-[8px] shrink-0" />
              <span className="text-white font-mono font-bold text-[11px] tracking-[0.25em] uppercase">
                Tokyo • Osaka • Jakarta Finale
              </span>
              <FaStar className="text-amber-400 text-[8px] shrink-0" />
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* ─── 1. Live Tour Countdown ────────────────────────── */}
      <EventCountdown />

      {/* ─── 2. Information / News ────────────────────────── */}
      <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <div className="badge-idol mb-3">
              <FaStar size={8} /> Latest Updates
            </div>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-3 font-outfit text-zinc-900 dark:text-white">
              {t("home.latestInfo")}
            </h2>
            <div className="idol-divider w-24" />
          </div>

          <div className="grid lg:grid-cols-3 gap-6 md:gap-8">
            <div className="lg:col-span-2 space-y-3">
              {LATEST_NEWS.map((news) => (
                <Link
                  key={news.id}
                  to={news.link}
                  className="group bg-white dark:bg-[#14141C] rounded-2xl p-4 md:p-5 flex flex-col sm:flex-row sm:items-center gap-3 md:gap-4 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500 transition-all shadow-sm"
                >
                  <div className="flex items-center gap-2.5 sm:w-36 shrink-0">
                    <span className="font-mono font-bold text-xs text-amber-600 dark:text-amber-400">
                      {news.date}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-[9px] font-mono font-bold uppercase">
                      {news.category}
                    </span>
                    {news.isNew && (
                      <span className="bg-rose-600 text-white text-[9px] font-black px-2 py-0.5 rounded uppercase tracking-wider">
                        NEW
                      </span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-sm text-zinc-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors line-clamp-1">
                      {news.title}
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-1 mt-0.5">
                      {news.summary}
                    </p>
                  </div>
                  <FaChevronRight className="hidden sm:block text-zinc-400 group-hover:text-amber-500 group-hover:translate-x-1 transition-all shrink-0" />
                </Link>
              ))}
              <div className="pt-3">
                <Link
                  to="/events"
                  className="text-xs font-mono font-bold tracking-[0.2em] uppercase inline-flex items-center gap-2 text-zinc-900 dark:text-amber-400 hover:text-amber-600 group"
                >
                  View All Events &amp; News{" "}
                  <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Upcoming Showcase Card */}
            <div className="relative rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-950 text-white shadow-md">
              <img
                src="https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=700&q=80"
                alt="Upcoming Showcase"
                className="absolute inset-0 w-full h-full object-cover opacity-40"
              />
              <div className="relative z-10 p-7 flex flex-col justify-center items-center text-center h-full min-h-[240px]">
                <div className="w-14 h-14 border border-amber-400/50 rounded-2xl flex items-center justify-center mb-5 bg-black/50 text-amber-400">
                  <FaCalendarAlt size={20} />
                </div>
                <h3 className="text-xl font-black uppercase tracking-tight mb-2">
                  Upcoming Showcase
                </h3>
                <p className="text-xs text-zinc-300 mb-6 max-w-xs">
                  Pesan tiket pertunjukan teater langsung atau siaran virtual 4K bersama seluruh member.
                </p>
                <Link
                  to="/tickets"
                  className="shimmer-btn px-6 py-2.5 bg-amber-400 hover:bg-amber-300 text-zinc-950 rounded-xl text-xs font-black tracking-widest uppercase transition-colors"
                >
                  Reserve Pass
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. Latest Release & MV Spotlight ──────────── */}
      <LatestReleaseSection onOpenMV={() => setIsVideoModalOpen(true)} />

      {/* ─── 4. Monthly Activity Calendar ──────────────────── */}
      <CalendarSection />

      {/* ─── 5. Members Highlight ─────────────────────────── */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <div className="badge-idol mb-3">
                <FaStar size={8} /> Our Stars
              </div>
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight font-outfit text-zinc-900 dark:text-white">
                {t("home.meetTheMembers")}
              </h2>
            </div>
            <Link
              to="/members"
              className="w-fit text-xs font-mono font-bold tracking-[0.2em] uppercase flex items-center gap-2 text-zinc-900 dark:text-amber-400 hover:text-amber-600 group"
            >
              Explore All 5 Profiles{" "}
              <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="flex overflow-x-auto gap-5 pb-6 snap-x no-scrollbar md:grid md:grid-cols-3 md:overflow-visible">
            {MEMBERS.slice(0, 3).map((member) => (
              <div key={member.slug} className="min-w-[260px] sm:min-w-[300px] md:min-w-0 snap-center">
                <MemberCard {...member} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 6. Featured Merchandise Spotlight ─────────── */}
      <FeaturedMerchSection />

      {/* ─── 7. Live Photos Gallery ────────────────────────── */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <div className="badge-idol mb-3">
                <FaStar size={8} /> Live Archive
              </div>
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight font-outfit text-zinc-900 dark:text-white">
                {t("home.liveMoments")}
              </h2>
            </div>
            <Link
              to="/showcase"
              className="w-fit text-xs font-mono font-bold tracking-[0.2em] uppercase flex items-center gap-2 text-zinc-900 dark:text-amber-400 hover:text-amber-600 group"
            >
              Open Full Gallery{" "}
              <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {LIVE_MOMENTS.map((photo, index) => (
              <Link
                key={photo.id}
                to="/showcase"
                className={`group relative rounded-2xl overflow-hidden aspect-[4/5] sm:aspect-auto sm:h-72 border border-zinc-200 dark:border-zinc-800 ${
                  index === 0 || index === 2 ? "lg:col-span-2" : ""
                }`}
              >
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                  <span className="inline-block bg-amber-400 text-zinc-950 text-[9px] font-black px-2 py-0.5 rounded mb-2 uppercase tracking-widest">
                    LIVE
                  </span>
                  <p className="font-mono text-[11px] text-amber-300 font-bold mb-0.5">
                    {photo.date}
                  </p>
                  <h3 className="font-bold text-sm line-clamp-2">{photo.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 8. Fan Club Call to Action ─────────────────────── */}
      <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto rounded-3xl bg-zinc-950 text-white p-8 sm:p-14 text-center border border-zinc-800 relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-amber-400 via-amber-500 to-rose-600" />
          <div className="max-w-2xl mx-auto space-y-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 text-[10px] font-mono font-bold uppercase tracking-widest">
              <FaMusic size={9} /> Official Fan Community
            </span>
            <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight font-outfit">
              {t("home.ctaTitle")}
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              {t("home.ctaDesc")}
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-2">
              <Link
                to="/fans"
                className="shimmer-btn w-full sm:w-auto px-8 py-4 bg-amber-400 hover:bg-amber-300 text-zinc-950 font-black tracking-[0.18em] text-xs rounded-xl transition-colors uppercase text-center"
              >
                {t("common.joinFanClub")}
              </Link>
              <Link
                to="/shop"
                className="w-full sm:w-auto px-8 py-4 bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-700 font-black tracking-[0.18em] text-xs rounded-xl transition-colors uppercase text-center"
              >
                {t("common.visitStore")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <StagePlayerModal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
      />
    </div>
  );
};

export default Home;
