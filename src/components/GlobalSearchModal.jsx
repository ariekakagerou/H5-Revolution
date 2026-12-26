import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MEMBERS, PRODUCTS, TICKET_EVENTS, THEATER_SHOWS } from "../data/idolData";
import { ProductThumb } from "./MerchArtwork";
import {
  FaMagnifyingGlass,
  FaXmark,
  FaArrowRight,
  FaWandMagicSparkles,
  FaTicket,
  FaBagShopping,
  FaUsers,
  FaCalendarDay,
} from "react-icons/fa6";

const FEATURE_PAGES = [
  { id: "feat-ls", title: "3D Bluetooth Lightstick Studio", subtitle: "Kontrol warna 5 member & orbit 360°", route: "/lightstick", tag: "Fitur 3D" },
  { id: "feat-binder", title: "Digital Photocard Binder", subtitle: "Koleksi & gacha SSR Holographic Card", route: "/binder", tag: "Koleksi" },
  { id: "feat-fanchant", title: "BPM Fanchant Trainer", subtitle: "Latihan chant konser + metronom real-time", route: "/fanchant", tag: "Musik" },
  { id: "feat-vc", title: "1-on-1 Video Meet & Greet", subtitle: "Simulasi bilik video call eksklusif", route: "/meet-greet", tag: "Event" },
  { id: "feat-tickets", title: "Dompet E-Ticket QR Saya", subtitle: "Akses barcode & gate konser aktif", route: "/my-tickets", tag: "Akun" },
  { id: "feat-orders", title: "Riwayat Pesanan & Resi", subtitle: "Lacak status pengiriman merchandise", route: "/orders", tag: "Akun" },
  { id: "feat-wishlist", title: "Wishlist Tersimpan", subtitle: "Daftar goods & tiket favorit", route: "/wishlist", tag: "Akun" },
];

const CATEGORIES = [
  { key: "all", label: "Semua" },
  { key: "member", label: "Member" },
  { key: "product", label: "Goods" },
  { key: "event", label: "Tiket & Show" },
  { key: "feature", label: "Fitur" },
];

const GlobalSearchModal = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [activeIdx, setActiveIdx] = useState(0);

  const allItems = useMemo(() => {
    const members = MEMBERS.map((m) => ({
      id: `member-${m.slug}`,
      type: "member",
      title: m.name,
      subtitle: `${m.role} • ${m.birthplace}`,
      route: `/members/${m.slug}`,
      image: m.img,
      badge: "Member",
    }));

    const goods = PRODUCTS.map((p) => ({
      id: `product-${p.id}`,
      type: "product",
      title: p.name,
      subtitle: `${p.category} • ${p.price}`,
      route: `/shop/${p.id}`,
      product: p,
      badge: "Goods",
    }));

    const tickets = TICKET_EVENTS.map((t) => ({
      id: `ticket-${t.id}`,
      type: "event",
      title: t.title,
      subtitle: `${t.location} • ${t.date}`,
      route: `/tickets/${t.id}`,
      badge: "Konser",
    }));

    const theater = THEATER_SHOWS.map((s) => ({
      id: `theater-${s.id}`,
      type: "event",
      title: s.title,
      subtitle: `${s.venue} • ${s.time}`,
      route: "/theater",
      badge: s.tag,
    }));

    const features = FEATURE_PAGES.map((f) => ({
      ...f,
      type: "feature",
      badge: f.tag,
    }));

    return [...members, ...goods, ...tickets, ...theater, ...features];
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allItems
      .filter((item) => (category === "all" ? true : item.type === category))
      .filter((item) => {
        if (!q) return true;
        return (
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.badge.toLowerCase().includes(q)
        );
      })
      .slice(0, 10);
  }, [allItems, category, query]);

  useEffect(() => {
    if (isOpen) {
      setActiveIdx(0);
      window.setTimeout(() => {
        inputRef.current?.focus();
      }, 30);
    } else {
      setQuery("");
      setCategory("all");
    }
  }, [isOpen]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query, category]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") {
        onClose?.();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx((prev) => (results.length ? (prev + 1) % results.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx((prev) => (results.length ? (prev - 1 + results.length) % results.length : 0));
      } else if (e.key === "Enter" && results[activeIdx]) {
        e.preventDefault();
        navigate(results[activeIdx].route);
        onClose?.();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, results, activeIdx, navigate, onClose]);

  if (!isOpen) return null;

  const handleSelect = (item) => {
    navigate(item.route);
    onClose?.();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#FAF8F3] dark:bg-[#11121A] text-gray-900 dark:text-white rounded-2xl shadow-2xl border border-gray-200 dark:border-white/10 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-gray-200 dark:border-white/10">
          <FaMagnifyingGlass className="text-amber-500 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari member, photocard, lightstick, tiket konser, atau fitur..."
            className="w-full bg-transparent text-sm sm:text-base outline-none placeholder:text-gray-400"
          />
          <button
            onClick={onClose}
            aria-label="Tutup pencarian"
            className="w-8 h-8 rounded-lg hover:bg-gray-200/70 dark:hover:bg-white/10 flex items-center justify-center text-gray-500 dark:text-gray-400 transition-colors cursor-pointer"
          >
            <FaXmark />
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-gray-200/80 dark:border-white/10 overflow-x-auto">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setCategory(cat.key)}
              className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                category === cat.key
                  ? "bg-amber-500 text-gray-950"
                  : "bg-gray-200/70 dark:bg-white/5 text-gray-600 dark:text-gray-300 hover:bg-gray-300/70 dark:hover:bg-white/10"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="max-h-[58vh] overflow-y-auto divide-y divide-gray-200/60 dark:divide-white/5">
          {results.length === 0 ? (
            <div className="py-12 text-center text-sm text-gray-500 dark:text-gray-400">
              Tidak ditemukan hasil untuk &ldquo;{query}&rdquo;.
            </div>
          ) : (
            results.map((item, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelect(item)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={`w-full text-left px-4 py-3 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                    selected
                      ? "bg-amber-500/12 dark:bg-amber-500/15"
                      : "hover:bg-gray-100 dark:hover:bg-white/[0.04]"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-10 h-10 rounded-lg object-cover shrink-0 border border-gray-200 dark:border-white/10"
                      />
                    ) : item.product ? (
                      <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-gray-200 dark:border-white/10">
                        <ProductThumb item={item.product} className="w-full h-full" />
                      </div>
                    ) : (
                      <div className="w-10 h-10 rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                        {item.type === "event" ? (
                          item.badge === "Konser" ? <FaTicket /> : <FaCalendarDay />
                        ) : item.type === "member" ? (
                          <FaUsers />
                        ) : item.type === "product" ? (
                          <FaBagShopping />
                        ) : (
                          <FaWandMagicSparkles />
                        )}
                      </div>
                    )}

                    <div className="min-w-0">
                      <p className="text-sm font-bold truncate">{item.title}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-gray-200/80 dark:bg-white/10 text-gray-700 dark:text-gray-300">
                      {item.badge}
                    </span>
                    <FaArrowRight className={`text-xs ${selected ? "text-amber-500" : "text-gray-400"}`} />
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer Hints */}
        <div className="px-4 py-2.5 bg-gray-100/80 dark:bg-black/30 border-t border-gray-200 dark:border-white/10 flex items-center justify-between text-[11px] font-mono text-gray-500 dark:text-gray-400">
          <span>↑↓ Navigasi • Enter Pilih</span>
          <span>ESC Tutup</span>
        </div>
      </div>
    </div>
  );
};

export default GlobalSearchModal;
