import React, { useState } from "react";
import { useLocation, useParams, Link } from "react-router-dom";
import {
  FaTruck,
  FaBoxOpen,
  FaCheckCircle,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaCopy,
  FaCheck,
  FaArrowLeft,
  FaChevronRight,
  FaShoppingBag,
  FaStar,
  FaPrint,
  FaUndoAlt,
  FaAward,
} from "react-icons/fa";
import SEO from "../components/SEO";
import { PRODUCTS } from "../data/idolData";
import { ProductThumb } from "../components/MerchArtwork";

const TRACKING_STEPS = [
  {
    step: 1,
    title: "Pesanan Dikonfirmasi",
    desc: "Pembayaran telah diverifikasi oleh sistem H5-Revolution.",
    time: "09:15 WIB",
    location: "H5 Order Gateway",
    icon: FaCheckCircle,
  },
  {
    step: 2,
    title: "Quality Check & Packing",
    desc: "Merchandise diperiksa keasliannya dan dikemas dengan pelindung hard-box.",
    time: "10:45 WIB",
    location: "H5 Fulfillment Hub (Jakarta Barat)",
    icon: FaBoxOpen,
  },
  {
    step: 3,
    title: "Diserahkan ke Kurir",
    desc: "Paket telah diterima oleh kurir ekspedisi resmi.",
    time: "12:30 WIB",
    location: "Logistics Sorting Center",
    icon: FaTruck,
  },
  {
    step: 4,
    title: "Dalam Perjalanan",
    desc: "Paket sedang menuju hub distribusi kota tujuan.",
    time: "14:10 WIB",
    location: "Regional Transit Hub",
    icon: FaTruck,
  },
  {
    step: 5,
    title: "Diantar ke Alamat",
    desc: "Kurir sedang menuju alamat penerima.",
    time: "15:30 WIB",
    location: "Kurir Antar (Dimas Pratama)",
    icon: FaMapMarkerAlt,
  },
  {
    step: 6,
    title: "Paket Diterima",
    desc: "Paket telah diterima dengan baik di alamat tujuan.",
    time: "16:45 WIB",
    location: "Alamat Penerima",
    icon: FaCheckCircle,
  },
];

