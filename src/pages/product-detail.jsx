import React, { useState, useEffect, Suspense, lazy } from "react";
import { useParams, Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaChevronLeft,
  FaChevronRight,
  FaCheck,
  FaStar,
  FaMinus,
  FaPlus,
  FaShoppingCart,
  FaHeart,
  FaRegHeart,
  FaShippingFast,
  FaShieldAlt,
  FaAward,
  FaFileAlt,
  FaCogs,
  FaTruck,
  FaArrowRight,
  FaPalette,
  FaCheckCircle,
  FaCube,
} from "react-icons/fa";
import { useCart } from "../contexts/CartContext";
import { useAppData } from "../contexts/AppDataContext";
import SEO from "../components/SEO";
import { PRODUCTS, MEMBERS } from "../data/idolData";
import { MerchArtwork } from "../components/MerchArtwork";
import HoloTiltCard from "../components/HoloTiltCard";

const Lightstick3D = lazy(() => import("../components/Lightstick3D"));
const Merch3DViewer = lazy(() => import("../components/Merch3DViewer"));
const MERCH_3D_TYPES = ["album", "photobook", "keychain", "apparel", "towel"];

const memberColors = [
  { id: "default", name: "Default (H5 Gold)", hex: "#F59E0B" },
  ...MEMBERS.map((m) => ({
    id: m.slug,
    name: `${m.nickname} (${m.colorName})`,
    hex: m.colorHex,
  })),
];

