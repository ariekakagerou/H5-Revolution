import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaSearch,
  FaChevronRight,
  FaStar,
  FaShieldAlt,
  FaUnlockAlt,
  FaTshirt,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaTicketAlt,
} from "react-icons/fa";
import SEO from "../components/SEO";
import { TICKET_EVENTS } from "../data/idolData";
import { useCart } from "../contexts/CartContext";

const Tickets = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const { cartItems, cartTotal } = useCart();
  const navigate = useNavigate();

  const filteredEvents = TICKET_EVENTS.filter((event) => {
    const matchesSearch =
      !searchQuery.trim() ||
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.location.toLowerCase().includes(searchQuery.toLowerCase());
    if (activeFilter === "All") return matchesSearch;
    if (activeFilter === "Japan") return matchesSearch && event.location.includes("Japan");
    if (activeFilter === "Indonesia") return matchesSearch && event.location.includes("Indonesia");
    return matchesSearch;
  });

  const ticketCartItems = cartItems.filter((item) => item.category === "Ticket");
  const summaryTotal = ticketCartItems.length > 0 ? cartTotal : 150.0;

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0B0B10] font-inter text-zinc-900 dark:text-zinc-100 pt-24 sm:pt-28 pb-20">
      <SEO title="Get Tickets" description="Secure your official tickets for H5-Revolution concerts and fan meetings." />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <nav className="mb-4 flex items-center gap-2 text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest">
          <Link to="/" className="hover:text-zinc-900 dark:hover:text-white">Home</Link>
          <span>/</span>
          <span className="text-amber-600 dark:text-amber-400">Tickets</span>
        </nav>

        {/* Hero Box */}
        <section className="bg-white dark:bg-[#14141C] rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-8 p-6 sm:p-10">
              <div className="badge-idol mb-3">Live Box Office</div>
              <h1 className="text-3xl sm:text-5xl font-black leading-tight mb-2 tracking-tight uppercase font-outfit">
                Get Your <span className="text-idol">Tickets</span>
              </h1>
              <p className="text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm mb-6">
                Pesan tiket konser tur dunia dan fan meeting resmi H5-Revolution dengan E-Ticket QR terverifikasi.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="relative flex-1 min-w-0">
                  <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" size={12} />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari kota atau konser..."
                    className="w-full pl-9 pr-4 py-3 bg-[#FAF8F3] dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:border-amber-500 text-xs font-medium"
                  />
                </div>
                <div className="flex bg-[#FAF8F3] dark:bg-zinc-900 p-1 rounded-xl border border-zinc-200 dark:border-zinc-800 shrink-0">
                  {["All", "Japan", "Indonesia"].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveFilter(tab)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors ${
                        activeFilter === tab
                          ? "bg-zinc-950 text-amber-400 dark:bg-amber-400 dark:text-zinc-950"
                          : "text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 h-full hidden lg:block border-l border-zinc-200 dark:border-zinc-800">
              <img
                src="https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=800&q=80"
                className="w-full h-full object-cover min-h-[260px]"
                alt="Concert stage"
              />
            </div>
          </div>
        </section>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-4">
            {filteredEvents.map((event) => (
              <div
                key={event.id}
                className="bg-white dark:bg-[#14141C] rounded-2xl border border-zinc-200 dark:border-zinc-800 hover:border-amber-500 transition-all shadow-sm overflow-hidden"
              >
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6 p-4 sm:p-5">
                  <Link
                    to={`/tickets/${event.id}`}
                    className="w-full sm:w-44 h-44 sm:h-28 rounded-xl overflow-hidden shrink-0 border border-zinc-200 dark:border-zinc-800 block"
                  >
                    <img
                      src={event.image}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      alt={event.title}
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <Link to={`/tickets/${event.id}`}>
                      <h2 className="text-sm sm:text-base font-black mb-1.5 hover:text-amber-600 dark:hover:text-amber-400 transition-colors uppercase tracking-tight">
                        {event.title}
                      </h2>
                    </Link>
                    <div className="flex flex-col gap-1 text-zinc-500 dark:text-zinc-400 text-xs font-mono mb-3">
                      <span className="flex items-center gap-1.5">
                        <FaCalendarAlt className="text-amber-500 shrink-0" size={10} /> {event.date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <FaMapMarkerAlt className="text-rose-500 shrink-0" size={10} /> {event.location}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700 rounded-md text-[10px] font-mono font-bold uppercase">
                        {event.type}
                      </span>
                      <span className="text-xs font-mono text-zinc-500">
                        From <strong className="text-amber-600 dark:text-amber-400 text-sm">{event.priceFrom}</strong>
                      </span>
                    </div>
                  </div>

                  <Link
                    to={`/tickets/${event.id}`}
                    className="shimmer-btn w-full sm:w-auto px-5 py-3 bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 font-black rounded-xl flex items-center justify-center gap-2 uppercase tracking-widest text-xs shrink-0"
                  >
                    Select Tier <FaChevronRight size={9} />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white dark:bg-[#14141C] rounded-3xl p-6 border border-zinc-200 dark:border-zinc-800 shadow-sm">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-sm font-black uppercase tracking-wider font-mono">
                  Ticket Bag Summary
                </h3>
                <FaTicketAlt className="text-amber-500 text-sm" />
              </div>

              {cartItems.length > 0 ? (
                <div className="space-y-3 mb-5 pb-4 border-b border-zinc-100 dark:border-zinc-800">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex justify-between items-start gap-3 text-xs">
                      <div className="min-w-0">
                        <p className="font-bold truncate">{item.name}</p>
                        <p className="text-[11px] font-mono text-zinc-500">Qty: {item.quantity}</p>
                      </div>
                      <span className="font-mono font-bold shrink-0">{item.price}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-2 mb-5 pb-4 border-b border-zinc-100 dark:border-zinc-800 text-xs">
                  <p className="font-bold">VIP Standing + Soundcheck Preview</p>
                  <p className="text-zinc-500">Pilih event di sebelah kiri untuk memilih kategori kursi dan jumlah tiket.</p>
                </div>
              )}

              <div className="flex justify-between items-center mb-5">
                <span className="text-xs font-mono font-bold uppercase text-zinc-400">
                  {cartItems.length > 0 ? "Total Keranjang" : "Estimasi VIP"}
                </span>
                <span className="text-2xl font-mono font-black text-amber-600 dark:text-amber-400">
                  ${summaryTotal.toFixed(2)}
                </span>
              </div>

              <button
                onClick={() => navigate(cartItems.length > 0 ? "/checkout" : "/tickets/1")}
                className="shimmer-btn w-full bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 font-black py-3.5 rounded-xl flex items-center justify-center gap-2 text-xs uppercase tracking-widest cursor-pointer"
              >
                {cartItems.length > 0 ? "Proceed to Checkout" : "Pilih Tiket Pertama"} <FaChevronRight size={10} />
              </button>

              <div className="mt-3 flex items-center justify-center gap-2 text-zinc-400 text-[10px] font-mono uppercase">
                <FaShieldAlt className="text-emerald-500" /> Verified E-Ticket QR Pass
              </div>
            </div>

            <div className="bg-white dark:bg-[#14141C] rounded-3xl p-6 border border-zinc-200 dark:border-zinc-800 shadow-sm">
              <div className="badge-idol mb-3">VIP Membership</div>
              <h3 className="text-base font-black mb-4 uppercase tracking-tight">
                Fan Club Privileges
              </h3>
              <div className="space-y-3 mb-5">
                {[
                  { icon: <FaUnlockAlt className="text-amber-500" />, label: "Akses Siaran Backstage Eksklusif" },
                  { icon: <FaTshirt className="text-rose-500" />, label: "Prioritas Pre-Order Merchandise" },
                  { icon: <FaCalendarAlt className="text-amber-500" />, label: "Presale Tiket Konser Lebih Awal" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="p-2 bg-[#FAF8F3] dark:bg-zinc-900 rounded-lg shrink-0">{item.icon}</div>
                    <span className="text-xs text-zinc-600 dark:text-zinc-300 font-medium">{item.label}</span>
                  </div>
                ))}
              </div>
              <Link
                to="/my-tickets"
                className="block text-center py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 text-xs font-bold uppercase tracking-wider hover:border-amber-500 transition-colors"
              >
                Lihat E-Ticket Saya
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tickets;