const OrderShipping = () => {
  const { orderId: paramOrderId } = useParams();
  const location = useLocation();

  const [order] = useState(() => {
    if (location.state?.order) return location.state.order;
    const saved = localStorage.getItem("h5-current-order");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return {
      orderId: paramOrderId || "H5-839201",
      items: [
        { ...PRODUCTS[0], quantity: 1, variant: "Bluetooth Sync Stage Edition" },
        { ...PRODUCTS[1], quantity: 1, variant: "Limited Edition" },
      ],
      shippingAddress: {
        name: "Reza Pratama",
        phone: "081298765432",
        address: "Jl. Sudirman No. 45, Apartemen Senayan City Tower A Lt. 12",
        city: "Jakarta Pusat, DKI Jakarta",
        postalCode: "10270",
        notes: "Packing double bubble wrap untuk photocard",
      },
      courier: { name: "Idol Express Priority", etd: "1 - 2 Hari" },
      pricing: { total: 68.5 },
      trackingNumber: "H5EX9928192038ID",
    };
  });

  const [currentStepIndex, setCurrentStepIndex] = useState(3);
  const [copiedResi, setCopiedResi] = useState(false);
  const [isReceivedConfirmed, setIsReceivedConfirmed] = useState(false);
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [userRating, setUserRating] = useState(5);
  const [reviewNote, setReviewNote] = useState("");
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const trackingNumber = order.trackingNumber || "H5EX9928192038ID";

  const handleCopyResi = () => {
    navigator.clipboard?.writeText(trackingNumber);
    setCopiedResi(true);
    setTimeout(() => setCopiedResi(false), 2000);
  };

  const handleAdvanceStep = () => {
    if (currentStepIndex < TRACKING_STEPS.length - 1) {
      const next = currentStepIndex + 1;
      setCurrentStepIndex(next);
      if (next === TRACKING_STEPS.length - 1) setIsReceivedConfirmed(true);
    }
  };

  const handleResetStep = () => {
    setCurrentStepIndex(0);
    setIsReceivedConfirmed(false);
  };

  const handleConfirmReceived = () => {
    setCurrentStepIndex(TRACKING_STEPS.length - 1);
    setIsReceivedConfirmed(true);
    setShowRatingModal(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0B0B10] text-zinc-900 dark:text-zinc-100 pt-24 pb-20 font-inter">
      <SEO title={`Status Pengiriman #${order.orderId}`} description="Pelacakan pengiriman merchandise resmi H5-Revolution." />

      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-3">
            <Link
              to="/orders"
              className="w-9 h-9 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500 flex items-center justify-center"
            >
              <FaArrowLeft size={13} />
            </Link>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-bold">
                LIVE SHIPMENT TRACKER
              </span>
              <h1 className="text-2xl sm:text-3xl font-black font-outfit uppercase tracking-tight">
                Status <span className="text-idol">Pengiriman</span>
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 rounded-full text-xs self-start sm:self-auto">
            <span className="text-zinc-400 font-mono">2. Checkout</span>
            <FaChevronRight size={9} className="text-zinc-400" />
            <span className="text-zinc-400 font-mono">3. Bayar</span>
            <FaChevronRight size={9} className="text-zinc-400" />
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-600 text-white font-black text-[11px]">
              4. Pengiriman
            </span>
          </div>
        </div>

        {/* Hero Status Card */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 shadow-sm mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-zinc-100 dark:border-zinc-800">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-2">
                <span className="px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30 text-xs font-mono font-bold">
                  {currentStepIndex === TRACKING_STEPS.length - 1 ? "PAKET TELAH SAMPAI" : "SEDANG DIKIRIM"}
                </span>
                <span className="text-xs font-mono text-zinc-400">Pesanan #{order.orderId}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black font-outfit">{TRACKING_STEPS[currentStepIndex].title}</h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">{TRACKING_STEPS[currentStepIndex].desc}</p>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 lg:w-72 shrink-0">
              <span className="text-[10px] font-mono text-zinc-400 uppercase block mb-1">Nomor Resi</span>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono font-bold text-sm truncate">{trackingNumber}</span>
                <button
                  onClick={handleCopyResi}
                  className="px-2.5 py-1 rounded-lg bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 text-xs font-mono font-bold flex items-center gap-1 cursor-pointer"
                >
                  {copiedResi ? <FaCheck size={10} /> : <FaCopy size={10} />}
                  <span>{copiedResi ? "Disalin" : "Salin"}</span>
                </button>
              </div>
              <div className="mt-2 pt-2 border-t border-zinc-200 dark:border-zinc-800 flex justify-between text-[11px] font-mono">
                <span className="text-zinc-500">Ekspedisi</span>
                <span className="font-bold">{order.courier?.name || "Idol Express"}</span>
              </div>
            </div>
          </div>

          {/* Stepper Bar */}
          <div className="py-6">
            <div className="relative">
              <div className="absolute top-5 left-0 right-0 h-1 bg-zinc-200 dark:bg-zinc-800 rounded-full" />
              <div
                className="absolute top-5 left-0 h-1 bg-amber-500 rounded-full transition-all duration-500"
                style={{ width: `${(currentStepIndex / (TRACKING_STEPS.length - 1)) * 100}%` }}
              />
              <div className="relative z-10 flex justify-between">
                {TRACKING_STEPS.map((step, idx) => {
                  const isDone = idx < currentStepIndex;
                  const isCurrent = idx === currentStepIndex;
                  const Icon = step.icon;
                  return (
                    <button
                      type="button"
                      key={step.step}
                      onClick={() => setCurrentStepIndex(idx)}
                      className="flex flex-col items-center cursor-pointer"
                    >
                      <div
                        className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 flex items-center justify-center transition-all ${
                          isDone
                            ? "bg-emerald-600 border-emerald-600 text-white"
                            : isCurrent
                            ? "bg-zinc-950 dark:bg-amber-400 border-amber-500 text-amber-400 dark:text-zinc-950 scale-110"
                            : "bg-white dark:bg-zinc-900 border-zinc-300 dark:border-zinc-700 text-zinc-400"
                        }`}
                      >
                        {isDone ? <FaCheck size={11} /> : <Icon size={12} />}
                      </div>
                      <span className={`text-[10px] font-mono mt-2 hidden sm:block max-w-[85px] text-center font-bold ${isCurrent ? "text-amber-600 dark:text-amber-400" : "text-zinc-400"}`}>
                        {step.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="font-mono text-zinc-500">Simulasi progres pengiriman kurir:</span>
            <div className="flex flex-wrap items-center gap-2">
              {currentStepIndex < TRACKING_STEPS.length - 1 ? (
                <button
                  onClick={handleAdvanceStep}
                  className="px-3.5 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 font-mono font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <FaTruck size={11} /> Lanjutkan Tahap
                </button>
              ) : (
                <button
                  onClick={handleResetStep}
                  className="px-3.5 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 font-mono text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <FaUndoAlt size={10} /> Reset Simulasi
                </button>
              )}

              {!isReceivedConfirmed && (
                <button
                  onClick={handleConfirmReceived}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-mono font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <FaCheckCircle size={11} /> Konfirmasi Terima
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 rounded-3xl bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 shadow-sm">
              <h3 className="text-base font-black font-outfit uppercase tracking-wider mb-5">
                Riwayat Pelacakan
              </h3>
              <div className="space-y-4">
                {TRACKING_STEPS.slice(0, currentStepIndex + 1)
                  .reverse()
                  .map((cp, idx) => (
                    <div key={cp.step} className="flex items-start gap-3.5">
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-1 ${
                          idx === 0
                            ? "bg-amber-400 text-zinc-950"
                            : "bg-zinc-100 dark:bg-zinc-800 text-emerald-500"
                        }`}
                      >
                        <FaCheck size={10} />
                      </div>
                      <div className="flex-1 p-3.5 rounded-2xl bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                        <div className="flex justify-between gap-2 mb-1">
                          <h4 className="text-xs font-bold">{cp.title}</h4>
                          <span className="text-[10px] font-mono text-zinc-400">{cp.time}</span>
                        </div>
                        <p className="text-xs text-zinc-600 dark:text-zinc-400">{cp.desc}</p>
                        <p className="text-[10px] font-mono text-amber-600 dark:text-amber-400 mt-1.5 flex items-center gap-1">
                          <FaMapMarkerAlt size={9} /> {cp.location}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-full bg-zinc-950 text-amber-400 flex items-center justify-center font-black text-base shrink-0">
                  DP
                </div>
                <div>
                  <h4 className="font-bold text-sm">Dimas Pratama</h4>
                  <p className="text-xs text-zinc-500">Idol Express Courier • B 4921 REV</p>
                  <div className="flex items-center gap-1 text-amber-500 text-xs mt-0.5">
                    <FaStar size={10} /><FaStar size={10} /><FaStar size={10} /><FaStar size={10} /><FaStar size={10} />
                    <span className="text-zinc-400 text-[10px] ml-1">(4.98)</span>
                  </div>
                </div>
              </div>
              <a
                href={`tel:${order.shippingAddress?.phone || "081298765432"}`}
                className="px-4 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 font-mono text-xs font-bold flex items-center gap-2"
              >
                <FaPhoneAlt size={10} className="text-amber-500" /> Hubungi Kurir
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-3xl bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800">
              <h3 className="text-sm font-black font-outfit uppercase tracking-wider mb-3 flex items-center gap-2">
                <FaMapMarkerAlt className="text-amber-500" size={13} /> Alamat Penerima
              </h3>
              <div className="space-y-1.5 text-xs">
                <p className="font-bold text-sm">{order.shippingAddress?.name}</p>
                <p className="font-mono text-amber-600 dark:text-amber-400">{order.shippingAddress?.phone}</p>
                <p className="text-zinc-600 dark:text-zinc-400">{order.shippingAddress?.address}</p>
                <p className="text-zinc-500 font-mono">
                  {order.shippingAddress?.city} ({order.shippingAddress?.postalCode})
                </p>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-black font-outfit uppercase tracking-wider flex items-center gap-2">
                  <FaBoxOpen className="text-amber-500" size={13} /> Isi Paket
                </h3>
                <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                  <FaAward size={11} /> AUTHENTIC
                </span>
              </div>

              <div className="space-y-3 mb-4">
                {order.items?.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 p-2.5 rounded-xl bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                    <div className="w-11 h-11 rounded-lg overflow-hidden shrink-0">
                      <ProductThumb item={item} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold truncate">{item.name}</h4>
                      <div className="flex justify-between text-[11px] font-mono text-zinc-500 mt-0.5">
                        <span>Qty: {item.quantity}</span>
                        <span className="font-bold text-zinc-900 dark:text-white">{item.price}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex justify-between text-xs">
                <span className="text-zinc-500">Total Lunas</span>
                <span className="font-mono font-black text-sm text-amber-600 dark:text-amber-400">
                  ${order.pricing?.total?.toFixed(2) || "68.50"}
                </span>
              </div>
            </div>

            <div className="space-y-2.5">
              <Link
                to="/shop"
                className="w-full py-3.5 rounded-xl bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2"
              >
                <FaShoppingBag size={12} /> Belanja Merchandise Lainnya
              </Link>
              <button
                onClick={() => window.print()}
                className="w-full py-3 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 font-mono text-xs flex items-center justify-center gap-2 cursor-pointer"
              >
                <FaPrint size={11} /> Cetak Bukti Resi
              </button>
            </div>
          </div>
        </div>
      </div>

      {showRatingModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="max-w-md w-full bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 shadow-2xl text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-400 text-zinc-950 flex items-center justify-center mx-auto">
              <FaCheckCircle size={24} />
            </div>
            <h3 className="text-xl font-black font-outfit">Pesanan Selesai</h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Terima kasih telah berbelanja merchandise resmi H5-Revolution. Berikan penilaian Anda:
            </p>
            <div className="flex justify-center gap-2 py-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setUserRating(star)}
                  className={`text-2xl ${star <= userRating ? "text-amber-400" : "text-zinc-300 dark:text-zinc-700"}`}
                >
                  ★
                </button>
              ))}
            </div>
            <textarea
              rows={2}
              value={reviewNote}
              onChange={(e) => setReviewNote(e.target.value)}
              placeholder="Tulis ulasan Anda..."
              className="w-full bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-3 text-xs outline-none"
            />
            {reviewSubmitted ? (
              <p className="text-xs font-bold text-emerald-600">Ulasan tersimpan. Terima kasih!</p>
            ) : (
              <button
                onClick={() => {
                  setReviewSubmitted(true);
                  setTimeout(() => setShowRatingModal(false), 900);
                }}
                className="w-full py-3 rounded-xl bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 font-black text-xs uppercase tracking-widest cursor-pointer"
              >
                Kirim Ulasan
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderShipping;
