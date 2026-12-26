import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaLock, FaEnvelope, FaGoogle, FaArrowRight, FaArrowLeft } from "react-icons/fa";
import SEO from "../components/SEO";
import Logo from "../components/Logo";
import { useAppData } from "../contexts/AppDataContext";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { loginUser } = useAppData();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;
    loginUser({
      name: username.trim() || email.split("@")[0] || "Reza Pratama",
      email: email.trim(),
    });
    navigate("/profile");
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0B0B10] text-zinc-900 dark:text-zinc-100 w-full flex flex-col items-center justify-center p-4 font-inter">
      <SEO title={isLogin ? "Login" : "Register"} description="Sign in to your H5-Revolution Fan Club account." />

      <div className="w-full max-w-md mb-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-mono font-bold text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
        >
          <FaArrowLeft size={10} /> Kembali ke Beranda
        </Link>
      </div>

      <div className="w-full max-w-md bg-white dark:bg-[#14141C] rounded-3xl shadow-sm border border-zinc-200 dark:border-zinc-800 overflow-hidden">
        <div className="p-8 pb-5 text-center">
          <div className="mb-5 flex justify-center">
            <Logo size="md" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight mb-1 font-outfit">
            {isLogin ? "Welcome Back" : "Join Fan Club"}
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 text-xs sm:text-sm">
            {isLogin
              ? "Masuk untuk mengakses e-ticket, pesanan, dan profil member."
              : "Buat akun resmi untuk bergabung bersama H5-Revolution."}
          </p>
        </div>

        <div className="px-8 pb-8">
          <form className="space-y-3.5" onSubmit={handleSubmit}>
            {!isLogin && (
              <div className="relative">
                <FaUser className="absolute left-3.5 top-3.5 text-zinc-400" size={13} />
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Username"
                  className="w-full bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm rounded-xl pl-10 pr-4 py-3 outline-none focus:border-amber-500"
                />
              </div>
            )}

            <div className="relative">
              <FaEnvelope className="absolute left-3.5 top-3.5 text-zinc-400" size={13} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                autoComplete="email"
                className="w-full bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm rounded-xl pl-10 pr-4 py-3 outline-none focus:border-amber-500"
              />
            </div>

            <div className="relative">
              <FaLock className="absolute left-3.5 top-3.5 text-zinc-400" size={13} />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                autoComplete="current-password"
                className="w-full bg-[#FAF8F3] dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm rounded-xl pl-10 pr-4 py-3 outline-none focus:border-amber-500"
              />
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 text-xs text-zinc-500 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 accent-amber-500 rounded" />
                <span>Remember me</span>
              </label>
              {isLogin && (
                <Link to="/help" className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline">
                  Bantuan Akun?
                </Link>
              )}
            </div>

            <button
              type="submit"
              className="shimmer-btn w-full mt-2 bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 font-black tracking-widest uppercase text-xs rounded-xl px-4 py-3.5 flex justify-center items-center gap-2 cursor-pointer"
            >
              <span>{isLogin ? "Log In" : "Sign Up"}</span>
              <FaArrowRight size={10} />
            </button>
          </form>

          <div className="my-5 flex items-center justify-center gap-4">
            <span className="w-full h-px bg-zinc-200 dark:bg-zinc-800" />
            <span className="text-[10px] font-mono text-zinc-400 font-bold uppercase shrink-0">Or</span>
            <span className="w-full h-px bg-zinc-200 dark:bg-zinc-800" />
          </div>

          <button
            type="button"
            onClick={() => {
              loginUser({ name: "Reza Pratama", email: "fan@h5revolution.id" });
              navigate("/profile");
            }}
            className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 font-bold text-xs rounded-xl px-4 py-3 hover:border-amber-500 transition-colors flex justify-center items-center gap-2.5 cursor-pointer"
          >
            <FaGoogle className="text-rose-500" />
            <span>Continue with Google</span>
          </button>
        </div>

        <div className="bg-[#FAF8F3] dark:bg-zinc-900/60 p-5 text-center border-t border-zinc-200 dark:border-zinc-800">
          <p className="text-xs text-zinc-500">
            {isLogin ? "Belum punya akun?" : "Sudah terdaftar?"}
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="ml-2 text-amber-600 dark:text-amber-400 font-black uppercase tracking-wide text-xs hover:underline cursor-pointer"
            >
              {isLogin ? "Daftar Sekarang" : "Masuk di sini"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;
