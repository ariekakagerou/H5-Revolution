import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaHome, FaArrowLeft } from "react-icons/fa";
import SEO from "../components/SEO";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0B0B10] text-zinc-900 dark:text-zinc-100 flex flex-col items-center justify-center px-6 pt-24 pb-16 text-center">
      <SEO title="404 - Page Not Found" description="The page you are looking for does not exist." />

      <div className="max-w-lg mx-auto">
        <p className="text-8xl sm:text-9xl font-black font-outfit text-zinc-200 dark:text-zinc-800 leading-none select-none mb-2">
          404
        </p>

        <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight mb-3 font-outfit">
          Lost in the <span className="text-idol">Stage?</span>
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto mb-8 text-xs sm:text-sm leading-relaxed">
          Halaman yang Anda cari sudah dipindahkan atau tidak tersedia. Mari kembali ke beranda resmi H5-Revolution.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="w-full sm:w-auto px-7 py-3.5 bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 font-black rounded-xl flex items-center justify-center gap-2 text-xs uppercase tracking-widest"
          >
            <FaHome /> Back to Home
          </Link>
          <button
            onClick={() => navigate(-1)}
            className="w-full sm:w-auto px-7 py-3.5 bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 font-bold rounded-xl flex items-center justify-center gap-2 text-xs uppercase tracking-widest cursor-pointer"
          >
            <FaArrowLeft /> Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
