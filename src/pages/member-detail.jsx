import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaChevronLeft,
  FaChevronRight,
  FaExpandAlt,
  FaTimes,
  FaCalendarAlt,
  FaStar,
  FaPlay,
  FaShoppingBag,
  FaImage,
  FaUser,
  FaTag,
  FaUsers,
  FaRulerVertical,
  FaTint,
  FaMapMarkerAlt,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaTiktok,
  FaQuoteLeft,
  FaQuoteRight,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import SEO from "../components/SEO";
import { getMemberBySlug, PRODUCTS } from "../data/idolData";
import { MerchArtwork } from "../components/MerchArtwork";

const MemberDetail = () => {
  const { id } = useParams();
  const member = getMemberBySlug(id);

  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [activeTab, setActiveTab] = useState("profile");
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setActivePhotoIndex(0);
    setActiveTab("profile");
  }, [id]);

  const photos = member.photos && member.photos.length > 0 ? member.photos : [member.image];

  const handlePrevPhoto = (e) => {
    e?.stopPropagation();
    setActivePhotoIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  };

  const handleNextPhoto = (e) => {
    e?.stopPropagation();
    setActivePhotoIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") {
        setActivePhotoIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
      }
      if (e.key === "ArrowRight") {
        setActivePhotoIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
      }
      if (e.key === "Escape") setIsLightboxOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [photos.length]);

  const memberGoods = PRODUCTS.slice(0, 3);

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0B0B10] text-zinc-900 dark:text-zinc-100 font-inter transition-colors pb-20 md:pb-28">
      <SEO title={`${member.name} - Profile | H5-Revolution`} description={member.shortBio} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Link
            to="/members"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider bg-white dark:bg-[#14141C] text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500 transition-colors"
          >
            <FaArrowLeft size={10} className="text-amber-500" />
            <span>MEMBERS / {member.name}</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT: Photo Carousel */}
          <div className="lg:col-span-5 w-full max-w-lg mx-auto lg:max-w-none">
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 group">
              <motion.img
                key={activePhotoIndex}
                initial={{ opacity: 0.4, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                src={photos[activePhotoIndex]}
                alt={`${member.name} - ${activePhotoIndex + 1}`}
                className="w-full h-full object-cover object-top select-none cursor-pointer"
                onClick={() => setIsLightboxOpen(true)}
              />

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsLightboxOpen(true);
                }}
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-xl bg-black/60 hover:bg-black/80 text-white backdrop-blur-sm flex items-center justify-center transition-transform hover:scale-105"
                aria-label="View Fullscreen"
              >
                <FaExpandAlt size={12} />
              </button>

              <button
                onClick={handlePrevPhoto}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/90 dark:bg-zinc-900/90 text-zinc-900 dark:text-white shadow-md flex items-center justify-center hover:scale-105 transition-transform"
                aria-label="Previous Photo"
              >
                <FaChevronLeft size={11} />
              </button>

              <button
                onClick={handleNextPhoto}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/90 dark:bg-zinc-900/90 text-zinc-900 dark:text-white shadow-md flex items-center justify-center hover:scale-105 transition-transform"
                aria-label="Next Photo"
              >
                <FaChevronRight size={11} />
              </button>

              <div className="absolute bottom-4 right-4 z-20 px-3 py-1 rounded-full bg-black/70 text-[11px] font-mono font-bold text-white">
                {activePhotoIndex + 1} / {photos.length}
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2.5 mt-4">
              {photos.map((imgUrl, idx) => (
                <button
                  key={idx}
                  onClick={() => setActivePhotoIndex(idx)}
                  className={`aspect-square rounded-xl overflow-hidden transition-all border-2 ${
                    activePhotoIndex === idx
                      ? "border-amber-500 ring-2 ring-amber-400/30"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                  aria-label={`Show photo ${idx + 1}`}
                >
                  <img src={imgUrl} alt={`Thumb ${idx + 1}`} className="w-full h-full object-cover object-top" />
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: Info & Tabs */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex flex-wrap items-center gap-2.5 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: member.colorHex }} />
                ACTIVE STAGE IDOL
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-amber-100 dark:bg-amber-400/10 border border-amber-300 dark:border-amber-400/30 text-amber-800 dark:text-amber-300">
                <FaStar size={10} /> OFFICIAL LINEUP
              </span>
            </div>

            <div className="mb-6">
              <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight font-outfit mb-1 text-zinc-950 dark:text-white">
                {member.name}
              </h1>
              <h2 className="text-amber-600 dark:text-amber-400 font-mono font-bold uppercase tracking-widest text-xs sm:text-sm mb-3">
                {member.role}
              </h2>
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 max-w-2xl">
                {member.shortBio}
              </p>
            </div>

            {/* 4 Quick Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
              <div className="p-3.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14141C] flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                  <FaCalendarAlt size={14} />
                </div>
                <div>
                  <div className="text-[9px] font-mono font-bold uppercase text-zinc-400">AGE</div>
                  <div className="text-xs font-black uppercase">{member.age}</div>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14141C] flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 font-bold">
                  {member.zodiacSign}
                </div>
                <div>
                  <div className="text-[9px] font-mono font-bold uppercase text-zinc-400">ZODIAC</div>
                  <div className="text-xs font-black uppercase">{member.zodiac}</div>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14141C] flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                  <FaStar size={14} />
                </div>
                <div className="min-w-0">
                  <div className="text-[9px] font-mono font-bold uppercase text-zinc-400">HOBBIES</div>
                  <div className="text-[11px] font-black uppercase truncate">{member.hobbies}</div>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14141C] flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                  <FaTint size={14} />
                </div>
                <div className="min-w-0">
                  <div className="text-[9px] font-mono font-bold uppercase text-zinc-400">COLOR</div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-sm shrink-0" style={{ backgroundColor: member.colorHex }} />
                    <span className="text-[11px] font-black uppercase truncate">{member.colorName}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="rounded-2xl p-1.5 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14141C] flex items-center gap-1.5 mb-6 overflow-x-auto no-scrollbar">
              {[
                { id: "profile", label: "PROFILE", icon: <FaUser size={11} /> },
                { id: "gallery", label: "GALLERY", icon: <FaImage size={11} /> },
                { id: "videos", label: "VIDEOS", icon: <FaPlay size={10} /> },
                { id: "schedule", label: "SCHEDULE", icon: <FaCalendarAlt size={11} /> },
                { id: "goods", label: "GOODS", icon: <FaShoppingBag size={11} /> },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 whitespace-nowrap ${
                    activeTab === tab.id
                      ? "bg-zinc-950 text-amber-400 dark:bg-amber-400 dark:text-zinc-950"
                      : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                  }`}
                >
                  <span>{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Tab Contents */}
            {activeTab === "profile" && (
              <div className="rounded-3xl p-6 sm:p-8 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14141C] shadow-sm mb-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-7">
                    <h3 className="text-base font-black uppercase tracking-tight mb-4 flex items-center gap-2">
                      <span className="w-1.5 h-5 bg-amber-500 rounded-full" />
                      PROFILE INFORMATION
                    </h3>
                    <div className="space-y-3 text-xs sm:text-sm">
                      {[
                        { icon: <FaUser size={12} />, label: "REAL NAME", value: `${member.name} (${member.japaneseName})` },
                        { icon: <FaTag size={12} />, label: "NICKNAME", value: member.nickname },
                        { icon: <FaUsers size={12} />, label: "POSITION", value: member.position },
                        { icon: <FaCalendarAlt size={12} />, label: "BIRTHDATE", value: member.birthdate },
                        { icon: <FaRulerVertical size={12} />, label: "HEIGHT", value: member.height },
                        { icon: <FaTint size={12} />, label: "BLOOD TYPE", value: member.bloodType },
                        { icon: <FaMapMarkerAlt size={12} />, label: "ORIGIN", value: member.origin },
                      ].map((item, i) => (
                        <div key={i} className="flex items-center justify-between pb-2.5 border-b border-zinc-100 dark:border-zinc-800 last:border-b-0">
                          <div className="flex items-center gap-2 text-zinc-400">
                            <span className="text-amber-500">{item.icon}</span>
                            <span className="font-mono font-bold text-[11px] uppercase tracking-wider">
                              {item.label}
                            </span>
                          </div>
                          <div className="font-semibold text-right">{item.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-5 flex flex-col justify-between gap-4">
                    <div>
                      <h3 className="text-base font-black uppercase tracking-tight mb-3 flex items-center gap-2">
                        <span className="w-1.5 h-5 bg-amber-500 rounded-full" />
                        ABOUT {member.nickname.toUpperCase()}
                      </h3>
                      <p className="text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {member.detailedBio}
                      </p>
                    </div>

                    <div className="rounded-2xl p-5 border border-amber-200 dark:border-amber-500/30 bg-amber-50/70 dark:bg-amber-500/10 text-center">
                      <FaQuoteLeft size={14} className="mx-auto mb-2 text-amber-500" />
                      <p className="font-bold italic text-sm leading-snug mb-2">
                        &quot;{member.quote}&quot;
                      </p>
                      <FaQuoteRight size={14} className="mx-auto text-amber-500" />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "gallery" && (
              <div className="rounded-3xl p-6 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14141C] mb-6">
                <h3 className="text-base font-black uppercase tracking-tight mb-4">STAGE PHOTO GALLERY</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {(member.gallery && member.gallery.length > 0
                    ? member.gallery
                    : photos.map((url, i) => ({ id: i, title: `Stage Cut ${i + 1}`, url }))
                  ).map((item, i) => (
                    <div key={i} className="group relative rounded-xl overflow-hidden aspect-[4/3] bg-zinc-100">
                      <img src={item.url} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end p-2.5">
                        <span className="text-white text-[11px] font-bold truncate">{item.title}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "videos" && (
              <div className="rounded-3xl p-6 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14141C] mb-6 space-y-3">
                <h3 className="text-base font-black uppercase tracking-tight mb-2">OFFICIAL STAGE VIDEOS</h3>
                {(member.videos && member.videos.length > 0
                  ? member.videos
                  : [{ id: 1, title: `${member.name} Solo Stage Performance`, duration: "03:45", views: "150K", thumb: photos[0] }]
                ).map((video) => (
                  <Link
                    to="/shows"
                    key={video.id}
                    className="p-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[#FAF8F3] dark:bg-zinc-900 flex items-center gap-4 hover:border-amber-500 transition-colors group"
                  >
                    <div className="relative w-28 sm:w-36 aspect-video rounded-xl overflow-hidden shrink-0 bg-black">
                      <img src={video.thumb} alt={video.title} className="w-full h-full object-cover" />
                      <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/80 text-white text-[9px] font-mono">
                        {video.duration}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs sm:text-sm font-black group-hover:text-amber-600 dark:group-hover:text-amber-400 line-clamp-2">
                        {video.title}
                      </h4>
                      <p className="text-[11px] font-mono text-zinc-500 mt-1">{video.views} Views</p>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {activeTab === "schedule" && (
              <div className="rounded-3xl p-6 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14141C] mb-6 space-y-3">
                <h3 className="text-base font-black uppercase tracking-tight mb-2">UPCOMING PERFORMANCES</h3>
                {member.schedule.map((item, i) => (
                  <Link
                    to="/theater"
                    key={i}
                    className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[#FAF8F3] dark:bg-zinc-900 flex items-center justify-between gap-4 hover:border-amber-500 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-xl bg-zinc-950 text-amber-400 flex flex-col items-center justify-center shrink-0">
                        <span className="text-[10px] font-mono font-bold uppercase">{item.date.split(" ")[0]}</span>
                        <span className="text-base font-black leading-none">{item.date.split(" ")[1]}</span>
                      </div>
                      <div>
                        <h4 className="text-xs sm:text-sm font-black mb-1">{item.title}</h4>
                        <span className="text-[11px] font-mono text-zinc-500">{item.time}</span>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30">
                      {item.status}
                    </span>
                  </Link>
                ))}
              </div>
            )}

            {activeTab === "goods" && (
              <div className="rounded-3xl p-6 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14141C] mb-6">
                <h3 className="text-base font-black uppercase tracking-tight mb-4">RECOMMENDED MERCHANDISE</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {memberGoods.map((item) => (
                    <Link
                      key={item.id}
                      to={`/shop/${item.id}`}
                      className="rounded-2xl p-3 border border-zinc-200 dark:border-zinc-800 bg-[#FAF8F3] dark:bg-zinc-900 hover:border-amber-500 transition-colors flex flex-col justify-between"
                    >
                      <div className="aspect-square rounded-xl overflow-hidden mb-2.5 bg-zinc-100 dark:bg-zinc-800">
                        <MerchArtwork type={item.artType} className="w-full h-full" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold line-clamp-1 mb-1">{item.name}</h4>
                        <p className="text-amber-600 dark:text-amber-400 font-mono font-black text-xs">{item.price}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Social Links Card */}
            <div className="rounded-3xl p-5 sm:p-6 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14141C] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h3 className="text-sm font-black uppercase tracking-tight flex items-center gap-2">
                <span className="w-1.5 h-5 bg-amber-500 rounded-full" />
                OFFICIAL SOCIAL MEDIA
              </h3>
              <div className="flex items-center gap-2.5">
                {[
                  { icon: <FaInstagram size={16} />, href: member.socialMedia.instagram, label: "Instagram" },
                  { icon: <FaTwitter size={15} />, href: member.socialMedia.twitter, label: "X" },
                  { icon: <FaYoutube size={16} />, href: member.socialMedia.youtube, label: "YouTube" },
                  { icon: <FaTiktok size={14} />, href: member.socialMedia.tiktok, label: "TikTok" },
                ].map((s, idx) => (
                  <a
                    key={idx}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-amber-500 hover:text-amber-600 dark:hover:text-amber-400 flex items-center justify-center transition-colors"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            onClick={() => setIsLightboxOpen(false)}
          >
            <button
              onClick={() => setIsLightboxOpen(false)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center z-50"
              aria-label="Close Fullscreen"
            >
              <FaTimes />
            </button>
            <button
              onClick={handlePrevPhoto}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center z-50"
              aria-label="Previous"
            >
              <FaChevronLeft size={16} />
            </button>
            <button
              onClick={handleNextPhoto}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center z-50"
              aria-label="Next"
            >
              <FaChevronRight size={16} />
            </button>
            <img
              src={photos[activePhotoIndex]}
              alt={`${member.name} Fullscreen`}
              className="max-h-[88vh] max-w-[92vw] rounded-2xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MemberDetail;
