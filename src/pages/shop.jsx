import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaSearch, FaShoppingBag, FaStar, FaCartPlus, FaCheck, FaHeart, FaRegHeart } from "react-icons/fa";
import SEO from "../components/SEO";
import { useCart } from "../contexts/CartContext";
import { useAppData } from "../contexts/AppDataContext";
import { PRODUCTS } from "../data/idolData";
import { MerchArtwork } from "../components/MerchArtwork";

const Shop = () => {
  const [filter, setFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [addedId, setAddedId] = useState(null);
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useAppData();

  const categories = ["All", "Lightstick", "Album", "Apparel", "Photocard", "Accessories"];
  const filteredProducts = PRODUCTS.filter((p) =>
    filter === "All" ? true : p.category === filter
  ).filter((p) =>
    searchQuery === ""
      ? true
      : p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAdd = (product, e) => {
    e?.preventDefault();
    e?.stopPropagation();
    addToCart(product);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1400);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0B0B10] w-full pb-24 font-inter text-zinc-900 dark:text-zinc-100">
      <SEO
        title="Official Merch Store"
        description="Support H5-Revolution with exclusive official merchandise, albums, lightsticks, and photocards."
      />

      {/* Editorial Header */}
      <section className="pt-28 md:pt-36 pb-12 px-4 text-center bg-[#F3EFE6] dark:bg-[#0E0E14] border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-3xl mx-auto">
          <div className="badge-idol mb-3 mx-auto">
            <FaStar size={9} /> Official Goods
          </div>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight mb-3 font-outfit">
            OFFICIAL <span className="text-idol">MERCH</span>
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm max-w-xl mx-auto">
            Perlengkapan konser resmi, album fisik edisi terbatas, dan koleksi photocard original H5-Revolution.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 md:mt-12">
        {/* Controls */}
        <div className="flex flex-col gap-4 md:flex-row md:justify-between md:items-center mb-8 md:mb-10">
          <div className="w-full md:w-auto overflow-x-auto no-scrollbar pb-1">
            <div className="flex gap-2 min-w-max">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap ${
                    filter === cat
                      ? "bg-zinc-950 text-amber-400 dark:bg-amber-400 dark:text-zinc-950"
                      : "bg-white dark:bg-[#14141C] text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="w-full md:w-80 bg-white dark:bg-[#14141C] rounded-xl flex items-center px-4 py-2.5 border border-zinc-200 dark:border-zinc-800 focus-within:border-amber-500 transition-colors">
            <FaSearch className="text-zinc-400 shrink-0" size={13} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari merchandise..."
              className="bg-transparent border-none outline-none text-xs px-3 w-full placeholder-zinc-400 font-medium"
            />
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-white dark:bg-[#14141C] rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 hover:border-amber-500 transition-all duration-300 flex flex-col h-full shadow-sm hover:shadow-md"
            >
              <div className="relative aspect-square bg-zinc-100 dark:bg-zinc-900 overflow-hidden">
                <Link to={`/shop/${product.id}`} className="block w-full h-full">
                  <MerchArtwork
                    type={product.artType}
                    colorHex={product.memberColor}
                    memberPhoto={product.memberPhoto}
                    className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>

                {product.tag && (
                  <span className="absolute top-3 left-3 pointer-events-none bg-zinc-950 dark:bg-amber-400 text-amber-400 dark:text-zinc-950 text-[9px] font-mono font-black px-2 py-0.5 rounded tracking-widest uppercase">
                    {product.tag}
                  </span>
                )}

                <button
                  onClick={() => toggleWishlist(product)}
                  aria-label="Simpan ke Wishlist"
                  className={`absolute top-3 right-3 w-8 h-8 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                    isInWishlist(product.id)
                      ? "bg-rose-600 border-rose-600 text-white shadow-sm"
                      : "bg-white/90 dark:bg-zinc-900/90 border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:border-rose-500 hover:text-rose-500"
                  }`}
                >
                  {isInWishlist(product.id) ? <FaHeart size={11} /> : <FaRegHeart size={11} />}
                </button>
              </div>

              <div className="p-4 flex flex-col flex-1">
                <span className="text-amber-600 dark:text-amber-400 text-[9px] font-mono font-bold tracking-widest uppercase mb-1">
                  {product.category}
                </span>
                <Link to={`/shop/${product.id}`}>
                  <h3 className="text-xs sm:text-sm font-black group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors mb-1.5 line-clamp-2 leading-snug">
                    {product.name}
                  </h3>
                </Link>
                <p className="text-zinc-500 dark:text-zinc-400 text-xs mb-4 line-clamp-2 hidden sm:block">
                  {product.desc}
                </p>

                <div className="mt-auto flex items-center justify-between border-t border-zinc-100 dark:border-zinc-800 pt-3">
                  <span className="text-sm sm:text-base font-black font-mono">
                    {product.price}
                  </span>
                  <button
                    onClick={(e) => handleAdd(product, e)}
                    className="px-3 py-2 rounded-xl bg-zinc-950 dark:bg-amber-400 text-white dark:text-zinc-950 text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 hover:opacity-90 transition-opacity cursor-pointer"
                    title="Add to Cart"
                  >
                    {addedId === product.id ? (
                      <>
                        <FaCheck size={10} /> <span className="hidden sm:inline">Added</span>
                      </>
                    ) : (
                      <>
                        <FaCartPlus size={11} /> <span className="hidden sm:inline">Add</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16 bg-white dark:bg-[#14141C] rounded-2xl border border-zinc-200 dark:border-zinc-800">
            <FaShoppingBag className="mx-auto text-2xl text-zinc-400 mb-3" />
            <h3 className="text-lg font-bold mb-1 uppercase">Produk tidak ditemukan</h3>
            <p className="text-zinc-500 text-xs">Coba ubah kata kunci pencarian atau kategori filter.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;
