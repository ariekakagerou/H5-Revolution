import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft, FaPlay, FaPause, FaMusic, FaMicrophone, FaVolumeUp, FaVolumeMute } from "react-icons/fa";
import SEO from "../components/SEO";
import { FANCHANT_SONGS } from "../data/idolData";
import { playMetronomeTick } from "../utils/stageAudio";

const FanChant = () => {
  const [selectedSongIndex, setSelectedSongIndex] = useState(0);
  const [isPlayingGuide, setIsPlayingGuide] = useState(false);
  const [isMetronomeMuted, setIsMetronomeMuted] = useState(false);
  const [beatStep, setBeatStep] = useState(0);
  const activeSong = FANCHANT_SONGS[selectedSongIndex];

  useEffect(() => {
    if (!isPlayingGuide) {
      setBeatStep(0);
      return;
    }
    const bpm = parseInt(activeSong.tempo, 10) || 128;
    const intervalMs = Math.round((60 / bpm) * 1000);
    let step = 0;
    if (!isMetronomeMuted) {
      playMetronomeTick(true);
    }
    const timer = setInterval(() => {
      step = (step + 1) % 4;
      setBeatStep(step);
      if (!isMetronomeMuted) {
        playMetronomeTick(step === 0);
      }
    }, intervalMs);
    return () => clearInterval(timer);
  }, [isPlayingGuide, activeSong.tempo, isMetronomeMuted]);

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0B0B10] text-zinc-900 dark:text-zinc-100 pt-24 pb-20 font-inter">
      <SEO title="Panduan Fan Chant Konser Resmi" description="Pelajari lirik dan sorakan resmi konser H5-Revolution." />

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-3">
            <Link
              to="/shows"
              className="w-9 h-9 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500 flex items-center justify-center"
            >
              <FaArrowLeft size={13} />
            </Link>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 font-bold flex items-center gap-1.5">
                <FaMicrophone size={10} /> OFFICIAL CONCERT CHEER GUIDE
              </span>
              <h1 className="text-2xl sm:text-3xl font-black font-outfit uppercase tracking-tight">
                Fan Chant <span className="text-idol">Guide</span>
              </h1>
            </div>
          </div>

          <Link
            to="/lightstick"
            className="px-4 py-2.5 rounded-xl bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 font-black text-xs uppercase tracking-wider self-start sm:self-auto"
          >
            Buka Virtual Lightstick
          </Link>
        </div>

        {/* Song Tabs */}
        <div className="flex gap-2.5 mb-6 overflow-x-auto no-scrollbar pb-1">
          {FANCHANT_SONGS.map((song, idx) => (
            <button
              key={song.id}
              onClick={() => {
                setSelectedSongIndex(idx);
                setIsPlayingGuide(false);
              }}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-2 transition-colors ${
                selectedSongIndex === idx
                  ? "bg-zinc-950 text-amber-400 dark:bg-amber-400 dark:text-zinc-950"
                  : "bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"
              }`}
            >
              <FaMusic size={11} />
              <span>{song.title}</span>
            </button>
          ))}
        </div>

        {/* Beat & Legend Bar */}
        <div className="p-4 rounded-2xl bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 mb-6 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center gap-4">
            <span className="flex items-center gap-1.5 text-zinc-600 dark:text-zinc-400">
              <span className="w-2.5 h-2.5 rounded-full bg-zinc-400" /> Lirik Vokal Idol
            </span>
            <span className="flex items-center gap-1.5 font-mono font-bold text-rose-600 dark:text-amber-400">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-600 dark:bg-amber-400" /> Teriakan Fans
            </span>
          </div>

          <div className="flex items-center gap-3">
            {isPlayingGuide && (
              <div className="flex items-center gap-1" aria-label="Metronome Beat">
                {[0, 1, 2, 3].map((idx) => (
                  <span
                    key={idx}
                    className={`w-2.5 h-2.5 rounded-full transition-transform ${
                      beatStep === idx
                        ? "bg-amber-500 scale-125"
                        : "bg-zinc-300 dark:bg-zinc-700"
                    }`}
                  />
                ))}
              </div>
            )}
            <button
              onClick={() => setIsMetronomeMuted((prev) => !prev)}
              aria-label={isMetronomeMuted ? "Aktifkan suara metronom" : "Bisukan suara metronom"}
              title={isMetronomeMuted ? "Suara Metronom Mati" : "Suara Metronom Aktif"}
              className="w-9 h-9 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-700 dark:text-zinc-300 cursor-pointer"
            >
              {isMetronomeMuted ? <FaVolumeMute size={12} className="text-rose-500" /> : <FaVolumeUp size={12} className="text-amber-500" />}
            </button>
            <button
              onClick={() => setIsPlayingGuide(!isPlayingGuide)}
              className="px-3.5 py-2 rounded-xl bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 font-mono text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              {isPlayingGuide ? <FaPause size={10} /> : <FaPlay size={10} />}
              <span>{isPlayingGuide ? "Hentikan Ketukan" : "Simulasi Ketukan BPM"}</span>
            </button>
          </div>
        </div>

        {/* Sheet */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-8">
          <div className="pb-6 border-b border-zinc-100 dark:border-zinc-800">
            <span className="text-[10px] font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 font-bold block mb-1">
              {activeSong.album} • {activeSong.tempo} • {activeSong.duration}
            </span>
            <h2 className="text-xl sm:text-2xl font-black font-outfit">{activeSong.title}</h2>

            <div className="mt-4 p-4 rounded-2xl bg-zinc-950 text-white text-center">
              <span className="text-[10px] font-mono uppercase text-amber-400 font-bold flex items-center justify-center gap-1.5 mb-1">
                <FaVolumeUp size={10} /> INTRO OPENING CALL
              </span>
              <p className="font-mono font-black text-xs sm:text-sm tracking-wider">
                {activeSong.introShout}
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {activeSong.sections.map((section, sIdx) => (
              <div key={sIdx} className="space-y-3">
                <h3 className="text-xs font-mono font-bold text-amber-600 dark:text-amber-400 uppercase tracking-widest pb-1.5 border-b border-zinc-100 dark:border-zinc-800">
                  {section.part}
                </h3>
                <div className="space-y-2.5">
                  {section.lines.map((line, lIdx) => (
                    <div
                      key={lIdx}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm py-1"
                    >
                      <p className="text-zinc-700 dark:text-zinc-300 font-medium">{line.idol}</p>
                      <span className="font-mono font-black text-xs text-rose-700 dark:text-amber-300 bg-rose-50 dark:bg-amber-400/10 border border-rose-200 dark:border-amber-400/30 px-3 py-1 rounded-full uppercase tracking-wider shrink-0 self-start sm:self-auto">
                        {line.chant}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FanChant;
