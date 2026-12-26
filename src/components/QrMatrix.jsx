import React from "react";

/**
 * Deterministic 21x21 QR-style SVG Matrix seeded from string value.
 * Replaces coarse hand-coded rectangles with crisp high-density QR visuals.
 */
export const QrMatrix = ({ value = "H5-REVOLUTION-PASS", className = "w-40 h-40" }) => {
  const size = 21;

  const isFinder = (r, c) => {
    const inTopLeft = r < 7 && c < 7;
    const inTopRight = r < 7 && c >= size - 7;
    const inBottomLeft = r >= size - 7 && c < 7;
    return inTopLeft || inTopRight || inBottomLeft;
  };

  const finderPixel = (r, c) => {
    const lr = r < 7 ? r : r - (size - 7);
    const lc = c < 7 ? c : c - (size - 7);
    if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
    if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
    return false;
  };

  // Simple deterministic hash
  let seed = 0;
  for (let i = 0; i < value.length; i++) {
    seed = (seed * 31 + value.charCodeAt(i)) >>> 0;
  }

  const cells = [];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      let dark = false;
      if (isFinder(r, c)) {
        dark = finderPixel(r, c);
      } else if (
        (r === 7 && c < 8) ||
        (c === 7 && r < 8) ||
        (r === 7 && c >= size - 8) ||
        (c === size - 8 && r < 8) ||
        (r === size - 8 && c < 8) ||
        (c === 7 && r >= size - 8)
      ) {
        dark = false;
      } else if (r === 6 || c === 6) {
        dark = (r + c) % 2 === 0;
      } else {
        const hash = ((r * 73 + c * 137 + seed) ^ (seed >> ((r + c) % 16))) >>> 0;
        dark = hash % 11 < 5;
      }
      if (dark) {
        cells.push(<rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" fill="#111115" />);
      }
    }
  }

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className={className} shapeRendering="crispEdges" role="img" aria-label={`QR Code for ${value}`}>
      <rect width={size} height={size} fill="#FFFFFF" />
      {cells}
    </svg>
  );
};

export default QrMatrix;
