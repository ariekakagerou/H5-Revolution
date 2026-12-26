import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaHeart,
  FaStar,
  FaTrophy,
  FaComments,
  FaImage,
  FaUsers,
  FaUnlockAlt,
  FaTshirt,
  FaCalendarAlt,
  FaChevronRight,
  FaCheckCircle,
} from "react-icons/fa";
import SEO from "../components/SEO";
import { MEMBERS } from "../data/idolData";

const Fans = () => {
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [joinedMessage, setJoinedMessage] = useState("");

  const forumPosts = [
    { id: 1, title: "Ide Sinkronisasi Lightstick untuk Jakarta Finale!", to: "/lightstick", icon: <FaImage className="text-amber-500" /> },
    { id: 2, title: "Panduan Fan Chant Lagu 'Revolutionary Horizon'", to: "/fanchant", icon: <FaHeart className="text-rose-500" /> },
    { id: 3, title: "Koleksi Photocard Binder Musim Tour 2026", to: "/binder", icon: <FaComments className="text-amber-600" /> },
  ];

  // Stylized Fan Art Tribute Cards referencing canonical members (replacing mismatched stock portraits)
  const fanArtCards = MEMBERS.map((m) => ({
    slug: m.slug,
    title: `${m.nickname} Chibi Tribute`,
    artist: `@art_${m.nickname.toLowerCase()}`,
    photo: m.image,
    accent: m.colorHex,
  }));

  const handleJoinSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) return;
    setJoinedMessage(`Selamat bergabung, ${formData.name}! Kartu member digital dikirim ke ${formData.email}.`);
    setFormData({ name: "", email: "" });
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0B0B10] font-inter text-zinc-900 dark:text-zinc-100 pt-24 sm:pt-28 pb-20">
      <SEO title="Fan Club" description="Join the official H5-Revolution Fan Club and unlock exclusive perks." />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-2 text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest">
          <Link to="/" className="hover:text-zinc-900 dark:hover:text-white">Home</Link>
          <span>/</span>
          <span className="text-amber-600 dark:text-amber-400">Fans Community</span>
        </nav>

        {/* Hero Section */}
        <section className="bg-white dark:bg-[#14141C] rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 p-7 sm:p-12">
              <div className="badge-idol mb-3">Official Community</div>
              <h1 className="text-3xl sm:text-5xl font-black leading-tight mb-2 uppercase tracking-tight font-outfit">
                Join the <span className="text-idol">Fanclub</span>
              </h1>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-6">
                Dapatkan akses presale tiket konser, photocard binder digital, dan kontrol lightstick resmi.
              </p>

              {joinedMessage ? (
                <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-300 text-xs font-bold flex items-start gap-2.5 mb-6">
                  <FaCheckCircle className="shrink-0 mt-0.5" size={15} />
                  <span>{joinedMessage}</span>
                </div>
              ) : (
                <form className="space-y-3 mb-7" onSubmit={handleJoinSubmit}>
                  <input
                    type="text"
                    required
                    placeholder="Nama Lengkap / Panggilan"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3.5 bg-[#FAF8F3] dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:border-amber-500 text-xs font-medium"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Alamat Email Aktif"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3.5 bg-[#FAF8F3] dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:border-amber-500 text-xs font-medium"
                  />
                  <button
                    type="submit"
                    className="shimmer-btn w-full bg-zinc-950 hover:bg-zinc-800 dark:bg-amber-400 dark:hover:bg-amber-300 text-white dark:text-zinc-950 font-black py-3.5 rounded-xl flex items-center justify-center gap-2 uppercase tracking-[0.18em] text-xs transition-colors cursor-pointer"
                  >
                    Join Now <FaChevronRight size={10} />
                  </button>
                </form>
              )}

              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { icon: <FaUnlockAlt className="text-amber-600 dark:text-amber-400" />, label: "Exclusive Access", desc: "Backstage Pass" },
                  { icon: <FaTshirt className="text-rose-600 dark:text-rose-400" />, label: "Member Merch", desc: "Priority Drops" },
                  { icon: <FaCalendarAlt className="text-amber-600 dark:text-amber-400" />, label: "Live Events", desc: "Presale Ticket" },
                ].map((item, i) => (
                  <div key={i} className="p-3 bg-[#FAF8F3] dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800">
                    <div className="mb-1.5">{item.icon}</div>
                    <p className="text-[11px] font-black uppercase leading-tight">{item.label}</p>
                    <p className="text-[10px] font-mono text-zinc-500 truncate">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 h-full min-h-[340px] lg:min-h-[440px] relative overflow-hidden">
              <img
                src="/images/h5-revolution-banner.jpg"
                alt="H5-Revolution Official Members"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-6">
            {/* Fan Tribute Showcase */}
            <div className="bg-white dark:bg-[#14141C] rounded-3xl p-6 border border-zinc-200 dark:border-zinc-800 shadow-sm">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="text-lg font-black uppercase tracking-tight">Member Tribute Gallery</h2>
                  <p className="text-zinc-500 dark:text-zinc-400 text-xs mt-0.5">
                    Kurasi karya dan potret pilihan penggemar untuk kelima member H5-Revolution
                  </p>
                </div>
                <Link
                  to="/showcase"
                  className="px-4 py-2 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500 text-xs font-bold rounded-xl uppercase tracking-wider flex items-center gap-1.5"
                >
                  Gallery <FaChevronRight size={8} />
                </Link>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {fanArtCards.map((card) => (
                  <Link
                    key={card.slug}
                    to={`/members/${card.slug}`}
                    className="group relative aspect-[3/4] rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 hover:border-amber-500 transition-all"
                  >
                    <img
                      src={card.photo}
                      alt={card.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent flex flex-col justify-end p-2.5 text-white">
                      <span
                        className="w-2 h-2 rounded-full mb-1"
                        style={{ backgroundColor: card.accent }}
                      />
                      <span className="text-[10px] font-bold leading-tight line-clamp-1">{card.title}</span>
                      <span className="text-[9px] font-mono text-zinc-300">{card.artist}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Fan Tools Shortcuts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-[#14141C] rounded-3xl p-6 border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <FaImage className="text-amber-500" />
                    <h3 className="text-base font-black uppercase tracking-tight">Concert Photo Contest</h3>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 border border-zinc-200 dark:border-zinc-800">
                      <img
                        src="https://images.unsplash.com/photo-1514525253361-bee8a4874093?w=200&q=80"
                        className="w-full h-full object-cover"
                        alt="Contest"
                      />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs uppercase mb-1">Lightstick Snap Challenge</h4>
                      <p className="text-[11px] font-mono text-amber-600 dark:text-amber-400 mb-1">Ends in 5 Days</p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2">
                        Bagikan foto keseruan panggung untuk memenangkan photocard bertanda tangan resmi.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mt-5 flex justify-end">
                  <Link
                    to="/lightstick"
                    className="px-4 py-2 bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 text-[11px] font-black rounded-xl uppercase tracking-wider flex items-center gap-1.5"
                  >
                    Buka Lightstick Sync <FaChevronRight size={8} />
                  </Link>
                </div>
              </div>

              <div className="bg-white dark:bg-[#14141C] rounded-3xl p-6 border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <FaUsers className="text-rose-500" />
                    <h3 className="text-base font-black uppercase tracking-tight">1-on-1 Meet &amp; Greet</h3>
                  </div>
                  <div className="rounded-xl overflow-hidden aspect-[16/9] mb-3 border border-zinc-200 dark:border-zinc-800">
                    <img
                      src="https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=500&q=80"
                      className="w-full h-full object-cover"
                      alt="Community"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    Sapa member favorit Anda via video call resmi.
                  </p>
                  <Link
                    to="/meet-greet"
                    className="px-3.5 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[11px] font-bold uppercase shrink-0 hover:border-amber-500"
                  >
                    Buka Room
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white dark:bg-[#14141C] rounded-3xl p-6 border border-zinc-200 dark:border-zinc-800 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-black uppercase tracking-tight">Fan of the Month</h3>
                <FaTrophy className="text-amber-500" />
              </div>

              <div className="bg-[#FAF8F3] dark:bg-zinc-900 rounded-2xl p-3.5 flex items-center gap-3.5 mb-4 border border-zinc-200 dark:border-zinc-800">
                <div className="w-12 h-12 rounded-xl bg-zinc-950 text-amber-400 flex items-center justify-center font-black font-outfit text-base shrink-0">
                  EM
                </div>
                <div>
                  <p className="text-[10px] font-mono text-amber-600 dark:text-amber-400 uppercase tracking-widest">
                    December 2026
                  </p>
                  <h4 className="text-sm font-black flex items-center gap-1.5">
                    Emiko <FaStar className="text-amber-500 text-xs" />
                  </h4>
                  <p className="text-[10px] font-mono text-zinc-500">@Emiko-R</p>
                </div>
              </div>

              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed mb-5">
                Terima kasih Emiko telah hadir di seluruh 12 pertunjukan teater bulan ini dan mendukung H5-Revolution!
              </p>

              <Link
                to="/profile"
                className="shimmer-btn w-full bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 font-black py-3 rounded-xl flex items-center justify-center gap-2 text-xs uppercase tracking-widest"
              >
                Member Profile <FaChevronRight size={10} />
              </Link>
            </div>

            <div className="bg-white dark:bg-[#14141C] rounded-3xl p-6 border border-zinc-200 dark:border-zinc-800 shadow-sm">
              <h3 className="text-xs font-mono font-bold mb-4 uppercase tracking-widest text-zinc-500">
                Fan Shortcuts &amp; Topics
              </h3>
              <div className="space-y-2">
                {forumPosts.map((post) => (
                  <Link
                    key={post.id}
                    to={post.to}
                    className="flex items-center gap-3 hover:bg-[#FAF8F3] dark:hover:bg-zinc-900 p-2.5 rounded-xl transition-colors border border-transparent hover:border-zinc-200 dark:hover:border-zinc-800"
                  >
                    <div className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg shrink-0">{post.icon}</div>
                    <span className="text-xs font-bold line-clamp-1">{post.title}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Fans;
