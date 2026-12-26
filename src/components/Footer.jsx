import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FaXTwitter, FaYoutube, FaTiktok, FaInstagram } from "react-icons/fa6";
import Logo from "./Logo";

const Footer = () => {
  const { t } = useTranslation();

  const navColumns = [
    {
      title: t("footer.groupStage"),
      links: [
        { label: t("nav.home"), to: "/" },
        { label: t("nav.members"), to: "/members" },
        { label: t("nav.theater"), to: "/theater" },
        { label: t("nav.shows"), to: "/shows" },
        { label: t("nav.events"), to: "/events" },
      ],
    },
    {
      title: t("footer.storeTickets"),
      links: [
        { label: t("nav.goods"), to: "/shop" },
        { label: t("common.getTickets"), to: "/tickets" },
        { label: "E-Ticket QR", to: "/my-tickets" },
        { label: "Order History", to: "/orders" },
        { label: "Wishlist", to: "/wishlist" },
      ],
    },
    {
      title: t("footer.fanExperience"),
      links: [
        { label: t("nav.fanClub"), to: "/fans" },
        { label: "Lightstick Sync", to: "/lightstick" },
        { label: "Photocard Binder", to: "/binder" },
        { label: "Fan Chant Guide", to: "/fanchant" },
        { label: "Meet & Greet", to: "/meet-greet" },
      ],
    },
    {
      title: t("footer.supportInfo"),
      links: [
        { label: t("nav.about"), to: "/about" },
        { label: "Showcase", to: "/showcase" },
        { label: "Notifications", to: "/notifications" },
        { label: "Help & Warranty", to: "/help" },
        { label: "Legal Center", to: "/legal" },
      ],
    },
  ];

  const socialLinks = [
    { icon: FaXTwitter, label: "X / Twitter", href: "https://twitter.com" },
    { icon: FaInstagram, label: "Instagram", href: "https://instagram.com" },
    { icon: FaYoutube, label: "YouTube", href: "https://youtube.com" },
    { icon: FaTiktok, label: "TikTok", href: "https://tiktok.com" },
  ];

  return (
    <footer className="bg-[#F3EFE6] dark:bg-[#09090D] text-zinc-900 dark:text-zinc-100 border-t border-zinc-200 dark:border-zinc-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-zinc-300/70 dark:border-zinc-800">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block" aria-label="H5-Revolution Home">
              <Logo size="lg" />
            </Link>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-sm">
              {t("footer.desc")}
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              {socialLinks.map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-lg border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:border-amber-500 hover:text-amber-600 dark:hover:text-amber-400 flex items-center justify-center transition-colors"
                >
                  <social.icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Sitemap Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {navColumns.map((col) => (
              <div key={col.title}>
                <h3 className="text-[11px] font-mono font-bold uppercase tracking-widest text-zinc-900 dark:text-amber-400 mb-3.5">
                  {col.title}
                </h3>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
          <span>© 2026 H5-REVOLUTION ENTERTAINMENT. ALL RIGHTS RESERVED.</span>
          <div className="flex items-center gap-5">
            <Link to="/legal" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/legal" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link to="/help" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
