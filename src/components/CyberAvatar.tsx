import React from 'react';

interface CyberAvatarProps {
  className?: string;
  avatarUrl?: string;
}

export const CyberAvatar: React.FC<CyberAvatarProps> = ({ className = '', avatarUrl }) => {
  // If custom avatar URL is standard Unsplash or uploaded photo, render it
  if (avatarUrl && !avatarUrl.includes('photo-1578632767115-351597cf2477')) {
    return (
      <img
        src={avatarUrl}
        alt="MANYFEST HOT Cyberpunk Avatar"
        referrerPolicy="no-referrer"
        className={`w-full h-full object-cover object-top filter brightness-105 contrast-110 ${className}`}
      />
    );
  }

  // Mandatory Cyberpunk VR HUD Avatar (Guy with VR glasses holding money)
  return (
    <div className={`w-full h-full relative overflow-hidden bg-[#07090e] flex items-center justify-center ${className}`}>
      {/* Background Cyber Neon City lights */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#00dbe7]/20 via-[#0a0f1d] to-[#05060a]" />
      
      {/* Cyberpunk VR Glasses & Money Character Vector Illustration */}
      <svg
        viewBox="0 0 300 320"
        className="w-full h-full object-cover relative z-10"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="vrGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00f2ff" />
            <stop offset="100%" stopColor="#00696f" />
          </linearGradient>
          <linearGradient id="jacket" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1a1c23" />
            <stop offset="100%" stopColor="#0a0b0e" />
          </linearGradient>
          <radialGradient id="neonBg" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="rgba(0, 242, 255, 0.3)" />
            <stop offset="100%" stopColor="rgba(5, 7, 12, 0.95)" />
          </radialGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Ambient Radial Background Glow */}
        <rect width="300" height="320" fill="url(#neonBg)" />

        {/* City Lights Bokeh Background */}
        <circle cx="50" cy="80" r="20" fill="#00f2ff" opacity="0.15" filter="url(#glow)" />
        <circle cx="250" cy="110" r="35" fill="#00dbe7" opacity="0.12" filter="url(#glow)" />
        <circle cx="230" cy="50" r="15" fill="#ff506e" opacity="0.1" filter="url(#glow)" />
        <circle cx="80" cy="240" r="40" fill="#00f2ff" opacity="0.08" filter="url(#glow)" />

        {/* Hood & Silhouette */}
        <path
          d="M 60 320 Q 70 200 120 170 Q 150 165 180 170 Q 230 200 240 320 Z"
          fill="url(#jacket)"
        />

        {/* Cyber Hood Outline */}
        <path
          d="M 90 220 Q 80 140 135 110 Q 150 100 175 110 Q 220 140 210 220"
          stroke="#10131a"
          strokeWidth="12"
          fill="none"
        />

        {/* Head Side Profile */}
        <path
          d="M 120 140 Q 125 100 155 100 Q 185 100 190 140 L 180 175 Q 150 185 125 170 Z"
          fill="#1c212b"
        />

        {/* Spiky Cyber Hair */}
        <path
          d="M 125 105 Q 120 80 135 70 Q 140 85 150 75 Q 160 65 170 80 Q 180 70 185 90 Q 190 85 192 105 Z"
          fill="#0c0e14"
        />

        {/* VR HUD Goggles (Glowing Cyan) */}
        <rect
          x="130"
          y="120"
          width="65"
          height="32"
          rx="6"
          fill="#05080f"
          stroke="#00f2ff"
          strokeWidth="2.5"
          filter="url(#glow)"
        />
        {/* VR Lens Cyber Grid Lines */}
        <path d="M 135 136 L 190 136" stroke="#00f2ff" strokeWidth="1.5" opacity="0.8" />
        <circle cx="150" cy="136" r="6" stroke="#00f2ff" strokeWidth="1.5" fill="none" />
        <circle cx="175" cy="136" r="6" stroke="#00f2ff" strokeWidth="1.5" fill="none" />
        <rect x="133" y="123" width="10" height="4" fill="#00f2ff" opacity="0.9" />

        {/* Strap around head */}
        <path d="M 130 132 L 115 130" stroke="#00f2ff" strokeWidth="3" opacity="0.7" />

        {/* Gloved Hands holding Stack of Cash (Dollar Bills) */}
        <g transform="translate(125, 205)">
          {/* Gloved Hand */}
          <path
            d="M 15 45 Q 25 25 45 25 Q 65 25 75 45 L 70 85 L 10 85 Z"
            fill="#0f121a"
            stroke="#1f2636"
            strokeWidth="2"
          />
          {/* Stack of Money Bills */}
          <g filter="url(#glow)">
            {/* Bill 1 */}
            <rect x="20" y="5" width="48" height="28" rx="2" transform="rotate(-12 44 19)" fill="#0d3b2e" stroke="#00f2ff" strokeWidth="1.2" />
            <text x="32" y="24" transform="rotate(-12 44 19)" fill="#00f2ff" fontSize="12" fontWeight="bold" fontFamily="monospace">$</text>
            
            {/* Bill 2 */}
            <rect x="24" y="2" width="48" height="28" rx="2" transform="rotate(-3 48 16)" fill="#104a39" stroke="#00dbe7" strokeWidth="1.2" />
            <text x="36" y="21" transform="rotate(-3 48 16)" fill="#00dbe7" fontSize="12" fontWeight="bold" fontFamily="monospace">$</text>
            
            {/* Bill 3 */}
            <rect x="28" y="0" width="48" height="28" rx="2" transform="rotate(8 52 14)" fill="#155c47" stroke="#00f2ff" strokeWidth="1.5" />
            <text x="40" y="19" transform="rotate(8 52 14)" fill="#74f5ff" fontSize="13" fontWeight="bold" fontFamily="monospace">$100</text>
          </g>
        </g>

        {/* Arm Cyber HUD Badge */}
        <rect x="75" y="250" width="30" height="40" rx="4" fill="#0c0e14" stroke="#ff506e" strokeWidth="1.5" />
        <rect x="80" y="256" width="20" height="4" fill="#ff506e" />
        <rect x="80" y="265" width="12" height="3" fill="#00f2ff" />
        <rect x="80" y="272" width="16" height="3" fill="#00f2ff" />

        {/* Floating Particles / Money Snow Effect */}
        <rect x="40" y="150" width="6" height="4" fill="#00f2ff" opacity="0.6" transform="rotate(25 40 150)" />
        <rect x="240" y="180" width="8" height="5" fill="#00f2ff" opacity="0.5" transform="rotate(-15 240 180)" />
        <rect x="220" y="240" width="6" height="4" fill="#ff506e" opacity="0.7" transform="rotate(40 220 240)" />
        <rect x="60" y="90" width="5" height="3" fill="#00f2ff" opacity="0.4" transform="rotate(-30 60 90)" />

      </svg>
    </div>
  );
};
