import React, { useRef, useState, useCallback } from "react";

/**
 * HoloTiltCard
 * Tactile 3D perspective card with real-time pointer/touch tilt, specular glare,
 * and prismatic holographic foil layered by rarity/tier.
 */
const HoloTiltCard = ({
  children,
  className = "",
  rarity = "SSR",
  maxTilt = 14,
  scale = 1.03,
  disabled = false,
  onClick,
  title,
}) => {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({
    rx: 0,
    ry: 0,
    mx: 50,
    my: 50,
    active: false,
  });

  const handleMove = useCallback(
    (clientX, clientY) => {
      if (disabled || !cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const x = Math.min(Math.max(0, clientX - rect.left), rect.width);
      const y = Math.min(Math.max(0, clientY - rect.top), rect.height);
      const px = (x / rect.width) * 100;
      const py = (y / rect.height) * 100;

      const ry = ((px - 50) / 50) * maxTilt;
      const rx = -((py - 50) / 50) * maxTilt;

      setCoords({ rx, ry, mx: px, my: py, active: true });
    },
    [disabled, maxTilt]
  );

  const handlePointerMove = (e) => {
    handleMove(e.clientX, e.clientY);
  };

  const handleTouchMove = (e) => {
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleLeave = () => {
    setCoords({ rx: 0, ry: 0, mx: 50, my: 50, active: false });
  };

  const foilOpacity =
    rarity === "UR"
      ? 0.42
      : rarity === "SSR"
      ? 0.32
      : rarity === "SR"
      ? 0.22
      : rarity === "VIP"
      ? 0.28
      : 0.14;

  const prismaticGradient =
    rarity === "UR"
      ? `linear-gradient(${115 + coords.ry * 3}deg, transparent 15%, rgba(250,204,21,0.75) 32%, rgba(244,63,94,0.65) 48%, rgba(56,189,248,0.65) 64%, rgba(250,204,21,0.7) 78%, transparent 90%)`
      : rarity === "SSR"
      ? `linear-gradient(${115 + coords.ry * 3}deg, transparent 18%, rgba(244,63,94,0.65) 36%, rgba(250,204,21,0.7) 52%, rgba(168,85,247,0.55) 68%, transparent 86%)`
      : rarity === "VIP"
      ? `linear-gradient(${115 + coords.ry * 3}deg, transparent 20%, rgba(250,204,21,0.65) 42%, rgba(255,255,255,0.65) 54%, rgba(245,158,11,0.55) 68%, transparent 85%)`
      : `linear-gradient(${115 + coords.ry * 3}deg, transparent 24%, rgba(255,255,255,0.55) 48%, rgba(250,204,21,0.4) 62%, transparent 82%)`;

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handleLeave}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleLeave}
      onClick={onClick}
      title={title}
      className={`relative select-none ${className}`}
      style={{ perspective: "1100px" }}
    >
      <div
        className="relative w-full h-full will-change-transform"
        style={{
          transformStyle: "preserve-3d",
          transform: coords.active
            ? `rotateX(${coords.rx.toFixed(2)}deg) rotateY(${coords.ry.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`
            : "rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
          transition: coords.active
            ? "transform 80ms cubic-bezier(0.22, 1, 0.36, 1)"
            : "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        {children}

        {/* Specular Spotlight & Foil Glare */}
        {!disabled && (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[inherit] z-20 transition-opacity duration-200"
              style={{
                opacity: coords.active ? foilOpacity : 0,
                backgroundImage: prismaticGradient,
                backgroundPosition: `${coords.mx}% ${coords.my}%`,
                backgroundSize: "180% 180%",
                mixBlendMode: "color-dodge",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[inherit] z-20 transition-opacity duration-200"
              style={{
                opacity: coords.active ? 0.28 : 0,
                background: `radial-gradient(circle at ${coords.mx}% ${coords.my}%, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.12) 38%, transparent 70%)`,
                mixBlendMode: "overlay",
              }}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default HoloTiltCard;
