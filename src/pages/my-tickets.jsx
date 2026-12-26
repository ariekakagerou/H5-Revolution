import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaTicketAlt,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaClock,
  FaDownload,
  FaStar,
  FaArrowLeft,
  FaCheckCircle,
} from "react-icons/fa";
import SEO from "../components/SEO";
import { useAppData } from "../contexts/AppDataContext";
import { QrMatrix } from "../components/QrMatrix";
import HoloTiltCard from "../components/HoloTiltCard";

const MyTickets = () => {
  const { myTickets } = useAppData();
  const [selectedTicketIndex, setSelectedTicketIndex] = useState(0);
  const activeTicket = myTickets[selectedTicketIndex] || myTickets[0];

  if (!activeTicket) {
    return (
      <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0B0B10] text-zinc-900 dark:text-zinc-100 pt-28 pb-20 px-4 flex flex-col items-center justify-center text-center">
        <FaTicketAlt className="text-4xl text-amber-500 mb-4" />
        <h1 className="text-2xl font-black font-outfit uppercase mb-2">Belum Ada E-Ticket Aktif</h1>
        <p className="text-xs text-zinc-500 max-w-sm mb-6">
          Beli tiket konser atau pertunjukan teater resmi, dan E-Ticket QR pass Anda akan terbit otomatis di sini setelah pembayaran terverifikasi.
        </p>
        <Link
          to="/tickets"
          className="px-6 py-3 rounded-xl bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 font-black text-xs uppercase tracking-widest"
        >
          Lihat Jadwal Konser
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0B0B10] text-zinc-900 dark:text-zinc-100 pt-24 pb-20 font-inter">
      <SEO title="E-Ticket Digital Pass H5-Revolution" description="Akses tiket digital konser dan teater resmi H5-Revolution." />

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-3">
            <Link
              to="/tickets"
              className="w-9 h-9 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500 flex items-center justify-center"
            >
              <FaArrowLeft size={13} />
            </Link>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 font-bold">
                3D HOLOGRAPHIC CONCERT PASS
              </span>
              <h1 className="text-2xl sm:text-3xl font-black font-outfit uppercase tracking-tight">
                E-Ticket <span className="text-idol">Digital Pass</span>
              </h1>
            </div>
          </div>

          <button
            onClick={() => window.print()}
            className="px-4 py-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 font-mono text-xs font-bold flex items-center gap-2 self-start sm:self-auto cursor-pointer"
          >
            <FaDownload size={11} className="text-amber-500" /> Download PDF Pass
          </button>
        </div>

        {/* Selector */}
        <div className="flex gap-2.5 mb-6 overflow-x-auto no-scrollbar pb-1">
          {myTickets.map((tkt, idx) => (
            <button
              key={tkt.ticketId}
              onClick={() => setSelectedTicketIndex(idx)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-2 transition-colors ${
                selectedTicketIndex === idx
                  ? "bg-zinc-950 text-amber-400 dark:bg-amber-400 dark:text-zinc-950"
                  : "bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"
              }`}
            >
              <FaTicketAlt size={12} />
              <span>{tkt.eventType}: {tkt.tier}</span>
            </button>
          ))}
        </div>

        {/* E-Ticket Card */}
        <div className="rounded-3xl bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
          <div className="px-6 sm:px-8 py-4 bg-zinc-950 text-white flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-md bg-amber-400 text-zinc-950 font-mono font-black text-[10px]">
                {activeTicket.eventType}
              </span>
              <span className="px-3 py-1 rounded-md bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-mono font-bold text-[10px] flex items-center gap-1">
                <FaCheckCircle size={9} /> {activeTicket.status}
              </span>
            </div>
            <span className="font-mono text-xs text-zinc-400">
              ID: <strong className="text-white">{activeTicket.ticketId}</strong>
            </span>
          </div>

          <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 space-y-5">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 font-bold block mb-1">
                  OFFICIAL EVENT PASS
                </span>
                <h2 className="text-xl sm:text-2xl font-black font-outfit leading-tight">
                  {activeTicket.eventTitle}
                </h2>
                <div className="inline-flex items-center gap-1.5 mt-2 px-3 py-1 rounded-lg bg-amber-50 dark:bg-amber-400/10 border border-amber-200 dark:border-amber-400/30 text-amber-800 dark:text-amber-300 font-mono text-xs font-bold">
                  <FaStar size={10} /> {activeTicket.tier}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                  <span className="text-[10px] font-mono text-zinc-400 uppercase flex items-center gap-1 mb-0.5">
                    <FaCalendarAlt size={10} className="text-amber-500" /> Tanggal
                  </span>
                  <p className="text-xs font-bold">{activeTicket.date}</p>
                </div>
                <div className="p-3 rounded-xl bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                  <span className="text-[10px] font-mono text-zinc-400 uppercase flex items-center gap-1 mb-0.5">
                    <FaClock size={10} className="text-amber-500" /> Waktu
                  </span>
                  <p className="text-xs font-bold">{activeTicket.time}</p>
                </div>
                <div className="sm:col-span-2 p-3 rounded-xl bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                  <span className="text-[10px] font-mono text-zinc-400 uppercase flex items-center gap-1 mb-0.5">
                    <FaMapMarkerAlt size={10} className="text-rose-500" /> Venue
                  </span>
                  <p className="text-xs font-bold">{activeTicket.venue}</p>
                  <p className="text-[11px] text-zinc-500">{activeTicket.city}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div className="p-3 rounded-xl bg-zinc-950 text-white text-center">
                  <span className="text-[9px] font-mono text-zinc-400 uppercase block">Gate</span>
                  <span className="font-mono font-black text-xs text-amber-400">{activeTicket.gate}</span>
                </div>
                <div className="p-3 rounded-xl bg-zinc-950 text-white text-center">
                  <span className="text-[9px] font-mono text-zinc-400 uppercase block">Section</span>
                  <span className="font-mono font-black text-xs">{activeTicket.section}</span>
                </div>
                <div className="p-3 rounded-xl bg-zinc-950 text-white text-center">
                  <span className="text-[9px] font-mono text-zinc-400 uppercase block">Seat</span>
                  <span className="font-mono font-black text-xs text-amber-400">{activeTicket.seat}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex justify-between text-xs">
                <div>
                  <span className="text-[10px] uppercase text-zinc-400 block">Pemegang Tiket</span>
                  <strong>{activeTicket.holderName}</strong>
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase text-zinc-400 block">ID Terdaftar</span>
                  <span className="font-mono">{activeTicket.identityId}</span>
                </div>
              </div>
            </div>

            {/* Tactile 3D Holographic VIP Pass */}
            <div className="md:col-span-5">
              <HoloTiltCard
                rarity={selectedTicketIndex === 0 ? "UR" : "VIP"}
                maxTilt={11}
                scale={1.02}
                className="rounded-2xl cursor-pointer"
              >
                <div className="flex flex-col items-center justify-center p-6 rounded-2xl bg-zinc-950 text-white border-2 border-amber-400/50 text-center shadow-xl">
                  <div className="w-8 h-1.5 rounded-full bg-zinc-700 mb-3" title="Lanyard Slot" />
                  <span className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-wider mb-3">
                    SCAN AT VENUE GATE
                  </span>
                  <div className="p-3 bg-white rounded-2xl shadow-sm border border-zinc-200 mb-3">
                    <QrMatrix value={`${activeTicket.ticketId}-${activeTicket.barcodeValue}`} className="w-36 h-36" />
                  </div>
                  <span className="font-mono text-[11px] text-amber-300 tracking-[0.18em]">
                    {activeTicket.barcodeValue}
                  </span>
                  <p className="text-[10px] text-zinc-400 mt-3 leading-relaxed">
                    Miringkan pass untuk memverifikasi lapisan hologram resmi H5-Revolution.
                  </p>
                </div>
              </HoloTiltCard>
            </div>
          </div>

          <div className="p-6 bg-[#FAF8F3] dark:bg-zinc-900/60 border-t border-zinc-200 dark:border-zinc-800">
            <h4 className="text-xs font-mono font-black uppercase tracking-wider flex items-center gap-2 mb-3">
              <FaStar className="text-amber-500" size={11} />
              Fasilitas Tiket ({activeTicket.tier})
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {activeTicket.perks.map((perk, i) => (
                <div key={i} className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300">
                  <FaCheckCircle className="text-emerald-500 shrink-0" size={11} />
                  <span>{perk}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyTickets;
