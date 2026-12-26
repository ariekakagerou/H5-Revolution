import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import { MEMBERS } from "../data/idolData";
import HoloTiltCard from "../components/HoloTiltCard";

const PlayingCardMember = ({ member, isActive, onClick }) => {
  return (
    <HoloTiltCard
      rarity="SSR"
      maxTilt={11}
      scale={1.03}
      onClick={() => onClick(member)}
      className={`relative cursor-pointer w-full aspect-[3/4] rounded-2xl ${
        isActive ? "z-20" : "hover:z-10"
      }`}
    >
      <div
        className={`w-full h-full bg-white dark:bg-[#14141C] rounded-2xl border overflow-hidden transition-all duration-300 flex flex-col ${
          isActive
            ? "border-amber-500 shadow-idol-gold"
            : "border-zinc-200 dark:border-zinc-800 hover:border-amber-500/60 shadow-sm"
        }`}
      >
        {/* Photo Portrait */}
        <div className="relative flex-1 bg-zinc-100 dark:bg-zinc-900 overflow-hidden">
          <img
            src={member.image}
            alt={member.name}
            className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

          {/* Corner Initial Badge */}
          <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 px-2 py-1 rounded-md bg-black/60 backdrop-blur-sm text-white">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: member.colorHex }}
            />
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider">
              {member.nickname}
            </span>
          </div>

          {/* Info overlay */}
          <div className="absolute bottom-3 left-3 right-3 text-white">
            <h3 className="text-sm sm:text-base font-black uppercase tracking-tight leading-tight">
              {member.name}
            </h3>
            <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-300 mt-0.5 line-clamp-1">
              {member.position}
            </p>
          </div>
        </div>
      </div>
    </HoloTiltCard>
  );
};

const MemberModal = ({ member, onClose }) => {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  if (!member) return null;

  return (
    <div
      className="fixed inset-0 bg-black/75 flex items-end sm:items-center justify-center z-50 backdrop-blur-sm p-0 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 rounded-t-3xl sm:rounded-3xl w-full sm:max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl no-scrollbar">
        <div className="relative h-64 sm:h-72 bg-zinc-900 overflow-hidden">
          <img
            src={member.image}
            alt={member.name}
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-black/60 hover:bg-black/80 text-white rounded-full p-2.5 transition-colors"
            aria-label="Close"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="absolute bottom-5 left-6 right-6 text-white">
            <span
              className="inline-block px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-widest mb-2 text-zinc-950"
              style={{ backgroundColor: "#FACC15" }}
            >
              {member.memberColor}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
              {member.name}
            </h2>
            <p className="text-xs font-mono text-zinc-300 uppercase tracking-widest">
              {member.position}
            </p>
          </div>
        </div>

        <div className="p-6 space-y-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
            <div className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-3 rounded-xl">
              <span className="text-[10px] font-bold text-zinc-400 uppercase block">Birthday</span>
              <span className="font-mono font-bold text-zinc-900 dark:text-white">{member.birthday}</span>
            </div>
            <div className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-3 rounded-xl">
              <span className="text-[10px] font-bold text-zinc-400 uppercase block">Origin</span>
              <span className="font-bold text-zinc-900 dark:text-white">{member.origin}</span>
            </div>
            <div className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-3 rounded-xl">
              <span className="text-[10px] font-bold text-zinc-400 uppercase block">Blood Type</span>
              <span className="font-mono font-bold text-zinc-900 dark:text-white">{member.bloodType}</span>
            </div>
            <div className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-3 rounded-xl">
              <span className="text-[10px] font-bold text-zinc-400 uppercase block">Height</span>
              <span className="font-mono font-bold text-zinc-900 dark:text-white">{member.height}</span>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-400 mb-2">
              Biography
            </h3>
            <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
              {member.detailedBio}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-400 mb-2">
              Skills &amp; Specialties
            </h3>
            <div className="flex flex-wrap gap-2">
              {member.skills.map((skill, i) => (
                <span
                  key={i}
                  className="px-3 py-1 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg text-xs font-mono font-bold text-zinc-800 dark:text-zinc-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex justify-end">
            <Link
              to={`/members/${member.slug}`}
              className="shimmer-btn w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-xl bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 font-black tracking-[0.18em] text-xs uppercase transition-colors"
            >
              Lihat Profil Lengkap →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

const Members = () => {
  const [selectedMember, setSelectedMember] = useState(null);
  const [activeMember, setActiveMember] = useState(0);

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0B0B10] font-inter text-zinc-900 dark:text-zinc-100 pt-24 sm:pt-28 pb-20">
      <SEO title="Members Profile" description="Meet the 5 official members of H5-Revolution." />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="text-center mb-10 sm:mb-14">
          <div className="badge-idol mb-3 mx-auto">Official 5-Member Lineup</div>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight mb-3 font-outfit">
            STAGE <span className="text-idol">MEMBERS</span>
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
            Kenali profil lengkap, warna resmi, dan jadwal pertunjukan kelima anggota H5-Revolution.
          </p>
        </div>

        {/* Member Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 mb-12">
          {MEMBERS.map((member, index) => (
            <PlayingCardMember
              key={member.slug}
              member={member}
              isActive={activeMember === index}
              onClick={(m) => {
                setActiveMember(index);
                setSelectedMember(m);
              }}
            />
          ))}
        </div>

        {/* Group Summary Bar */}
        <div className="bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 sm:p-8 max-w-4xl mx-auto shadow-sm">
          <div className="text-center mb-6">
            <h2 className="text-xl font-black uppercase tracking-tight font-outfit">
              H5-Revolution Group Milestones
            </h2>
            <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 uppercase tracking-widest mt-1">
              TOKYO • OSAKA • JAKARTA
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl">
              <div className="text-2xl font-black font-outfit text-zinc-900 dark:text-white mb-1">05</div>
              <div className="text-xs font-bold uppercase">Members</div>
              <div className="text-[10px] text-zinc-500">Official Artists</div>
            </div>
            <div className="text-center p-4 bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl">
              <div className="text-2xl font-black font-outfit text-amber-600 dark:text-amber-400 mb-1">12</div>
              <div className="text-xs font-bold uppercase">Tracks</div>
              <div className="text-[10px] text-zinc-500">1st Full Album</div>
            </div>
            <div className="text-center p-4 bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl">
              <div className="text-2xl font-black font-outfit text-rose-600 dark:text-rose-400 mb-1">100+</div>
              <div className="text-xs font-bold uppercase">Shows</div>
              <div className="text-[10px] text-zinc-500">Theater &amp; Arena</div>
            </div>
            <div className="text-center p-4 bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl">
              <div className="text-2xl font-black font-outfit text-zinc-900 dark:text-white mb-1">50K+</div>
              <div className="text-xs font-bold uppercase">Fans</div>
              <div className="text-[10px] text-zinc-500">Global Community</div>
            </div>
          </div>
        </div>
      </div>

      {selectedMember && (
        <MemberModal member={selectedMember} onClose={() => setSelectedMember(null)} />
      )}
    </div>
  );
};

export default Members;
