import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaVideo,
  FaVideoSlash,
  FaMicrophone,
  FaMicrophoneSlash,
  FaPhoneSlash,
  FaHeart,
  FaClock,
  FaUserCheck,
  FaArrowLeft,
  FaShieldAlt,
  FaChevronRight,
  FaUser,
  FaCamera,
} from "react-icons/fa";
import SEO from "../components/SEO";
import { useAppData } from "../contexts/AppDataContext";
import { MEMBERS } from "../data/idolData";

const MEET_SESSIONS = [
  {
    id: "session-1",
    member: MEMBERS[0].name,
    role: MEMBERS[0].position,
    color: MEMBERS[0].colorHex,
    avatar: MEMBERS[0].image,
    scheduledTime: "Hari ini, 20:00 WIB",
    slotSeconds: 60,
    ticketPass: "PASS-MNG-YUK-8821",
    status: "READY",
  },
  {
    id: "session-2",
    member: MEMBERS[1].name,
    role: MEMBERS[1].position,
    color: MEMBERS[1].colorHex,
    avatar: MEMBERS[1].image,
    scheduledTime: "Besok, 19:30 WIB",
    slotSeconds: 60,
    ticketPass: "PASS-MNG-SAK-4410",
    status: "UPCOMING",
  },
];

const MeetGreet = () => {
  const { user } = useAppData();
  const [selectedSession, setSelectedSession] = useState(MEET_SESSIONS[0]);
  const [isCalling, setIsCalling] = useState(false);
  const [callTimeRemaining, setCallTimeRemaining] = useState(60);
  const [isMicMuted, setIsMicMuted] = useState(false);
  const [isCameraOff, setIsCameraOff] = useState(false);
  const [useLiveCam, setUseLiveCam] = useState(false);
  const [camError, setCamError] = useState("");
  const [heartsCount, setHeartsCount] = useState(0);
  const [floatingHearts, setFloatingHearts] = useState([]);
  const [callEnded, setCallEnded] = useState(false);

  const videoRef = useRef(null);
  const streamRef = useRef(null);

  useEffect(() => {
    let timer;
    if (isCalling && callTimeRemaining > 0) {
      timer = setInterval(() => {
        setCallTimeRemaining((prev) => prev - 1);
      }, 1000);
    } else if (isCalling && callTimeRemaining === 0) {
      setIsCalling(false);
      setCallEnded(true);
    }
    return () => clearInterval(timer);
  }, [isCalling, callTimeRemaining]);

  useEffect(() => {
    let cancelled = false;

    const stopTracks = () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
    };

    if (!isCalling || isCameraOff || !useLiveCam) {
      stopTracks();
      return undefined;
    }

    if (!navigator.mediaDevices?.getUserMedia) {
      setCamError("Browser tidak mendukung akses kamera.");
      setUseLiveCam(false);
      return undefined;
    }

    navigator.mediaDevices
      .getUserMedia({ video: { facingMode: "user" }, audio: false })
      .then((stream) => {
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setCamError("");
      })
      .catch(() => {
        if (!cancelled) {
          setCamError("Izin kamera ditolak");
          setUseLiveCam(false);
        }
      });

    return () => {
      cancelled = true;
      stopTracks();
    };
  }, [isCalling, isCameraOff, useLiveCam]);

  const handleSendHeart = () => {
    setHeartsCount((p) => p + 1);
    const id = `${Date.now()}-${Math.random()}`;
    const leftOffset = 20 + Math.round(Math.random() * 60);
    setFloatingHearts((prev) => [...prev.slice(-10), { id, left: leftOffset }]);
    window.setTimeout(() => {
      setFloatingHearts((prev) => prev.filter((item) => item.id !== id));
    }, 1100);
  };

  const handleStartCall = () => {
    setIsCalling(true);
    setCallEnded(false);
    setCallTimeRemaining(60);
    setHeartsCount(0);
    setFloatingHearts([]);
  };

  const handleEndCall = () => {
    setIsCalling(false);
    setCallEnded(true);
    setUseLiveCam(false);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0B0B10] text-zinc-900 dark:text-zinc-100 pt-24 pb-20 font-inter select-none">
      <SEO
        title="1-on-1 Online Meet & Greet"
        description="Sesi video call pribadi bersama member resmi H5-Revolution."
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-3">
            <Link
              to="/my-tickets"
              className="w-9 h-9 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500 flex items-center justify-center"
            >
              <FaArrowLeft size={13} />
            </Link>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 font-bold flex items-center gap-1.5">
                <FaVideo size={10} /> 1-ON-1 ONLINE MEET &amp; GREET
              </span>
              <h1 className="text-2xl sm:text-3xl font-black font-outfit uppercase tracking-tight">
                Live Video <span className="text-idol">Room</span>
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 px-3.5 py-1.5 rounded-xl text-xs font-mono text-emerald-700 dark:text-emerald-300 font-bold">
            <FaUserCheck size={12} /> ID PASS VERIFIED
          </div>
        </div>

        {/* Session Selector */}
        {!isCalling && (
          <div className="flex gap-3 mb-6 overflow-x-auto no-scrollbar pb-1">
            {MEET_SESSIONS.map((sess) => (
              <button
                key={sess.id}
                onClick={() => {
                  setSelectedSession(sess);
                  setCallEnded(false);
                }}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2.5 border transition-colors whitespace-nowrap ${
                  selectedSession.id === sess.id
                    ? "bg-zinc-950 text-amber-400 border-zinc-950 dark:bg-amber-400 dark:text-zinc-950"
                    : "bg-white dark:bg-[#14141C] border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"
                }`}
              >
                <img src={sess.avatar} alt={sess.member} className="w-6 h-6 rounded-full object-cover object-top" />
                <span>{sess.member}</span>
              </button>
            ))}
          </div>
        )}

        {/* Video Room Card */}
        <div className="rounded-3xl bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
          {isCalling ? (
            <div className="relative aspect-video w-full bg-zinc-950 flex flex-col justify-between p-5 sm:p-6 text-white">
              <img
                src={selectedSession.avatar}
                alt={selectedSession.member}
                className="absolute inset-0 w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/40" />

              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-2.5 bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
                  <span className="font-bold text-xs">{selectedSession.member}</span>
                  <span className="text-[10px] font-mono text-amber-400">LIVE</span>
                </div>

                <div className="flex items-center gap-2 bg-zinc-950/90 px-3.5 py-1.5 rounded-full text-amber-400 font-mono font-black text-xs border border-amber-400/40">
                  <FaClock size={11} />
                  <span>00:{callTimeRemaining.toString().padStart(2, "0")}</span>
                </div>
              </div>

              {/* Floating Heart Reactions */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
                <AnimatePresence>
                  {floatingHearts.map((heart) => (
                    <motion.div
                      key={heart.id}
                      initial={{ opacity: 0.95, y: 0, scale: 0.7 }}
                      animate={{ opacity: 0, y: -220, scale: 1.35 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.05, ease: "easeOut" }}
                      style={{ left: `${heart.left}%`, bottom: "84px" }}
                      className="absolute text-rose-500 drop-shadow-md"
                    >
                      <FaHeart size={22} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Self PIP */}
              <div className="absolute bottom-24 right-5 w-32 h-24 sm:w-40 sm:h-28 rounded-2xl overflow-hidden border-2 border-white/30 bg-zinc-900 shadow-xl z-10 flex flex-col items-center justify-center text-center">
                {isCameraOff ? (
                  <span className="text-[11px] text-zinc-400 px-2">Kamera Mati</span>
                ) : useLiveCam ? (
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover scale-x-[-1]"
                  />
                ) : (
                  <div className="p-2 flex flex-col items-center justify-center">
                    <FaUser className="text-amber-400 mb-1" size={16} />
                    <span className="text-[10px] font-mono text-zinc-200 truncate max-w-[110px]">
                      {user?.name || "Reza Pratama"}
                    </span>
                    {camError && (
                      <span className="text-[9px] text-rose-400 mt-0.5">{camError}</span>
                    )}
                  </div>
                )}
              </div>

              {/* Controls */}
              <div className="relative z-20 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                <button
                  onClick={() => setIsMicMuted(!isMicMuted)}
                  className={`w-11 h-11 rounded-full border flex items-center justify-center cursor-pointer ${
                    isMicMuted ? "bg-rose-600 border-rose-600" : "bg-black/60 border-white/25"
                  }`}
                  title="Toggle Mic"
                >
                  {isMicMuted ? <FaMicrophoneSlash size={15} /> : <FaMicrophone size={15} />}
                </button>

                <button
                  onClick={handleSendHeart}
                  className="px-4 h-11 rounded-full bg-rose-600 hover:bg-rose-700 text-white flex items-center gap-2 font-mono text-xs font-bold cursor-pointer"
                  title="Kirim Love"
                >
                  <FaHeart size={14} /> {heartsCount}
                </button>

                <button
                  onClick={() => setIsCameraOff(!isCameraOff)}
                  className={`w-11 h-11 rounded-full border flex items-center justify-center cursor-pointer ${
                    isCameraOff ? "bg-rose-600 border-rose-600" : "bg-black/60 border-white/25"
                  }`}
                  title="Toggle Camera"
                >
                  {isCameraOff ? <FaVideoSlash size={15} /> : <FaVideo size={15} />}
                </button>

                <button
                  onClick={() => {
                    setIsCameraOff(false);
                    setUseLiveCam((prev) => !prev);
                  }}
                  className={`px-3 h-11 rounded-full border text-[10px] font-mono font-bold uppercase flex items-center gap-1.5 cursor-pointer ${
                    useLiveCam && !isCameraOff
                      ? "bg-amber-400 text-zinc-950 border-amber-400"
                      : "bg-black/60 text-zinc-200 border-white/25"
                  }`}
                  title="Aktifkan pratinjau webcam nyata"
                >
                  <FaCamera size={12} />
                  <span className="hidden sm:inline">{useLiveCam ? "Live Cam" : "Webcam"}</span>
                </button>

                <button
                  onClick={handleEndCall}
                  className="w-11 h-11 rounded-full bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center cursor-pointer"
                  title="Akhiri Panggilan"
                >
                  <FaPhoneSlash size={15} />
                </button>
              </div>
            </div>
          ) : callEnded ? (
            <div className="p-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-rose-100 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-center justify-center mx-auto">
                <FaHeart size={26} />
              </div>
              <h2 className="text-xl font-black font-outfit">Sesi Video Call Selesai</h2>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 max-w-md mx-auto leading-relaxed">
                &quot;Terima kasih sudah menyempatkan ngobrol bersama hari ini! Sampai jumpa di pertunjukan teater dan konser berikutnya.&quot; — <strong>{selectedSession.member}</strong>
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-3">
                <button
                  onClick={handleStartCall}
                  className="px-5 py-2.5 rounded-xl bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 font-bold text-xs uppercase tracking-wider cursor-pointer"
                >
                  Ulangi Simulasi Panggilan
                </button>
                <Link
                  to="/my-tickets"
                  className="px-5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 text-xs font-mono font-bold"
                >
                  Lihat E-Ticket Lain
                </Link>
              </div>
            </div>
          ) : (
            <div className="p-7 sm:p-10 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-100 dark:border-zinc-800">
                <div className="flex items-center gap-4">
                  <img
                    src={selectedSession.avatar}
                    alt={selectedSession.member}
                    className="w-16 h-16 rounded-2xl object-cover object-top border border-zinc-200 dark:border-zinc-700 shrink-0"
                  />
                  <div>
                    <span className="text-[10px] font-mono uppercase text-amber-600 dark:text-amber-400 font-bold block">
                      SESI TERJADWAL • {selectedSession.ticketPass}
                    </span>
                    <h2 className="text-lg font-black font-outfit">{selectedSession.member}</h2>
                    <p className="text-xs text-zinc-500">{selectedSession.role} • Durasi 60 Detik</p>
                  </div>
                </div>

                <div className="text-left sm:text-right font-mono">
                  <span className="text-[10px] text-zinc-400 uppercase block">Status Antrean</span>
                  <span className="font-bold text-sm text-emerald-600 dark:text-emerald-400">
                    Giliran Anda Berikutnya
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2 text-xs">
                <h4 className="font-bold flex items-center gap-1.5">
                  <FaShieldAlt className="text-amber-500" /> Tata Tertib Video Call Fans
                </h4>
                <ul className="list-disc list-inside space-y-1 text-zinc-600 dark:text-zinc-400">
                  <li>Pastikan koneksi internet stabil dan pencahayaan ruangan cukup terang.</li>
                  <li>Dilarang melakukan perekaman layar tanpa izin resmi manajemen.</li>
                  <li>Sapa member dengan ramah selama durasi 60 detik berlangsung.</li>
                </ul>
              </div>

              <button
                onClick={handleStartCall}
                className="shimmer-btn w-full py-4 rounded-2xl bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 font-black text-xs uppercase tracking-[0.18em] flex items-center justify-center gap-2 cursor-pointer"
              >
                <FaVideo size={14} />
                <span>Mulai Video Call Sekarang</span>
                <FaChevronRight size={11} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MeetGreet;
