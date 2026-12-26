import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaHeart, FaComment, FaSearch, FaChevronRight, FaStar, FaTwitter, FaFacebookF } from "react-icons/fa";
import SEO from "../components/SEO";

const PHOTOS = [
  {
    id: 1,
    category: "Stage",
    title: "Summer Live Concert at Tokyo Dome",
    description: "Penampilan penuh energi H5-Revolution dalam konser musim panas di hadapan 55.000 penonton Tokyo Dome.",
    likes: 928,
    comments: 86,
    image: "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=800&q=80",
  },
  {
    id: 2,
    category: "Behind the Scenes",
    title: "Album Recording Session",
    description: "Proses rekaman vokal untuk album perdana 'Shining Stars' bersama produser musik.",
    likes: 645,
    comments: 42,
    image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=800&q=80",
  },
  {
    id: 3,
    category: "Fan Events",
    title: "First Fan Meeting Osaka",
    description: "Pertemuan tatap muka perdana bersama penggemar dengan sesi akustik dan hi-touch.",
    likes: 1205,
    comments: 156,
    image: "https://images.unsplash.com/photo-1514525253361-bee8a4874093?w=800&q=80",
  },
  {
    id: 4,
    category: "Stage",
    title: "Stage Lighting Choreography",
    description: "Sinkronisasi tata cahaya panggung dengan lightstick V2 seluruh audiens.",
    likes: 832,
    comments: 74,
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&q=80",
  },
  {
    id: 5,
    category: "Behind the Scenes",
    title: "Morning Studio Rehearsal",
    description: "Latihan harmoni dan penyesuaian tempo sebelum tirai panggung dibuka.",
    likes: 521,
    comments: 31,
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80",
  },
  {
    id: 6,
    category: "Stage",
    title: "Acoustic Encore Night",
    description: "Momen emosional saat lima member membawakan 'Starlight Promise' versi akustik.",
    likes: 954,
    comments: 88,
    image: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800&q=80",
  },
  {
    id: 7,
    category: "Fan Events",
    title: "Jakarta Meet & Greet",
    description: "Sambutan hangat Revolutionaries Indonesia di Senayan.",
    likes: 1542,
    comments: 210,
    image: "https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=800&q=80",
  },
  {
    id: 8,
    category: "Stage",
    title: "Revolution Finale",
    description: "Konfeti emas menutup malam terakhir rangkaian tur dunia.",
    likes: 3500,
    comments: 420,
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80",
  },
];

