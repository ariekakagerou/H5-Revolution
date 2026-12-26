import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaHeart, FaStar, FaLightbulb, FaRocket, FaHandHoldingHeart, FaMusic } from "react-icons/fa";
import SEO from "../components/SEO";

const About = () => {
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 300);
      }
    }
  }, []);

  const milestones = [
    {
      year: "2023",
      title: "The Formation",
      desc: "H5-Revolution dibentuk awal 2023 melalui audisi lintas kota untuk menyatukan 5 talenta vokal, tari, dan produksi musik.",
    },
    {
      year: "2024",
      title: "Debut Single 'START LINE'",
      desc: "Single debut berhasil memuncaki tangga lagu digital sepekan setelah panggung debut perdana.",
    },
    {
      year: "2025",
      title: "Permanent Theater Launch",
      desc: "Peresmian teater permanen di FX Sudirman Jakarta serta kolaborasi residensi panggung di Tokyo.",
    },
    {
      year: "2026",
      title: "World Tour & 1st Full Album",
      desc: "Merilis album perdana 'Shining Stars' dan menggelar tur dunia Tokyo, Osaka, hingga Jakarta Finale.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0B0B10] font-inter text-zinc-900 dark:text-zinc-100 pb-20">
      <SEO title="About H5-Revolution" description="Learn about the vision and history of H5-Revolution." />

      {/* Hero Section */}
      <section className="pt-28 md:pt-36 pb-14 px-4 sm:px-6 lg:px-16 border-b border-zinc-200 dark:border-zinc-800 bg-[#F3EFE6] dark:bg-[#0E0E14]">
        <div className="max-w-4xl mx-auto text-center">
          <div className="badge-idol mb-4 mx-auto">
            <FaHeart size={9} /> Discover Our Story
          </div>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight uppercase mb-4 font-outfit leading-none">
            ABOUT THE <span className="text-idol">REVOLUTION</span>
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Lebih dari sekadar grup idol — H5-Revolution memadukan pertunjukan teater langsung, produksi musik autentik, dan pengalaman interaktif penggemar.
          </p>
        </div>
      </section>

      {/* Section: What is H5-R? */}
      <section id="vision" className="py-16 md:py-24 px-4 sm:px-6 lg:px-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="rounded-3xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-900 shadow-lg aspect-[4/3] relative">
            <img
              src="/images/h5-revolution-banner.jpg"
              alt="H5-Revolution Group"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6 sm:p-8 text-white">
              <FaStar className="text-amber-400 text-xl mb-2" />
              <h3 className="text-2xl font-black uppercase tracking-tight">THE REVOLUTION</h3>
              <p className="text-amber-300 font-mono font-bold uppercase tracking-widest text-xs">
                5 Voices • 1 Stage
              </p>
            </div>
          </div>

          <div>
            <div className="badge-idol mb-3">Group Philosophy</div>
            <h2 className="text-3xl md:text-5xl font-black mb-4 uppercase tracking-tight font-outfit">
              What is <span className="text-idol">H5-R?</span>
            </h2>

            <p className="text-zinc-600 dark:text-zinc-400 text-sm md:text-base leading-relaxed mb-8">
              H5-Revolution lahir dari semangat &quot;High-Five&quot; kebersamaan lima anggota dan &quot;Revolution&quot; pembaruan panggung. Kami menghubungkan penggemar di Jakarta, Tokyo, dan seluruh dunia lewat pertunjukan teater rutin dan konser tur berskala arena.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: <FaLightbulb />, title: "Innovation", desc: "Tata cahaya sinkronisasi Bluetooth dan siaran teater 4K." },
                { icon: <FaHandHoldingHeart />, title: "Unity", desc: "Komunitas penggemar yang inklusif dan saling mendukung." },
                { icon: <FaRocket />, title: "Ambition", desc: "Standar produksi musik dan koreografi kelas konser arena." },
                { icon: <FaMusic />, title: "Artistry", desc: "Keterlibatan langsung member dalam penulisan lirik dan konsep." },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex gap-3.5 p-4 bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 rounded-2xl"
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-400/10 text-amber-700 dark:text-amber-400 flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-wider mb-1">{item.title}</h4>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section: History */}
      <section id="history" className="py-16 md:py-20 bg-[#F3EFE6] dark:bg-[#0E0E14] border-y border-zinc-200 dark:border-zinc-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <div className="badge-idol mb-3 mx-auto">Chronology</div>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight font-outfit">
              OUR <span className="text-idol">HISTORY</span>
            </h2>
            <p className="text-zinc-500 dark:text-zinc-400 font-mono uppercase tracking-[0.2em] text-xs mt-1">
              From First Audition to World Tour 2026
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {milestones.map((ms, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -3 }}
                className="bg-white dark:bg-[#14141C] p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm"
              >
                <span className="text-2xl font-black font-mono text-amber-600 dark:text-amber-400 block mb-1">
                  {ms.year}
                </span>
                <h3 className="text-base font-black uppercase tracking-tight mb-2">{ms.title}</h3>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{ms.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 px-4 sm:px-6 text-center">
        <div className="max-w-3xl mx-auto bg-zinc-950 text-white p-8 sm:p-12 rounded-3xl border border-zinc-800">
          <FaMusic size={28} className="mx-auto mb-4 text-amber-400" />
          <h3 className="text-2xl sm:text-4xl font-black mb-3 uppercase tracking-tight font-outfit">
            BE PART OF THE REVOLUTION
          </h3>
          <p className="text-zinc-300 text-xs sm:text-sm mb-8 max-w-xl mx-auto">
            Bergabunglah bersama komunitas penggemar resmi atau pesan kursi untuk pertunjukan teater berikutnya.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link
              to="/fans"
              className="shimmer-btn px-8 py-3.5 bg-amber-400 hover:bg-amber-300 text-zinc-950 font-black rounded-xl uppercase tracking-[0.16em] text-xs transition-colors"
            >
              Join Fan Club
            </Link>
            <Link
              to="/theater"
              className="px-8 py-3.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white font-black rounded-xl uppercase tracking-[0.16em] text-xs transition-colors"
            >
              View Stage Schedule
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
