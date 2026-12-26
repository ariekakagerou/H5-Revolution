import React, { useEffect, useState, Suspense, lazy } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaTicketAlt,
  FaExclamationCircle,
  FaShareAlt,
  FaHeart,
  FaRegHeart,
  FaChevronLeft,
  FaChevronRight,
  FaClock,
  FaUsers,
  FaMinus,
  FaPlus,
  FaShoppingCart,
  FaGift,
  FaLock,
  FaStar,
  FaTag,
  FaCheckCircle,
  FaLocationArrow,
} from "react-icons/fa";
import SEO from "../components/SEO";
import { useCart } from "../contexts/CartContext";
import { useAppData } from "../contexts/AppDataContext";
import { TICKET_EVENTS } from "../data/idolData";

const StageSightline3D = lazy(() => import("../components/StageSightline3D"));

const mapTierToZone = (tierName = "") => {
  const name = tierName.toLowerCase();
  if (name.includes("vip") || name.includes("front") || name.includes("premium") || name.includes("soundcheck")) {
    return "vip";
  }
  if (name.includes("balcony") || name.includes("upper") || name.includes("cat 2")) {
    return "balcony";
  }
  return "arena";
};

const TicketDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useAppData();

  const [activeImg, setActiveImg] = useState(0);
  const [selectedTier, setSelectedTier] = useState(0);
  const [sightlineZone, setSightlineZone] = useState("vip");
  const [quantity, setQuantity] = useState(1);
  const [addedToast, setAddedToast] = useState(false);

  const ticket = TICKET_EVENTS.find((t) => t.id === parseInt(id, 10));
  const wishlistKey = ticket ? `ticket-ev-${ticket.id}` : "";
  const isWishlisted = wishlistKey ? isInWishlist(wishlistKey) : false;

  useEffect(() => {
    window.scrollTo(0, 0);
    setSelectedTier(0);
    setActiveImg(0);
    setQuantity(1);
    if (ticket?.tiers?.[0]) {
      setSightlineZone(mapTierToZone(ticket.tiers[0].name));
    }
  }, [id, ticket]);

  const handleSelectTier = (idx) => {
    setSelectedTier(idx);
    const tierName = ticket?.tiers?.[idx]?.name;
    if (tierName) {
      setSightlineZone(mapTierToZone(tierName));
    }
  };

  if (!ticket) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#FAF8F3] dark:bg-[#0B0B10] text-zinc-900 dark:text-white px-4 text-center">
        <h2 className="text-2xl sm:text-3xl font-black mb-4 uppercase tracking-tight">
          Event tidak ditemukan
        </h2>
        <button
          onClick={() => navigate("/tickets")}
          className="px-6 py-3 bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 rounded-xl font-black text-xs uppercase tracking-widest"
        >
          Back to Tickets
        </button>
      </div>
    );
  }

  const handlePrevImg = () => setActiveImg((p) => (p === 0 ? ticket.images.length - 1 : p - 1));
  const handleNextImg = () => setActiveImg((p) => (p === ticket.images.length - 1 ? 0 : p + 1));

  const activeTierData = ticket.tiers[selectedTier] || ticket.tiers[0];

  const handleAddToCart = () => {
    const ticketProduct = {
      id: `ticket-${ticket.id}-${activeTierData.name}`,
      name: `${ticket.title} (${activeTierData.name})`,
      category: "Ticket",
      price: activeTierData.price,
      image: ticket.images[0],
    };
    for (let i = 0; i < quantity; i++) addToCart(ticketProduct);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0B0B10] text-zinc-900 dark:text-zinc-100 font-inter pt-24 sm:pt-28 pb-28">
      <SEO title={`${ticket.title} | Tickets`} description={ticket.desc} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-3 mb-6 sm:mb-8">
          <Link
            to="/tickets"
            className="w-8 h-8 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500 flex items-center justify-center transition-colors"
          >
            <FaArrowLeft size={11} />
          </Link>
          <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-zinc-500">
            <Link to="/tickets" className="hover:text-amber-600 uppercase">TICKETS</Link>
            <span>/</span>
            <span className="text-zinc-900 dark:text-white uppercase truncate max-w-[200px] sm:max-w-none">
              {ticket.title}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="bg-white dark:bg-[#14141C] rounded-3xl overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-sm">
              <div className="relative aspect-[16/10] overflow-hidden group">
                <img
                  src={ticket.images[activeImg]}
                  alt={ticket.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                <div className="absolute bottom-4 right-4 bg-black/70 text-white text-[11px] font-mono font-bold px-2.5 py-1 rounded-full">
                  {activeImg + 1} / {ticket.images.length}
                </div>

                <button
                  onClick={handlePrevImg}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 dark:bg-zinc-900/90 text-zinc-900 dark:text-white shadow-md flex items-center justify-center cursor-pointer"
                >
                  <FaChevronLeft size={12} />
                </button>
                <button
                  onClick={handleNextImg}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 dark:bg-zinc-900/90 text-zinc-900 dark:text-white shadow-md flex items-center justify-center cursor-pointer"
                >
                  <FaChevronRight size={12} />
                </button>
              </div>

              <div className="flex gap-2.5 p-3 sm:p-4 bg-[#FAF8F3] dark:bg-zinc-900 overflow-x-auto no-scrollbar">
                {ticket.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImg(idx)}
                    className={`flex-shrink-0 w-16 sm:w-20 h-12 sm:h-14 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                      activeImg === idx
                        ? "border-amber-500 ring-2 ring-amber-400/30"
                        : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* 3D Seat Sightline Simulator */}
            <Suspense
              fallback={
                <div className="rounded-3xl bg-zinc-950 text-zinc-400 border border-zinc-800 h-[420px] flex items-center justify-center text-xs font-mono">
                  Memuat simulasi panggung 3D...
                </div>
              }
            >
              <StageSightline3D
                zone={sightlineZone}
                onSelectZone={setSightlineZone}
                venueName={ticket.venue}
              />
            </Suspense>

            {/* Event Details Card */}
            <div className="bg-white dark:bg-[#14141C] rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
              <div className="p-6 sm:p-8">
                <span className="badge-idol mb-3">OFFICIAL LIVE PASS</span>

                <h1 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight mb-4 font-outfit leading-tight">
                  {ticket.title}
                </h1>

                <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-5 border-b border-zinc-100 dark:border-zinc-800">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="flex items-center gap-2 text-sm font-bold">
                      <FaCalendarAlt className="text-amber-500 shrink-0" size={13} />
                      <span>{ticket.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm font-bold">
                      <FaMapMarkerAlt className="text-rose-500 shrink-0" size={13} />
                      <span>{ticket.location}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      aria-label="Share"
                      className="w-9 h-9 rounded-full border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-500 hover:border-amber-500"
                    >
                      <FaShareAlt size={13} />
                    </button>
                    <button
                      onClick={() =>
                        toggleWishlist({
                          id: wishlistKey,
                          name: ticket.title,
                          category: "Ticket",
                          price: ticket.priceFrom,
                          image: ticket.images?.[0],
                          inStock: true,
                          desc: `${ticket.location} • ${ticket.date}`,
                          tag: ticket.tiers?.[0]?.name || "LIVE PASS",
                          link: `/tickets/${ticket.id}`,
                        })
                      }
                      aria-label="Wishlist"
                      className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                        isWishlisted
                          ? "bg-rose-600 border-rose-600 text-white"
                          : "border-zinc-200 dark:border-zinc-800 text-zinc-400 hover:border-rose-500"
                      }`}
                    >
                      {isWishlisted ? <FaHeart size={13} /> : <FaRegHeart size={13} />}
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-black uppercase tracking-tight flex items-center gap-2 mb-3">
                    <span className="w-1 h-4 bg-amber-500 rounded-full inline-block" />
                    Event Description
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">{ticket.desc}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-zinc-100 dark:border-zinc-800">
                <div className="p-6 border-b sm:border-b-0 sm:border-r border-zinc-100 dark:border-zinc-800">
                  <h4 className="text-xs font-mono font-black uppercase tracking-wider flex items-center gap-2 mb-4">
                    <FaCalendarAlt className="text-amber-500" size={11} /> EVENT DETAILS
                  </h4>
                  <dl className="space-y-2.5 text-xs">
                    <div className="flex items-start gap-3">
                      <FaCalendarAlt className="text-amber-500 shrink-0 mt-0.5" size={11} />
                      <div>
                        <dt className="text-zinc-400 font-bold">Date</dt>
                        <dd className="font-bold">{ticket.date}</dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <FaClock className="text-amber-500 shrink-0 mt-0.5" size={11} />
                      <div>
                        <dt className="text-zinc-400 font-bold">Time</dt>
                        <dd className="font-bold">{ticket.time}</dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <FaMapMarkerAlt className="text-rose-500 shrink-0 mt-0.5" size={11} />
                      <div>
                        <dt className="text-zinc-400 font-bold">Venue</dt>
                        <dd className="font-bold">{ticket.location}</dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <FaUsers className="text-amber-500 shrink-0 mt-0.5" size={11} />
                      <div>
                        <dt className="text-zinc-400 font-bold">Capacity</dt>
                        <dd className="font-bold">{ticket.capacity}</dd>
                      </div>
                    </div>
                  </dl>
                </div>

                <div className="p-6">
                  <h4 className="text-xs font-mono font-black text-amber-600 dark:text-amber-400 uppercase tracking-wider flex items-center gap-2 mb-4">
                    <FaExclamationCircle size={11} /> IMPORTANT NOTICE
                  </h4>
                  <ul className="space-y-2 text-xs text-zinc-600 dark:text-zinc-400">
                    <li>• Tiket terikat dengan identitas pembeli dan tidak dapat diuangkan kembali.</li>
                    <li>• Maksimal pembelian 4 tiket per transaksi.</li>
                    <li>• E-Pass QR Code aktif otomatis di halaman &quot;E-Ticket Digital Pass&quot;.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-5 flex flex-col gap-5 lg:sticky lg:top-24">
            <div className="bg-white dark:bg-[#14141C] rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
              <div className="p-6">
                <h2 className="text-sm font-mono font-black uppercase tracking-widest flex items-center gap-2 mb-4">
                  <FaTicketAlt className="text-amber-500" size={14} /> SELECT TICKET TIER
                </h2>

                <div className="space-y-3 mb-5">
                  {ticket.tiers.map((tier, idx) => {
                    const isSelected = selectedTier === idx;
                    return (
                      <label
                        key={tier.name}
                        className={`flex items-start justify-between gap-3 p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                          isSelected
                            ? "border-amber-500 bg-amber-50/70 dark:bg-amber-400/10"
                            : "border-zinc-200 dark:border-zinc-800 bg-[#FAF8F3] dark:bg-zinc-900 hover:border-amber-400"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <input
                            type="radio"
                            name="tier"
                            checked={isSelected}
                            onChange={() => handleSelectTier(idx)}
                            className="mt-1 accent-amber-500 w-4 h-4 cursor-pointer shrink-0"
                          />
                          <div>
                            <div className="flex items-center gap-2 flex-wrap mb-0.5">
                              <span className="text-xs font-black uppercase tracking-wider">
                                {tier.name}
                              </span>
                              {tier.badge && (
                                <span className="bg-zinc-950 dark:bg-amber-400 text-amber-400 dark:text-zinc-950 text-[8px] font-mono font-black px-2 py-0.5 rounded-full uppercase">
                                  {tier.badge}
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-zinc-500 dark:text-zinc-400">{tier.desc}</p>
                          </div>
                        </div>
                        <span className="font-black font-mono text-amber-600 dark:text-amber-400 text-base shrink-0">
                          {tier.price}
                        </span>
                      </label>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between mb-4 px-1">
                  <span className="text-xs font-bold uppercase tracking-wider">QUANTITY</span>
                  <div className="flex items-center bg-[#FAF8F3] dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 flex items-center justify-center hover:bg-zinc-200/50 dark:hover:bg-zinc-800 rounded-l-xl"
                    >
                      <FaMinus size={10} />
                    </button>
                    <span className="w-10 text-center font-black font-mono text-sm">{quantity}</span>
                    <button
                      onClick={() => setQuantity(Math.min(4, quantity + 1))}
                      className="w-10 h-10 flex items-center justify-center hover:bg-zinc-200/50 dark:hover:bg-zinc-800 rounded-r-xl"
                    >
                      <FaPlus size={10} />
                    </button>
                  </div>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="shimmer-btn w-full py-4 rounded-2xl bg-zinc-950 hover:bg-zinc-800 dark:bg-amber-400 dark:hover:bg-amber-300 text-white dark:text-zinc-950 font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <FaShoppingCart size={13} /> ADD TO CART
                </button>
              </div>

              <div className="border-t border-zinc-100 dark:border-zinc-800 p-5 sm:p-6 bg-[#FAF8F3] dark:bg-zinc-900/50">
                <h3 className="text-xs font-mono font-black uppercase tracking-wider flex items-center gap-2 mb-4">
                  <FaGift className="text-amber-500" size={12} />
                  TICKET PERKS ({activeTierData.name})
                </h3>
                <div className="flex flex-wrap gap-3 justify-around">
                  {activeTierData.perks.map((perk, i) => {
                    const perkIcons = [
                      <FaTicketAlt key="t" />,
                      <FaClock key="c" />,
                      <FaTag key="tg" />,
                      <FaStar key="s" />,
                      <FaLock key="l" />,
                    ];
                    return (
                      <div key={i} className="flex flex-col items-center gap-1.5 text-center w-16">
                        <div className="w-9 h-9 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-amber-500 text-xs">
                          {perkIcons[i % perkIcons.length]}
                        </div>
                        <span className="text-[10px] font-bold text-zinc-700 dark:text-zinc-300 leading-tight">
                          {perk}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-[#14141C] rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
              <h3 className="text-xs font-mono font-black uppercase tracking-widest flex items-center gap-2 px-5 pt-5 mb-3">
                <FaMapMarkerAlt className="text-rose-500" size={12} /> VENUE LOCATION
              </h3>
              <img src={ticket.venueImg} alt={ticket.venue} className="w-full h-36 object-cover" />
              <div className="p-5 flex items-center justify-between gap-4">
                <div>
                  <h4 className="text-sm font-black">{ticket.venue}</h4>
                  <p className="text-xs text-zinc-500">{ticket.venueCity}</p>
                  <p className="text-xs text-zinc-500">Capacity: {ticket.capacity}</p>
                </div>
                <a
                  href={`https://www.google.com/maps/search/${encodeURIComponent(ticket.location)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 hover:border-amber-500 text-xs font-black uppercase tracking-wider whitespace-nowrap"
                >
                  <FaLocationArrow size={10} /> Map
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {addedToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-zinc-950 text-white px-5 py-3 rounded-xl shadow-2xl border border-amber-400 flex items-center gap-2.5">
          <FaCheckCircle className="text-emerald-400" />
          <span className="text-xs font-bold uppercase tracking-wider">Tiket Masuk Keranjang!</span>
        </div>
      )}
    </div>
  );
};

export default TicketDetail;
