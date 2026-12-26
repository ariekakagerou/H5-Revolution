import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaBell, FaCheck, FaTrash, FaArrowLeft } from "react-icons/fa";
import SEO from "../components/SEO";
import { useAppData } from "../contexts/AppDataContext";

const Notifications = () => {
  const {
    notifications,
    unreadCount,
    markAllNotificationsRead,
    deleteNotification,
  } = useAppData();
  const [filterType, setFilterType] = useState("ALL");

  const handleMarkAllRead = () => {
    markAllNotificationsRead();
  };

  const handleDelete = (id) => {
    deleteNotification(id);
  };

  const filteredNotifs = notifications.filter((n) =>
    filterType === "ALL" ? true : n.type === filterType
  );

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0B0B10] text-zinc-900 dark:text-zinc-100 pt-24 pb-20 font-inter">
      <SEO title="Pusat Notifikasi" description="Pemberitahuan tiket konser, status pengiriman, dan pesan member H5-Revolution." />

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-3">
            <Link
              to="/profile"
              className="w-9 h-9 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500 flex items-center justify-center"
            >
              <FaArrowLeft size={13} />
            </Link>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 font-bold flex items-center gap-1.5">
                <FaBell size={10} /> LIVE FAN ALERTS
              </span>
              <h1 className="text-2xl sm:text-3xl font-black font-outfit uppercase tracking-tight">
                Notifikasi <span className="text-idol">Penting</span>
              </h1>
            </div>
          </div>

          {unreadCount > 0 && (
            <button
              onClick={handleMarkAllRead}
              className="px-4 py-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 font-mono text-xs font-bold flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
            >
              <FaCheck size={11} className="text-emerald-500" />
              <span>Tandai Dibaca ({unreadCount})</span>
            </button>
          )}
        </div>

        <div className="flex gap-2 mb-6 overflow-x-auto no-scrollbar pb-1">
          {[
            { id: "ALL", label: "Semua" },
            { id: "TICKET_WAR", label: "Tiket Konser" },
            { id: "SHIPPING", label: "Pengiriman" },
            { id: "IDOL_MESSAGE", label: "Pesan Member" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilterType(tab.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
                filterType === tab.id
                  ? "bg-zinc-950 text-amber-400 dark:bg-amber-400 dark:text-zinc-950"
                  : "bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {filteredNotifs.length === 0 ? (
          <div className="p-16 rounded-3xl bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 text-center space-y-3">
            <FaBell className="mx-auto text-3xl text-zinc-400" />
            <h3 className="font-bold text-base">Belum Ada Notifikasi Baru</h3>
            <p className="text-xs text-zinc-500">Info pengiriman dan pengumuman konser akan muncul di sini.</p>
          </div>
        ) : (
          <div className="space-y-3.5">
            {filteredNotifs.map((item) => (
              <div
                key={item.id}
                className={`p-5 rounded-2xl border transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  !item.isRead
                    ? "bg-white dark:bg-[#14141C] border-amber-500/70 shadow-sm"
                    : "bg-white/70 dark:bg-[#14141C]/60 border-zinc-200 dark:border-zinc-800"
                }`}
              >
                <div className="space-y-1.5 max-w-xl">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-[9px] font-mono font-bold uppercase text-amber-700 dark:text-amber-300">
                      {item.type}
                    </span>
                    <span className="text-[10px] font-mono text-zinc-400">{item.time}</span>
                    {!item.isRead && <span className="w-2 h-2 rounded-full bg-rose-600" />}
                  </div>
                  <h4 className="font-bold text-sm">{item.title}</h4>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">{item.message}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    to={item.link}
                    className="px-3.5 py-2 rounded-xl bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 font-bold text-xs uppercase tracking-wider"
                  >
                    {item.linkText}
                  </Link>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="p-2 text-zinc-400 hover:text-rose-600 rounded-lg cursor-pointer"
                    title="Hapus"
                  >
                    <FaTrash size={11} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Notifications;
