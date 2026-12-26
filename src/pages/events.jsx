import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaClock,
  FaTicketAlt,
  FaUsers,
  FaSearch,
  FaArrowRight,
  FaTimes,
} from "react-icons/fa";
import SEO from "../components/SEO";
import { TICKET_EVENTS } from "../data/idolData";

const Events = () => {
  const [activeTab, setActiveTab] = useState("upcoming");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEvent, setSelectedEvent] = useState(TICKET_EVENTS[0]);
  const [showModal, setShowModal] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const navigate = useNavigate();

  const eventsList = TICKET_EVENTS.map((ev, idx) => ({
    ...ev,
    category: idx < 2 ? "upcoming" : "upcoming",
    attendees: idx === 0 ? 3180 : idx === 1 ? 1420 : 4890,
    dateShort: ev.date.split(" ")[1]?.replace(",", "") || "15",
    monthShort: ev.date.split(" ")[0]?.slice(0, 3).toUpperCase() || "AUG",
  }));

  const filteredEvents = eventsList.filter((e) => {
    const q = searchQuery.toLowerCase();
    return (
      !q ||
      e.title.toLowerCase().includes(q) ||
      e.location.toLowerCase().includes(q) ||
      e.type.toLowerCase().includes(q)
    );
  });

  const featuredEvent = filteredEvents[0] || eventsList[0];
  const nextEvent = filteredEvents[1] || eventsList[1] || eventsList[0];

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0B0B10] text-zinc-900 dark:text-zinc-100 pt-24 md:pt-28 pb-20">
      <SEO title="Events – H5-Revolution" description="Join H5-Revolution live concerts, fan meetings, and showcases." />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight font-outfit">
              Live <span className="text-idol">Events</span>
            </h1>
            <span className="w-8 h-8 rounded-lg bg-zinc-950 dark:bg-amber-400 text-amber-400 dark:text-zinc-950 flex items-center justify-center">
              <FaCalendarAlt size={13} />
            </span>
          </div>

          <div className="flex bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 rounded-xl p-1 w-fit">
            {["upcoming", "all"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors ${
                  activeTab === tab
                    ? "bg-zinc-950 text-amber-400 dark:bg-amber-400 dark:text-zinc-950"
                    : "text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
                }`}
              >
                {tab === "upcoming" ? "Upcoming Tour" : "All Schedule"}
              </button>
            ))}
          </div>
        </div>

        {/* Breadcrumb + Search */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <p className="text-xs font-mono text-zinc-400 uppercase tracking-widest">
            <Link to="/" className="hover:text-zinc-900 dark:hover:text-white">Home</Link> /{" "}
            <span className="text-amber-600 dark:text-amber-400 font-bold">Events</span>
          </p>
          <div className="flex items-center bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 rounded-xl px-3.5 py-2 gap-2 w-full sm:w-64">
            <FaSearch className="text-zinc-400 shrink-0" size={12} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari konser atau kota..."
              className="bg-transparent outline-none text-xs w-full"
            />
          </div>
        </div>

        {/* Featured Event */}
        <div className="bg-white dark:bg-[#14141C] rounded-3xl border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-sm mb-5">
          <div className="grid md:grid-cols-2">
            <div className="relative min-h-[220px] overflow-hidden">
              <img
                src={featuredEvent.image}
                alt={featuredEvent.title}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 left-4 bg-zinc-950 text-amber-400 px-3 py-1 rounded-md text-[10px] font-mono font-black uppercase tracking-widest">
                FEATURED CONCERT
              </span>
            </div>

            <div className="p-6 sm:p-8 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-start justify-between gap-2 mb-2 flex-wrap">
                  <h2 className="text-xl font-black uppercase tracking-tight">{featuredEvent.title}</h2>
                  <span className="inline-flex items-center gap-1.5 bg-amber-100 dark:bg-amber-400/15 text-amber-800 dark:text-amber-300 px-2.5 py-1 rounded-md font-mono font-bold text-[11px]">
                    <FaUsers size={11} /> {featuredEvent.attendees} GOING
                  </span>
                </div>
                <p className="text-xs font-mono font-bold text-amber-600 dark:text-amber-400 mb-1">
                  {featuredEvent.date}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5 mb-3">
                  <FaMapMarkerAlt className="text-rose-500" size={11} /> {featuredEvent.location}
                </p>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {featuredEvent.desc}
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setSelectedEvent(featuredEvent);
                    setShowModal(true);
                  }}
                  className="shimmer-btn px-6 py-3 bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 rounded-xl font-black text-xs uppercase tracking-widest flex items-center gap-2 cursor-pointer"
                >
                  Quick Info <FaArrowRight size={10} />
                </button>
                <Link
                  to={`/tickets/${featuredEvent.id}`}
                  className="px-5 py-3 border border-zinc-300 dark:border-zinc-700 rounded-xl font-bold text-xs uppercase tracking-wider hover:border-amber-500"
                >
                  Buy Tickets
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Secondary Event Strip */}
        <div className="bg-white dark:bg-[#14141C] rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-12 h-12 rounded-xl bg-zinc-950 text-amber-400 flex flex-col items-center justify-center shrink-0">
              <span className="text-[9px] font-mono font-bold">{nextEvent.monthShort}</span>
              <span className="text-lg font-black font-mono leading-none">{nextEvent.dateShort}</span>
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-black uppercase truncate">{nextEvent.title}</h3>
              <p className="text-xs text-zinc-500 truncate">{nextEvent.location}</p>
            </div>
          </div>
          <button
            onClick={() => setSelectedEvent(nextEvent)}
            className="px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 hover:border-amber-500 text-xs font-bold uppercase tracking-wider cursor-pointer shrink-0"
          >
            Inspect Event →
          </button>
        </div>

        {/* Main Content + Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <h2 className="text-lg font-black uppercase tracking-tight mb-4">
              Selected Event: <span className="text-idol">{selectedEvent.title}</span>
            </h2>

            <div className="bg-white dark:bg-[#14141C] rounded-3xl border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-sm">
              <div className="p-6">
                <div className="aspect-video rounded-2xl overflow-hidden mb-5 border border-zinc-200 dark:border-zinc-800">
                  <img src={selectedEvent.image} alt={selectedEvent.title} className="w-full h-full object-cover" />
                </div>

                <h3 className="text-lg font-black mb-2">{selectedEvent.location}</h3>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mb-4 leading-relaxed">
                  {selectedEvent.desc}
                </p>

                <div className="flex flex-wrap gap-4 pb-4 mb-4 border-b border-zinc-100 dark:border-zinc-800 text-xs text-zinc-600 dark:text-zinc-400 font-mono">
                  <span className="flex items-center gap-1.5">
                    <FaCalendarAlt className="text-amber-500" /> {selectedEvent.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <FaClock className="text-amber-500" /> {selectedEvent.time}
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FAF8F3] dark:bg-zinc-900 p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800">
                  <div className="flex items-center gap-2 text-xs">
                    <FaTicketAlt className="text-amber-500" />
                    <span className="text-zinc-500 uppercase font-bold">Mulai Dari:</span>
                    <span className="font-mono font-black text-base text-amber-600 dark:text-amber-400">
                      {selectedEvent.priceFrom}
                    </span>
                  </div>
                  <Link
                    to={`/tickets/${selectedEvent.id}`}
                    className="shimmer-btn px-6 py-2.5 bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 rounded-xl font-black text-xs uppercase tracking-widest flex items-center gap-2"
                  >
                    Buy Tickets <FaArrowRight size={10} />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-5">
            <div className="bg-white dark:bg-[#14141C] rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5">
              <h3 className="text-xs font-mono font-black uppercase tracking-wider mb-3">
                All Tour Dates
              </h3>
              <div className="space-y-2.5">
                {eventsList.map((ev) => (
                  <button
                    key={ev.id}
                    onClick={() => setSelectedEvent(ev)}
                    className={`w-full text-left p-3 rounded-xl border transition-colors ${
                      selectedEvent.id === ev.id
                        ? "border-amber-500 bg-amber-50/70 dark:bg-amber-400/10"
                        : "border-zinc-200 dark:border-zinc-800 hover:border-amber-400"
                    }`}
                  >
                    <p className="text-[10px] font-mono text-amber-600 dark:text-amber-400 font-bold">{ev.date}</p>
                    <p className="text-xs font-black line-clamp-1">{ev.title}</p>
                    <p className="text-[11px] text-zinc-500 line-clamp-1">{ev.location}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white dark:bg-[#14141C] rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5">
              <h3 className="text-xs font-mono font-black uppercase tracking-wider mb-1">
                Pre-Sale Alerts
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-3">
                Dapatkan jadwal presale dan rilis tur terbaru lewat email.
              </p>
              {subscribed ? (
                <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-bold text-center">
                  Terdaftar untuk notifikasi tur!
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-2.5">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Anda"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs outline-none focus:border-amber-500"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 font-black text-xs uppercase tracking-wider cursor-pointer"
                  >
                    Notify Me
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && selectedEvent && (
        <div
          className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowModal(false);
          }}
        >
          <div className="bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl">
            <div className="relative h-48">
              <img src={selectedEvent.image} alt={selectedEvent.title} className="w-full h-full object-cover" />
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center"
              >
                <FaTimes size={12} />
              </button>
            </div>
            <div className="p-6">
              <h3 className="text-lg font-black uppercase mb-2">{selectedEvent.title}</h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mb-4">{selectedEvent.desc}</p>
              <div className="grid grid-cols-2 gap-2 text-xs mb-5">
                <div className="p-2.5 rounded-xl bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                  <span className="text-[10px] text-zinc-400 block">Date</span>
                  <strong>{selectedEvent.date}</strong>
                </div>
                <div className="p-2.5 rounded-xl bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                  <span className="text-[10px] text-zinc-400 block">Price From</span>
                  <strong className="font-mono text-amber-600 dark:text-amber-400">{selectedEvent.priceFrom}</strong>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setShowModal(false);
                    navigate(`/tickets/${selectedEvent.id}`);
                  }}
                  className="flex-1 py-3 rounded-xl bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 font-black text-xs uppercase tracking-wider"
                >
                  Pilih Tiket Sekarang
                </button>
                <button
                  onClick={() => setShowModal(false)}
                  className="px-5 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 text-xs font-bold"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Events;
