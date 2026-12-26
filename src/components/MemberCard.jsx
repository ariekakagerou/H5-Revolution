import React, { useState } from "react";
import { Link } from "react-router-dom";
import HoloTiltCard from "./HoloTiltCard";

const MemberCard = ({
  slug,
  name,
  position,
  bio,
  image,
  socialMedia,
  birthday,
  birthDate,
  hobby,
  memberColor,
  colorHex,
  stats,
}) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const memberSlug = slug || name.toLowerCase().replace(/\s+/g, "-");
  const accent = colorHex || "#F59E0B";

  return (
    <HoloTiltCard
      rarity="SSR"
      maxTilt={10}
      scale={1.02}
      onClick={() => setIsFlipped((prev) => !prev)}
      className="group relative w-full max-w-sm mx-auto h-[410px] rounded-2xl cursor-pointer"
      title="Arahkan kursor untuk efek 3D • Klik untuk melihat dossier"
    >
      <div
        className={`relative w-full h-full transition-transform duration-700 transform-style-3d ${
          isFlipped ? "rotate-y-180" : ""
        }`}
      >
        {/* FRONT SIDE */}
        <div className="absolute inset-0 backface-hidden">
          <div className="flex flex-col bg-white dark:bg-[#14141C] rounded-2xl border border-zinc-200 dark:border-zinc-800 group-hover:border-amber-500/70 overflow-hidden shadow-sm group-hover:shadow-xl transition-all duration-300 w-full h-full">
            <div className="relative h-60 bg-zinc-100 dark:bg-zinc-900 overflow-hidden">
              {image && (
                <img
                  src={image}
                  alt={name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

              {accent && (
                <div
                  className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 flex items-center gap-1.5"
                  title={memberColor}
                >
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: accent }} />
                  <span className="text-[9px] font-mono font-bold text-white uppercase tracking-wider">
                    {memberColor || "IDOL"}
                  </span>
                </div>
              )}

              <div className="absolute bottom-3 left-3 bg-amber-400 text-zinc-950 px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider shadow-sm">
                {position || "MEMBER"}
              </div>
            </div>

            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-black text-zinc-900 dark:text-white tracking-tight">
                  {name}
                </h3>
                <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 line-clamp-2 mt-1">
                  {bio}
                </p>
              </div>

              {stats && (
                <div className="grid grid-cols-3 gap-2 pt-3 border-t border-zinc-100 dark:border-zinc-800 text-center">
                  <div>
                    <div className="font-mono font-bold text-xs text-zinc-900 dark:text-white">
                      {stats.fans || "0"}
                    </div>
                    <div className="text-[9px] uppercase tracking-wider text-zinc-400">Fans</div>
                  </div>
                  <div>
                    <div className="font-mono font-bold text-xs text-amber-600 dark:text-amber-400">
                      {stats.songs || "0"}
                    </div>
                    <div className="text-[9px] uppercase tracking-wider text-zinc-400">Songs</div>
                  </div>
                  <div>
                    <div className="font-mono font-bold text-xs text-rose-600 dark:text-rose-400">
                      {stats.events || "0"}
                    </div>
                    <div className="text-[9px] uppercase tracking-wider text-zinc-400">Stages</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* BACK SIDE */}
        <div className="absolute inset-0 backface-hidden rotate-y-180">
          <div className="flex flex-col bg-white dark:bg-[#14141C] rounded-2xl overflow-hidden shadow-lg w-full h-full border border-amber-500/60">
            <div
              className="p-4 text-white text-center"
              style={{ background: `linear-gradient(135deg, #111115 0%, ${accent} 140%)` }}
            >
              <h4 className="font-black text-base uppercase tracking-wider">{name}</h4>
              <p className="text-[10px] font-mono uppercase tracking-widest text-amber-300">
                OFFICIAL MEMBER DOSSIER
              </p>
            </div>

            <div className="p-4 flex-1 flex flex-col justify-between overflow-y-auto no-scrollbar">
              <div className="space-y-3">
                {bio && (
                  <div>
                    <h5 className="font-bold text-[10px] text-amber-600 dark:text-amber-400 uppercase tracking-widest mb-1">
                      Profile
                    </h5>
                    <p className="text-zinc-600 dark:text-zinc-300 text-xs leading-relaxed line-clamp-3">
                      {bio}
                    </p>
                  </div>
                )}

                <div className="space-y-2 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-3 rounded-xl text-xs">
                  {(birthday || birthDate) && (
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
                        Lahir:
                      </span>
                      <span className="font-mono text-zinc-800 dark:text-zinc-200">
                        {birthday || birthDate}
                      </span>
                    </div>
                  )}
                  {hobby && (
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
                        Hobi:
                      </span>
                      <span className="text-zinc-800 dark:text-zinc-200 text-right truncate">
                        {hobby}
                      </span>
                    </div>
                  )}
                </div>

                {socialMedia && (
                  <div className="grid grid-cols-3 gap-2">
                    {socialMedia.twitter && (
                      <a
                        href={socialMedia.twitter}
                        onClick={(e) => e.stopPropagation()}
                        className="p-1.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500 rounded-lg text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-amber-400 text-[10px] font-bold uppercase text-center transition-colors"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Twitter
                      </a>
                    )}
                    {socialMedia.instagram && (
                      <a
                        href={socialMedia.instagram}
                        onClick={(e) => e.stopPropagation()}
                        className="p-1.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500 rounded-lg text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-amber-400 text-[10px] font-bold uppercase text-center transition-colors"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Instagram
                      </a>
                    )}
                    {socialMedia.youtube && (
                      <a
                        href={socialMedia.youtube}
                        onClick={(e) => e.stopPropagation()}
                        className="p-1.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500 rounded-lg text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-amber-400 text-[10px] font-bold uppercase text-center transition-colors"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        YouTube
                      </a>
                    )}
                  </div>
                )}
              </div>

              <Link
                to={`/members/${memberSlug}`}
                onClick={(e) => e.stopPropagation()}
                className="shimmer-btn mt-3 block w-full py-2.5 bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 rounded-xl font-black uppercase tracking-[0.15em] text-[10px] text-center hover:bg-zinc-800 dark:hover:bg-amber-300 transition-colors"
              >
                Lihat Profil Lengkap →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </HoloTiltCard>
  );
};

export default MemberCard;
