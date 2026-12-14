import React from "react";

export function SangeetikaSeal({ className = "h-11 w-11" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="32"
        cy="32"
        r="30"
        fill="#7A1C1C"
        stroke="#C59B27"
        strokeWidth="2"
      />
      <circle
        cx="32"
        cy="32"
        r="25"
        stroke="#C59B27"
        strokeWidth="0.9"
        strokeDasharray="2 2.5"
        opacity="0.85"
      />
      {/* Stylized classical lotus base */}
      <path
        d="M17 44C21.5 41 26.5 40 32 40C37.5 40 42.5 41 47 44C42.5 47 37.5 48.5 32 48.5C26.5 48.5 21.5 47 17 44Z"
        stroke="#C59B27"
        strokeWidth="1.2"
        fill="#C59B27"
        fillOpacity="0.18"
      />
      {/* Stylized Tanpura silhouette */}
      <circle
        cx="32"
        cy="36.5"
        r="7.5"
        stroke="#FDFBF7"
        strokeWidth="1.5"
        fill="#5C1313"
      />
      <path
        d="M32 13V41.5M30 15V39.5M34 15V39.5"
        stroke="#C59B27"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <rect
        x="29.5"
        y="12"
        width="5"
        height="17"
        rx="2"
        stroke="#FDFBF7"
        strokeWidth="1.2"
        fill="none"
      />
      {/* Tuning pegs */}
      <path
        d="M27 16H29.5M34.5 16H37M27.5 20H29.5M34.5 20H36.5"
        stroke="#C59B27"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Bridge */}
      <path
        d="M28.5 36.5H35.5"
        stroke="#C59B27"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MandalaMotif({ className = "w-96 h-96" }: { className?: string }) {
  const petals = Array.from({ length: 16 }, (_, i) => i * 22.5);
  const innerPetals = Array.from({ length: 8 }, (_, i) => i * 45);

  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="200"
        cy="200"
        r="188"
        stroke="#C59B27"
        strokeWidth="0.8"
        strokeDasharray="4 6"
      />
      <circle cx="200" cy="200" r="172" stroke="#C59B27" strokeWidth="0.9" />
      <circle cx="200" cy="200" r="128" stroke="#7A1C1C" strokeWidth="0.7" opacity="0.6" />
      <circle cx="200" cy="200" r="76" stroke="#C59B27" strokeWidth="0.9" />
      <circle cx="200" cy="200" r="32" stroke="#7A1C1C" strokeWidth="0.9" opacity="0.75" />

      {petals.map((angle) => (
        <g key={angle} transform={`rotate(${angle} 200 200)`}>
          <path
            d="M200 28C212 62 216 96 200 128C184 96 188 62 200 28Z"
            stroke="#C59B27"
            strokeWidth="0.85"
          />
          <circle cx="200" cy="18" r="2.2" fill="#C59B27" />
        </g>
      ))}

      {innerPetals.map((angle) => (
        <g key={`inner-${angle}`} transform={`rotate(${angle} 200 200)`}>
          <path
            d="M200 76C214 102 214 128 200 168C186 128 186 102 200 76Z"
            stroke="#7A1C1C"
            strokeWidth="0.8"
            opacity="0.65"
          />
        </g>
      ))}
    </svg>
  );
}

export function TanpuraMotif({ className = "h-72 w-40" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle aura rings behind resonator */}
      <circle
        cx="90"
        cy="230"
        r="74"
        stroke="#C59B27"
        strokeWidth="0.8"
        strokeDasharray="3 5"
        opacity="0.7"
      />
      <circle cx="90" cy="230" r="62" stroke="#C59B27" strokeWidth="0.6" opacity="0.45" />

      {/* Neck / Dandi */}
      <path
        d="M80 28C80 22.5 84.5 18 90 18C95.5 18 100 22.5 100 28L104 172H76L80 28Z"
        stroke="#7A1C1C"
        strokeWidth="1.6"
        fill="#FDFBF7"
      />

      {/* Pegbox top ornament */}
      <path
        d="M82 26H98M81 36H99"
        stroke="#C59B27"
        strokeWidth="1.2"
      />
      {/* Tuning pegs (Khunti) */}
      <path
        d="M65 40H80M100 40H115M68 58H80M100 58H112"
        stroke="#7A1C1C"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="64" cy="40" r="3" fill="#C59B27" />
      <circle cx="116" cy="40" r="3" fill="#C59B27" />
      <circle cx="67" cy="58" r="2.8" fill="#C59B27" />
      <circle cx="113" cy="58" r="2.8" fill="#C59B27" />

      {/* Tumba / Resonator */}
      <path
        d="M76 172C49 180 36 205 36 232C36 266 60 292 90 292C120 292 144 266 144 232C144 205 131 180 104 172Z"
        stroke="#7A1C1C"
        strokeWidth="1.8"
        fill="#F7EBEB"
        fillOpacity="0.65"
      />
      {/* Decorative carved petal arches on Tumba */}
      <path
        d="M52 214C66 202 114 202 128 214"
        stroke="#C59B27"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M48 248C64 262 116 262 132 248"
        stroke="#C59B27"
        strokeWidth="1.1"
        strokeDasharray="2 3"
      />

      {/* Bridge (Jawari) */}
      <rect
        x="74"
        y="224"
        width="32"
        height="7"
        rx="2"
        fill="#C59B27"
        fillOpacity="0.3"
        stroke="#7A1C1C"
        strokeWidth="1.2"
      />

      {/* Four classical strings (Pa - Sa - Sa - Sa) */}
      <line x1="84" y1="36" x2="82" y2="274" stroke="#C59B27" strokeWidth="1" />
      <line x1="88" y1="36" x2="87.5" y2="274" stroke="#7A1C1C" strokeWidth="1" />
      <line x1="92" y1="36" x2="92.5" y2="274" stroke="#7A1C1C" strokeWidth="1" />
      <line x1="96" y1="36" x2="98" y2="274" stroke="#C59B27" strokeWidth="1" />

      {/* Langot / Tailpiece */}
      <circle cx="90" cy="278" r="4.5" fill="#7A1C1C" stroke="#C59B27" strokeWidth="1.2" />
    </svg>
  );
}

export function ClassicalDivider({
  showSwaras = false,
  className = "",
}: {
  showSwaras?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex flex-col items-center gap-2 ${className}`}>
      <div className="flex w-full max-w-md items-center gap-3">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C59B27]/60 to-[#7A1C1C]/60" />
        <svg
          viewBox="0 0 36 16"
          className="h-4 w-9 shrink-0"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M18 1L23 8L18 15L13 8L18 1Z"
            fill="#7A1C1C"
            stroke="#C59B27"
            strokeWidth="1.1"
          />
          <circle cx="5" cy="8" r="2" fill="#C59B27" />
          <circle cx="31" cy="8" r="2" fill="#C59B27" />
        </svg>
        <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#C59B27]/60 to-[#7A1C1C]/60" />
      </div>
      {showSwaras && (
        <p className="text-[11px] tracking-[0.35em] text-[#967111] font-medium select-none">
          सा • रे • ग • म • प • ध • नि • सां
        </p>
      )}
    </div>
  );
}
