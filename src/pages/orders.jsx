import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaShoppingBag,
  FaTruck,
  FaClock,
  FaCheckCircle,
  FaBoxOpen,
  FaSearch,
  FaFileInvoice,
  FaArrowLeft,
} from "react-icons/fa";
import SEO from "../components/SEO";
import { useAppData } from "../contexts/AppDataContext";
import { ProductThumb } from "../components/MerchArtwork";

const Orders = () => {
  const navigate = useNavigate();
  const { orders } = useAppData();
  const [filterStatus, setFilterStatus] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const getStatusBadge = (status) => {
    switch (status) {
      case "WAITING_PAYMENT":
        return {
          label: "Menunggu Pembayaran",
          color: "bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-500/30",
          icon: FaClock,
        };
      case "PAID":
        return {
          label: "Pembayaran Lunas",
          color: "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30",
          icon: FaCheckCircle,
        };
      case "IN_TRANSIT":
      case "SHIPPED":
        return {
          label: "Sedang Dikirim",
          color: "bg-sky-50 dark:bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-200 dark:border-sky-500/30",
          icon: FaTruck,
        };
      case "DELIVERED":
        return {
          label: "Pesanan Selesai",
          color: "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30",
          icon: FaCheckCircle,
        };
      default:
        return {
          label: status,
          color: "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700",
          icon: FaBoxOpen,
        };
    }
  };

  const filteredOrders = orders.filter((o) => {
    if (filterStatus === "WAITING_PAYMENT" && o.status !== "WAITING_PAYMENT") return false;
    if (filterStatus === "SHIPPED" && o.status !== "IN_TRANSIT" && o.status !== "SHIPPED" && o.status !== "PAID") return false;
    if (filterStatus === "DELIVERED" && o.status !== "DELIVERED") return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchId = o.orderId.toLowerCase().includes(q);
      const matchItem = o.items?.some((it) => it.name.toLowerCase().includes(q));
      if (!matchId && !matchItem) return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0B0B10] text-zinc-900 dark:text-zinc-100 pt-24 pb-20 font-inter">
      <SEO title="Riwayat Pesanan Saya" description="Pantau status seluruh pesanan merchandise resmi H5-Revolution." />

      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-3">
            <Link
              to="/shop"
              className="w-9 h-9 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500 flex items-center justify-center"
            >
              <FaArrowLeft size={13} />
            </Link>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 font-bold">
                MY OFFICIAL PURCHASES
              </span>
              <h1 className="text-2xl sm:text-3xl font-black font-outfit uppercase tracking-tight">
                Riwayat <span className="text-idol">Pesanan</span>
              </h1>
            </div>
          </div>

          <Link
            to="/shop"
            className="px-4 py-2.5 rounded-xl bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 font-black text-xs uppercase tracking-wider flex items-center gap-2 self-start sm:self-auto"
          >
            <FaShoppingBag size={12} /> Belanja Merch Baru
          </Link>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {[
              { id: "ALL", label: "Semua Pesanan" },
              { id: "WAITING_PAYMENT", label: "Menunggu Bayar" },
              { id: "SHIPPED", label: "Sedang Dikirim" },
              { id: "DELIVERED", label: "Selesai" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilterStatus(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap ${
                  filterStatus === tab.id
                    ? "bg-zinc-950 text-amber-400 dark:bg-amber-400 dark:text-zinc-950"
                    : "bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative sm:w-64">
            <FaSearch className="absolute left-3 top-3 text-zinc-400" size={11} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari ID / produk..."
              className="w-full bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 rounded-xl pl-8 pr-3 py-2 text-xs focus:border-amber-500 outline-none"
            />
          </div>
        </div>

        {/* List */}
        {filteredOrders.length === 0 ? (
          <div className="p-12 rounded-3xl bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 text-center space-y-3">
            <FaBoxOpen className="mx-auto text-3xl text-zinc-400" />
            <h3 className="font-bold text-base">Tidak Ada Pesanan Ditemukan</h3>
            <Link to="/shop" className="inline-block px-5 py-2.5 rounded-xl bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 font-bold text-xs uppercase">
              Lihat Katalog Merchandise
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => {
              const badge = getStatusBadge(order.status);
              const BadgeIcon = badge.icon;
              const formattedDate = new Date(order.orderDate).toLocaleDateString("id-ID", {
                day: "numeric",
                month: "short",
                year: "numeric",
              });

              return (
                <div
                  key={order.orderId}
                  className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 shadow-sm"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-4 border-b border-zinc-100 dark:border-zinc-800">
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-bold text-sm text-amber-600 dark:text-amber-400">
                        #{order.orderId}
                      </span>
                      <span className="text-xs text-zinc-400 font-mono">{formattedDate}</span>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold border inline-flex items-center gap-1.5 w-fit ${badge.color}`}>
                      <BadgeIcon size={10} /> {badge.label}
                    </span>
                  </div>

                  <div className="space-y-3 mb-4">
                    {order.items?.map((item) => (
                      <div key={item.id} className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-zinc-200 dark:border-zinc-700">
                            <ProductThumb item={item} className="w-full h-full object-cover" />
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-xs font-bold truncate">{item.name}</h4>
                            {item.variant && <p className="text-[10px] text-zinc-500 truncate">{item.variant}</p>}
                            <span className="text-[10px] font-mono text-zinc-400">Qty: {item.quantity}</span>
                          </div>
                        </div>
                        <span className="font-mono font-bold text-xs shrink-0">{item.price}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] text-zinc-400 uppercase block">Total Tagihan</span>
                      <span className="font-mono font-black text-lg text-amber-600 dark:text-amber-400">
                        ${order.pricing?.total?.toFixed(2) || "45.00"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {order.status === "WAITING_PAYMENT" ? (
                        <button
                          onClick={() => navigate(`/order-payment/${order.orderId}`, { state: { order } })}
                          className="px-4 py-2 rounded-xl bg-amber-400 text-zinc-950 font-black text-xs uppercase tracking-wider cursor-pointer"
                        >
                          Bayar Sekarang
                        </button>
                      ) : (
                        <button
                          onClick={() => navigate(`/order-shipping/${order.orderId}`, { state: { order } })}
                          className="px-4 py-2 rounded-xl bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                        >
                          <FaTruck size={11} /> Lacak Pengiriman
                        </button>
                      )}

                      <Link
                        to={`/invoice/${order.orderId}`}
                        state={{ order }}
                        className="px-3 py-2 rounded-xl bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-mono flex items-center gap-1.5"
                      >
                        <FaFileInvoice size={11} /> Invoice
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
