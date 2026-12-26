import React, { useState, useEffect } from "react";
import { useLocation, useNavigate, useParams, Link } from "react-router-dom";
import {
  FaClock,
  FaCopy,
  FaCheckCircle,
  FaQrcode,
  FaUniversity,
  FaChevronRight,
  FaChevronDown,
  FaChevronUp,
  FaArrowLeft,
  FaCheck,
} from "react-icons/fa";
import SEO from "../components/SEO";
import { useCart } from "../contexts/CartContext";
import { useAppData } from "../contexts/AppDataContext";
import { PRODUCTS } from "../data/idolData";
import { ProductThumb } from "../components/MerchArtwork";
import { QrMatrix } from "../components/QrMatrix";

const OrderPayment = () => {
  const { orderId: paramOrderId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { clearCart } = useCart();
  const { orders, markOrderPaid } = useAppData();

  const [order] = useState(() => {
    if (location.state?.order) return location.state.order;
    if (paramOrderId) {
      const matched = orders.find((o) => o.orderId === paramOrderId);
      if (matched) return matched;
    }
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
      orderDate: new Date().toISOString(),
      items: [{ ...PRODUCTS[0], quantity: 1 }],
      shippingAddress: {
        name: "Reza Pratama",
        phone: "081298765432",
        address: "Jl. Sudirman No. 45, Apartemen Senayan City",
        city: "Jakarta Pusat, DKI Jakarta",
        postalCode: "10270",
      },
      courier: { name: "Idol Express Priority", etd: "1 - 2 Hari", price: 8.0 },
      paymentMethod: { id: "qris", name: "QRIS Instant Pay", category: "Instant QR", fee: 0 },
      pricing: { subtotal: 45.0, shipping: 8.0, discount: 6.75, insurance: 1.0, paymentFee: 0, total: 47.25 },
      status: "WAITING_PAYMENT",
      trackingNumber: "H5EX8930192834ID",
    };
  });

  const [timeLeft, setTimeLeft] = useState(24 * 3600 - 15);
  const [copiedField, setCopiedField] = useState(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [activeInstructionTab, setActiveInstructionTab] = useState("m-banking");
  const [isSummaryExpanded, setIsSummaryExpanded] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTimer = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const handleCopy = (text, fieldName) => {
    navigator.clipboard?.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const virtualAccountNumber =
    "88019" + (order.orderId ? order.orderId.replace(/\D/g, "").padStart(8, "0") : "83920194");

  const handleSimulatePaymentSuccess = () => {
    setIsSimulating(true);
    setTimeout(() => {
      const updatedOrder = markOrderPaid(order) || {
        ...order,
        status: "PAID",
        paidAt: new Date().toISOString(),
      };
      localStorage.setItem("h5-current-order", JSON.stringify(updatedOrder));
      clearCart();
      navigate(`/order-shipping/${updatedOrder.orderId}`, { state: { order: updatedOrder } });
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0B0B10] text-zinc-900 dark:text-zinc-100 pt-24 pb-20 font-inter">
      <SEO title={`Pembayaran #${order.orderId}`} description="Instruksi pembayaran pesanan resmi H5-Revolution." />

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Stepper */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8 pb-4 border-b border-zinc-200 dark:border-zinc-800">
          <Link to="/checkout" className="flex items-center gap-2 text-xs font-mono text-zinc-500 hover:text-zinc-900 dark:hover:text-white">
            <FaArrowLeft size={10} /> Kembali ke Checkout
          </Link>
          <div className="flex items-center gap-2 bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 rounded-full text-xs">
            <span className="text-zinc-400 font-mono">2. Checkout</span>
            <FaChevronRight size={9} className="text-zinc-400" />
            <span className="px-2.5 py-0.5 rounded-full bg-zinc-950 dark:bg-amber-400 text-amber-400 dark:text-zinc-950 font-black text-[11px]">
              3. Pembayaran
            </span>
            <FaChevronRight size={9} className="text-zinc-400" />
            <span className="text-zinc-400 font-mono">4. Pengiriman</span>
          </div>
        </div>

        {/* Countdown Banner */}
        <div className="p-5 rounded-2xl bg-amber-50 dark:bg-amber-400/10 border border-amber-200 dark:border-amber-400/30 mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-zinc-950 flex items-center justify-center shrink-0">
              <FaClock size={16} />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-700 dark:text-amber-300 font-bold block">
                MENUNGGU PEMBAYARAN
              </span>
              <p className="text-xs text-zinc-700 dark:text-zinc-300">
                Selesaikan transaksi sebelum batas waktu agar pesanan tidak kedaluwarsa.
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 border border-amber-200 dark:border-zinc-700 px-4 py-2 rounded-xl text-center shrink-0">
            <span className="text-[10px] font-mono text-zinc-400 uppercase block">Sisa Waktu</span>
            <span className="font-mono font-black text-xl text-amber-600 dark:text-amber-400">
              {formatTimer(timeLeft)}
            </span>
          </div>
        </div>

        {/* Main Card */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-6 border-b border-zinc-100 dark:border-zinc-800">
            <div className="p-4 rounded-2xl bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
              <span className="text-[10px] font-mono text-zinc-400 uppercase block mb-1">Nomor Pesanan</span>
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-base">{order.orderId}</span>
                <button
                  onClick={() => handleCopy(order.orderId, "orderId")}
                  className="px-2.5 py-1 rounded-lg bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-mono flex items-center gap-1 cursor-pointer"
                >
                  {copiedField === "orderId" ? <FaCheck size={10} className="text-emerald-500" /> : <FaCopy size={10} />}
                  <span>{copiedField === "orderId" ? "Tersalin" : "Salin"}</span>
                </button>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-400/10 border border-amber-200 dark:border-amber-400/30">
              <span className="text-[10px] font-mono text-amber-700 dark:text-amber-300 uppercase block mb-1">
                Total Pembayaran
              </span>
              <div className="flex items-center justify-between">
                <span className="font-mono font-black text-2xl text-zinc-950 dark:text-amber-400">
                  ${order.pricing?.total?.toFixed(2) || "47.25"}
                </span>
                <button
                  onClick={() => handleCopy(order.pricing?.total?.toFixed(2) || "47.25", "total")}
                  className="px-2.5 py-1 rounded-lg bg-white dark:bg-zinc-900 border border-amber-300 dark:border-amber-500/40 text-xs font-mono flex items-center gap-1 cursor-pointer"
                >
                  {copiedField === "total" ? <FaCheck size={10} className="text-emerald-500" /> : <FaCopy size={10} />}
                  <span>{copiedField === "total" ? "Tersalin" : "Salin"}</span>
                </button>
              </div>
            </div>
          </div>

          {order.paymentMethod?.id === "qris" ? (
            <div className="text-center py-2 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-xs font-mono font-bold">
                <FaQrcode size={12} className="text-amber-500" /> QRIS STANDAR NASIONAL
              </div>

              <div className="mx-auto w-56 h-56 bg-white p-4 rounded-2xl shadow-md border border-zinc-200 flex items-center justify-center">
                <QrMatrix value={`H5-PAY-${order.orderId}-${order.pricing?.total}`} className="w-full h-full" />
              </div>

              <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto">
                Scan kode QRIS di atas melalui aplikasi mobile banking atau e-wallet (GoPay, OVO, Dana, ShopeePay).
              </p>
            </div>
          ) : (
            <div className="p-5 rounded-2xl bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-zinc-800">
                <div className="flex items-center gap-2">
                  <FaUniversity className="text-amber-500" size={16} />
                  <span className="font-bold text-sm">{order.paymentMethod?.name || "Virtual Account"}</span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-300 font-bold">
                  AUTO VERIFY
                </span>
              </div>

              <div>
                <span className="text-[10px] font-mono text-zinc-400 uppercase block mb-1">Nomor Virtual Account</span>
                <div className="flex items-center justify-between bg-white dark:bg-zinc-950 p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800">
                  <span className="font-mono font-black text-lg tracking-wider">{virtualAccountNumber}</span>
                  <button
                    onClick={() => handleCopy(virtualAccountNumber, "va")}
                    className="px-3 py-1.5 rounded-lg bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    {copiedField === "va" ? <FaCheck size={10} /> : <FaCopy size={10} />}
                    <span>{copiedField === "va" ? "Tersalin" : "Salin VA"}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Simulator Action */}
          <div className="p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-emerald-800 dark:text-emerald-300 uppercase">
                Verifikasi Pembayaran Demo
              </span>
              <span className="text-[10px] font-mono text-emerald-700 dark:text-emerald-400">Simulasi Instan</span>
            </div>
            <button
              onClick={handleSimulatePaymentSuccess}
              disabled={isSimulating}
              className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
            >
              {isSimulating ? (
                <span>Memverifikasi Pembayaran...</span>
              ) : (
                <>
                  <FaCheckCircle size={14} />
                  <span>Konfirmasi Pembayaran &amp; Lacak Pengiriman</span>
                  <FaChevronRight size={10} />
                </>
              )}
            </button>
          </div>

          {/* Instructions */}
          <div>
            <div className="flex gap-2 mb-3 border-b border-zinc-200 dark:border-zinc-800 pb-2">
              {[
                { id: "m-banking", label: "Mobile Banking" },
                { id: "atm", label: "ATM" },
                { id: "i-banking", label: "Internet Banking" },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setActiveInstructionTab(t.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                    activeInstructionTab === t.id
                      ? "bg-zinc-950 text-amber-400 dark:bg-amber-400 dark:text-zinc-950"
                      : "text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div className="p-4 rounded-xl bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-600 dark:text-zinc-400 space-y-1.5">
              {activeInstructionTab === "m-banking" && (
                <ol className="list-decimal list-inside space-y-1">
                  <li>Buka aplikasi m-Banking Anda dan pilih menu Transfer / Virtual Account.</li>
                  <li>Masukkan kode VA <strong className="font-mono">{virtualAccountNumber}</strong> atau scan QRIS.</li>
                  <li>Periksa nominal <strong>${order.pricing?.total?.toFixed(2)}</strong> atas nama H5-REVOLUTION STORE.</li>
                </ol>
              )}
              {activeInstructionTab === "atm" && (
                <ol className="list-decimal list-inside space-y-1">
                  <li>Pilih Transaksi Lainnya &gt; Transfer &gt; Virtual Account.</li>
                  <li>Masukkan nomor <strong className="font-mono">{virtualAccountNumber}</strong> dan konfirmasi transaksi.</li>
                </ol>
              )}
              {activeInstructionTab === "i-banking" && (
                <ol className="list-decimal list-inside space-y-1">
                  <li>Masuk ke portal Internet Banking dan pilih Pembayaran Tagihan.</li>
                  <li>Otorisasi tagihan dengan token keamanan Anda.</li>
                </ol>
              )}
            </div>
          </div>

          {/* Expandable Summary */}
          <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800">
            <button
              onClick={() => setIsSummaryExpanded(!isSummaryExpanded)}
              className="w-full flex items-center justify-between text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-white py-1 font-mono font-bold uppercase"
            >
              <span>Rincian Item &amp; Alamat ({order.items?.length || 1})</span>
              {isSummaryExpanded ? <FaChevronUp size={11} /> : <FaChevronDown size={11} />}
            </button>

            {isSummaryExpanded && (
              <div className="mt-3 p-4 rounded-xl bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2.5 text-xs">
                {order.items?.map((item) => (
                  <div key={item.id} className="flex items-center justify-between py-1 border-b border-zinc-200 dark:border-zinc-800">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded overflow-hidden shrink-0">
                        <ProductThumb item={item} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="font-bold text-xs">{item.name}</p>
                        <span className="text-[10px] text-zinc-500">Qty: {item.quantity}</span>
                      </div>
                    </div>
                    <span className="font-mono font-bold">{item.price}</span>
                  </div>
                ))}
                <p className="text-zinc-500 pt-1">
                  <strong className="text-zinc-900 dark:text-white">Tujuan:</strong> {order.shippingAddress?.address}, {order.shippingAddress?.city}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderPayment;