const PackageContentsView = () => (
  <div className="w-full h-full flex items-center justify-center p-4">
    <div className="w-full max-w-md bg-zinc-950 rounded-2xl border border-zinc-800 p-6 flex flex-col justify-between text-white shadow-xl">
      <div className="flex justify-between items-center border-b border-zinc-800 pb-3 mb-4">
        <span className="text-xs font-mono font-bold text-amber-400 uppercase">Official Box Contents</span>
        <span className="text-[9px] font-mono text-zinc-400 uppercase">Genuine Sealed</span>
      </div>
      <div className="grid grid-cols-2 gap-3 text-xs text-zinc-200 py-3">
        <div className="flex items-center gap-2"><FaCheck className="text-amber-400" size={10} /> 1x Lightstick V2</div>
        <div className="flex items-center gap-2"><FaCheck className="text-amber-400" size={10} /> 1x Official Lanyard</div>
        <div className="flex items-center gap-2"><FaCheck className="text-amber-400" size={10} /> 1x User Manual</div>
        <div className="flex items-center gap-2"><FaCheck className="text-amber-400" size={10} /> 1x Warranty Card</div>
      </div>
      <div className="text-[9px] font-mono text-zinc-500 text-center tracking-widest uppercase border-t border-zinc-800 pt-3 mt-4">
        Batteries (3x AAA) sold separately
      </div>
    </div>
  </div>
);

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useAppData();

  const [activeThumb, setActiveThumb] = useState(0);
  const [selectedColor, setSelectedColor] = useState(memberColors[0]);
  const [quantity, setQuantity] = useState(1);
  const [viewMode3D, setViewMode3D] = useState(true);
  const [activeTab, setActiveTab] = useState("description");
  const [addedToast, setAddedToast] = useState(false);

  const product = PRODUCTS.find((p) => p.id === parseInt(id, 10)) || PRODUCTS[0];
  const isWishlisted = isInWishlist(product.id);
  const has3DMerch = MERCH_3D_TYPES.includes(product.artType);
  const isPhotocard = product.artType?.startsWith("photocard");
  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveThumb(0);
    setQuantity(1);
    setViewMode3D(true);
  }, [id]);

  const thumbnails = [
    { title: "3D Full View", preset: "full" },
    { title: "3D Dome Crest", preset: "dome" },
    { title: "3D Grip & Btn", preset: "handle" },
    { title: "3D Orbit Angle", preset: "orbit" },
    { title: "Box Package", preset: "box" },
  ];

  const handlePrevThumb = () =>
    setActiveThumb((prev) => (prev === 0 ? thumbnails.length - 1 : prev - 1));
  const handleNextThumb = () =>
    setActiveThumb((prev) => (prev === thumbnails.length - 1 ? 0 : prev + 1));

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart({
        ...product,
        variant: product.id === 1 ? selectedColor.name : product.category,
      });
    }
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2000);
  };

  const currentPreset = thumbnails[activeThumb]?.preset || "full";

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0B0B10] text-zinc-900 dark:text-zinc-100 font-inter pb-28 pt-24 sm:pt-28">
      <SEO title={`${product.name} | Official Goods`} description={product.desc} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-3 mb-6 sm:mb-8">
          <Link
            to="/shop"
            className="w-8 h-8 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-amber-500 flex items-center justify-center transition-colors"
          >
            <FaArrowLeft size={11} />
          </Link>
          <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-zinc-500">
            <Link to="/shop" className="hover:text-amber-600 uppercase">GOODS</Link>
            <span>/</span>
            <span className="text-zinc-900 dark:text-white uppercase">{product.category}</span>
          </div>
        </div>

        {/* Main Top Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-16">
          {/* Left Gallery */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div
              className={`relative rounded-3xl border shadow-sm aspect-[4/3] sm:aspect-[16/11] flex items-center justify-center overflow-hidden ${
                (product.id === 1 && currentPreset !== "box") || (has3DMerch && viewMode3D)
                  ? "bg-zinc-950 border-zinc-800 p-0"
                  : "bg-white dark:bg-[#14141C] border-zinc-200 dark:border-zinc-800 p-6 sm:p-10"
              }`}
            >
              {product.tag && (
                <span className="absolute top-4 left-4 z-20 bg-zinc-950 dark:bg-amber-400 text-amber-400 dark:text-zinc-950 border border-white/15 text-[10px] font-mono font-black px-3 py-1 rounded-md uppercase tracking-wider flex items-center gap-1.5">
                  {((product.id === 1 && currentPreset !== "box") || (has3DMerch && viewMode3D)) && (
                    <FaCube size={10} />
                  )}
                  {(product.id === 1 && currentPreset !== "box") || (has3DMerch && viewMode3D)
                    ? "3D INTERACTIVE"
                    : product.tag}
                </span>
              )}

              {has3DMerch && (
                <button
                  type="button"
                  onClick={() => setViewMode3D((prev) => !prev)}
                  className="absolute top-4 right-4 z-20 px-3 py-1.5 rounded-full bg-black/75 hover:bg-black border border-white/15 text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400 cursor-pointer"
                >
                  {viewMode3D ? "Lihat 2D Artwork" : "Lihat 3D 360°"}
                </button>
              )}

              {product.id === 1 ? (
                currentPreset === "box" ? (
                  <>
                    <PackageContentsView />
                    <button
                      onClick={handlePrevThumb}
                      className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center shadow-sm hover:border-amber-500 cursor-pointer"
                    >
                      <FaChevronLeft size={12} />
                    </button>
                    <button
                      onClick={handleNextThumb}
                      className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center shadow-sm hover:border-amber-500 cursor-pointer"
                    >
                      <FaChevronRight size={12} />
                    </button>
                  </>
                ) : (
                  <Suspense
                    fallback={
                      <div className="w-full h-full flex items-center justify-center text-xs font-mono text-zinc-400">
                        Memuat model 3D Lightstick...
                      </div>
                    }
                  >
                    <Lightstick3D
                      colorHex={selectedColor.hex}
                      isPowerOn={true}
                      mode="pulse"
                      brightness={95}
                      viewPreset={currentPreset}
                      className="w-full h-full"
                    />
                  </Suspense>
                )
              ) : has3DMerch && viewMode3D ? (
                <Suspense
                  fallback={
                    <div className="w-full h-full flex items-center justify-center text-xs font-mono text-zinc-400">
                      Memuat model 3D Merch...
                    </div>
                  }
                >
                  <Merch3DViewer
                    artType={product.artType}
                    title={product.name}
                    colorHex={product.memberColor || "#F59E0B"}
                    className="w-full h-full"
                  />
                </Suspense>
              ) : isPhotocard ? (
                <HoloTiltCard rarity="SSR" className="w-full max-w-[260px] aspect-[3/4]">
                  <MerchArtwork
                    type={product.artType}
                    colorHex={product.memberColor}
                    memberPhoto={product.memberPhoto}
                    className="w-full h-full"
                  />
                </HoloTiltCard>
              ) : (
                <MerchArtwork
                  type={product.artType}
                  colorHex={product.memberColor}
                  memberPhoto={product.memberPhoto}
                  className="w-full h-full max-w-sm"
                />
              )}
            </div>

            {product.id === 1 && (
              <div className="grid grid-cols-5 gap-2 sm:gap-3">
                {thumbnails.map((thumb, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveThumb(idx)}
                    className={`aspect-[4/3] rounded-xl p-2 bg-white dark:bg-[#14141C] border transition-all flex flex-col items-center justify-center cursor-pointer ${
                      activeThumb === idx
                        ? "border-amber-500 ring-2 ring-amber-400/30"
                        : "border-zinc-200 dark:border-zinc-800 hover:border-amber-400"
                    }`}
                  >
                    <div
                      className="w-3 h-3 rounded-full mb-1"
                      style={{ backgroundColor: activeThumb === idx ? selectedColor.hex : "#9CA3AF" }}
                    />
                    <span className="text-[10px] font-bold text-zinc-600 dark:text-zinc-400 line-clamp-1">
                      {thumb.title}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Product Info */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="mb-3">
              <span className="badge-idol">OFFICIAL GOODS</span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight mb-2 font-outfit leading-tight">
              {product.name}
            </h1>

            <div className="flex items-center gap-2 mb-4">
              <div className="flex text-amber-500 text-xs gap-0.5">
                {[...Array(5)].map((_, i) => <FaStar key={i} />)}
              </div>
              <span className="text-xs font-mono font-bold text-zinc-600 dark:text-zinc-400">
                {product.rating} ({product.reviewsCount})
              </span>
              <FaCheckCircle className="text-emerald-500 text-xs" />
            </div>

            <div className="text-3xl sm:text-4xl font-black text-amber-600 dark:text-amber-400 font-mono mb-4">
              {product.price}
            </div>

            <p className="text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm leading-relaxed mb-6">
              {product.desc}
            </p>

            {/* Member Color Selector */}
            {product.id === 1 && (
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <FaPalette className="text-amber-500 text-xs" />
                    <span className="text-xs font-bold uppercase tracking-wider">
                      Member Light Preset (3D Live)
                    </span>
                  </div>
                  <Link to="/lightstick" className="text-[10px] font-mono font-bold text-amber-600 dark:text-amber-400 hover:underline uppercase">
                    Full Controller →
                  </Link>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {memberColors.map((mc) => {
                    const isSelected = selectedColor.id === mc.id;
                    return (
                      <button
                        key={mc.id}
                        onClick={() => setSelectedColor(mc)}
                        className={`flex flex-col items-center justify-center p-2 rounded-xl border text-center transition-all cursor-pointer ${
                          isSelected
                            ? "bg-amber-50 dark:bg-amber-500/15 border-amber-500"
                            : "bg-white dark:bg-[#14141C] border-zinc-200 dark:border-zinc-800 hover:border-amber-400"
                        }`}
                      >
                        <div
                          className="w-5 h-5 rounded-full mb-1.5 flex items-center justify-center"
                          style={{ backgroundColor: mc.hex }}
                        >
                          {isSelected && <FaCheck className="text-white text-[8px]" />}
                        </div>
                        <span className="text-[10px] font-bold leading-tight">
                          {mc.name.split(" ")[0]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity & Add to Cart */}
            <div className="mb-5">
              <span className="text-xs font-bold uppercase tracking-wider block mb-2">Quantity</span>
              <div className="flex items-center gap-3">
                <div className="flex items-center bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 rounded-xl px-2 py-1 shrink-0">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  >
                    <FaMinus size={10} />
                  </button>
                  <span className="w-10 text-center font-mono font-black text-sm">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  >
                    <FaPlus size={10} />
                  </button>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="shimmer-btn flex-1 py-3.5 px-6 rounded-xl bg-zinc-950 hover:bg-zinc-800 dark:bg-amber-400 dark:hover:bg-amber-300 text-white dark:text-zinc-950 font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <FaShoppingCart size={13} /> ADD TO CART
                </button>

                <button
                  onClick={() => toggleWishlist(product)}
                  className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                    isWishlisted
                      ? "bg-rose-600 border-rose-600 text-white"
                      : "bg-white dark:bg-[#14141C] border-zinc-200 dark:border-zinc-800 text-rose-500 hover:border-rose-500"
                  }`}
                  title="Simpan ke Wishlist"
                >
                  {isWishlisted ? <FaHeart size={15} /> : <FaRegHeart size={15} />}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 mb-6 text-xs font-bold">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
              <span>{product.inStock ? "In Stock" : "Pre-Order Batch"}</span>
              <span className="text-zinc-400">|</span>
              <span className="text-zinc-500 dark:text-zinc-400">Official Licensed Product</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-zinc-200 dark:border-zinc-800">
              <div className="bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 rounded-xl p-3 flex items-center gap-2.5">
                <FaShippingFast className="text-amber-500 text-base shrink-0" />
                <div>
                  <h4 className="text-[11px] font-bold leading-tight">Fast Shipping</h4>
                  <p className="text-[10px] text-zinc-500">Tracked Courier</p>
                </div>
              </div>
              <div className="bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 rounded-xl p-3 flex items-center gap-2.5">
                <FaShieldAlt className="text-amber-500 text-base shrink-0" />
                <div>
                  <h4 className="text-[11px] font-bold leading-tight">Secure Pay</h4>
                  <p className="text-[10px] text-zinc-500">QRIS / VA / Card</p>
                </div>
              </div>
              <div className="bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 rounded-xl p-3 flex items-center gap-2.5">
                <FaAward className="text-amber-500 text-base shrink-0" />
                <div>
                  <h4 className="text-[11px] font-bold leading-tight">100% Genuine</h4>
                  <p className="text-[10px] text-zinc-500">Official Seal</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Tabs & Related Merchandise */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="flex gap-1.5 p-1.5 bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 rounded-2xl w-fit overflow-x-auto max-w-full">
              {[
                { id: "description", label: "Description", icon: <FaFileAlt size={11} /> },
                { id: "specifications", label: "Specs", icon: <FaCogs size={11} /> },
                { id: "shipping", label: "Shipping", icon: <FaTruck size={11} /> },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-colors whitespace-nowrap ${
                    activeTab === t.id
                      ? "bg-zinc-950 text-amber-400 dark:bg-amber-400 dark:text-zinc-950"
                      : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                  }`}
                >
                  {t.icon} {t.label}
                </button>
              ))}
            </div>

            <div className="bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-sm">
              {activeTab === "description" && (
                <div>
                  <h3 className="text-base font-black uppercase tracking-tight mb-3">Product Description</h3>
                  <p className="text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm leading-relaxed mb-6">
                    {product.fullDesc}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                    {product.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs font-bold">
                        <FaCheck className="text-amber-500 shrink-0" size={10} />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "specifications" && (
                <div className="space-y-3 text-xs">
                  <h3 className="text-base font-black uppercase tracking-tight mb-3">Specifications</h3>
                  <div className="flex justify-between py-2 border-b border-zinc-100 dark:border-zinc-800">
                    <span className="text-zinc-500">Product Code</span>
                    <span className="font-mono font-bold">H5R-MERCH-0{product.id}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-zinc-100 dark:border-zinc-800">
                    <span className="text-zinc-500">Category</span>
                    <span className="font-bold">{product.category}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-zinc-100 dark:border-zinc-800">
                    <span className="text-zinc-500">Licensing</span>
                    <span className="font-bold">H5 Global Entertainment Official</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-zinc-500">Warranty</span>
                    <span className="font-bold">14-Day Factory Exchange</span>
                  </div>
                </div>
              )}

              {activeTab === "shipping" && (
                <div className="space-y-3 text-xs text-zinc-600 dark:text-zinc-400">
                  <h3 className="text-base font-black text-zinc-900 dark:text-white uppercase tracking-tight mb-2">
                    Shipping &amp; Returns
                  </h3>
                  <p>Pengiriman diproses dalam 24–48 jam kerja dengan pelindung hard-box dan bubble wrap ganda.</p>
                  <p>Garansi tukar baru berlaku 14 hari untuk cacat produksi dengan menyertakan video unboxing.</p>
                </div>
              )}
            </div>
          </div>

          {/* Related Merchandise */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black uppercase tracking-tight">Related Merchandise</h3>
              <Link to="/shop" className="text-xs font-mono font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1 uppercase">
                View All <FaArrowRight size={10} />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {relatedProducts.map((item) => (
                <div
                  key={item.id}
                  className="bg-white dark:bg-[#14141C] border border-zinc-200 dark:border-zinc-800 rounded-2xl p-3 flex flex-col justify-between group"
                >
                  <Link to={`/shop/${item.id}`} className="relative aspect-square rounded-xl bg-zinc-100 dark:bg-zinc-900 overflow-hidden mb-3 block">
                    <MerchArtwork
                      type={item.artType}
                      colorHex={item.memberColor}
                      memberPhoto={item.memberPhoto}
                      className="w-full h-full group-hover:scale-105 transition-transform duration-300"
                    />
                  </Link>
                  <div>
                    <Link to={`/shop/${item.id}`}>
                      <h4 className="text-xs font-bold leading-tight line-clamp-2 mb-2 group-hover:text-amber-600">
                        {item.name}
                      </h4>
                    </Link>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-sm font-black font-mono text-amber-600 dark:text-amber-400">
                        {item.price}
                      </span>
                      <button
                        onClick={() => addToCart(item)}
                        className="w-7 h-7 rounded-lg border border-zinc-300 dark:border-zinc-700 hover:border-amber-500 flex items-center justify-center cursor-pointer"
                        title="Add to Cart"
                      >
                        <FaShoppingCart size={11} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {addedToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-zinc-950 text-white px-5 py-3 rounded-xl shadow-2xl border border-amber-400 flex items-center gap-2.5">
          <FaCheck className="text-emerald-400" />
          <span className="text-xs font-bold uppercase tracking-wider">Ditambahkan ke Keranjang</span>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
