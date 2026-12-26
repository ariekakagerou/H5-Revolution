import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaHeart, FaTrash, FaShoppingCart, FaArrowLeft, FaCheck } from "react-icons/fa";
import SEO from "../components/SEO";
import { useCart } from "../contexts/CartContext";
import { useAppData } from "../contexts/AppDataContext";
import { ProductThumb } from "../components/MerchArtwork";

const Wishlist = () => {
  const { wishlistItems, removeFromWishlist } = useAppData();
  const { addToCart } = useCart();
  const [addedToast, setAddedToast] = useState(null);

  const handleRemove = (id) => {
    removeFromWishlist(id);
  };

  const handleAddToCart = (item) => {
    addToCart(item);
    setAddedToast(`"${item.name}" ditambahkan ke keranjang.`);
    setTimeout(() => setAddedToast(null), 2500);
  };

  const handleAddAllToCart = () => {
    wishlistItems.filter((item) => item.inStock !== false).forEach((item) => addToCart(item));
    setAddedToast("Semua item tersedia berhasil masuk keranjang.");
    setTimeout(() => setAddedToast(null), 3000);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0B0B10] text-zinc-900 dark:text-zinc-100 pt-24 pb-20 font-inter">
      <SEO title="Wishlist Favorit" description="Simpan koleksi merchandise impian H5-Revolution Anda." />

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
              <span className="text-[10px] font-mono uppercase tracking-widest text-rose-600 dark:text-rose-400 font-bold flex items-center gap-1.5">
                <FaHeart size={10} /> SAVED FOR LATER
              </span>
              <h1 className="text-2xl sm:text-3xl font-black font-outfit uppercase tracking-tight">
                Wishlist <span className="text-idol">Favorit</span>
              </h1>
            </div>
          </div>

          {wishlistItems.length > 0 && (
            <button
              onClick={handleAddAllToCart}
              className="px-4 py-2.5 rounded-xl bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 font-black text-xs uppercase tracking-wider flex items-center gap-2 self-start sm:self-auto cursor-pointer"
            >
              <FaShoppingCart size={12} /> Pindahkan Semua ke Keranjang
            </button>
          )}
        </div>

        {addedToast && (
          <div className="mb-6 p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-300 text-xs font-bold flex items-center gap-2">
            <FaCheck size={12} />
            <span>{addedToast}</span>
          </div>
        )}

        {wishlistItems.length === 0 ? (
          <div className="p-16 rounded-3xl bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 text-center space-y-4">
            <FaHeart className="mx-auto text-3xl text-rose-500" />
            <h3 className="font-bold text-lg">Wishlist Anda Masih Kosong</h3>
            <p className="text-xs text-zinc-500 max-w-sm mx-auto">
              Simpan merchandise atau photocard favorit Anda dari katalog resmi.
            </p>
            <Link
              to="/shop"
              className="inline-block px-6 py-3 rounded-xl bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 font-black text-xs uppercase tracking-widest"
            >
              Kunjungi Merch Store
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {wishlistItems.map((item) => (
              <div
                key={item.id}
                className="group p-4 rounded-2xl bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 hover:border-amber-500 transition-colors shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-square rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 mb-3">
                    {item.artType || !item.image ? (
                      <ProductThumb item={item} className="w-full h-full object-cover" />
                    ) : (
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    )}
                    {item.tag && (
                      <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-zinc-950 text-amber-400 text-[9px] font-mono font-bold">
                        {item.tag}
                      </span>
                    )}
                    <button
                      onClick={() => handleRemove(item.id)}
                      className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-black/60 hover:bg-rose-600 text-white flex items-center justify-center cursor-pointer"
                      title="Hapus dari wishlist"
                    >
                      <FaTrash size={10} />
                    </button>
                  </div>

                  <span className="text-[9px] font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 font-bold block mb-1">
                    {item.category}
                  </span>
                  <Link to={item.link || `/shop/${item.id}`}>
                    <h3 className="font-bold text-sm line-clamp-2 leading-snug mb-1 hover:text-amber-600">
                      {item.name}
                    </h3>
                  </Link>
                  <p className="text-[11px] text-zinc-500 line-clamp-2 mb-3">{item.desc}</p>
                </div>

                <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-black text-base">{item.price}</span>
                    <span className={`text-[10px] font-mono font-bold ${item.inStock ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400"}`}>
                      {item.inStock ? "In Stock" : "Pre-Order"}
                    </span>
                  </div>
                  <button
                    onClick={() => handleAddToCart(item)}
                    disabled={!item.inStock}
                    className="w-full py-2.5 rounded-xl bg-zinc-950 dark:bg-amber-400 disabled:opacity-40 text-white dark:text-zinc-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <FaShoppingCart size={11} />
                    <span>{item.inStock ? "Tambah ke Keranjang" : "Stok Habis"}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
