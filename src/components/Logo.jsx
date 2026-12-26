import React from "react";
import { useTheme } from "../contexts/ThemeContext";

/**
 * H5-Revolution Official Logo Component
 * Matches dark/light backgrounds cleanly without heavy glow distortion.
 */
const Logo = ({ size = "md", className = "" }) => {
  const { isDark } = useTheme();

  const logoSrc = isDark
    ? "/images/h5-logo-dark.png"
    : "/images/h5-logo-transparent.png";

  const sizeClasses = {
    sm: "h-8 sm:h-9 max-w-[140px] sm:max-w-[170px]",
    md: "h-10 sm:h-11 max-w-[165px] sm:max-w-[200px]",
    lg: "h-14 sm:h-16 max-w-[210px] sm:max-w-[250px]",
    xl: "h-20 sm:h-24 max-w-[280px] sm:max-w-[340px]",
  };

  return (
    <div className={`inline-flex items-center group select-none ${className}`}>
      <img
        src={logoSrc}
        alt="H5-Revolution Official Idol Group"
        className={`${sizeClasses[size] || sizeClasses.md} w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]`}
      />
    </div>
  );
};

export default Logo;
