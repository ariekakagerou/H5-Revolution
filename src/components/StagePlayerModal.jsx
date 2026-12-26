import React, { useEffect, useRef, useState } from "react";
import { STAGE_TRACKS } from "../data/idolData";
import { StageSynthPlayer } from "../utils/stageAudio";
import {
  FaXmark,
  FaPlay,
  FaPause,
  FaForwardStep,
  FaBackwardStep,
  FaVolumeHigh,
  FaVolumeXmark,
  FaMusic,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";

const StagePlayerModal = ({ isOpen, onClose, initialTrackId = null }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const playerRef = useRef(null);
  const canvasRef = useRef(null);
  const isPlayingRef = useRef(false);

  useEffect(() => {
    if (isOpen && initialTrackId) {
      const idx = STAGE_TRACKS.findIndex((t) => t.id === initialTrackId);
      if (idx >= 0) setActiveIndex(idx);
    }
  }, [isOpen, initialTrackId]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    if (!isOpen) {
      if (playerRef.current) {
        playerRef.current.stop();
      }
      setIsPlaying(false);
      return;
    }

    if (!playerRef.current) {
      playerRef.current = new StageSynthPlayer();
    }

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    return () => {
      if (playerRef.current) {
        playerRef.current.destroy();
        playerRef.current = null;
      }
    };
  }, []);

  // Spectrum canvas animation loop
  useEffect(() => {
    if (!isOpen) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const bars = 32;
    const freqBuffer = new Uint8Array(64);
    let animId = 0;
    let tick = 0;

    const renderFrame = () => {
      tick += 0.06;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      let hasSignal = false;
      if (isPlayingRef.current && playerRef.current) {
        hasSignal = playerRef.current.getFrequencyData(freqBuffer);
      }

      const gap = 4;
      const barWidth = (w - gap * (bars - 1)) / bars;

      for (let i = 0; i < bars; i++) {
        let ratio;
        if (hasSignal && isPlayingRef.current) {
          const val = freqBuffer[i] || 0;
          const wave = Math.abs(Math.sin(tick + i * 0.35)) * 0.28;
          ratio = Math.min(1, Math.max(0.08, (val / 255) * 0.85 + wave));
        } else {
          ratio = 0.08 + Math.abs(Math.sin(tick * 0.7 + i * 0.32)) * 0.12;
        }

        const barHeight = ratio * (h - 14);
        const x = i * (barWidth + gap);
        const y = h - barHeight;

        const grad = ctx.createLinearGradient(0, y, 0, h);
        grad.addColorStop(0, "#FACC15");
        grad.addColorStop(0.55, "#F59E0B");
        grad.addColorStop(1, "rgba(245, 158, 11, 0.22)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        if (ctx.roundRect) {
          ctx.roundRect(x, y, barWidth, barHeight, [4, 4, 0, 0]);
        } else {
          ctx.rect(x, y, barWidth, barHeight);
        }
        ctx.fill();
      }

      animId = window.requestAnimationFrame(renderFrame);
    };

    animId = window.requestAnimationFrame(renderFrame);
    return () => window.cancelAnimationFrame(animId);
  }, [isOpen]);

  if (!isOpen) return null;

  const track = STAGE_TRACKS[activeIndex] || STAGE_TRACKS[0];

  const handleTogglePlay = () => {
    if (!playerRef.current) {
      playerRef.current = new StageSynthPlayer();
    }
    if (isPlaying) {
      playerRef.current.stop();
      setIsPlaying(false);
    } else {
      playerRef.current.setMuted(isMuted);
      playerRef.current.play(track);
      setIsPlaying(true);
    }
  };

  const handleSelectTrack = (index) => {
    const nextIdx = (index + STAGE_TRACKS.length) % STAGE_TRACKS.length;
    setActiveIndex(nextIdx);
    const nextTrack = STAGE_TRACKS[nextIdx];
    if (!playerRef.current) {
      playerRef.current = new StageSynthPlayer();
    }
    playerRef.current.setMuted(isMuted);
    playerRef.current.play(nextTrack);
    setIsPlaying(true);
  };

  const handleToggleMute = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    if (playerRef.current) {
      playerRef.current.setMuted(nextMute);
    }
  };

  const handleClose = () => {
    if (playerRef.current) {
      playerRef.current.stop();
    }
    setIsPlaying(false);
    onClose?.();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-2xl bg-[#0B0B10] text-white rounded-3xl overflow-hidden shadow-2xl border border-amber-500/30"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-white/[0.03] border-b border-white/10">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center">
              <FaMusic className="text-xs" />
            </span>
            <div>
              <p className="text-[10px] font-mono tracking-[0.2em] uppercase text-amber-400 font-bold">
                H5 Stage Audio Deck
              </p>
              <p className="text-xs font-bold text-white truncate">
                Web Audio Synth & Live Spectrum Preview
              </p>
            </div>
          </div>
          <button
            onClick={handleClose}
            aria-label="Tutup pemutar audio"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <FaXmark />
          </button>
        </div>

        {/* Visualizer & Track Hero */}
        <div className="p-6 md:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 font-mono text-[10px] font-bold">
                  {track.bpm} BPM
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-gray-300 font-mono text-[10px] font-bold">
                  {track.keyLabel}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-gray-300 font-mono text-[10px] font-bold">
                  {track.durationLabel}
                </span>
              </div>
              <h3 className="text-2xl md:text-3xl font-extrabold font-['Outfit'] tracking-tight text-white">
                {track.title}
              </h3>
              <p className="text-xs text-gray-400 mt-1">{track.subtitle}</p>
            </div>

            <button
              onClick={handleToggleMute}
              className="self-start sm:self-end inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/15 border border-white/10 text-xs font-bold text-gray-200 transition-colors cursor-pointer"
            >
              {isMuted ? <FaVolumeXmark className="text-rose-400" /> : <FaVolumeHigh className="text-amber-400" />}
              {isMuted ? "Muted" : "Sound On"}
            </button>
          </div>

          {/* Spectrum Canvas */}
          <div className="relative rounded-2xl bg-gradient-to-b from-white/[0.04] to-black/60 border border-white/10 p-4 pt-6">
            <canvas
              ref={canvasRef}
              width={560}
              height={130}
              className="w-full h-32 block"
            />
            <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between gap-3">
              <p className="text-xs italic text-amber-300/90 truncate">
                &ldquo;{track.lyrics}&rdquo;
              </p>
              <span className="shrink-0 text-[10px] font-mono uppercase tracking-widest text-gray-400">
                {isPlaying ? "SYNTH ACTIVE" : "STANDBY"}
              </span>
            </div>
          </div>

          {/* Main Playback Controls */}
          <div className="flex items-center justify-center gap-5">
            <button
              onClick={() => handleSelectTrack(activeIndex - 1)}
              aria-label="Lagu sebelumnya"
              className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <FaBackwardStep />
            </button>

            <button
              onClick={handleTogglePlay}
              className="px-7 py-3.5 rounded-full bg-amber-500 hover:bg-amber-400 text-gray-950 font-bold text-sm flex items-center gap-2.5 shadow-lg shadow-amber-500/25 transition-all cursor-pointer"
            >
              {isPlaying ? <FaPause /> : <FaPlay />}
              {isPlaying ? "Pause Stage Synth" : "Play Stage Synth"}
            </button>

            <button
              onClick={() => handleSelectTrack(activeIndex + 1)}
              aria-label="Lagu berikutnya"
              className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <FaForwardStep />
            </button>
          </div>

          {/* Tracklist Switcher */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {STAGE_TRACKS.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelectTrack(idx)}
                  className={`text-left p-3 rounded-xl border transition-all cursor-pointer ${
                    selected
                      ? "bg-amber-500/15 border-amber-500/60 text-white"
                      : "bg-white/[0.03] border-white/10 text-gray-300 hover:border-white/25"
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                    <span className={selected ? "text-amber-400 font-bold" : "text-gray-400"}>
                      0{idx + 1}
                    </span>
                    <span className="text-gray-400">{item.durationLabel}</span>
                  </div>
                  <p className="text-xs font-bold truncate">{item.title}</p>
                </button>
              );
            })}
          </div>

          {/* External Streaming Footer */}
          <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-gray-400">
            <span>Dengarkan versi master studio penuh di platform resmi:</span>
            <div className="flex items-center gap-3">
              <a
                href="https://open.spotify.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white font-semibold transition-colors"
              >
                Spotify <FaArrowUpRightFromSquare className="text-[10px]" />
              </a>
              <a
                href="https://music.youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white font-semibold transition-colors"
              >
                YouTube Music <FaArrowUpRightFromSquare className="text-[10px]" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StagePlayerModal;
