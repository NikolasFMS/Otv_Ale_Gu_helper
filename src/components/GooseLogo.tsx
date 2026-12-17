import React, { useState } from 'react';
import gooseArtwork from '../assets/images/alexander_goose_icon_1797505861333.jpg';

interface GooseLogoProps {
  size?: number;
  className?: string;
  alt?: string;
}

export const GooseLogo: React.FC<GooseLogoProps> = ({
  size = 40,
  className = '',
  alt = 'Alexander Goose',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 512 512"
        className={`shrink-0 ${className}`}
        aria-label={alt}
      >
        <rect width="512" height="512" rx="112" fill="#F8BB0B" />
        <circle cx="256" cy="256" r="206" fill="#18222F" />
        <path
          d="M188 430 C192 365 215 320 248 278 C218 265 205 248 206 232 C175 232 142 228 128 214 C122 206 130 194 148 184 L196 154 C216 122 254 108 294 114 C340 122 368 164 366 218 C364 282 325 344 334 426 Z"
          fill="#FFFFFF"
          stroke="#F8BB0B"
          strokeWidth="14"
          strokeLinejoin="round"
        />
        <path
          d="M214 152 L145 194 C132 202 128 216 144 222 C164 228 198 226 226 216 C234 196 228 168 214 152 Z"
          fill="#F97316"
          stroke="#18222F"
          strokeWidth="12"
          strokeLinejoin="round"
        />
        <rect x="180" y="138" width="52" height="36" rx="14" fill="#18222F" />
        <rect x="242" y="140" width="58" height="40" rx="16" fill="#18222F" />
        <path
          d="M232 254 L262 268 L292 250 C298 266 298 282 292 296 L262 280 L232 294 C226 280 226 268 232 254 Z"
          fill="#E11D48"
          stroke="#18222F"
          strokeWidth="10"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <img
      src={gooseArtwork}
      alt={alt}
      width={size}
      height={size}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover shrink-0 select-none ${className}`}
      style={{ width: size, height: size }}
      draggable={false}
    />
  );
};
