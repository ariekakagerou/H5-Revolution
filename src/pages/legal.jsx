import React from "react";
import { FaShieldAlt, FaUserLock, FaFileContract } from "react-icons/fa";
import SEO from "../components/SEO";

const Legal = () => {
  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0B0B10] font-inter text-zinc-900 dark:text-zinc-100 pb-24 pt-28 sm:pt-32">
      <SEO title="Legal - H5-Revolution" description="Terms of Service and Privacy Policy for H5-Revolution fans." />

      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="badge-idol mb-3 mx-auto">Official Policies</div>
          <h1 className="text-4xl sm:text-5xl font-black uppercase tracking-tight mb-3 font-outfit">
            Legal <span className="text-idol">Center</span>
          </h1>
          <p className="text-zinc-500 font-mono font-bold uppercase tracking-widest text-xs">
            Protecting the revolution and its fans
          </p>
        </div>

        <div className="space-y-6">
          <div className="bg-white dark:bg-[#14141C] p-7 sm:p-9 rounded-3xl shadow-sm border border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center gap-3.5 mb-5">
              <div className="w-11 h-11 bg-amber-100 dark:bg-amber-400/10 text-amber-700 dark:text-amber-400 rounded-xl flex items-center justify-center">
                <FaFileContract size={18} />
              </div>
              <h2 className="text-xl font-black uppercase tracking-tight">Terms of Service</h2>
            </div>
            <div className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed space-y-3">
              <p>
                Dengan mengakses portal resmi H5-Revolution, Anda menyetujui standar komunitas serta ketentuan tiket dan merchandise resmi.
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Tiket konser dan teater hanya berlaku untuk penggunaan pribadi sesuai data identitas pembeli.</li>
                <li>Perekaman video selama pertunjukan teater dilarang kecuali pada sesi yang diizinkan oleh staf panggung.</li>
                <li>Penggemar diharapkan menjaga ketertiban dan saling menghormati di area venue maupun ruang virtual.</li>
              </ul>
            </div>
          </div>

          <div className="bg-white dark:bg-[#14141C] p-7 sm:p-9 rounded-3xl shadow-sm border border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center gap-3.5 mb-5">
              <div className="w-11 h-11 bg-rose-100 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 rounded-xl flex items-center justify-center">
                <FaUserLock size={18} />
              </div>
              <h2 className="text-xl font-black uppercase tracking-tight">Privacy Policy</h2>
            </div>
            <div className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed space-y-3">
              <p>
                Kami hanya mengumpulkan data yang dibutuhkan untuk verifikasi e-ticket, pengiriman merchandise, dan layanan keanggotaan Fan Club.
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Data pribadi penggemar tidak pernah diperjualbelikan kepada pihak ketiga.</li>
                <li>Seluruh transaksi diproses melalui kanal pembayaran terenkripsi.</li>
                <li>Anda dapat mengajukan penghapusan data akun kapan saja melalui pusat bantuan resmi.</li>
              </ul>
            </div>
          </div>

          <div className="bg-white dark:bg-[#14141C] p-7 sm:p-9 rounded-3xl shadow-sm border border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center gap-3.5 mb-5">
              <div className="w-11 h-11 bg-zinc-100 dark:bg-zinc-800 text-amber-600 dark:text-amber-400 rounded-xl flex items-center justify-center">
                <FaShieldAlt size={18} />
              </div>
              <h2 className="text-xl font-black uppercase tracking-tight">Cookie &amp; Storage Policy</h2>
            </div>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
              Situs ini menggunakan penyimpanan lokal peramban untuk menjaga isi keranjang belanja, riwayat pesanan, dan preferensi tema terang/gelap Anda.
            </p>
          </div>
        </div>

        <div className="mt-14 text-center">
          <p className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-[0.3em]">
            Last Updated: December 2026
          </p>
        </div>
      </div>
    </div>
  );
};

export default Legal;
