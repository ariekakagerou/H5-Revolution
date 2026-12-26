import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAppData } from "../contexts/AppDataContext";
import {
  FaHouse,
  FaUsers,
  FaMasksTheater,
  FaBagShopping,
  FaUser,
} from "react-icons/fa6";

const MobileBottomNav = () => {
  const { pathname } = useLocation();
  const { t } = useTranslation();
  const { unreadCount } = useAppData();

  if (pathname === "/login") return null;

  const tabs = [
    { to: "/", label: t("nav.home"), icon: FaHouse, match: (p) => p === "/" },
    {
      to: "/members",
      label: t("nav.members"),
      icon: FaUsers,
      match: (p) => p.startsWith("/member"),
    },
    {
      to: "/theater",
      label: t("nav.theater"),
      icon: FaMasksTheater,
      match: (p) => p.startsWith("/theater") || p.startsWith("/shows"),
    },
    {
      to: "/shop",
      label: t("nav.goods"),
      icon: FaBagShopping,
      match: (p) => p.startsWith("/shop") || p.startsWith("/product"),
    },
    {
      to: "/profile",
      label: t("nav.profile"),
      icon: FaUser,
      match: (p) => p.startsWith("/profile") || p.startsWith("/my-tickets") || p.startsWith("/orders"),
      showDot: unreadCount > 0,
    },
  ];

  return (
    <nav
      aria-label="Navigasi seluler"
      className="lg:hidden print:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FAF8F3]/95 dark:bg-[#0B0B10]/95 backdrop-blur-md border-t border-gray-200 dark:border-white/10"
    >
      <div className="grid grid-cols-5 h-16 max-w-lg mx-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = tab.match(pathname);
          return (
            <Link
              key={tab.to}
              to={tab.to}
              className={`relative flex flex-col items-center justify-center gap-1 text-[10px] font-bold transition-colors ${
                active
                  ? "text-amber-600 dark:text-amber-400"
                  : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
              }`}
            >
              {active && (
                <span className="absolute top-0 w-8 h-0.5 rounded-full bg-amber-500" />
              )}
              <span className="relative">
                <Icon className="text-base" />
                {tab.showDot && (
                  <span className="absolute -top-0.5 -right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-[#FAF8F3] dark:ring-[#0B0B10]" />
                )}
              </span>
              <span className="truncate max-w-[64px]">{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default MobileBottomNav;
