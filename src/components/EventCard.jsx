import React from "react";
import { Link } from "react-router-dom";
import { FaCalendarAlt, FaMapMarkerAlt, FaTicketAlt } from "react-icons/fa";

const EventCard = ({ id = 1, title, date, location, image, type, ticketPrice, status }) => {
  const getStatusStyle = (st) => {
    switch (st?.toLowerCase()) {
      case "sold-out":
        return "bg-rose-600 text-white";
      case "limited":
        return "bg-amber-400 text-zinc-950";
      case "available":
        return "bg-emerald-500 text-white";
      default:
        return "bg-zinc-900 text-white";
    }
  };

  const getStatusText = (st) => {
    switch (st?.toLowerCase()) {
      case "sold-out":
        return "SOLD OUT";
      case "limited":
        return "LIMITED";
      case "available":
        return "AVAILABLE";
      default:
        return "UPCOMING";
    }
  };

  return (
    <div className="group flex flex-col bg-white dark:bg-[#14141C] rounded-2xl border border-zinc-200 dark:border-zinc-800 hover:border-amber-500 overflow-hidden shadow-sm transition-all duration-300 w-full max-w-sm mx-auto hover:-translate-y-1">
      <div className="relative h-48 bg-zinc-900 overflow-hidden">
        {image && (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {type && (
          <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-black/70 text-amber-300 border border-white/15">
            {type}
          </div>
        )}

        {status && (
          <div className={`absolute top-3 right-3 px-2.5 py-0.5 rounded-md text-[10px] font-mono font-black tracking-wider ${getStatusStyle(status)}`}>
            {getStatusText(status)}
          </div>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div className="mb-4">
          <h3 className="text-base font-black text-zinc-900 dark:text-white mb-3 line-clamp-2 leading-snug">
            {title}
          </h3>

          <div className="flex items-center gap-2 mb-1.5 text-xs text-zinc-600 dark:text-zinc-400">
            <FaCalendarAlt className="text-amber-500 shrink-0" size={11} />
            <span className="font-mono">{date}</span>
          </div>

          <div className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
            <FaMapMarkerAlt className="text-rose-500 shrink-0" size={11} />
            <span className="line-clamp-1">{location}</span>
          </div>
        </div>

        <div>
          {ticketPrice && (
            <div className="flex items-center justify-between mb-4 p-2.5 bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl">
              <span className="text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-wider">
                Harga Tiket
              </span>
              <span className="font-mono font-black text-sm text-amber-600 dark:text-amber-400">
                {ticketPrice}
              </span>
            </div>
          )}

          <Link
            to={`/tickets/${id}`}
            className="shimmer-btn w-full bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 font-black text-xs uppercase tracking-[0.18em] py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors"
          >
            <FaTicketAlt size={12} />
            <span>Detail Event</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
