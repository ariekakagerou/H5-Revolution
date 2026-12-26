import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaTimes,
  FaTrash,
  FaCheckCircle,
  FaMinus,
  FaPlus,
  FaBoxOpen,
  FaHeart,
  FaShoppingBag,
  FaLock,
} from "react-icons/fa";
import { useCart } from "../contexts/CartContext";
import { ProductThumb } from "./MerchArtwork";

const CartDrawer = () => {
  const navigate = useNavigate();
  const {
    isCartOpen,
    setIsCartOpen,
    cartItems,
    removeFromCart,
    updateQuantity,
    cartTotal,
  } = useCart();

  return (
    <>
      {isCartOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[9998] transition-opacity"
          onClick={() => setIsCartOpen(false)}
        />
      )}

      <aside
        aria-label="Keranjang Belanja"
        className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-[#FAF8F3] dark:bg-[#0B0B10] shadow-2xl z-[9999] transform transition-transform duration-300 ease-out flex flex-col border-l border-zinc-200 dark:border-zinc-800 ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#14141C]">
          <div>
            <h2 className="text-lg font-black text-zinc-900 dark:text-white tracking-tight uppercase font-outfit">
              Official <span className="text-idol">Cart</span>
            </h2>
            <p className="text-[10px] font-mono text-zinc-500 dark:text-zinc-400 uppercase tracking-widest">
              H5-REVOLUTION STORE
            </p>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            aria-label="Tutup Keranjang"
            className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white flex items-center justify-center transition-colors"
          >
            <FaTimes size={13} />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-5 no-scrollbar space-y-3">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 mb-4 bg-amber-100 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 rounded-2xl flex items-center justify-center text-amber-600 dark:text-amber-400">
                <FaShoppingBag size={24} />
              </div>
              <p className="text-zinc-900 dark:text-white font-bold mb-1 uppercase tracking-wider text-sm">
                Keranjang Kosong
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-5 max-w-[240px]">
                Tambahkan merchandise resmi atau tiket konser H5-Revolution untuk memulai checkout.
              </p>

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    navigate("/orders");
                  }}
                  className="px-3.5 py-2 rounded-lg bg-white dark:bg-zinc-900 hover:border-amber-500 text-zinc-700 dark:text-zinc-200 text-[11px] font-bold flex items-center gap-1.5 border border-zinc-200 dark:border-zinc-800 transition-colors"
                >
                  <FaBoxOpen size={11} className="text-amber-500" />
                  <span>Riwayat Pesanan</span>
                </button>
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    navigate("/wishlist");
                  }}
                  className="px-3.5 py-2 rounded-lg bg-white dark:bg-zinc-900 hover:border-rose-500 text-zinc-700 dark:text-zinc-200 text-[11px] font-bold flex items-center gap-1.5 border border-zinc-200 dark:border-zinc-800 transition-colors"
                >
                  <FaHeart size={11} className="text-rose-500" />
                  <span>Wishlist</span>
                </button>
              </div>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.id}
                className="flex gap-3 p-3 bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 rounded-xl transition-colors"
              >
                <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900">
                  <ProductThumb item={item} className="w-full h-full object-cover" />
                </div>

                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <h4 className="font-bold text-zinc-900 dark:text-white text-xs line-clamp-2 leading-snug mb-0.5">
                      {item.name}
                    </h4>
                    <span className="text-amber-600 dark:text-amber-400 font-mono font-bold text-xs">
                      {item.price}
                    </span>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center bg-zinc-100 dark:bg-zinc-900 rounded-lg p-0.5 border border-zinc-200 dark:border-zinc-800">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        aria-label="Kurangi jumlah"
                        className="w-6 h-6 flex items-center justify-center rounded text-zinc-600 dark:text-zinc-300 hover:bg-white dark:hover:bg-zinc-800 transition-colors"
                      >
                        <FaMinus size={8} />
                      </button>
                      <span className="px-2 text-xs font-mono font-bold text-zinc-900 dark:text-white min-w-[24px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        aria-label="Tambah jumlah"
                        className="w-6 h-6 flex items-center justify-center rounded text-zinc-600 dark:text-zinc-300 hover:bg-white dark:hover:bg-zinc-800 transition-colors"
                      >
                        <FaPlus size={8} />
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-1.5 text-zinc-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors"
                      title="Hapus item"
                    >
                      <FaTrash size={11} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="p-5 bg-white dark:bg-[#14141C] border-t border-zinc-200 dark:border-zinc-800">
            <div className="flex justify-between items-center mb-4">
              <span className="text-zinc-500 dark:text-zinc-400 font-bold uppercase text-xs tracking-wider">
                Subtotal
              </span>
              <span className="text-xl font-mono font-black text-zinc-900 dark:text-amber-400">
                ${cartTotal.toFixed(2)}
              </span>
            </div>

            <button
              onClick={() => {
                setIsCartOpen(false);
                navigate("/checkout");
              }}
              className="shimmer-btn w-full py-3.5 bg-zinc-950 hover:bg-zinc-800 dark:bg-amber-400 dark:hover:bg-amber-300 text-white dark:text-zinc-950 rounded-xl font-black text-xs tracking-[0.18em] uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <FaCheckCircle size={13} />
              Checkout Now
            </button>
            <p className="text-center text-[10px] text-zinc-400 mt-3 font-mono uppercase tracking-widest flex items-center justify-center gap-1.5">
              <FaLock size={9} /> 100% Secure Official Checkout
            </p>
          </div>
        )}
      </aside>
    </>
  );
};

export default CartDrawer;
