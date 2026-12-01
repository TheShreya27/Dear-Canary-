import React, { useRef, useEffect, useState } from 'react';

const DearCanaryLogo = ({ className = 'h-10 sm:h-12 w-auto', showText = true }) => {
  const canvasRef = useRef(null);
  const [useVectorFallback, setUseVectorFallback] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = '/logo-hd.jpg';
    img.onload = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d', { alpha: true });

      const W = img.naturalWidth;
      const H = img.naturalHeight;

      // Ultra-HD crop coordinates from the 158% zoomed view:
      // Heart & Birds start at ~56.4% W, 21.2% H
      // "Dear Canary" ends at ~91.8% W, 38.2% H
      const sx = W * 0.564;
      const sy = H * 0.212;
      const sw = showText ? W * 0.354 : W * 0.125; // if icon only, narrow crop
      const sh = H * 0.172;

      // Render at 2x pixel density for 4K / Retina sharpness
      const dpr = window.devicePixelRatio || 2;
      canvas.width = sw;
      canvas.height = sh;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);

      // Remove the light pink / cream background box so the logo has a transparent background
      try {
        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const d = imgData.data;
        for (let i = 0; i < d.length; i += 4) {
          const r = d[i];
          const g = d[i + 1];
          const b = d[i + 2];

          // Check if pixel belongs to the soft background box (r > 230, g > 205, b > 215)
          if (r > 228 && g > 205 && b > 215) {
            d[i + 3] = 0; // Make 100% transparent!
          } else if (r > 218 && g > 190 && b > 205) {
            // Smooth anti-aliasing edge
            const alphaRatio = Math.max(0, Math.min(1, (228 - r) / 10));
            d[i + 3] = Math.round(d[i + 3] * alphaRatio);
          }
        }
        ctx.putImageData(imgData, 0, 0);
      } catch (err) {
        console.error("Transparency processing note:", err);
      }
    };

    img.onerror = () => {
      setUseVectorFallback(true);
    };
  }, [showText]);

  if (useVectorFallback) {
    return (
      <div className={`flex items-center space-x-2.5 ${className}`}>
        {/* Crisp Vector Heart & Birds Logo */}
        <svg viewBox="0 0 160 120" className="h-full w-auto drop-shadow-xs" fill="none">
          {/* Heart Outline */}
          <path
            d="M50 35 C35 15, 10 25, 10 50 C10 75, 45 95, 52 105 C60 95, 95 75, 95 50 C95 25, 70 15, 52 35 Z"
            stroke="#db2777"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {/* Mother Bird */}
          <g transform="translate(25, 42) scale(0.85)">
            <ellipse cx="25" cy="22" rx="16" ry="12" fill="#f43f5e" />
            <circle cx="33" cy="14" r="8" fill="#fb7185" />
            <circle cx="35" cy="13" r="1.5" fill="#500724" />
            <polygon points="41,13 47,15 41,17" fill="#fbbf24" />
            <path d="M12 25 Q2 32 -3 38 Q8 32 18 27 Z" fill="#e11d48" />
            <path d="M18 20 Q24 22 28 28 Q20 30 15 25 Z" fill="#e11d48" />
          </g>
          {/* Baby Bird nestled on right */}
          <g transform="translate(56, 52) scale(0.55)">
            <ellipse cx="20" cy="18" rx="12" ry="9" fill="#fb7185" />
            <circle cx="26" cy="12" r="6" fill="#fda4af" />
            <circle cx="28" cy="11" r="1.2" fill="#500724" />
            <polygon points="32,11 36,12.5 32,14" fill="#fbbf24" />
            <path d="M10 20 Q3 25 -1 28 Q7 24 14 21 Z" fill="#e11d48" />
          </g>
        </svg>

        {showText && (
          <span className="text-xl sm:text-2xl font-serif italic font-extrabold text-[#4a044e] tracking-tight">
            Dear Canary
          </span>
        )}
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{
        display: 'inline-block',
        objectFit: 'contain',
        imageRendering: 'auto',
      }}
      title="Dear Canary Logo"
    />
  );
};

export default DearCanaryLogo;
