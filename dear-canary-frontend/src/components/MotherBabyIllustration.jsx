import React from 'react';

const MotherBabyIllustration = () => {
  return (
    <div className="relative w-full max-w-[340px] sm:max-w-[420px] h-[260px] sm:h-[300px] flex items-center justify-center select-none pointer-events-none">
      {/* Background Glow & Heart Halo */}
      <div className="absolute inset-0 bg-gradient-to-tr from-pink-200/50 via-rose-100/40 to-pink-300/30 rounded-full blur-2xl transform scale-90"></div>
      
      {/* Delicate floating hearts */}
      <span className="absolute top-4 left-6 text-pink-300 text-xl animate-pulse">♡</span>
      <span className="absolute top-10 right-12 text-rose-400 text-sm">💕</span>
      <span className="absolute bottom-8 left-12 text-pink-400 text-lg">🌸</span>

      <svg
        viewBox="0 0 500 400"
        className="w-full h-full drop-shadow-md relative z-10"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="skinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffeedd" />
            <stop offset="100%" stopColor="#fcdac5" />
          </linearGradient>
          <linearGradient id="hairGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#5c3426" />
            <stop offset="100%" stopColor="#3d1f14" />
          </linearGradient>
          <linearGradient id="dressGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f472b6" />
            <stop offset="50%" stopColor="#ec4899" />
            <stop offset="100%" stopColor="#db2777" />
          </linearGradient>
          <linearGradient id="blanketGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#fff1f2" />
          </linearGradient>
          <linearGradient id="canaryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>

        {/* Blossom Branch on right */}
        <path
          d="M340 310 C370 270, 420 280, 470 260"
          stroke="#854d0e"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M380 280 C400 240, 430 250, 450 230"
          stroke="#854d0e"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* Cherry blossom flowers */}
        <circle cx="440" cy="240" r="10" fill="#fbcfe8" />
        <circle cx="434" cy="235" r="7" fill="#f472b6" opacity="0.6" />
        <circle cx="465" cy="255" r="9" fill="#fbcfe8" />
        <circle cx="395" cy="265" r="8" fill="#fce7f3" />

        {/* Little Yellow Canary Bird perched on branch */}
        <g transform="translate(370, 200)">
          {/* Tail */}
          <path d="M5 25 L-12 35 L-5 20 Z" fill="#eab308" />
          {/* Bird body */}
          <ellipse cx="18" cy="18" rx="16" ry="12" fill="url(#canaryGrad)" transform="rotate(-15 18 18)" />
          {/* Bird head */}
          <circle cx="28" cy="10" r="9" fill="#fde047" />
          {/* Bird eye */}
          <circle cx="31" cy="9" r="1.5" fill="#1e1b4b" />
          {/* Beak */}
          <polygon points="36,9 42,12 36,14" fill="#ea580c" />
          {/* Wing */}
          <path d="M12 16 Q20 18 24 24 Q16 26 10 20 Z" fill="#d97706" />
          {/* Tiny musical notes */}
          <text x="35" y="0" fontSize="12" fill="#ec4899" fontWeight="bold">♪</text>
        </g>

        {/* Mother Silhouette / Artwork */}
        {/* Mother's Body / Gown */}
        <path
          d="M140 400 C150 280, 200 220, 250 210 C300 220, 340 270, 350 400 Z"
          fill="url(#dressGrad)"
          opacity="0.95"
        />

        {/* Mother's Arm cradling baby */}
        <path
          d="M170 280 C200 320, 270 340, 310 290 C320 270, 310 240, 280 250 C240 260, 200 260, 170 280 Z"
          fill="url(#skinGrad)"
        />

        {/* Mother's Neck */}
        <path d="M235 170 L255 170 L255 210 L235 210 Z" fill="url(#skinGrad)" />

        {/* Mother's Face (Profile, gentle downward tilt toward baby) */}
        <path
          d="M230 110 C245 95, 275 100, 280 130 C285 155, 275 180, 250 185 C235 185, 225 170, 225 150 C225 130, 220 120, 230 110 Z"
          fill="url(#skinGrad)"
        />

        {/* Closed serene eye & eyelashes */}
        <path
          d="M255 145 Q262 152 268 147"
          stroke="#451a03"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
        {/* Soft pink blush */}
        <circle cx="265" cy="155" r="7" fill="#fb7185" opacity="0.4" />
        {/* Gentle smiling lips */}
        <path
          d="M260 170 Q266 174 272 169"
          stroke="#be185d"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />

        {/* Mother's Hair (Soft Brunette Bun & flowing waves) */}
        <path
          d="M225 110 C200 90, 180 130, 185 160 C190 190, 215 210, 235 190 C220 175, 220 140, 225 110 Z"
          fill="url(#hairGrad)"
        />
        {/* Hair bun */}
        <circle cx="195" cy="130" r="30" fill="url(#hairGrad)" />
        <circle cx="185" cy="120" r="22" fill="#4a2416" />
        {/* Hair front sweep */}
        <path
          d="M230 110 C250 85, 280 100, 285 125 C265 115, 245 115, 230 125 Z"
          fill="url(#hairGrad)"
        />
        {/* Soft floral hair accessory */}
        <circle cx="215" cy="105" r="8" fill="#fbcfe8" />
        <circle cx="225" cy="100" r="6" fill="#f472b6" />

        {/* Swaddled Baby in Mother's Arms */}
        {/* Blanket Swaddle */}
        <ellipse cx="280" cy="285" rx="45" ry="32" fill="url(#blanketGrad)" transform="rotate(-25 280 285)" stroke="#fecdd3" strokeWidth="2" />
        {/* Baby floral pattern on blanket */}
        <circle cx="270" cy="280" r="3" fill="#f472b6" opacity="0.7" />
        <circle cx="290" cy="275" r="3.5" fill="#f472b6" opacity="0.7" />
        <circle cx="285" cy="295" r="3" fill="#f472b6" opacity="0.7" />

        {/* Baby's Head */}
        <circle cx="255" cy="255" r="22" fill="url(#skinGrad)" />
        {/* Baby soft hair strand */}
        <path d="M250 236 Q255 230 258 235" stroke="#5c3426" strokeWidth="2" strokeLinecap="round" fill="none" />
        {/* Baby sleeping eye */}
        <path d="M258 255 Q262 259 266 256" stroke="#451a03" strokeWidth="2" strokeLinecap="round" fill="none" />
        {/* Baby rosy cheek */}
        <circle cx="265" cy="263" r="5" fill="#fb7185" opacity="0.45" />

        {/* Mother's Hand tenderly holding baby */}
        <path
          d="M305 280 Q315 270 310 290 Q300 305 285 305"
          stroke="url(#skinGrad)"
          strokeWidth="10"
          strokeLinecap="round"
          fill="none"
        />

        {/* Heart icon floating above mother & baby */}
        <g transform="translate(310, 110) scale(0.9)">
          <path
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            fill="#fb7185"
            opacity="0.8"
          />
        </g>
      </svg>
    </div>
  );
};

export default MotherBabyIllustration;
