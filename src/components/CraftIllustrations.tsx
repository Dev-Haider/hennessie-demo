import React, { useState } from 'react';

export type CustomVisualKey =
  | 'teacher-sign'
  | 'cutting-board'
  | 'crochet-keychain';

export function BotanicalMark({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle
        cx="16"
        cy="16"
        r="11.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeDasharray="56 14"
        strokeLinecap="round"
      />
      <path
        d="M9.5 19.5C11.2 14.5 14.8 11.2 21 9.5C19.8 15.2 16.5 18.8 11.5 20.5"
        stroke="#5F7363"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11 21C13.8 17.6 16.7 14.8 20.5 11"
        stroke="#B89B5E"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <circle cx="22.5" cy="21" r="1.4" fill="#B89B5E" />
    </svg>
  );
}

function TeacherSignArtwork() {
  return (
    <svg
      viewBox="0 0 400 300"
      className="w-full h-full"
      role="img"
      aria-label="Hand-painted wooden teacher door sign illustration"
    >
      <defs>
        <radialGradient id="signPaper" cx="50%" cy="45%" r="65%">
          <stop offset="0%" stopColor="#FAF8F3" />
          <stop offset="100%" stopColor="#EFECE3" />
        </radialGradient>
        <linearGradient id="birchWood" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E9DEC9" />
          <stop offset="55%" stopColor="#DFCFAF" />
          <stop offset="100%" stopColor="#D3BE97" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#signPaper)" />
      <path d="M200 28 L168 62 M200 28 L232 62" stroke="#8C7A5B" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="200" cy="28" r="4" fill="#B89B5E" />
      <circle cx="200" cy="158" r="96" fill="url(#birchWood)" stroke="#C6AF84" strokeWidth="2" />
      <circle cx="200" cy="158" r="88" fill="none" stroke="#FCFBF8" strokeWidth="1.5" strokeOpacity="0.65" />
      <path
        d="M138 118 C146 105, 165 102, 178 110 M142 130 C150 122, 163 122, 172 128"
        stroke="#5F7363"
        strokeWidth="2.2"
        fill="none"
        strokeLinecap="round"
      />
      <ellipse cx="148" cy="109" rx="7" ry="3.5" transform="rotate(-24 148 109)" fill="#5F7363" opacity="0.85" />
      <ellipse cx="164" cy="103" rx="6.5" ry="3.2" transform="rotate(-8 164 103)" fill="#6F8473" opacity="0.85" />
      <ellipse cx="252" cy="206" rx="7" ry="3.5" transform="rotate(-24 252 206)" fill="#5F7363" opacity="0.85" />
      <ellipse cx="236" cy="212" rx="6.5" ry="3.2" transform="rotate(14 236 212)" fill="#6F8473" opacity="0.85" />
      <circle cx="242" cy="116" r="8" fill="#B89B5E" opacity="0.9" />
      <path d="M242 108 C243 103, 248 102, 250 105" stroke="#5F7363" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <text
        x="200"
        y="153"
        textAnchor="middle"
        fill="#2A2A2A"
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontSize="32"
        fontStyle="italic"
        fontWeight="600"
      >
        Welcome
      </text>
      <text
        x="200"
        y="181"
        textAnchor="middle"
        fill="#5F7363"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontSize="11"
        letterSpacing="2.2"
        fontWeight="600"
      >
        MS. ANDERSON’S CLASS
      </text>
      <path d="M164 192 H236" stroke="#B89B5E" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function CuttingBoardArtwork() {
  return (
    <svg
      viewBox="0 0 400 300"
      className="w-full h-full"
      role="img"
      aria-label="Hand-painted wooden cutting board illustration"
    >
      <defs>
        <radialGradient id="boardPaper" cx="50%" cy="45%" r="65%">
          <stop offset="0%" stopColor="#FAF8F3" />
          <stop offset="100%" stopColor="#EFECE3" />
        </radialGradient>
        <linearGradient id="walnutWood" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#D6BA94" />
          <stop offset="50%" stopColor="#C5A378" />
          <stop offset="100%" stopColor="#B38E61" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#boardPaper)" />
      <ellipse cx="206" cy="248" rx="92" ry="12" fill="#2A2A2A" fillOpacity="0.07" />
      <path
        d="M188 42 C188 33, 212 33, 212 42 L212 78 C246 82, 272 104, 272 138 L272 224 C272 238, 260 248, 246 248 L154 248 C140 248, 128 238, 128 224 L128 138 C128 104, 154 82, 188 78 Z"
        fill="url(#walnutWood)"
        stroke="#9D794F"
        strokeWidth="1.6"
      />
      <circle cx="200" cy="54" r="5" fill="#F4F1EA" stroke="#9D794F" strokeWidth="1.2" />
      <path d="M196 52 C182 44, 174 58, 186 64" stroke="#5F7363" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M204 52 C218 44, 224 58, 212 64" stroke="#5F7363" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path
        d="M164 216 C178 182, 198 156, 232 126"
        stroke="#FCFBF8"
        strokeWidth="2.2"
        fill="none"
        strokeLinecap="round"
        opacity="0.9"
      />
      <ellipse cx="182" cy="176" rx="11" ry="4.5" transform="rotate(-38 182 176)" fill="#FCFBF8" opacity="0.88" />
      <ellipse cx="208" cy="168" rx="11" ry="4.5" transform="rotate(24 208 168)" fill="#FCFBF8" opacity="0.88" />
      <ellipse cx="198" cy="144" rx="10" ry="4.2" transform="rotate(-34 198 144)" fill="#FCFBF8" opacity="0.88" />
      <ellipse cx="223" cy="140" rx="10" ry="4.2" transform="rotate(22 223 140)" fill="#FCFBF8" opacity="0.88" />
      <circle cx="194" cy="196" r="4.5" fill="#5F7363" />
      <circle cx="218" cy="156" r="4" fill="#5F7363" />
      <rect x="148" y="102" width="104" height="1" fill="#FCFBF8" opacity="0.4" />
    </svg>
  );
}

function CrochetKeychainArtwork() {
  return (
    <svg
      viewBox="0 0 400 300"
      className="w-full h-full"
      role="img"
      aria-label="Crocheted keepsake keychain illustration"
    >
      <defs>
        <radialGradient id="keyPaper" cx="50%" cy="45%" r="65%">
          <stop offset="0%" stopColor="#FAF8F3" />
          <stop offset="100%" stopColor="#EFECE3" />
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill="url(#keyPaper)" />
      <circle cx="200" cy="78" r="22" fill="none" stroke="#B89B5E" strokeWidth="5.5" />
      <circle cx="200" cy="78" r="22" fill="none" stroke="#DFC78F" strokeWidth="1.5" />
      <rect x="192" y="96" width="16" height="16" rx="4" fill="#B89B5E" />
      <path
        d="M188 112 C170 144, 174 176, 186 202 C194 218, 206 218, 214 202 C226 176, 230 144, 212 112 Z"
        fill="#5F7363"
      />
      <path
        d="M193 122 L207 132 M191 138 L209 148 M191 154 L209 164 M192 170 L208 180 M194 186 L206 196"
        stroke="#FCFBF8"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.75"
      />
      <circle cx="200" cy="212" r="10" fill="#D4BE98" stroke="#B3986D" strokeWidth="1.4" />
      <g transform="translate(232, 188)">
        <circle cx="0" cy="-14" r="9" fill="#FCFBF8" stroke="#D8D2C5" strokeWidth="1.2" />
        <circle cx="13" cy="-4" r="9" fill="#FCFBF8" stroke="#D8D2C5" strokeWidth="1.2" />
        <circle cx="8" cy="11" r="9" fill="#FCFBF8" stroke="#D8D2C5" strokeWidth="1.2" />
        <circle cx="-8" cy="11" r="9" fill="#FCFBF8" stroke="#D8D2C5" strokeWidth="1.2" />
        <circle cx="-13" cy="-4" r="9" fill="#FCFBF8" stroke="#D8D2C5" strokeWidth="1.2" />
        <circle cx="0" cy="0" r="8" fill="#B89B5E" />
      </g>
    </svg>
  );
}

interface ProductVisualProps {
  image?: string;
  illustration?: CustomVisualKey;
  alt: string;
  title: string;
  className?: string;
}

export function ProductVisual({
  image,
  illustration,
  alt,
  title,
  className = '',
}: ProductVisualProps) {
  const [failed, setFailed] = useState(false);

  if (illustration === 'teacher-sign') {
    return (
      <div className={`w-full h-full bg-[#F4F1EA] ${className}`}>
        <TeacherSignArtwork />
      </div>
    );
  }

  if (illustration === 'cutting-board') {
    return (
      <div className={`w-full h-full bg-[#F4F1EA] ${className}`}>
        <CuttingBoardArtwork />
      </div>
    );
  }

  if (illustration === 'crochet-keychain') {
    return (
      <div className={`w-full h-full bg-[#F4F1EA] ${className}`}>
        <CrochetKeychainArtwork />
      </div>
    );
  }

  if (!image || failed) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br from-[#F4F1EA] to-[#EAE5DA] flex flex-col items-center justify-center p-6 text-center ${className}`}
      >
        <BotanicalMark className="w-10 h-10 text-[#5F7363] mb-3" />
        <span className="font-editorial text-lg text-[#2A2A2A] font-medium">
          {title}
        </span>
      </div>
    );
  }

  return (
    <img
      src={image}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}
