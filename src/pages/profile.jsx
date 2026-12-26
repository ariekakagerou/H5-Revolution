import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaCrown,
  FaWallet,
  FaStar,
  FaMapMarkerAlt,
  FaShoppingBag,
  FaTicketAlt,
  FaHeart,
  FaPlus,
  FaTrash,
  FaCheck,
  FaArrowLeft,
  FaPhoneAlt,
  FaEnvelope,
  FaCheckCircle,
} from "react-icons/fa";
import SEO from "../components/SEO";
import { useAppData } from "../contexts/AppDataContext";
import { MEMBERS } from "../data/idolData";

const Profile = () => {
  const {
    user,
    logoutUser,
    addresses,
    addAddress,
    setDefaultAddress,
    deleteAddress,
    orders,
    myTickets,
    wishlistItems,
  } = useAppData();
  const [isAddingAddress, setIsAddingAddress] = useState(false);

  const [newTitle, setNewTitle] = useState("");
  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newAddress, setNewAddress] = useState("");
  const [newCity, setNewCity] = useState("");
  const [newPostal, setNewPostal] = useState("");
  const [newNotes, setNewNotes] = useState("");

  const oshiMember = MEMBERS[0];
  const displayName = user?.name || "Reza Pratama";
  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleSetDefault = (id) => {
    setDefaultAddress(id);
  };

  const handleDeleteAddress = (id) => {
    deleteAddress(id);
  };

  const handleSaveAddress = (e) => {
    e.preventDefault();
    if (!newName || !newPhone || !newAddress || !newCity) return;

    addAddress({
      id: Date.now(),
      title: newTitle || "Alamat Baru",
      recipientName: newName,
      phone: newPhone,
      fullAddress: newAddress,
      city: newCity,
      postalCode: newPostal || "10000",
      isDefault: addresses.length === 0,
      notes: newNotes,
    });
    setIsAddingAddress(false);
    setNewTitle("");
    setNewName("");
    setNewPhone("");
    setNewAddress("");
    setNewCity("");
    setNewPostal("");
    setNewNotes("");
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0B0B10] text-zinc-900 dark:text-zinc-100 pt-24 pb-20 font-inter">
      <SEO
        title="Profil Penggemar & Buku Alamat"
        description="Kelola profil keanggotaan fan club, saldo wallet, dan alamat pengiriman merchandise H5-Revolution."
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="w-9 h-9 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500 flex items-center justify-center"
            >
              <FaArrowLeft size={13} />
            </Link>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 font-bold">
                OFFICIAL FAN CLUB ACCOUNT
              </span>
              <h1 className="text-2xl sm:text-3xl font-black font-outfit uppercase tracking-tight">
                Profil <span className="text-idol">Member</span>
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {user?.isLoggedIn ? (
              <button
                onClick={logoutUser}
                className="px-4 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-xs font-bold hover:border-rose-500 text-rose-600 dark:text-rose-400 cursor-pointer"
              >
                Keluar Akun
              </button>
            ) : (
              <Link
                to="/login"
                className="px-4 py-2 rounded-xl bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 text-xs font-black uppercase tracking-wider"
              >
                Masuk / Ganti Akun
              </Link>
            )}
          </div>
        </div>

        {/* Fan ID Showcase */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 shadow-sm mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4 sm:gap-5">
              <div className="relative shrink-0">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-zinc-950 text-amber-400 flex items-center justify-center text-2xl sm:text-3xl font-black font-outfit border border-amber-400/40">
                  {initials}
                </div>
                <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-emerald-500 border-2 border-white dark:border-[#14141C] flex items-center justify-center text-white">
                  <FaCheckCircle size={12} />
                </span>
              </div>

              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-xl sm:text-2xl font-black font-outfit">{displayName}</h2>
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-400 text-zinc-950 font-black text-[10px] uppercase font-mono tracking-wider inline-flex items-center gap-1">
                    <FaCrown size={9} /> {user?.tier || "VIP TIER 3"}
                  </span>
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 font-mono mt-0.5">
                  ID: <span className="text-amber-600 dark:text-amber-400 font-bold">{user?.memberId || "REV-892109"}</span> • Oshi:{" "}
                  <Link to={`/members/${oshiMember.slug}`} className="font-bold text-zinc-900 dark:text-white hover:underline">
                    {oshiMember.name}
                  </Link>
                </p>
                <div className="flex flex-wrap items-center gap-4 mt-2 text-xs text-zinc-500 dark:text-zinc-400 font-mono">
                  <span className="flex items-center gap-1.5">
                    <FaEnvelope size={10} className="text-amber-500" /> {user?.email || "fan@h5revolution.id"}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <FaPhoneAlt size={10} className="text-amber-500" /> {user?.phone || "081298765432"}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="p-4 rounded-2xl bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 min-w-[130px] text-center">
                <span className="text-[10px] font-mono text-zinc-400 uppercase flex items-center justify-center gap-1 mb-0.5">
                  <FaWallet size={10} className="text-amber-500" /> H5 Wallet
                </span>
                <span className="font-mono font-black text-lg">${Number(user?.wallet ?? 120).toFixed(2)}</span>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 min-w-[130px] text-center">
                <span className="text-[10px] font-mono text-zinc-400 uppercase flex items-center justify-center gap-1 mb-0.5">
                  <FaStar size={10} className="text-amber-500" /> Fan Points
                </span>
                <span className="font-mono font-black text-lg text-amber-600 dark:text-amber-400">
                  {Number(user?.points ?? 2450).toLocaleString("en-US")} PTS
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-zinc-100 dark:border-zinc-800">
            <Link
              to="/orders"
              className="p-3.5 rounded-2xl bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500 transition-colors flex items-center gap-3 text-xs"
            >
              <div className="w-8 h-8 rounded-xl bg-amber-100 dark:bg-amber-400/10 text-amber-700 dark:text-amber-400 flex items-center justify-center">
                <FaShoppingBag size={13} />
              </div>
              <div>
                <span className="font-bold block">Pesanan Saya</span>
                <span className="text-[10px] text-zinc-500">{orders.length} Transaksi</span>
              </div>
            </Link>

            <Link
              to="/my-tickets"
              className="p-3.5 rounded-2xl bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500 transition-colors flex items-center gap-3 text-xs"
            >
              <div className="w-8 h-8 rounded-xl bg-amber-100 dark:bg-amber-400/10 text-amber-700 dark:text-amber-400 flex items-center justify-center">
                <FaTicketAlt size={13} />
              </div>
              <div>
                <span className="font-bold block">Tiket Digital</span>
                <span className="text-[10px] text-zinc-500">{myTickets.length} Tiket Aktif</span>
              </div>
            </Link>

            <Link
              to="/wishlist"
              className="p-3.5 rounded-2xl bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500 transition-colors flex items-center gap-3 text-xs"
            >
              <div className="w-8 h-8 rounded-xl bg-rose-100 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-center justify-center">
                <FaHeart size={13} />
              </div>
              <div>
                <span className="font-bold block">Wishlist</span>
                <span className="text-[10px] text-zinc-500">{wishlistItems.length} Item Disimpan</span>
              </div>
            </Link>

            <Link
              to="/binder"
              className="p-3.5 rounded-2xl bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500 transition-colors flex items-center gap-3 text-xs"
            >
              <div className="w-8 h-8 rounded-xl bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-amber-400 flex items-center justify-center">
                <FaCrown size={13} />
              </div>
              <div>
                <span className="font-bold block">Photocard Binder</span>
                <span className="text-[10px] text-zinc-500">Koleksi Digital</span>
              </div>
            </Link>
          </div>
        </div>

        {/* Address Book */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-100 dark:border-zinc-800">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-400/10 text-amber-700 dark:text-amber-400 flex items-center justify-center">
                <FaMapMarkerAlt size={15} />
              </div>
              <div>
                <h3 className="text-lg font-black font-outfit uppercase tracking-wider">
                  Daftar Alamat Pengiriman
                </h3>
                <p className="text-xs text-zinc-500">Kelola alamat tersimpan untuk checkout cepat</p>
              </div>
            </div>

            <button
              onClick={() => setIsAddingAddress(!isAddingAddress)}
              className="px-4 py-2.5 rounded-xl bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 font-black text-xs uppercase tracking-wider flex items-center gap-2 self-start sm:self-auto cursor-pointer"
            >
              <FaPlus size={10} />
              <span>{isAddingAddress ? "Batal" : "Tambah Alamat"}</span>
            </button>
          </div>

          {isAddingAddress && (
            <form
              onSubmit={handleSaveAddress}
              className="p-5 rounded-2xl bg-[#FAF8F3] dark:bg-zinc-900 border border-amber-300 dark:border-amber-500/40 space-y-4"
            >
              <h4 className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider font-mono">
                Formulir Alamat Baru
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-zinc-500 mb-1">Label Alamat</label>
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Contoh: Rumah, Kantor"
                    className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-2 text-xs outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-zinc-500 mb-1">Nama Penerima</label>
                  <input
                    type="text"
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Nama Lengkap"
                    className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-2 text-xs outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-zinc-500 mb-1">Nomor WhatsApp / HP</label>
                  <input
                    type="tel"
                    required
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    placeholder="0812xxxxxxx"
                    className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-2 text-xs font-mono outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-zinc-500 mb-1">Kota &amp; Kode Pos</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      required
                      value={newCity}
                      onChange={(e) => setNewCity(e.target.value)}
                      placeholder="Jakarta Selatan"
                      className="flex-1 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-2 text-xs outline-none focus:border-amber-500"
                    />
                    <input
                      type="text"
                      value={newPostal}
                      onChange={(e) => setNewPostal(e.target.value)}
                      placeholder="12950"
                      className="w-24 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-2 text-xs font-mono outline-none focus:border-amber-500"
                    />
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold text-zinc-500 mb-1">Alamat Lengkap</label>
                  <textarea
                    rows={2}
                    required
                    value={newAddress}
                    onChange={(e) => setNewAddress(e.target.value)}
                    placeholder="Jalan, gedung, nomor rumah..."
                    className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl p-3 text-xs outline-none focus:border-amber-500 resize-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold text-zinc-500 mb-1">Catatan Kurir</label>
                  <input
                    type="text"
                    value={newNotes}
                    onChange={(e) => setNewNotes(e.target.value)}
                    placeholder="Patokan atau instruksi pengantaran..."
                    className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-2 text-xs outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 font-black text-xs uppercase tracking-wider cursor-pointer"
              >
                Simpan Alamat
              </button>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {addresses.map((addr) => (
              <div
                key={addr.id}
                className={`p-5 rounded-2xl border flex flex-col justify-between transition-colors ${
                  addr.isDefault
                    ? "bg-amber-50/70 dark:bg-amber-400/10 border-amber-500"
                    : "bg-[#FAF8F3] dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-sm">{addr.title}</span>
                    {addr.isDefault && (
                      <span className="px-2 py-0.5 rounded bg-zinc-950 dark:bg-amber-400 text-amber-400 dark:text-zinc-950 font-mono text-[9px] font-bold">
                        UTAMA
                      </span>
                    )}
                  </div>
                  <p className="font-bold text-xs">{addr.recipientName}</p>
                  <p className="font-mono text-xs text-amber-600 dark:text-amber-400 mb-2">{addr.phone}</p>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed mb-1">{addr.fullAddress}</p>
                  <p className="text-xs text-zinc-500 font-mono">
                    {addr.city} ({addr.postalCode})
                  </p>
                  {addr.notes && <p className="text-[11px] text-zinc-400 italic mt-2">&quot;{addr.notes}&quot;</p>}
                </div>

                <div className="pt-4 mt-4 border-t border-zinc-200/70 dark:border-zinc-800 flex items-center justify-between">
                  {!addr.isDefault ? (
                    <button
                      onClick={() => handleSetDefault(addr.id)}
                      className="text-xs text-amber-600 dark:text-amber-400 font-bold hover:underline cursor-pointer"
                    >
                      Jadikan Utama
                    </button>
                  ) : (
                    <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                      <FaCheck size={10} /> Dipilih saat Checkout
                    </span>
                  )}

                  <button
                    onClick={() => handleDeleteAddress(addr.id)}
                    className="p-1.5 text-zinc-400 hover:text-rose-600 transition-colors cursor-pointer"
                    title="Hapus alamat"
                  >
                    <FaTrash size={12} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
