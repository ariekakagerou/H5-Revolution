import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "react-router-dom";
import {
  FaTimes,
  FaChevronDown,
  FaTicketAlt,
  FaStar,
  FaInfoCircle,
  FaHistory,
  FaCalendarAlt,
  FaSun,
  FaMoon,
  FaShoppingBag,
  FaBoxOpen,
  FaHeart,
  FaQrcode,
  FaUser,
  FaBell,
  FaBolt,
  FaMicrophone,
  FaVideo,
  FaSearch,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { setAppLanguage } from "../i18n";
import { useTheme } from "../contexts/ThemeContext";
import { useCart } from "../contexts/CartContext";
import { useAppData } from "../contexts/AppDataContext";
import Logo from "./Logo";

const Header = ({ onOpenSearch }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { toggleTheme, isDark } = useTheme();
  const { toggleCart, cartCount } = useCart();
  const { unreadCount, user } = useAppData();
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const currentLang = (i18n.language || "id").slice(0, 2);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navItems = [
    { name: t("nav.home"), path: "/" },
    {
      name: t("nav.about"),
      path: "/about",
      dropdown: [
        { name: "Tentang H5-R", path: "/about#vision", icon: <FaInfoCircle /> },
        { name: "Sejarah Grup", path: "/about#history", icon: <FaHistory /> },
        { name: "Galeri Showcase", path: "/showcase", icon: <FaStar /> },
      ],
    },
    {
      name: t("nav.theater"),
      path: "/theater",
      dropdown: [
        { name: "Jadwal Theater", path: "/theater", icon: <FaCalendarAlt /> },
        { name: "Live Events", path: "/events", icon: <FaTicketAlt /> },
      ],
    },
    {
      name: t("nav.shows"),
      path: "/shows",
      dropdown: [
        { name: "Virtual Shows", path: "/shows", icon: <FaCalendarAlt /> },
        { name: "Lightstick Sync", path: "/lightstick", icon: <FaBolt /> },
        { name: "Fan Chant Guide", path: "/fanchant", icon: <FaMicrophone /> },
        { name: "1-on-1 Meet & Greet", path: "/meet-greet", icon: <FaVideo /> },
      ],
    },
    { name: t("nav.members"), path: "/members" },
    {
      name: t("nav.goods"),
      path: "/shop",
      dropdown: [
        { name: "Merch Store", path: "/shop", icon: <FaShoppingBag /> },
        { name: "Pesanan Saya", path: "/orders", icon: <FaBoxOpen /> },
        { name: "Photocard Binder", path: "/binder", icon: <FaStar /> },
        { name: "Wishlist Favorit", path: "/wishlist", icon: <FaHeart /> },
      ],
    },
    {
      name: t("nav.tickets"),
      path: "/tickets",
      dropdown: [
        { name: "Beli Tiket", path: "/tickets", icon: <FaTicketAlt /> },
        { name: "E-Ticket Digital Pass", path: "/my-tickets", icon: <FaQrcode /> },
      ],
    },
    { name: t("nav.fanClub"), path: "/fans", isPill: true },
  ];

  const mobileGridItems = [
    { title: "HOME", subtitle: "Beranda Resmi", path: "/" },
    { title: "MEMBERS", subtitle: "Profil 5 Idol", path: "/members" },
    { title: "THEATER", subtitle: "Jadwal Stage", path: "/theater" },
    { title: "EVENTS", subtitle: "Tur & Konser", path: "/events" },
    { title: "TICKETS", subtitle: "Beli Tiket", path: "/tickets" },
    { title: "MY PASS", subtitle: "E-Ticket QR", path: "/my-tickets" },
    { title: "GOODS", subtitle: "Merch Store", path: "/shop" },
    { title: "MY ORDERS", subtitle: "Lacak Paket", path: "/orders" },
    { title: "SHOWS & LIVE", subtitle: "Siaran Virtual", path: "/shows" },
    { title: "GALLERY", subtitle: "Arsip Foto", path: "/showcase" },
    { title: "LIGHTSTICK", subtitle: "Kontrol Bluetooth", path: "/lightstick" },
    { title: "BINDER", subtitle: "Photocard 3D", path: "/binder" },
    { title: "FAN CHANT", subtitle: "Panduan Sorakan", path: "/fanchant" },
    { title: "MEET & GREET", subtitle: "Video Call 1-on-1", path: "/meet-greet" },
    { title: "PROFILE", subtitle: "Akun & Alamat", path: "/profile" },
    { title: "FAN CLUB", subtitle: "Komunitas Resmi", path: "/fans" },
  ];

  const isActivePath = (path) =>
    path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-200 border-b ${
          isScrolled
            ? "py-2.5 bg-[#FAF8F3]/95 dark:bg-[#0B0B10]/95 backdrop-blur-md border-zinc-200/90 dark:border-zinc-800 shadow-sm"
            : "py-3 sm:py-3.5 bg-[#FAF8F3]/90 dark:bg-[#0B0B10]/90 backdrop-blur-md border-zinc-200/70 dark:border-zinc-800/80"
        }`}
      >
        {/* Subtle Gold Stage Top Strip */}
        <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-amber-400 via-amber-500 to-rose-600" />

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
          {/* Official Logo */}
          <Link to="/" className="flex items-center flex-shrink-0" aria-label="H5-Revolution Home">
            <Logo size="md" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <div key={item.name} className="relative group">
                {item.isPill ? (
                  <Link
                    to={item.path}
                    className="px-4 py-2 rounded-lg text-[11px] font-black uppercase tracking-widest transition-all duration-200 bg-zinc-950 text-amber-400 hover:bg-zinc-800 dark:bg-amber-400 dark:text-zinc-950 dark:hover:bg-amber-300 shadow-sm"
                  >
                    {item.name}
                  </Link>
                ) : (
                  <Link
                    to={item.path}
                    className={`text-[11px] font-extrabold uppercase tracking-widest transition-colors flex items-center gap-1.5 py-1 relative ${
                      isActivePath(item.path)
                        ? "text-zinc-950 dark:text-amber-400"
                        : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                    }`}
                  >
                    {item.name}
                    {item.dropdown && (
                      <FaChevronDown
                        size={8}
                        className="opacity-60 group-hover:rotate-180 transition-transform duration-200"
                      />
                    )}
                    {isActivePath(item.path) && (
                      <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-amber-500 rounded-full" />
                    )}
                  </Link>
                )}

                {item.dropdown && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    <div className="bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-xl p-1.5 min-w-[210px]">
                      {item.dropdown.map((sub, idx) => (
                        <Link
                          key={idx}
                          to={sub.path}
                          className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-[11px] font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 hover:bg-amber-50 dark:hover:bg-zinc-800/80 hover:text-zinc-950 dark:hover:text-amber-400 transition-colors"
                        >
                          <span className="text-amber-600 dark:text-amber-400">{sub.icon}</span>
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 flex-shrink-0">
            {/* Quick Search Button */}
            <button
              onClick={onOpenSearch}
              aria-label={t("common.quickSearch")}
              title={`${t("common.quickSearch")} (Ctrl+K)`}
              className="flex items-center gap-1.5 h-9 px-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 hover:border-amber-500 dark:hover:border-amber-400 transition-colors text-xs cursor-pointer"
            >
              <FaSearch size={12} />
              <span className="hidden xl:inline text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                {t("nav.searchShort")}
              </span>
              <kbd className="hidden xl:inline-block px-1.5 py-0.5 text-[9px] font-mono rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400">
                Ctrl K
              </kbd>
            </button>

            {/* Language Switcher */}
            <div className="hidden md:flex items-center p-0.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
              {["id", "en", "ja"].map((lang) => (
                <button
                  key={lang}
                  onClick={() => setAppLanguage(lang)}
                  className={`px-2 py-1 rounded-md text-[10px] font-mono font-bold uppercase transition-colors cursor-pointer ${
                    currentLang === lang
                      ? "bg-zinc-900 text-amber-400 dark:bg-amber-400 dark:text-zinc-950"
                      : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>

            {/* Cart Button */}
            <button
              onClick={toggleCart}
              aria-label="Buka Keranjang Belanja"
              title="Keranjang Belanja"
              className="relative w-9 h-9 flex items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 hover:border-amber-500 dark:hover:border-amber-400 transition-colors"
            >
              <FaShoppingBag size={13} />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-600 text-white text-[10px] font-mono font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Notifications */}
            <Link
              to="/notifications"
              aria-label="Notifikasi"
              title="Notifikasi & Info Ticket War"
              className="hidden sm:flex relative w-9 h-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 hover:border-amber-500 dark:hover:border-amber-400 transition-colors"
            >
              <FaBell size={13} />
              {unreadCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-600 text-white text-[10px] font-mono font-bold flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </Link>

            {/* Profile */}
            <Link
              to="/profile"
              aria-label="Profil Member"
              title={user?.isLoggedIn ? `Profil: ${user.name}` : "Profil Member & Alamat"}
              className="hidden sm:flex relative w-9 h-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 hover:border-amber-500 dark:hover:border-amber-400 transition-colors"
            >
              <FaUser size={13} />
              {user?.isLoggedIn && (
                <span className="absolute bottom-1 right-1 w-2 h-2 rounded-full bg-emerald-500" />
              )}
            </Link>

            {/* Theme Switcher */}
            <button
              onClick={toggleTheme}
              aria-label="Ganti Mode Tampilan"
              title={isDark ? "Beralih ke Light Mode" : "Beralih ke Dark Mode"}
              className="w-9 h-9 flex items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-amber-400 hover:border-amber-500 transition-colors"
            >
              {isDark ? <FaSun size={14} /> : <FaMoon size={13} />}
            </button>

            {/* Mobile Drawer Trigger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Menu Navigasi"
              aria-expanded={isMobileMenuOpen}
              className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-950 text-white dark:bg-amber-400 dark:text-zinc-950 transition-transform active:scale-95"
            >
              {isMobileMenuOpen ? (
                <FaTimes size={16} />
              ) : (
                <div className="flex flex-col justify-between w-4 h-3.5">
                  <span className="w-full h-[2px] bg-current rounded-full" />
                  <span className="w-full h-[2px] bg-current rounded-full" />
                  <span className="w-full h-[2px] bg-current rounded-full" />
                </div>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {isMobileMenuOpen && (
              <div className="fixed inset-0 z-[99998] lg:hidden">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="fixed inset-0 bg-black/60 backdrop-blur-sm"
                  onClick={() => setIsMobileMenuOpen(false)}
                />

                <motion.div
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="fixed inset-0 z-[99999] bg-[#FAF8F3] dark:bg-[#0B0B10] flex flex-col overflow-y-auto"
                >
                  {/* Drawer Header */}
                  <div className="sticky top-0 z-10 px-4 py-3 flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 bg-[#FAF8F3]/95 dark:bg-[#0B0B10]/95 backdrop-blur-md">
                    <Logo size="sm" />
                    <button
                      onClick={() => setIsMobileMenuOpen(false)}
                      aria-label="Tutup Menu"
                      className="w-9 h-9 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white flex items-center justify-center"
                    >
                      <FaTimes size={16} />
                    </button>
                  </div>

                  {/* Quick Account Row */}
                  <div className="px-4 pt-4 pb-2 grid grid-cols-3 gap-2">
                    <Link
                      to="/notifications"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-bold text-zinc-800 dark:text-zinc-100"
                    >
                      <FaBell size={12} className="text-rose-600" /> Alerts {unreadCount > 0 ? `(${unreadCount})` : ""}
                    </Link>
                    <Link
                      to="/wishlist"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-bold text-zinc-800 dark:text-zinc-100"
                    >
                      <FaHeart size={12} className="text-rose-600" /> Wishlist
                    </Link>
                    <Link
                      to="/help"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-bold text-zinc-800 dark:text-zinc-100"
                    >
                      <FaInfoCircle size={12} className="text-amber-500" /> Bantuan
                    </Link>
                  </div>

                  {/* 2-Column Editorial Navigation Grid */}
                  <div className="p-4 grid grid-cols-2 gap-2.5">
                    {mobileGridItems.map((item, idx) => (
                      <Link
                        key={idx}
                        to={item.path}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="p-3.5 rounded-xl bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 hover:border-amber-500 dark:hover:border-amber-400 transition-colors flex flex-col justify-between min-h-[68px]"
                      >
                        <span className="text-xs font-black uppercase tracking-wider text-zinc-900 dark:text-white">
                          {item.title}
                        </span>
                        <span className="text-[10px] font-mono text-zinc-500 dark:text-zinc-400">
                          {item.subtitle}
                        </span>
                      </Link>
                    ))}
                  </div>

                  <div className="mt-auto px-4 py-6 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-500 dark:text-zinc-400">
                    <div className="flex items-center gap-1 p-0.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                      {["id", "en", "ja"].map((lang) => (
                        <button
                          key={lang}
                          onClick={() => setAppLanguage(lang)}
                          className={`px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase ${
                            currentLang === lang
                              ? "bg-zinc-900 text-amber-400 dark:bg-amber-400 dark:text-zinc-950"
                              : "text-zinc-500 dark:text-zinc-400"
                          }`}
                        >
                          {lang}
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={toggleTheme}
                      className="px-3.5 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-100 font-bold flex items-center gap-2"
                    >
                      {isDark ? <FaSun size={12} className="text-amber-400" /> : <FaMoon size={12} />}
                      <span>{isDark ? "Light Mode" : "Dark Mode"}</span>
                    </button>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
};

export default Header;
