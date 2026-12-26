import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaQuestionCircle,
  FaShieldAlt,
  FaExchangeAlt,
  FaComments,
  FaChevronDown,
  FaChevronUp,
  FaArrowLeft,
  FaCheckCircle,
} from "react-icons/fa";
import SEO from "../components/SEO";

const FAQS = [
  {
    q: "Berapa lama masa garansi resmi Lightstick V2?",
    a: "Lightstick resmi H5-Revolution dilindungi garansi servis & ganti unit selama 12 bulan sejak tanggal pembelian untuk kendala modul Bluetooth dan LED.",
  },
  {
    q: "Bagaimana cara menukar ukuran (size exchange) T-Shirt Tour?",
    a: "Penukaran ukuran dapat diajukan maksimal 3 hari kerja setelah paket diterima, dengan syarat label resmi masih terpasang dan belum dicuci.",
  },
  {
    q: "Apakah tiket konser yang sudah dibeli bisa dipindahtangankan?",
    a: "E-Ticket terikat pada identitas pembeli. Penukaran wristband di lokasi wajib disertai identitas asli yang sesuai dengan data transaksi.",
  },
  {
    q: "Bagaimana jika photocard yang diterima cacat produksi?",
    a: "Lampirkan nomor pesanan dan video unboxing melalui formulir garansi di bawah ini agar tim warehouse kami dapat mengirimkan pengganti.",
  },
];

const HelpCenter = () => {
  const [expandedFaq, setExpandedFaq] = useState(0);
  const [claimType, setClaimType] = useState("WARRANTY");
  const [orderNumber, setOrderNumber] = useState("");
  const [claimDetail, setClaimDetail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmitClaim = (e) => {
    e.preventDefault();
    if (!orderNumber.trim() || !claimDetail.trim()) return;
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0B0B10] text-zinc-900 dark:text-zinc-100 pt-24 pb-20 font-inter">
      <SEO title="Pusat Bantuan & Garansi" description="Klaim garansi merchandise dan pusat informasi resmi H5-Revolution." />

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
                <FaShieldAlt size={10} /> OFFICIAL AFTER-SALES CARE
              </span>
              <h1 className="text-2xl sm:text-3xl font-black font-outfit uppercase tracking-tight">
                Pusat Bantuan &amp; <span className="text-idol">Garansi</span>
              </h1>
            </div>
          </div>

          <a
            href="https://wa.me/6281298765432"
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-300 font-mono text-xs font-bold flex items-center gap-1.5 self-start sm:self-auto"
          >
            <FaComments size={12} /> Live Support WA
          </a>
        </div>

        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 shadow-sm mb-8 space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-zinc-100 dark:border-zinc-800">
            <div className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-400/10 text-amber-700 dark:text-amber-400 flex items-center justify-center">
              <FaExchangeAlt size={14} />
            </div>
            <div>
              <h2 className="text-base font-black font-outfit uppercase tracking-wider">
                Formulir Klaim Garansi &amp; Retur
              </h2>
              <p className="text-xs text-zinc-500">Pengajuan klaim lightstick rusak atau tukar ukuran apparel</p>
            </div>
          </div>

          {isSubmitted ? (
            <div className="p-8 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 text-center space-y-3">
              <FaCheckCircle className="mx-auto text-emerald-600 dark:text-emerald-400 text-3xl" />
              <h3 className="font-bold text-base">Tiket Bantuan Berhasil Dibuat</h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-300 max-w-sm mx-auto">
                Nomor Tiket Anda: <strong className="font-mono">#TKT-CARE-8821</strong>. Tim dukungan kami akan menghubungi dalam 1x24 jam.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="px-4 py-2 rounded-xl bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 text-xs font-mono font-bold cursor-pointer"
              >
                Ajukan Klaim Lain
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmitClaim} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-zinc-500 mb-1.5 uppercase font-mono">
                    Jenis Layanan
                  </label>
                  <select
                    value={claimType}
                    onChange={(e) => setClaimType(e.target.value)}
                    className="w-full bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-2.5 text-xs outline-none focus:border-amber-500"
                  >
                    <option value="WARRANTY">Klaim Garansi Lightstick / Elektronik</option>
                    <option value="EXCHANGE">Penukaran Ukuran Baju Tour Tee</option>
                    <option value="DAMAGED">Komplain Paket Rusak saat Pengiriman</option>
                    <option value="OTHER">Pertanyaan Seputar Tiket Konser</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-zinc-500 mb-1.5 uppercase font-mono">
                    Nomor Pesanan (Order ID)
                  </label>
                  <input
                    type="text"
                    required
                    value={orderNumber}
                    onChange={(e) => setOrderNumber(e.target.value)}
                    placeholder="Contoh: H5-948201"
                    className="w-full bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-2.5 text-xs font-mono outline-none focus:border-amber-500"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold text-zinc-500 mb-1.5 uppercase font-mono">
                    Detail Kendala
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={claimDetail}
                    onChange={(e) => setClaimDetail(e.target.value)}
                    placeholder="Jelaskan kendala produk atau ukuran yang ingin ditukar..."
                    className="w-full bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-3 text-xs outline-none focus:border-amber-500 resize-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 font-black text-xs uppercase tracking-widest cursor-pointer"
              >
                Kirim Pengajuan Bantuan
              </button>
            </form>
          )}
        </div>

        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-zinc-100 dark:border-zinc-800">
            <FaQuestionCircle className="text-amber-500" size={16} />
            <h2 className="text-base font-black font-outfit uppercase tracking-wider">
              Pertanyaan yang Sering Diajukan (FAQ)
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isExpanded = expandedFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[#FAF8F3] dark:bg-zinc-900 overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedFaq(isExpanded ? null : idx)}
                    className="w-full p-4 flex items-center justify-between text-left text-xs font-bold hover:text-amber-600 dark:hover:text-amber-400 cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    {isExpanded ? <FaChevronUp size={11} /> : <FaChevronDown size={11} />}
                  </button>
                  {isExpanded && (
                    <div className="px-4 pb-4 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed border-t border-zinc-200/70 dark:border-zinc-800 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpCenter;