const Showcase = () => {
  const [activeTab, setActiveTab] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPhoto, setSelectedPhoto] = useState(PHOTOS[0]);
  const [likedIds, setLikedIds] = useState([]);

  const categories = ["All", "Stage", "Behind the Scenes", "Fan Events"];

  const filteredPhotos = PHOTOS.filter((photo) => {
    const matchesCategory = activeTab === "All" || photo.category === activeTab;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      photo.title.toLowerCase().includes(q) || photo.description.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  const toggleLike = (id) => {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleNextPhoto = () => {
    const currentIndex = filteredPhotos.findIndex((p) => p.id === selectedPhoto?.id);
    if (filteredPhotos.length === 0) return;
    const nextIdx = (currentIndex + 1) % filteredPhotos.length;
    setSelectedPhoto(filteredPhotos[nextIdx]);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0B0B10] text-zinc-900 dark:text-zinc-100 pt-24 sm:pt-28 pb-20">
      <SEO title="Gallery Showcase" description="Explore the stage & backstage photography archive of H5-Revolution." />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="badge-idol mb-3">
            <FaStar size={9} /> Visual Archive
          </div>
          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight font-outfit">
            STAGE <span className="text-idol">SHOWCASE</span>
          </h1>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex items-center bg-white dark:bg-[#14141C] rounded-xl border border-zinc-200 dark:border-zinc-800 p-1 overflow-x-auto no-scrollbar">
            {categories.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap ${
                  activeTab === tab
                    ? "bg-zinc-950 text-amber-400 dark:bg-amber-400 dark:text-zinc-950"
                    : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={12} />
            <input
              type="text"
              placeholder="Cari momen panggung..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white dark:bg-[#14141C] rounded-xl border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:border-amber-500 text-xs font-medium"
            />
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Masonry Photo Grid */}
          <div className="lg:col-span-8">
            {filteredPhotos.length === 0 ? (
              <div className="p-12 rounded-2xl bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 text-center text-sm text-zinc-500">
                Tidak ada foto yang cocok dengan pencarian Anda.
              </div>
            ) : (
              <div className="columns-1 sm:columns-2 gap-4 space-y-4">
                <AnimatePresence>
                  {filteredPhotos.map((photo) => (
                    <motion.div
                      layout
                      key={photo.id}
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      onClick={() => setSelectedPhoto(photo)}
                      className={`break-inside-avoid relative rounded-2xl overflow-hidden cursor-pointer group border transition-all ${
                        selectedPhoto?.id === photo.id
                          ? "border-amber-500 ring-2 ring-amber-400/50"
                          : "border-zinc-200 dark:border-zinc-800"
                      }`}
                    >
                      <img
                        src={photo.image}
                        alt={photo.title}
                        className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex flex-col justify-end p-4 text-white">
                        <span className="text-[9px] font-mono uppercase tracking-widest text-amber-400 font-bold">
                          {photo.category}
                        </span>
                        <p className="font-bold text-sm">{photo.title}</p>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}

            <div className="flex justify-center mt-8">
              <button
                onClick={handleNextPhoto}
                className="px-7 py-3.5 bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 font-black text-xs uppercase tracking-widest rounded-xl flex items-center gap-2 hover:opacity-90 transition-opacity"
              >
                Next Highlight <FaChevronRight size={10} />
              </button>
            </div>
          </div>

          {/* Sticky Detail */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            {selectedPhoto && (
              <div className="bg-white dark:bg-[#14141C] rounded-3xl overflow-hidden shadow-sm border border-zinc-200 dark:border-zinc-800">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={selectedPhoto.image}
                    alt={selectedPhoto.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-5 text-white">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold">
                      {selectedPhoto.category}
                    </span>
                    <h3 className="text-lg font-black">{selectedPhoto.title}</h3>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed mb-6">
                    {selectedPhoto.description}
                  </p>

                  <div className="flex items-center gap-6 mb-6 py-3.5 border-y border-zinc-100 dark:border-zinc-800">
                    <button
                      onClick={() => toggleLike(selectedPhoto.id)}
                      className="flex items-center gap-2 text-sm font-bold cursor-pointer"
                    >
                      <FaHeart
                        className={
                          likedIds.includes(selectedPhoto.id) ? "text-rose-600" : "text-zinc-400"
                        }
                      />
                      <span>
                        {selectedPhoto.likes + (likedIds.includes(selectedPhoto.id) ? 1 : 0)} Likes
                      </span>
                    </button>
                    <div className="flex items-center gap-2 text-sm font-bold text-zinc-600 dark:text-zinc-300">
                      <FaComment className="text-amber-500" />
                      <span>{selectedPhoto.comments} Comments</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <Link
                      to="/tickets"
                      className="shimmer-btn flex-1 bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 font-black py-3.5 rounded-xl flex items-center justify-center gap-2 text-xs uppercase tracking-widest"
                    >
                      Buy Concert Pass <FaChevronRight size={10} />
                    </Link>
                    <a
                      href="https://twitter.com"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Share on X"
                      className="w-11 h-11 flex items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:border-amber-500"
                    >
                      <FaTwitter size={14} />
                    </a>
                    <a
                      href="https://facebook.com"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Share on Facebook"
                      className="w-11 h-11 flex items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:border-amber-500"
                    >
                      <FaFacebookF size={14} />
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Showcase;
