import React from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import { FaPrint, FaArrowLeft, FaCheckCircle } from "react-icons/fa";
import SEO from "../components/SEO";
import { PRODUCTS } from "../data/idolData";
import { QrMatrix } from "../components/QrMatrix";

const Invoice = () => {
  const { orderId: paramOrderId } = useParams();
  const location = useLocation();

  const order =
    location.state?.order ||
    (() => {
      try {
        const saved = localStorage.getItem("h5-current-order");
        if (saved) return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
      return {
        orderId: paramOrderId || "H5-948201",
        orderDate: new Date().toISOString(),
        status: "PAID",
        trackingNumber: "H5EX9928192038ID",
        courier: { name: "Idol Express Priority", etd: "1 - 2 Hari" },
        paymentMethod: { name: "QRIS Instant Pay" },
        items: [
          { ...PRODUCTS[0], quantity: 1, variant: "Bluetooth Sync Stage Edition" },
          { ...PRODUCTS[1], quantity: 1, variant: "Limited Photobook Edition" },
        ],
        shippingAddress: {
          name: "Reza Pratama",
          phone: "081298765432",
          address: "Jl. Sudirman No. 45, Apartemen Senayan City Tower A Lt. 12",
          city: "Jakarta Pusat, DKI Jakarta",
          postalCode: "10270",
        },
        pricing: { subtotal: 73.0, shipping: 8.0, discount: 10.95, insurance: 1.0, total: 71.05 },
      };
    })();

  const invoiceNumber = `INV-${order.orderId || "H5-948201"}`;
  const formattedDate = new Date(order.orderDate || Date.now()).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0B0B10] text-zinc-900 dark:text-zinc-100 pt-24 pb-20 font-inter print:bg-white print:text-black print:pt-0 print:pb-0">
      <SEO title={`Invoice Resmi #${invoiceNumber}`} description="Bukti pembelian sah merchandise resmi H5-Revolution." />

      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between gap-4 mb-6 print:hidden">
          <Link to="/orders" className="flex items-center gap-2 text-xs font-mono text-zinc-500 hover:text-zinc-900 dark:hover:text-white">
            <FaArrowLeft size={10} /> Kembali ke Riwayat Pesanan
          </Link>

          <button
            onClick={() => window.print()}
            className="px-4 py-2 rounded-xl bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 font-mono text-xs font-bold flex items-center gap-2 cursor-pointer"
          >
            <FaPrint size={11} /> Cetak / Simpan PDF
          </button>
        </div>

        <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 print:border-none print:bg-white print:p-0 shadow-sm space-y-8 relative overflow-hidden">
          <div className="inline-flex sm:absolute sm:right-8 sm:top-24 border-2 border-emerald-500/50 text-emerald-600 dark:text-emerald-400 font-mono font-black text-xs px-3 py-1 rounded-lg uppercase tracking-widest items-center gap-1.5">
            <FaCheckCircle size={12} /> OFFICIAL PAID
          </div>

          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-6 border-b border-zinc-200 dark:border-zinc-800">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-outfit font-black text-2xl tracking-tight">H5-REVOLUTION</span>
                <span className="px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-400/15 text-amber-800 dark:text-amber-300 font-mono text-[9px] font-bold">
                  OFFICIAL STORE
                </span>
              </div>
              <p className="text-[11px] text-zinc-500">H5 Global Entertainment &amp; Licensing</p>
              <p className="text-[10px] text-zinc-400 font-mono">Tokyo &amp; Jakarta Official Fulfillment</p>
            </div>

            <div className="text-left sm:text-right font-mono">
              <span className="text-[10px] text-amber-600 dark:text-amber-400 uppercase tracking-widest font-bold block">
                FAKTUR PEMBELIAN RESMI
              </span>
              <h2 className="text-lg font-bold">{invoiceNumber}</h2>
              <span className="text-xs text-zinc-500">{formattedDate}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
            <div>
              <span className="text-[10px] font-mono text-zinc-400 uppercase block mb-1">Ditagihkan Kepada</span>
              <p className="font-bold text-sm">{order.shippingAddress?.name}</p>
              <p className="text-zinc-600 dark:text-zinc-400">{order.shippingAddress?.phone}</p>
              <p className="text-zinc-500 mt-1">
                {order.shippingAddress?.address}, {order.shippingAddress?.city} ({order.shippingAddress?.postalCode})
              </p>
            </div>
            <div className="sm:text-right">
              <span className="text-[10px] font-mono text-zinc-400 uppercase block mb-1">Pembayaran &amp; Kurir</span>
              <p className="font-bold">{order.paymentMethod?.name || "QRIS Instant Pay"}</p>
              <p className="font-mono text-emerald-600 dark:text-emerald-400 font-bold">LUNAS (VERIFIED)</p>
              <p className="text-zinc-500 font-mono mt-1">
                {order.courier?.name} • {order.trackingNumber}
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-zinc-200 dark:border-zinc-800 font-mono text-[10px] uppercase text-zinc-400">
                  <th className="pb-3">Item Merchandise</th>
                  <th className="pb-3 text-center">Qty</th>
                  <th className="pb-3 text-right">Harga</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                {order.items?.map((item, idx) => (
                  <tr key={idx}>
                    <td className="py-3">
                      <p className="font-bold">{item.name}</p>
                      {item.variant && <span className="text-[10px] text-zinc-500 block">{item.variant}</span>}
                    </td>
                    <td className="py-3 text-center font-mono">{item.quantity}</td>
                    <td className="py-3 text-right font-mono font-bold">{item.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row justify-between gap-6 text-xs">
            <div className="sm:max-w-xs space-y-1 text-zinc-500 text-[11px] font-mono">
              <p>• Barang dijamin 100% lisensi resmi H5-Revolution.</p>
              <p>• Garansi tukar unit 14 hari untuk cacat produksi.</p>
            </div>

            <div className="sm:w-72 space-y-2">
              <div className="flex justify-between text-zinc-500">
                <span>Subtotal Produk</span>
                <span className="font-mono font-bold text-zinc-900 dark:text-white">${order.pricing?.subtotal?.toFixed(2) || "73.00"}</span>
              </div>
              <div className="flex justify-between text-zinc-500">
                <span>Ongkos Kirim</span>
                <span className="font-mono font-bold text-zinc-900 dark:text-white">${order.pricing?.shipping?.toFixed(2) || "8.00"}</span>
              </div>
              {order.pricing?.discount > 0 && (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                  <span>Diskon Voucher</span>
                  <span className="font-mono">-${order.pricing.discount.toFixed(2)}</span>
                </div>
              )}
              <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800 flex justify-between items-center text-sm">
                <span className="font-black uppercase">Total Bayar</span>
                <span className="font-mono font-black text-xl text-amber-600 dark:text-amber-400">
                  ${order.pricing?.total?.toFixed(2) || "71.05"}
                </span>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 bg-white p-1.5 rounded-xl border border-zinc-200">
                <QrMatrix value={invoiceNumber} className="w-full h-full" />
              </div>
              <div>
                <span className="text-[9px] font-mono text-zinc-400 uppercase block">Verifikasi Digital</span>
                <span className="font-mono text-xs font-bold">H5-AUTHENTICITY-PASS</span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-mono text-zinc-400 block">Digital Verification</span>
              <span className="font-outfit font-black text-xs text-amber-600 dark:text-amber-400">
                H5 OFFICIAL LICENSED SEAL
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Invoice;
