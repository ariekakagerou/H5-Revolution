import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaGift,
  FaAward,
  FaTimes,
  FaCheck,
  FaStar,
} from "react-icons/fa";
import SEO from "../components/SEO";
import { MEMBERS } from "../data/idolData";
import { useAppData } from "../contexts/AppDataContext";
import HoloTiltCard from "../components/HoloTiltCard";

const PhotocardBinder = () => {
  const { photocards: cards, unlockPhotocard } = useAppData();
  const [flippedCardId, setFlippedCardId] = useState(null);
  const [filterMember, setFilterMember] = useState("ALL");
  const [filterRarity, setFilterRarity] = useState("ALL");

  const [isOpeningPack, setIsOpeningPack] = useState(false);
  const [gachaResult, setGachaResult] = useState(null);
  const [isTearingPack, setIsTearingPack] = useState(false);

  const ownedCount = cards.filter((c) => c.isOwned).length;
  const progressPercent = Math.round((ownedCount / cards.length) * 100);

  const toggleFlip = (id) => {
    setFlippedCardId((prev) => (prev === id ? null : id));
  };

  const handleOpenGacha = () => {
    setIsOpeningPack(true);
    setIsTearingPack(true);
    setGachaResult(null);

    setTimeout(() => {
      setIsTearingPack(false);
      const randomIndex = Math.floor(Math.random() * cards.length);
      const chosen = cards[randomIndex];
      setGachaResult(chosen);
      unlockPhotocard(chosen.id);
    }, 1200);
  };

  const filteredCards = cards.filter((c) => {
    if (filterMember !== "ALL" && !c.memberName.includes(filterMember)) return false;
    if (filterRarity !== "ALL" && c.rarity !== filterRarity) return false;
    return true;
  });

  const rarityBadgeClass = (rarity) => {
    if (rarity === "UR") return "bg-amber-400 text-zinc-950";
    if (rarity === "SSR") return "bg-rose-600 text-white";
    if (rarity === "SR") return "bg-zinc-950 text-amber-400";
    return "bg-zinc-200 text-zinc-900";
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0B0B10] text-zinc-900 dark:text-zinc-100 pt-24 pb-20 font-inter">
      <SEO
        title="3D Holographic Photocard Binder"
        description="Koleksi dan unboxing photocard resmi H5-Revolution dengan efek foil hologram 3D."
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-3">
            <Link
              to="/shop"
              className="w-9 h-9 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500 flex items-center justify-center"
            >
              <FaArrowLeft size={13} />
            </Link>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 font-bold flex items-center gap-1.5">
                <FaAward size={10} /> 3D HOLOGRAPHIC BINDER
              </span>
              <h1 className="text-2xl sm:text-3xl font-black font-outfit uppercase tracking-tight">
                Photocard <span className="text-idol">Binder</span>
              </h1>
            </div>
          </div>

          <button
            onClick={handleOpenGacha}
            className="shimmer-btn px-5 py-3 rounded-xl bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 font-black text-xs uppercase tracking-widest flex items-center gap-2 self-start sm:self-auto cursor-pointer"
          >
            <FaGift size={13} /> Buka Booster Pack
          </button>
        </div>

        {/* Collection Progress */}
        <div className="p-6 rounded-3xl bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 shadow-sm mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block">
              STATUS BINDER ALBUM
            </span>
            <h2 className="text-lg font-black">
              Terkumpul: <span className="text-amber-600 dark:text-amber-400 font-mono">{ownedCount}</span> / {cards.length} Kartu
            </h2>
            <p className="text-xs text-zinc-500 mt-0.5">
              Arahkan kursor atau jari untuk memiringkan kilau hologram 3D, dan klik untuk membalik kartu.
            </p>
          </div>

          <div className="sm:w-64 space-y-1.5 shrink-0">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-zinc-500">Kelengkapan</span>
              <span className="font-bold text-amber-600 dark:text-amber-400">{progressPercent}%</span>
            </div>
            <div className="w-full h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-amber-500 rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {["ALL", ...MEMBERS.map((m) => m.nickname)].map((mem) => (
              <button
                key={mem}
                onClick={() => setFilterMember(mem)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  filterMember === mem
                    ? "bg-zinc-950 text-amber-400 dark:bg-amber-400 dark:text-zinc-950"
                    : "bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"
                }`}
              >
                {mem === "ALL" ? "Semua Member" : mem}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 text-xs font-mono">
            <span className="text-zinc-400">Rarity:</span>
            {["ALL", "UR", "SSR", "SR", "R"].map((rar) => (
              <button
                key={rar}
                onClick={() => setFilterRarity(rar)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border transition-colors ${
                  filterRarity === rar
                    ? "bg-amber-100 dark:bg-amber-400/20 text-amber-800 dark:text-amber-300 border-amber-500"
                    : "border-zinc-200 dark:border-zinc-800 text-zinc-500"
                }`}
              >
                {rar}
              </button>
            ))}
          </div>
        </div>

        {/* 3D Holographic Binder Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {filteredCards.map((card) => {
            const isFlipped = flippedCardId === card.id;
            return (
              <HoloTiltCard
                key={card.id}
                rarity={card.rarity}
                disabled={!card.isOwned}
                onClick={() => card.isOwned && toggleFlip(card.id)}
                title={card.isOwned ? "Miringkan untuk hologram • Klik untuk membalik" : "Buka Booster Pack untuk mendapatkan kartu ini"}
                className={`aspect-[2/3] rounded-2xl cursor-pointer group ${
                  !card.isOwned ? "opacity-45 grayscale" : ""
                }`}
              >
                <div
                  className={`relative w-full h-full rounded-2xl transition-transform duration-700 transform-style-3d shadow-lg ${
                    isFlipped ? "rotate-y-180" : ""
                  }`}
                >
                  {/* FRONT */}
                  <div className="absolute inset-0 rounded-2xl overflow-hidden border-2 border-zinc-200 dark:border-zinc-700 backface-hidden bg-zinc-900 flex flex-col justify-between p-3 group-hover:border-amber-400 transition-colors">
                    <img
                      src={card.image}
                      alt={card.memberName}
                      className="absolute inset-0 w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/25 pointer-events-none" />

                    <div className="relative z-10 flex items-center justify-between">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-black ${rarityBadgeClass(card.rarity)}`}>
                        {card.rarity}
                      </span>
                      {card.isOwned && (
                        <span className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                          <FaCheck size={9} />
                        </span>
                      )}
                    </div>

                    <div className="relative z-10 p-2.5 rounded-xl bg-black/70 backdrop-blur-sm border border-white/15 text-white">
                      <span className="text-[8px] font-mono text-amber-400 uppercase tracking-widest block">
                        {card.series}
                      </span>
                      <h3 className="font-bold text-xs truncate font-outfit">{card.memberName}</h3>
                    </div>
                  </div>

                  {/* BACK */}
                  <div className="absolute inset-0 rounded-2xl overflow-hidden border-2 border-amber-500 backface-hidden rotate-y-180 bg-zinc-950 text-white p-5 flex flex-col justify-between text-center">
                    <div className="space-y-1">
                      <span className="text-[9px] font-mono text-amber-400 uppercase tracking-widest">
                        OFFICIAL AUTHENTIC CARD
                      </span>
                      <div className="w-8 h-8 rounded-full bg-amber-400 text-zinc-950 flex items-center justify-center mx-auto text-xs font-black">
                        H5
                      </div>
                    </div>

                    <div className="my-auto py-2">
                      <p className="text-xs font-serif italic text-zinc-200 leading-relaxed">
                        &quot;{card.backSignature}&quot;
                      </p>
                      <span className="text-[10px] text-amber-400 block mt-2 font-mono">
                        ~ {card.memberName}
                      </span>
                    </div>

                    <div className="pt-2 border-t border-zinc-800 text-[9px] font-mono text-zinc-400">
                      {card.serial}
                    </div>
                  </div>
                </div>
              </HoloTiltCard>
            );
          })}
        </div>
      </div>

      {/* Gacha Modal */}
      {isOpeningPack && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="max-w-md w-full bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 shadow-2xl text-center space-y-5 relative">
            <button
              onClick={() => setIsOpeningPack(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center"
            >
              <FaTimes size={12} />
            </button>

            {isTearingPack ? (
              <div className="py-12 space-y-4">
                <div className="w-24 h-36 mx-auto rounded-2xl bg-zinc-950 border-2 border-amber-400 shadow-xl animate-bounce flex items-center justify-center text-amber-400">
                  <FaStar size={28} />
                </div>
                <h3 className="text-lg font-black font-outfit">Membuka Booster Pack...</h3>
                <p className="text-xs text-zinc-500">Menarik kartu acak resmi ke dalam binder Anda</p>
              </div>
            ) : gachaResult ? (
              <div className="py-2 space-y-4">
                <span className="badge-idol">KARTU DIDAPATKAN</span>
                <HoloTiltCard rarity={gachaResult.rarity} className="w-48 aspect-[2/3] mx-auto rounded-2xl">
                  <div className="w-full h-full rounded-2xl overflow-hidden border-2 border-amber-500 shadow-2xl relative">
                    <img src={gachaResult.image} alt={gachaResult.memberName} className="w-full h-full object-cover object-top" />
                    <div className={`absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-mono font-black ${rarityBadgeClass(gachaResult.rarity)}`}>
                      {gachaResult.rarity}
                    </div>
                  </div>
                </HoloTiltCard>
                <div>
                  <h4 className="text-base font-black font-outfit">{gachaResult.memberName}</h4>
                  <p className="text-xs text-amber-600 dark:text-amber-400 font-mono">{gachaResult.series}</p>
                </div>
                <button
                  onClick={() => setIsOpeningPack(false)}
                  className="w-full py-3 rounded-xl bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 font-black text-xs uppercase tracking-widest cursor-pointer"
                >
                  Simpan ke Binder
                </button>
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
};

export default PhotocardBinder;
