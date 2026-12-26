import React from "react";

/**
 * Crisp vector & studio-framed product visuals replacing placehold.co and mismatched photos.
 */
export const MerchArtwork = ({
  type = "lightstick",
  colorHex = "#F59E0B",
  memberPhoto = "",
  className = "w-full h-full",
}) => {
  if ((type === "photocard-yuki" || type === "photocard-sakura" || type === "photocard") && memberPhoto) {
    const accent = colorHex || (type === "photocard-sakura" ? "#EC4899" : "#E11D48");
    return (
      <div className={`relative flex items-center justify-center bg-zinc-100 dark:bg-zinc-900 overflow-hidden p-4 ${className}`}>
        <div
          className="relative w-32 sm:w-36 aspect-[2/3] rounded-xl overflow-hidden shadow-xl border-2 bg-zinc-950"
          style={{ borderColor: accent }}
        >
          <img src={memberPhoto} alt="Official Photocard" className="w-full h-full object-cover object-top" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
          <div className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-amber-400 text-zinc-950 text-[8px] font-black tracking-widest uppercase">
            H5 OFFICIAL
          </div>
          <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-white">
            <span className="text-[9px] font-bold uppercase tracking-wider">Solo PC Set</span>
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: accent }} />
          </div>
        </div>
      </div>
    );
  }

  switch (type) {
    case "lightstick":
      return (
        <svg viewBox="0 0 240 240" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="240" height="240" rx="16" className="fill-zinc-100 dark:fill-zinc-900" />
          <circle cx="120" cy="84" r="64" fill={colorHex} fillOpacity="0.14" />
          {/* Dome */}
          <circle cx="120" cy="82" r="46" fill="url(#lsDome)" stroke="#18181B" strokeWidth="3" />
          <defs>
            <radialGradient id="lsDome" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="55%" stopColor={colorHex} stopOpacity="0.45" />
              <stop offset="100%" stopColor={colorHex} stopOpacity="0.9" />
            </radialGradient>
          </defs>
          {/* H5 Inner Emblem */}
          <text x="120" y="91" textAnchor="middle" fill="#18181B" fontSize="24" fontWeight="900" fontStyle="italic" fontFamily="Outfit, sans-serif">
            H5
          </text>
          {/* Gold Collar */}
          <rect x="102" y="126" width="36" height="10" rx="3" fill="#F59E0B" stroke="#18181B" strokeWidth="2" />
          {/* Obsidian Handle */}
          <rect x="106" y="136" width="28" height="72" rx="8" fill="#18181B" />
          <rect x="116" y="152" width="8" height="24" rx="4" fill={colorHex} />
          <rect x="106" y="198" width="28" height="5" fill="#F59E0B" />
          {/* Strap */}
          <path d="M120 208 C128 220, 140 222, 146 212" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" fill="none" />
        </svg>
      );

    case "album":
      return (
        <svg viewBox="0 0 240 240" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="240" height="240" rx="16" className="fill-zinc-100 dark:fill-zinc-900" />
          {/* Vinyl Disc peeking out */}
          <circle cx="148" cy="120" r="56" fill="#18181B" stroke="#F59E0B" strokeWidth="2" />
          <circle cx="148" cy="120" r="42" stroke="#3F3F46" strokeWidth="1" />
          <circle cx="148" cy="120" r="19" fill="#F59E0B" />
          <circle cx="148" cy="120" r="5" fill="#18181B" />
          {/* Album Sleeve */}
          <rect x="40" y="58" width="124" height="124" rx="8" fill="#111115" stroke="#27272A" strokeWidth="2" />
          {/* Gold Obi Strip */}
          <rect x="40" y="58" width="24" height="124" rx="4" fill="#FACC15" />
          <text x="52" y="122" textAnchor="middle" fill="#111115" fontSize="8" fontWeight="900" transform="rotate(-90 52 122)" fontFamily="monospace">
            H5-R 1ST ALBUM
          </text>
          <text x="114" y="108" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900" fontFamily="Outfit, sans-serif">
            SHINING
          </text>
          <text x="114" y="126" textAnchor="middle" fill="#FACC15" fontSize="14" fontWeight="900" fontFamily="Outfit, sans-serif">
            STARS
          </text>
          <line x1="84" y1="142" x2="144" y2="142" stroke="#E11D48" strokeWidth="2" />
        </svg>
      );

    case "apparel":
      return (
        <svg viewBox="0 0 240 240" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="240" height="240" rx="16" className="fill-zinc-100 dark:fill-zinc-900" />
          {/* T-Shirt Silhouette */}
          <path
            d="M84 52 L100 52 C104 62, 136 62, 140 52 L156 52 L192 78 L174 106 L158 95 L158 188 L82 188 L82 95 L66 106 L48 78 Z"
            fill="#18181B"
            stroke="#27272A"
            strokeWidth="2"
          />
          {/* Collar */}
          <path d="M98 52 C104 66, 136 66, 142 52" stroke="#FACC15" strokeWidth="2.5" fill="none" />
          {/* Chest Print */}
          <text x="120" y="114" textAnchor="middle" fill="#FACC15" fontSize="22" fontWeight="900" fontStyle="italic" fontFamily="Outfit, sans-serif">
            H5
          </text>
          <text x="120" y="130" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="800" letterSpacing="2" fontFamily="monospace">
            WORLD TOUR 26
          </text>
          <rect x="96" y="138" width="48" height="2" fill="#E11D48" />
        </svg>
      );

    case "towel":
      return (
        <svg viewBox="0 0 240 240" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="240" height="240" rx="16" className="fill-zinc-100 dark:fill-zinc-900" />
          {/* Rolled / Folded Muffler Towel */}
          <rect x="34" y="84" width="172" height="72" rx="6" fill="#18181B" stroke="#FACC15" strokeWidth="3" />
          <rect x="44" y="92" width="152" height="56" rx="3" stroke="#F59E0B" strokeWidth="1" strokeDasharray="4 3" />
          <text x="120" y="118" textAnchor="middle" fill="#FACC15" fontSize="16" fontWeight="900" fontStyle="italic" fontFamily="Outfit, sans-serif">
            H5-REVOLUTION
          </text>
          <text x="120" y="136" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700" letterSpacing="3" fontFamily="monospace">
            OFFICIAL CHEER TOWEL
          </text>
        </svg>
      );

    case "photobook":
      return (
        <svg viewBox="0 0 240 240" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="240" height="240" rx="16" className="fill-zinc-100 dark:fill-zinc-900" />
          {/* Pages side */}
          <rect x="64" y="46" width="116" height="148" rx="6" fill="#E4E4E7" />
          {/* Hardcover */}
          <rect x="58" y="42" width="116" height="148" rx="6" fill="#18181B" stroke="#F59E0B" strokeWidth="2" />
          <line x1="72" y1="42" x2="72" y2="190" stroke="#F59E0B" strokeWidth="1.5" strokeOpacity="0.5" />
          <text x="122" y="108" textAnchor="middle" fill="#FACC15" fontSize="24" fontWeight="900" fontStyle="italic" fontFamily="Outfit, sans-serif">
            H5
          </text>
          <text x="122" y="128" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="800" letterSpacing="2" fontFamily="monospace">
            PHOTOBOOK 2026
          </text>
          {/* Bookmark ribbon */}
          <path d="M148 190 L148 210 L155 203 L162 210 L162 190 Z" fill="#E11D48" />
        </svg>
      );

    case "keychain":
    default:
      return (
        <svg viewBox="0 0 240 240" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="240" height="240" rx="16" className="fill-zinc-100 dark:fill-zinc-900" />
          <circle cx="120" cy="64" r="18" stroke="#F59E0B" strokeWidth="5" />
          <line x1="120" y1="82" x2="120" y2="104" stroke="#F59E0B" strokeWidth="4" />
          <rect x="82" y="104" width="76" height="86" rx="14" fill="#18181B" stroke="#FACC15" strokeWidth="3" />
          <text x="120" y="152" textAnchor="middle" fill="#FACC15" fontSize="24" fontWeight="900" fontStyle="italic" fontFamily="Outfit, sans-serif">
            H5
          </text>
          <text x="120" y="170" textAnchor="middle" fill="#A1A1AA" fontSize="7" fontWeight="800" letterSpacing="1.5" fontFamily="monospace">
            REVOLUTION
          </text>
        </svg>
      );
  }
};

/**
 * Universal product thumbnail renderer for Cart, Checkout, Orders, and Wishlist.
 */
export const ProductThumb = ({ item, className = "w-full h-full object-cover" }) => {
  if (item?.artType) {
    return (
      <MerchArtwork
        type={item.artType}
        colorHex={item.memberColor}
        memberPhoto={item.memberPhoto}
        className={className}
      />
    );
  }
  if (item?.image) {
    return <img src={item.image} alt={item.name || "Product"} className={className} />;
  }
  return <MerchArtwork type="lightstick" className={className} />;
};
